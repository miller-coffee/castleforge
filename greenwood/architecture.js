import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const colors={
 stone:[0xe7c899,0xf3daac,0xe5c18c,0xdfbc8b,0xffe6b9,0xb49070],
 granite:[0xa6a9aa,0xbabdb8,0x91999d,0x9fa4a5,0xd2d3c7,0x757981],
 brick:[0xc76b46,0xd67951,0xb95739,0xc76a47,0xffcb89,0x8a4836],
 slate:[0x546378,0x78889e,0x667b90,0x596785,0xb6c6ce,0x374359],
 sandstone:[0xe3a259,0xf5b861,0xda924c,0xe4a459,0xffdb92,0xaa683f],
 marble:[0xf7f1da,0xfffaeb,0xe9e2cb,0xf7ecd0,0xfff0ba,0xbcb19b],
 basalt:[0x434354,0x515063,0x383a48,0x474853,0x858393,0x2b2b38],
 earth:[0x9d6843,0xb77d50,0x966942,0xa7784a,0x90b74f,0x66402f]
}
const wood=0x88452b,deep=0x482720,oak=0xca783b,gilt=0xffc24e,red=0xb81e24,slate=0x193b54,cream=0xffe3ac
const store=new Map()
const {cos,sin,PI}=Math
export const stonework=type=>!!colors[type]
export const finish=new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.9,side:T.DoubleSide})
export function part(type,top=true,base=true,variant=0){
 const key=[type,top,base,variant].join(':')
 if(store.has(key))return store.get(key)
 const pieces=[]
 function put(g,c,x,y,z,rot=0,tilt=0,roll=0){
  if(g.index)g=g.toNonIndexed()
  g.deleteAttribute('uv');g.rotateX(roll).rotateZ(tilt).rotateY(rot).translate(x,y,z)
  g.computeVertexNormals()
  const col=new T.Color(c),a=new Float32Array(3*g.attributes.position.count)
  for(let i=0;i<a.length;i+=3)col.toArray(a,i)
  g.setAttribute('color',new T.BufferAttribute(a,3));pieces.push(g)
 }
 function box(c,x,y,z,w,h,d,r=0,t=0,s=0){put(new T.BoxGeometry(w,h,d),c,x,y,z,r,t,s)}
 function cyl(c,y,r,h,b=r,n=12,x=0,z=0){put(new T.CylinderGeometry(b,r,h,n),c,x,y,z)}
 function plane(c,a,b,d,e){
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...d,...a,...d,...e],3));put(g,c,0,0,0)
 }
 function cut(c,x,y,z,w,h,d,k=.012){
  // Shallow bevels catch sunlight without heavy outlines.
  const q=Math.min(k,w*.15,h*.16,d*.15)
  const ring=(v,a,b)=>[[-a,-b],[a,-b],[a,b],[-a,b]].map(([l,m])=>[x+l,y+v,z+m])
  const rows=[ring(-h/2,w/2-q,d/2-q),ring(-h/2+q,w/2,d/2),ring(h/2-q,w/2,d/2),ring(h/2,w/2-q,d/2-q)]
  let arr=[]
  function face(a,b,c,d){arr.push(...a,...b,...c,...a,...c,...d)}
  face(...rows[0]);face(...rows[3].slice().reverse())
  for(let i=0;i<3;i++)for(let j=0;j<4;j++){const l=(j+1)%4;face(rows[i][j],rows[i+1][j],rows[i+1][l],rows[i][l])}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(arr,3));put(g,c,0,0,0)
 }
 function pennon(y){
  cyl(wood,y+.25,.017,.52);cyl(gilt,y+.53,.05,.09,.008,6)
  plane(red,[0,y+.48,0],[.43,y+.42,.05],[.32,y+.29,.03],[0,y+.27,0])
  box(gilt,.068,y+.37,.013,.04,.21,.029)
 }
 function banner(z,y){
  const s=Math.sign(z)
  box(wood,0,y+.24,z,.43,.046,.049)
  box(red,0,y+.02,z,.315,.43,.034)
  plane(red,[-.157,y-.19,z],[.157,y-.19,z],[0,y-.33,z],[0,y-.33,z])
  box(gilt,0,y+.04,z+.024*s,.124,.124,.018,0,PI/4)
 }
 function battlement(rail,cap,trim,depth=.96){
  cut(trim,0,.831,0,1,.078,depth+.074)
  cut(cap,0,.901,0,1,.104,depth+.14)
  for(const s of [-1,1]){
   const z=s*(depth/2-.044)
   cut(rail,0,.995,z,1,.11,.206)
   for(const x of [-.25,.25])cut(cap,x,1.149,z,.267,.225,.222,.018)
   if(variant===2)banner(s*.515,.55)
   if(variant===1){
    box(trim,0,.494,s*.497,.136,.365,.019)
    box(0x392d29,0,.52,s*.509,.079,.267,.013)
    cut(cap,0,.337,s*.518,.22,.06,.076)
   }
  }
 }
 if(colors[type]){
  const p=colors[type],depth=type==='earth'?1:.96
  const foot=base?.128:0,end=top&&type!=='earth'?.826:1
  if(base)cut(p[5],0,.074,0,1,.148,depth+.04)
  const rows=type==='brick'?5:type==='slate'?4:3
  const dh=(end-foot)/rows
  box(p[5],0,(foot+end)/2,0,.991,end-foot,.934)
  for(let j=0;j<rows;j++){
   const head=(j+variant)%2,edges=type==='brick'?(head?[-.5,-.28,.12,.5]:[-.5,-.09,.28,.5]):head?[-.5,-.23,.5]:[-.5,.207,.5]
   for(let i=1;i<edges.length;i++){
    const left=edges[i-1],right=edges[i]
    cut(p[(variant+j*3+i)%4],(left+right)/2,foot+(j+.5)*dh,0,right-left-.003,dh-.003,depth+.014*((i+j)%2),.009)
   }
  }
  if(type==='earth'){
   if(top){cut(p[4],0,.97,0,1,.09,1);for(let j=-1;j<=1;j++)cyl(0x708e34,1.05,.057,.12,0,5,j*.23,.12*j)}
  }else if(top){
   battlement(p[1],p[4],p[5],depth)
  }
 }else if(['wood','pine'].includes(type)){
  if(type==='wood'){
   for(const s of [-1,1])for(let j=0;j<(top?3:4);j++)put(new T.CylinderGeometry(.154,.154,.993,8),j%2?0x98502b:0xc4753b,0,.133+j*(top?.271:.241),s*.325,0,PI/2)
   box(wood,0,.46,0,.94,.86,.44)
  }else for(let i=0;i<6;i++)cut(i%2?0xe5a352:0xffc576,(i-2.5)/6,top?.41:.48,0,.161,top?.82:.96,.79)
  for(let x of [-.38,.38]){
   cut(deep,x,.45,0,.106,.92,.978)
   for(let s of [-1,1])for(let y of [.18,.71])box(gilt,x,y,s*.502,.041,.041,.03)
  }
  if(top){
   if(type==='wood')battlement(wood,oak,deep)
   else battlement(0xde9545,0xffcf84,0x94542a)
  }else for(let i=-2;i<=2;i++)cut(type==='wood'?oak:0xe8ba76,0,.959,i*.19,.998,.09,.187)
 }else if(type==='truss'){
  for(let y of [.064,.936])cut(oak,0,y,0,1,.128,.95)
  for(let x of [-.421,.421])for(let s of [-1,1]){
   cut(wood,x,.5,s*.392,.126,.824,.135)
   box(oak,0,.5,s*(x<0?.347:.414),1.14,.106,.08,0,Math.sign(x)*.737)
   box(slate,x,.5,s*.47,.14,.16,.04)
  }
 }else if(['iron','steel','copper'].includes(type)){
  const p=type==='copper'?[0xb75f32,0xe8924e,0x47746b]:type==='steel'?[0x9aafb9,0xd5ebef,0x567282]:[0x455568,0x788899,0x273445]
  const crowned=type==='iron'&&top,h=crowned?.82:1
  cut(p[0],0,h/2,0,.956,h-.02,.956,.048)
  for(const x of [-.441,.441])for(const z of [-.441,.441])cut(p[2],x,h/2,z,.117,h-.031,.117)
  for(const y of [.125,h-.138]){
   cut(p[1],0,y,0,.998,.113,.998)
   for(let s of [-1,1])for(let x of [-.36,.36]){
    box(gilt,x,y,s*.507,.055,.055,.04);box(gilt,s*.507,y,x,.04,.055,.055)
   }
  }
  if(!crowned||!variant)for(let z of [-.48,.48])box(p[1],0,h/2-.01,z,.29,.29,.065,0,PI/4)
  if(crowned)battlement(p[0],p[1],p[2])
  else cut(p[1],0,.986,0,.88,.055,.868)
 }else if(type==='round'||type==='turret'){
  const h=top?.84:1
  cyl(0xe9cc9a,h/2,.49,h)
  if(base)cyl(0xb6926a,.084,.55,.168,.51)
  for(let i=0;i<8;i++){
   const a=i*PI/4
   box(deep,.466*sin(a),.56,.466*cos(a),.073,.237,.042,a)
  }
  if(top){
   cyl(0xa98964,.81,.49,.143,.578);cyl(cream,.938,.576,.136)
   if(type==='turret'){
    for(let i=0;i<3;i++){
     const r=.692-.206*i
     cyl(slate,1.02+i*.294,r,.07)
     cyl(i===1?0x31759b:0x205679,1.196+i*.294,r,.31,r-.265)
    }
    pennon(1.91)
   }else for(let i=0;i<8;i++)box(cream,.445*sin(i*PI/4),1.117,.445*cos(i*PI/4),.218,.25,.22,i*PI/4)
  }
 }else if(type==='arch'||type==='gate'){
  for(let s of [-1,1])for(let j=0;j<3;j++)cut(j===1?0xdcb989:cream,.411*s,.105+j*.2,0,.18,.203,.82)
  for(let j=0;j<9;j++){
   const a=PI*(j+.5)/9
   box(j===4?0xffedbf:j%2?0xdcba89:0xeccc94,.408*cos(a),.55+.408*sin(a),0,j===4?.245:.18,.148,j===4?.91:.82,0,a)
  }
  if(type==='gate'){
   for(let j=-3;j<=3;j++){
    const h=.548+Math.sqrt(.334**2-(j*.091)**2)
    box(j%2?oak:wood,j*.091,h/2,0,.093,h,.64)
   }
   for(let h of [.22,.5])box(deep,0,h,0,.67,.058,.675)
  }
 }else if(type==='dome'){
  cyl(gilt,.08,.493,.162)
  for(let i=0;i<4;i++)cyl(i%2?0x247f7c:0x32968d,.248+i*.16,[.5,.474,.393,.275][i],.17,[.445,.355,.245,.06][i])
  cyl(gilt,.9,.088,.2,.014)
 }else if(type==='curved'){
  for(let i=0;i<10;i++){
   const a=(i+.5)*PI/20
   box(i%2?0xe8cc99:0xdcb889,-.5+.712*cos(a),.45,-.5+.712*sin(a),.511,.89,.154,-a)
   box(cream,-.5+.712*cos(a),.934,-.5+.712*sin(a),.559,.15,.162,-a)
  }
 }else if(type==='ramp'){
  for(let i=0;i<8;i++)cut(i%2?0xdbab6c:0xbb8555,(i-3.5)/8,(i+1)/16,0,.13,(i+1)/8,.95,.005)
 }
 const out=mergeGeometries(pieces);store.set(key,out);return out
}
