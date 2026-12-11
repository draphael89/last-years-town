import type {Game} from './game'
import {dist,vec,aim,along,TAU,pos,plus,clamp,type Point} from './math'
import {wetAt,move,barrier,canStand} from '../world/geometry'
import type {Attack,Enemy,Kind} from './types'
import type {Material} from './items'
import {hurt} from './player'
import {bolt} from './shots'
const species={
 squirrel:{health:36,r:9,speed:.54,reach:114,pattern:['band'],cd:78},
 baker:{health:46,r:10,speed:.47,reach:140,pattern:['lob'],cd:90},
 fisher:{health:46,r:8,speed:.79,reach:123,pattern:['dive','fan'],cd:62},
 barnaby:{health:420,r:16,speed:.56,reach:110,pattern:['cart','fan','stamp','fan'],cd:56},
 hare:{health:165,r:9,speed:1,reach:105,pattern:['copy','band','copy','stamp'],cd:47},
 crow:{health:32,r:8,speed:.84,reach:86,pattern:['call','band'],cd:72},
 shrike:{health:745,r:17,speed:.86,reach:118,pattern:['pin','sweep','wheel','dive','fan','stamp'],cd:42}
} as const
export const durations:Record<Attack,number>={band:26,lob:33,dive:36,cart:45,fan:34,stamp:42,copy:30,pin:52,sweep:38,wheel:43,call:30}
export function spawn(g:Game,kind:Kind,point:Point,wait=38,delay=20,load=0,coat=0){
 const spec=species[kind]
 let center=pos(point)
 for(let j=0;j<40&&(!canStand(center,g.blocks,spec.r)||dist(center,g.p)<48);j++){
 const angle=j*2.4
 center=plus(point,along(angle,14+3*j))
 center.x=clamp(center.x,40,472);center.y=clamp(center.y,80,244)
 }
 const max=spec.health*(g.room.index>=3&&spec.r<14?1.16:1)*(g.isHard&&kind!=='hare'?1.16:1)
 const e:Enemy={...center,id:g.serial++,kind,hp:max,max,r:spec.r,age:0,wait,cd:delay,cycle:0,attack:null,wind:0,duration:0,heading:0,target:pos(g.p),charge:0,flash:0,pin:0,stun:0,dir:point.x>256?-1:1,walk:0,load,coat,alt:false,knock:vec()}
 g.enemies.push(e);return e
}
export function warn(g:Game,e:Enemy,attack:Attack){
 e.attack=attack;e.wind=e.duration=durations[attack]
 e.heading=aim(e,g.p);e.target=pos(g.p);e.dir=Math.cos(e.heading)<0?-1:1
 g.fx('warning',e,e.heading,attack)
 g.record('tell',e.id,attack)
}
function release(g:Game,e:Enemy){
 const at=e.attack!,theta=e.heading
 g.fx('release',e,theta,at)
 g.record('attack',e.id,at)
 let fast=(g.room.index>2?1.08:1)*(g.isHard?1.08:1)
 const fan=(n:number,step:number,speed:number,mat:Material,dir=theta,curve=0)=>{
 for(let i=0;i<n;i++){
 const s=bolt(g,e,dir+(i-(n-1)/2)*step,speed*fast,e.kind,mat)
 s.curve=curve
 }}
 const ring=(n:number,speed:number,mat:Material,dir=theta,curve=0)=>fan(n,TAU/n,speed,mat,dir,curve)
 switch(at){
 case 'band':fan(3,.245,1.52,'band');break
 case 'call':fan(4,.38,1.27,'feather',theta,.007);break
 case 'fan':fan(e.kind==='fisher'?5:7,.278,1.4,'feather');break
 case 'lob':g.delays.push({...e.target,kind:'lob',origin:pos(e),angle:theta,left:48,total:48,owner:e.kind,power:1});break
 case 'dive':case 'cart':{
 e.charge=at==='cart'?37:28
 if(at==='cart'){
 const site=plus(e,along(theta+Math.PI,24))
 if(canStand(site,g.blocks,14)&&dist(site,g.p)>22)
 g.blocks.push(barrier(site,'cart',11,28))
 }
 break}
 case 'stamp':ring(e.kind==='hare'?12:22,1.28,'ink')
 if(e.kind==='barnaby'&&e.hp<e.max*.55||e.kind==='shrike')ring(20,.88,'ink',theta+.144,.006)
 g.fx('stomp',e);break
 case 'copy':
 switch(e.load){
 case 0:fan(3,.105,1.8,'ink');break
 case 1:fan(3,.25,1.46,'ink');for(const off of [-.2,0,.2])g.delays.push({...pos(e),left:60,total:60,kind:'enemyEcho',angle:theta+off,owner:'hare',power:1,origin:pos(e)});break
 case 2:for(const dx of [-37,37])g.delays.push({...e.target,x:clamp(e.target.x+dx,38,474),kind:'lob',origin:pos(e),angle:theta,left:44,total:44,owner:'hare',power:1});break
 case 3:fan(9,.19,1.45,'band');break
 case 4:ring(17,1.18,'ink',theta,.009);break
 }break
 case 'pin':{
 for(const x of [e.target.x-54,e.target.x,e.target.x+54])if(x>30&&x<481){
 for(let j=0;j<5;j++){
 const q=bolt(g,vec(x,66+j*15),Math.PI/2,1.78,e.kind,'ink');q.r=3
 }}
 fan(3,.38,1.48,'feather');break}
 case 'wheel':ring(20,1.21,'feather',theta,.012);ring(14,.89,'ink',theta+.2,-.01);break
 case 'sweep':fan(11,.203,1.64,'feather',theta,-.008);fan(9,.248,1.14,'feather',theta,.009);break
 }
 e.cycle++;e.cd=species[e.kind].cd+(e.id%6)-(e.hp<e.max*.4&&e.r>12?11:0)
 if(!e.charge){e.stun=9;e.attack=null}
}
function travel(g:Game,e:Enemy){
 const spec=species[e.kind],flying=['crow','fisher','shrike'].includes(e.kind)
 let factor=!flying&&g.room.wet&&wetAt(e)?.44:1
 const d=dist(g.p,e),a=aim(e,g.p),toward=clamp((d-spec.reach)/48,-1,1)
 const orbit=(Math.floor(e.age/126)+e.id)%2?1:-1
 let b=a+orbit*Math.acos(toward)*.86
 if(d<46)b=a+Math.PI
 if(e.x<=48||e.x>=464||e.y<90||e.y>237)b=aim(e,vec(256,156))
 const delta=along(b,spec.speed*factor)
 for(const x of g.enemies)if(x!==e&&x.wait===0&&dist(e,x)<x.r+e.r+9){
 const force=along(aim(x,e),.68);delta.x+=force.x;delta.y+=force.y
 }
 move(e,delta,g.blocks,e.r)
 e.walk+=spec.speed*factor;e.dir=g.p.x>e.x?1:-1
}
export function think(g:Game){
 for(const e of g.enemies){
 if(e.hp<=0||g.done)continue
 e.age++
 if(e.wait){e.wait--;continue}
 if(e.flash)e.flash--
 if(e.pin)e.pin--
 if(Math.abs(e.knock.x)+Math.abs(e.knock.y)>.02&&e.r<14&&!e.wind){
 move(e,e.knock,g.blocks,e.r);e.knock.x*=.72;e.knock.y*=.72}
 if(e.stun){e.stun--;continue}
 if(e.charge){
 const p=pos(e);e.charge--
 const cart=e.attack==='cart'
 const velocity=cart?4.75:6
 move(e,along(e.heading,velocity),g.blocks,e.r)
 if(dist(g.p,e)<e.r+4)hurt(g,e.heading,cart?'Barnaby’s hand truck':'A diving beak')
 if(!cart&&e.charge%7===0)for(let sign of [-1,1])bolt(g,e,e.heading+sign*Math.PI*.5,1.17,e.kind,'feather')
 if(dist(e,p)<1.2||!e.charge){
 e.charge=0;e.stun=18;e.attack=null;g.fx('stomp',e,e.heading,'land',.6)}
 continue
 }
 if(e.wind){if(!--e.wind)release(g,e);continue}
 if(!e.pin)travel(g,e)
 if(--e.cd<=0){
 const pattern=species[e.kind].pattern
 warn(g,e,pattern[e.cycle%pattern.length])
 }
 }
}
