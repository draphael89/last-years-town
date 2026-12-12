import type {Game} from './game'
import type {Enemy} from './types'
import {along,clamp,dist,plus,pos,TAU,vec,type Point} from './math'
import {canStand,TRENCH} from '../world/geometry'
import type {Material} from './items'
import {has} from './fortune'

export const CONTACT=4
export const SPLASH=13
export const rushWidth=(e:Enemy)=>e.r+CONTACT
export const quickness=(g:Game)=>(g.room.index>2?1.08:1)*(g.isHard?1.08:1)
export type Ray={registered?:boolean,angle:number,speed:number,curve:number,material:Material,origin?:Point}
export const wakeGap=(e:Enemy)=>e.target.y>159?122:199
export const wakeSide=(e:Enemy)=>e.target.x<TRENCH?-1:1
// At the tell, commit to a path. A disappearing box cannot extend a committed
// charge past its marker. A new obstruction can still stop it early.
export function lane(g:Game,e:Enemy){
 const cart=e.attack==='cart'
 const delta=along(e.heading,cart?4.75:6)
 const path:Point[]=[]
 let p=pos(e)
 for(let i=0;i<(cart?37:28);i++){
 const q=plus(p,delta)
 if(!canStand(q,g.blocks,e.r))break
 path.push(q);p=q
 }
 return path
}
export function gap(point:Point,start:Point,end:Point){
 const x=end.x-start.x,y=end.y-start.y
 const f=clamp(((point.x-start.x)*x+(point.y-start.y)*y)/(x*x+y*y||1),0,1)
 return dist(point,vec(start.x+x*f,start.y+y*f))
}
export function volley(g:Game,e:Enemy){
 const rays:Ray[]=[]
 const add=(n:number,step:number,speed:number,material:Material,curve=0)=>{
 for(let j=0;j<n;j++)rays.push({angle:e.heading+(j-(n-1)/2)*step,speed:speed*quickness(g),material,curve})
 }
 switch(e.attack){
 case 'parcel':{
 // A letter down the middle. Two spreading wings leave space either
 // side to walk, opening where the player's eyes follow the seal.
 rays.push({angle:e.heading,speed:1.78*quickness(g),curve:0,material:'band',registered:true})
 for(const side of [-1,1])for(let i=0;i<3;i++){
 rays.push({angle:e.heading+side*(.23+i*.26),speed:(1.41+i*.11)*quickness(g),curve:side*(.008+i*.001),material:'feather'})
 }
 break}
 case 'chorus':{
 // Seventeen plates, one purposeful double-width rest.
 for(let i=0;i<17;i++)rays.push({angle:e.heading+(i-8)*TAU/18,speed:1.54*quickness(g),curve:e.cycle%2?.008:-.008,material:'feather'})
 break}
 case 'shiver':{
 for(let j=0;j<2;j++)for(let i=-3;i<=3;i++){
 const side=j?1:-1
 rays.push({origin:vec(e.x+side*22,e.y+5),angle:e.heading+i*.29+side*.175,speed:(j?1.97:1.57)*quickness(g),curve:-side*.012,material:'band'})
 }
 break}
 case 'parade':{
 const left=e.target.x<256
 for(let i=0;i<13;i++){
 const y=75+14*i
 if(Math.abs(e.target.y-y)>12&&Math.abs(e.target.y-y)<39)continue
 rays.push({origin:vec(left?476:36,y),angle:left?Math.PI:0,speed:(i%2?1.79:1.57)*quickness(g),curve:0,material:'ink'})
 }
 break}
 case 'linen':{
 // The clothesline follows the width of Plum Street, pinned to the far edge.
 // Omit two groups of pegs. A walking escape exists even in the corners.
 const up=e.target.y<161
 for(let i=-30;i<=30;i++){
 const x=e.target.x+i*15
 if(x<31||x>481||Math.abs(i)===3||Math.abs(i)===4)continue
 const scallop=6+Math.cos(i*.7)*5
 const y=up?257-scallop:66+scallop
 rays.push({angle:up?-Math.PI/2:Math.PI/2,speed:1.44*quickness(g),curve:0,material:'band',origin:vec(x,y)})
 }
 break}
 case 'tracks':{
 for(const [n,place]of (e.pools||[e.target]).entries()){
 for(let i=0;i<8;i++){
 rays.push({origin:place,angle:e.heading+(i+n*.5)*TAU/8,speed:1.22*quickness(g),curve:0,material:'ink'})
 }
 }
 break}
 case 'rinse':add(7,.26,1.31,'feather',.021);add(6,.26,1.44,'feather',-.021);break
 case 'scrump':{
 // Three groups of tumbling pips come from the marked fruit.
 for(let i=0;i<3;i++)for(let j=-1;j<=1;j++){
 rays.push({origin:pos(e.target),angle:e.heading+i*TAU/3+j*.24,speed:(j?1.39:1.68)*quickness(g),curve:j*.005,material:'dough'})
 }
 break}
 case 'surge':{
 const side=wakeSide(e)
 for(let i=0;i<13;i++){
 const y=78+i*14
 if(Math.abs(y-wakeGap(e))<20)continue
 rays.push({origin:vec(TRENCH+side*27,y),angle:side>0?0:Math.PI,speed:1.83*quickness(g),curve:0,material:'band'})
 }
 break}
 case 'band':add(3,.245,1.52,'band');break
 case 'call':{
 const ink=g.room.place==='mill'
 add(ink?6:4,.38,1.27,ink?'ink':'feather',.007)
 break}
 case 'fan':if(e.kind==='fisher')add(5,.29,1.4,'feather');else add(11,.2,1.65,'feather');break
 case 'stamp':{
 const n=e.kind==='hare'?14:26
 add(n,TAU/n,1.38,'ink');break}
 case 'copy':
 switch(e.load){
 case 0:add(3,.105,1.8,'ink');break
 case 1:add(3,.25,1.46,'ink');break
 case 3:add(9,.19,1.45,'band');break
 case 4:add(17,TAU/17,1.18,'ink',.009);break
 case 5:add(5,.22,1.49,'band',.021);add(5,.22,1.49,'band',-.021);break
 case 6:add(7,.285,1.4,'feather',.006);break
 }
 break
 case 'pin':add(5,.31,1.53,'feather');break
 case 'sweep':add(13,.179,1.64,'feather',-.008);break
 case 'hedge':add(7,.25,1.34,'feather');break
 case 'wheel':add(23,TAU/23,1.36,'feather',.009);break
 }
 return rays
}
export function spokes(g:Game,e:Enemy){
 const factor=has(g,'clock')?.9:1
 return e.rays.map(ray=>{
 const path:Point[]=[]
 let loc=pos(ray.origin||e),a=ray.angle
 for(let i=0;i<Math.ceil(39/(ray.speed*factor));i++){
 a+=ray.curve
 loc=plus(loc,along(a,ray.speed*factor));path.push(loc)
 }
 return path
 })
}
export function pins(e:Enemy){
 return [-108,-54,0,54,108].map(dx=>e.target.x+dx).filter(x=>x>30&&x<481)
}
export function drops(e:Enemy){
 return e.attack==='lob'?[e.target]:e.attack==='copy'&&e.load===2?
 [-37,37].map(dx=>vec(clamp(e.target.x+dx,38,474),e.target.y)):[]
}
