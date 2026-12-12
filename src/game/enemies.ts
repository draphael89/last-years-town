import type {Game} from './game'
import {dist,vec,aim,along,TAU,pos,plus,clamp,type Point} from './math'
import {wetAt,move,barrier,canStand} from '../world/geometry'
import type {Attack,Enemy,Kind} from './types'
import type {Material} from './items'
import {prepare,lay} from './post'
import {reserve} from './fortune'
import {hurt} from './player'
import {bolt} from './shots'
const species={
 cuckoo:{health:710,r:15,speed:1.14,reach:127,pattern:['brood','copy','fan'],cd:48},
 squirrel:{health:36,r:9,speed:.54,reach:114,pattern:['band'],cd:78},
 baker:{health:46,r:10,speed:.47,reach:140,pattern:['lob'],cd:90},
 fisher:{health:46,r:8,speed:.79,reach:123,pattern:['dive','fan'],cd:62},
 barnaby:{health:420,r:16,speed:.56,reach:110,pattern:['cart','fan','stamp','fan'],cd:56},
 hare:{health:165,r:9,speed:1,reach:105,pattern:['copy','band','copy','stamp'],cd:47},
 crow:{health:32,r:8,speed:.84,reach:86,pattern:['call','band'],cd:72},
 shrike:{health:1810,r:17,speed:.86,reach:118,pattern:['pin','sweep','wheel','dive','fan','stamp'],cd:42}
} as const
export const durations:Record<Attack,number>={band:26,lob:33,dive:36,cart:45,fan:34,stamp:42,copy:30,pin:52,sweep:38,wheel:43,call:30,hedge:50,brood:46}
export function spawn(g:Game,kind:Kind,point:Point,wait=38,delay=20,load=0,coat=0){
 const spec=species[kind]
 let center=pos(point)
 for(let j=0;j<40&&(!canStand(center,g.blocks,spec.r)||dist(center,g.p)<48);j++){
 const angle=j*2.4
 center=plus(point,along(angle,14+3*j))
 center.x=clamp(center.x,40,472);center.y=clamp(center.y,80,244)
 }
 const claim=kind==='hare'?(g.room.old?.charms?.length??0)*21:0
 const max=(spec.health+claim)*(g.room.index>=3&&spec.r<14?1.16:1)*(g.isHard&&kind!=='hare'?1.16:1)
 const e:Enemy={...center,id:g.serial++,kind,hp:max,max,r:spec.r,age:0,wait,cd:delay,cycle:0,attack:null,wind:0,duration:0,heading:0,target:pos(g.p),charge:0,flash:0,pin:0,stun:0,dir:point.x>256?-1:1,walk:0,load,coat,alt:false,knock:vec(),strikes:0}
 if(kind==='shrike'){g.water=g.waterMax=reserve(g);g.refills=0}
 g.enemies.push(e);return e
}
// The old collection stays anchored through the warning and the delayed reply.
export function testimony(g:Game,e:Enemy){
 const pieces=g.room.old?.charms||[]
 if(e.kind!=='hare'||!pieces.length)return []
 const dir=e.y<209?1:-1
 return pieces.map((icon,i)=>{
 const offset=i-(pieces.length-1)/2
 return {icon,angle:e.heading+offset*.185,x:clamp(e.x,47+pieces.length*8.5,465-pieces.length*8.5)+offset*17,y:e.y+dir*((dir===1?23:44)+Math.abs(offset)*2)}
 })
}
// The Shrike pins a hedge on the outside walls. It closes in on a fixed lane.
export function hedge(e:Enemy){
 const y=e.target.y<159?194:125
 const list=[]
 for(let j=0;j<13;j++){
 const py=79+j*14
 if(Math.abs(py-y)>19)list.push(py)
 }
 return {y,list}
}
export function warn(g:Game,e:Enemy,attack:Attack){
 e.attack=attack;e.wind=e.duration=durations[attack]
 e.heading=aim(e,g.p);e.target=pos(g.p);e.dir=Math.cos(e.heading)<0?-1:1
 if(attack==='brood')prepare(g,e)
 if(e.kind==='cuckoo'&&attack==='copy')e.load=g.p.item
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
 // Follow-through comes from the original mark on the ground. It never retargets.
 const after=(kind:'barbs'|'seal'|'wind'|'sickle',left:number,direction:number,point:Point=e)=>{
 g.delays.push({...pos(point),origin:pos(e),angle:direction,owner:e.kind,total:left,left,kind,power:fast})
 }
 switch(at){
 case 'brood':lay(g);break
 case 'band':fan(3,.245,1.52,'band');break
 case 'call':fan(g.room.place==='mill'?6:4,.38,1.27,g.room.place==='mill'?'ink':'feather',theta,.007);break
 case 'fan':{
 if(e.kind==='fisher'){fan(5,.29,1.4,'feather');break}
 fan(11,.2,1.65,'feather')
 after('sickle',23,theta)
 if(e.kind==='shrike'||e.hp<e.max*.5)after('sickle',45,theta+.106)
 break}
 case 'lob':g.delays.push({...e.target,kind:'lob',origin:pos(e),angle:theta,left:48,total:48,owner:e.kind,power:1});break
 case 'dive':case 'cart':{
 e.charge=at==='cart'?37:28
 if(at==='cart'){
 const site=plus(e,along(theta+Math.PI,24))
 if(canStand(site,g.blocks,14)&&dist(site,g.p)>22)
 g.blocks.push(barrier(site,'cart',11,28))
 }
 break}
 case 'stamp':ring(e.kind==='hare'?14:26,1.38,'ink')
 if(e.kind!=='hare')after('seal',23,theta+Math.PI/26)
 if(e.kind==='barnaby'&&e.hp<e.max*.55||e.kind==='shrike')after('seal',49,theta)
 g.fx('stomp',e);break
 case 'copy':
 for(const witness of testimony(g,e)){
 g.delays.push({...pos(witness),left:35,total:35,kind:'enemyEcho',angle:witness.angle,owner:'hare',power:1,origin:pos(witness)})
 }
 switch(e.load){
 case 0:fan(3,.105,1.8,'ink');break
 case 1:fan(3,.25,1.46,'ink');for(const off of [-.2,0,.2])g.delays.push({...pos(e),left:60,total:60,kind:'enemyEcho',angle:theta+off,owner:'hare',power:1,origin:pos(e)});break
 case 2:for(const dx of [-37,37])g.delays.push({...e.target,x:clamp(e.target.x+dx,38,474),kind:'lob',origin:pos(e),angle:theta,left:44,total:44,owner:'hare',power:1});break
 case 3:fan(9,.19,1.45,'band');break
 case 4:ring(17,1.18,'ink',theta,.009);break
 case 5:fan(5,.22,1.49,'band',theta,.021);fan(5,.22,1.49,'band',theta,-.021);break
 case 6:fan(7,.285,1.4,'feather',theta,.006);break
 }break
 case 'hedge':{
 for(const y of hedge(e).list)for(const side of [-1,1]){
 const s=bolt(g,vec(side>0?29:483,y),side>0?0:Math.PI,2.04*fast,'shrike','band')
 s.r=3
 }
 fan(7,.25,1.34,'feather')
 break}
 case 'pin':{
 for(let j=-2;j<=2;j++){
 const x=e.target.x+j*54
 if(x>30&&x<481)for(let n=0;n<6;n++)after('barbs',2+8*n,Math.PI/2,vec(x,65))
 }
 fan(5,.31,1.53,'feather');break}
 case 'wheel':ring(23,1.36,'feather',theta,.009);after('wind',20,theta+.11);after('wind',42,theta+.26);break
 case 'sweep':fan(13,.179,1.64,'feather',theta,-.008);after('sickle',22,theta+.084);after('sickle',41,theta-.17);break
 }
 e.cycle++;e.cd=species[e.kind].cd+(e.id%6)-(e.hp<e.max*.4&&e.r>12?11:0)
 if(!e.charge){e.stun=9;e.attack=null}
}
function travel(g:Game,e:Enemy){
 const spec=species[e.kind],flying=['crow','fisher','shrike','cuckoo'].includes(e.kind)
 let factor=!flying&&g.room.wet&&wetAt(e)?.44:1
 const d=dist(g.p,e),a=aim(e,g.p),toward=clamp((d-spec.reach)/48,-1,1)
 const orbit=(Math.floor(e.age/126)+e.id)%2?1:-1
 let b=a+orbit*Math.acos(toward)*.86
 if(e.r>=14){
 const upcoming=spec.pattern[e.cycle%spec.pattern.length]
 if(upcoming==='stamp'||upcoming==='wheel'){
 const center=vec(g.room.index===1?(e.x<256?183:327):256,164)
 b=aim(e,center);factor*=1.8
 }}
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
 if((!cart||e.hp<e.max*.55)&&e.charge%7===0)for(let sign of [-1,1])bolt(g,e,e.heading+sign*Math.PI*.5,1.17,e.kind,'feather')
 if(dist(e,p)<1.2||!e.charge){
 e.charge=0;e.stun=18;e.attack=null;g.fx('stomp',e,e.heading,'land',.6)}
 continue
 }
 if(e.wind){if(!--e.wind)release(g,e);continue}
 if(!e.pin)travel(g,e)
 if(--e.cd<=0){
 const pattern=species[e.kind].pattern
 if(e.kind==='shrike'&&e.hp<=e.max*.57){
 if(!e.alt){
 e.alt=true;e.cycle=0
 g.record('turn',e.id,'hedge')
 }
 const second=['hedge','dive','wheel','pin','sweep','stamp'] as const
 warn(g,e,second[e.cycle%second.length])
 }else warn(g,e,pattern[e.cycle%pattern.length])
 }
 }
}
