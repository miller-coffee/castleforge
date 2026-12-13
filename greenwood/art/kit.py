"""Build the original Greenwood kit. Coordinates are Blender Z-up, one tile = 2 m."""
import bpy, math, random, pathlib
from math import sin,cos,pi
random.seed(11)
bpy.ops.wm.read_factory_settings(use_empty=True)
mats={}
stone='e1c9a1'; light='f7e4ba'; shade='b59c80'; trim='96836e'
roof='266080'; ridge='163b58'; wood='96502c'; oak='c78342'; dark='382f31'; gold='ffbc39'; red='df4233'
def face(points,c):
    if c not in mats:
        m=bpy.data.materials.new(c)
        m.diffuse_color=tuple((int(c[i:i+2],16)/255)**2.2 for i in (0,2,4))+(1,)
        m.use_nodes=True
        bsdf=m.node_tree.nodes.get("Principled BSDF")
        bsdf.inputs["Base Color"].default_value=m.diffuse_color
        bsdf.inputs["Roughness"].default_value=.9
        mats[c]=m
    ids.append(list(mats).index(c))
    faces.append(list(range(len(verts),len(verts)+len(points))))
    verts.extend(points)
def ring(x,y,z,w,d,n):
    if n==4:return [(x+a*w/2,y+b*d/2,z) for a,b in [(-1,-1),(1,-1),(1,1),(-1,1)]]
    return [(x+w*cos((i+.5)*2*pi/n)/2,y+d*sin((i+.5)*2*pi/n)/2,z) for i in range(n)]
def box(x,y,z,w,d,h,c,n=4,t=1):
    a=ring(x,y,z,w,d,n);b=ring(x,y,z+h,w*t,d*t,n)
    face(a[::-1],c);face(b,c)
    for i in range(n): face([a[i-1],a[i],b[i],b[i-1]],c)
def finish(name):
    mesh=bpy.data.meshes.new(name)
    mesh.from_pydata(verts,[],faces)
    for m in mats.values():mesh.materials.append(m)
    for p,j in zip(mesh.polygons,ids):p.material_index=j
    ob=bpy.data.objects.new(name,mesh)
    bpy.context.collection.objects.link(ob)
    verts.clear();faces.clear();ids.clear()
verts=[];faces=[];ids=[]
def flag(x,y,z,s):
    box(x,y,z,.05,.05,1.42*s,wood,6)
    box(x,y,z+1.38*s,.15,.15,.16,gold,6,.35)
    for k in range(2):
        p=[(x+a*s,y+b*s,z+c*s) for a,b,c in [(0,0,1.33),(.63,.14,1.27),(1.36,-.04,1.35),(1.1,.02,1.02),(1.36,-.04,.67),(.63,.14,.6),(0,0,.66)]]
        face(p if k else p[::-1],red)
    box(x+.14*s,y+.03*s,z+.67*s,.12*s,.09,.64*s,gold)
def cap(x,y,z,w,h,n):
    for i,(a,b,c) in enumerate([(1,.68,roof),(.76,.38,'337494'),(.45,.035,roof)]):
        r=w*a
        box(x,y,z+i*h/3,r,r,.084,ridge,n)
        box(x,y,z+i*h/3+.08,r,r,h/3,c,n,b/a)
    box(x,y,z+h,.19,.19,.22,gold,8,.45)
def tower(x,y,z,w,h):
    for a,b,r,c in [(0,.13,1.05,shade),(.13,.78,.93,stone),(.78,.84,.98,shade),(.84,.97,1.05,light),(.97,1,1.12,shade)]:
        box(x,y,z+a*h,w*r,w*r,(b-a)*h,c,12)
    for i in range(8):
        a=i*pi/4
        box(x+cos(a)*w*.445,y+sin(a)*w*.445,z+h*.55,.15,.15,h*.17,dark)
    cap(x,y,z+h,w*1.24,w*.76,12)
tower(0,0,0,1.96,3.5);flag(0,0,5.05,.73);finish('Tower')
box(0,0,0,2,.92,1.64,stone)
for z,d,h,c in [(0,1.1,.23,shade),(1.36,1.02,.11,shade),(1.47,1.12,.18,light)]:
    box(0,0,z,2,d,h,c)
for i in [-1,0,1]:box(i*.68,0,1.64,.4,1.04,.36,light)
for i in range(9):box(random.uniform(-.81,.81),0,random.uniform(.33,1.21),.27,.933,.126,random.choice([shade,light,'d4b994']))
finish('Wall')
for x in [-.8,.8]:
    box(x,0,0,.4,1.15,2.45,stone)
    box(x,0,0,.46,1.24,.26,shade)
    box(x,0,2.45,.46,1.24,.35,light)
box(0,0,1.86,1.28,1.15,.59,stone)
box(0,0,2.28,2,1.28,.17,light)
box(0,0,2.45,.4,1.15,.35,light)
for i in range(9):
    x=(i-4)*.134
    h=1.34+math.sqrt(.36-x*x)
    box(x,0,0,.134,.9,1.9,shade)
    box(x,-.03,0,.128,1.02,h,wood if i%2 else oak)
    box(x,0,h,.14,1.23,.22,light)
for z in [.29,1.14]:box(0,0,z,1.18,1.07,.09,dark)
box(0,-.62,2.09,.29,.12,.34,red)
finish('Gate')
box(0,0,0,2,2,1,stone)
for z in [.05,.88]:box(0,0,z,2.01,2.01,.09,shade)
finish('Block')
for x in [-.81,.81]:
    for y in [-.81,.81]:box(x,y,0,.22,.22,1,wood)
for i in range(7):box(0,(i-3)*.282,.78,2,.27,.22,oak if i%2 else 'ae6435')
finish('Deck')
for i in range(7):
    x=(i-3)*.28
    box(x,0,0,.26,.34,1.29,wood if i%2 else oak)
    box(x,0,1.29,.26,.34,.21,'edb365',4,.12)
for z in [.22,.92]:box(0,0,z,2,.44,.14,wood)
finish('Fence')
box(0,0,0,3.55,2.98,4.15,stone)
for z in [.1,2.3,3.94]:box(0,0,z,3.71,3.15,.17,shade)
cap(0,0,4.1,4,1.8,4)
for x in [-1.43,1.43]:
    tower(x,-1.08,0,1.15,4.48)
    for z in [1.2,3]:box(x/.8,0,z,.11,.3,.65,dark)
tower(-.48,.55,3.8,2.06,2.61)
flag(-.48,.55,8,1.18)
box(0,-1.49,0,1.1,.14,1.95,wood)
for x in [-.49,.49]:
    box(x,-1.5,2.63,.5,.09,1.25,red)
    box(x,-1.56,3.12,.23,.05,.23,gold)
finish('Keep')
for k in range(3):
    box(0,0,0,.24,.24,1.42,wood,6)
    for i,c in enumerate([['20594a','287557','489452'],['275b47','3b8048','6da544'],['184f47','236858','408964']][k]):
        r=1.8-i*.34
        box(0,0,.55+i*.72,r,r,1.59,c,7,.018)
    finish('Pine'+str(k))
out=pathlib.Path(__file__).resolve().parents[1]/'public'/'greenwood.glb'
bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB',export_yup=True,export_cameras=False)
