import * as T from 'three'
import {batch} from './valley.js'
export function grounds(scene){
 const cube=new T.BoxGeometry(),mats={}
 const areas=[new T.Group(),new T.Group()]
 for(let i=0;i<4;i++){
  function block(zone,c,x,y,z,w,h,d){
   const m=new T.Mesh(cube,mats[c]??=new T.MeshStandardMaterial({color:c}))
   m.position.set(x,y,z);m.scale.set(w,h,d);m.rotation.y=i*Math.PI/2
   m.position.applyAxisAngle(new T.Vector3(0,1,0),m.rotation.y)
   areas[zone].add(m)
  }
  block(1,0x33a8bc,0,.052,10.25,18.4,.09,2)
  for(const side of [-1,1]){
   block(1,0x33a8bc,side*10.23,.052,10.23,2.08,.09,2.08)
   block(1,0x96e7db,0,.105,10.25+side*.91,18.44,.02,.13)
   for(let j=0;j<3;j++){
    const x=side*(3+j*2.48)
    block(0,0xb59562,x,.18,12.4,2.34,.37,1.6)
    block(0,0x497735,x,.49,12.4,2.24,.45,1.52)
    for(let k=0;k<8;k++)block(0,[0xffb931,0xf35554,0xffe6ca][j],x+k%4*.5-.75,.77,12.08+.61*Math.floor(k/4),.3,.24,.32)
   }
   for(let j=0;j<3;j++)block(1,0x78452c,side*.94,.54,9.05+1.2*j,.17,.97,.17)
   block(1,0x95562f,side*.94,.85,10.25,.14,.14,2.71)
  }
  for(let j=0;j<10;j++)block(1,j%2?0xbc783a:0xc78e49,0,.22,8.99+j*.28,2.07,.23,.258)
 }
 const groups=areas.map(batch)
 scene.add(...groups)
 return mask=>groups.forEach((m,i)=>m.visible=!!(mask&(1<<i)))
}
