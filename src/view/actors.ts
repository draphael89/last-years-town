import {gauge,lessonMat} from './duck'
import {recoil} from './strokes'
import {onGrip,husk,grip,nightDoor,doorAt,EXPOSURE} from '../game/summer'
import {hasRace,bankReach} from '../game/terrain'
import {pressure} from '../game/practice'
import {SPLASH,rushWidth,drops,pins,wakeGap,wakeSide} from '../game/patterns'
import {hedge,testimony} from '../game/enemies'
import {stall} from '../game/market'
import {Pixel,cel,clocks} from './pixel'
import type {Game} from '../game/game'
import type {Enemy,Hero} from '../game/types'
import {type Point,along,aim,plus,dist,vec,sector,TAU} from '../game/math'
import {has} from '../game/fortune'
import {windowFor,SAFE,notch} from '../game/player'
import {stampName,type Material} from '../game/items'
import {TRENCH,WELL,LEVER,SHED} from '../world/geometry'
import {neighbor,oldSpot,tenants,chest,rack} from '../game/town'
const danger='#ff2959',dark='#301434',pale='#fff6ca',mint='#63f9e5',gold='#ffbe38'
export function hare(v:Pixel,at:Point,time:number,angle:number,coat:number,item:number,p?:Hero,pacifist=false){
 const dash=p?.dash||0,dir=sector(dash?p!.dashAngle:angle),flip=dir>4,k=flip?8-dir:dir
 const clip=dash?'roll':p&&p.hurt>5?'hurt':p?.moving?'run':'idle'
 const i=cel(clocks[clip],clip==='roll'?(24-dash)*1000/60:clip==='hurt'?(16-p!.hurt)*1000/60:clip==='run'?p!.walk*11.59:time*1000/60)
 const x=Math.round(at.x)-24,y=Math.round(at.y)-30,flash=!!p&&p.hurt>13
 const a=along(angle,-recoil(item,p?.kick||0))
 const moves=clip==='run',pace=moves?sector(p!.travel):dir
 const lean=(s:number)=>s===0||s===4?0:s>4?-1:1
 const bx=x+Math.round(a.x*.3)+(moves?lean(pace)-lean(dir):0)
 const by=y+Math.round(a.y*.3)
 const rise=moves?[0,1,0,-2,0,1,0,-2][i]:0
 const tool=()=>{
 if(!dash&&!pacifist){
 const pose=p?.kick&&p.kick>=4?'kick':p?.reload&&p.reload>4?'load':'tool'
 v.sprite(pose+item+'-'+k,bx+a.x,by+a.y+(p?.reload?2:rise),flip,flash)
 }
 }
 if(k>=3)tool()
 if(moves){
 const foot=pace>4?8-pace:pace
 v.sprite('stride'+coat+'-'+foot+'-'+i,x,y,pace>4,flash)
 }
 v.sprite('nell'+coat+'-'+k+'-'+clip+i,bx,by,flip,flash)
 if(k<3)tool()
 if(dash>=SAFE){
 v.alpha(.74,()=>v.ring(at.x,at.y,11,gold,1,.78))
 const v1=along(p!.dashAngle+Math.PI,24)
 for(let j of [-5,0,5]){
 const s=along(p!.dashAngle+Math.PI/2,j)
 v.line(at.x+s.x+v1.x*.44,at.y+s.y+v1.y*.44,at.x+s.x+v1.x,at.y+s.y+v1.y,j===0?pale:'#ffe89595')
 }
 }
 if(p?.reload){
 const {total,first,last}=windowFor(p)
 const low=at.y>241
 const x=Math.round(at.x)-15,y=Math.round(at.y)+(low?-25:18)
 const pos=(remaining:number)=>Math.round(30*(1-remaining/total))
 const start=pos(first),stop=pos(last),cursor=pos(p.reload)
 const arc=(n:number)=>y+(low?1:-1)*Math.round((n-15)**2/43)
 const open=notch(p)
 // Strike the bead, the sound and the accepted key on the same sample.
 for(let k=0;k<=30;k++)v.rect(x+k-1,arc(k)-2,3,5,dark)
 for(let k=0;k<=30;k++){
 const point=arc(k),gate=!p.spent&&k>=start&&k<=stop
 v.rect(x+k,point-1,1,3,gate?open?'#fff49f':gold:k<=cursor?'#26c0a4':'#674053')
 if(k<cursor&&!gate)v.rect(x+k,point-1,1,1,'#92ffce')
 if(!p.spent&&(k===start||k===stop))v.rect(x+k,point-3,1,2,open?pale:gold)
 }
 v.oval(x+cursor,arc(cursor),3,3,dark)
 v.oval(x+cursor,arc(cursor),2,2,open?gold:pale)
 v.rect(x+cursor-1,arc(cursor)-1,2,2,open?'#fffdeb':'#52d3b6')
 }else if(p?.snap){
 v.diamond(at.x-11,at.y-8,4,dark);v.diamond(at.x-11,at.y-8,3,gold);v.rect(at.x-12,at.y-9,2,2,pale)
 }
 if(!pacifist&&p?.stamp&&(!p.tagged||p.dash<7)){
 const x=at.x+(Math.cos(p.angle)>0?-14:14),y=at.y-20
 v.light(at.x,at.y,17,'#27ffd84a')
 if(p.fold){
 const dx=x+(x<at.x?-10:10)
 v.alpha(.84,()=>v.sprite('charge-'+p.fold!.mat,dx-6,y-9))
 }
 v.sprite('charge-'+p.stamp,x-6,y-6)
 for(let i=0;i<p.counter;i++){
 const xx=x+4*(i-(p.counter-1)/2)
 v.rect(xx-2,y+6,4,4,dark);v.rect(xx-1,y+7,2,2,mint)
 }
 }
}
function local(v:Pixel,p:Point,id:string,t:number,flip=false){
 const i=id==='vale'?Math.floor(t/14)%5:cel([350,120,270,170],1000*t/60)
 v.sprite(id+(i===3&&id!=='vale'?1:i),p.x-32,p.y-50,flip)
}
function telegraph(v:Pixel,e:Enemy,t:number){
 if(!e.wind)return
 let k=e.attack!,u=e.wind/e.duration
 const hot=u<.32,c=hot?'#ff3656':'#ffe67e'
 if(k==='linen'){
 let last:Point|undefined
 for(const ray of e.rays){
 const p=ray.origin!
 if(last){
 const gap=p.x-last.x>24
 v.line(last.x,last.y,p.x,p.y,gap?mint:dark,gap?1:2,gap?3:1,gap?4:0)
 if(!gap)v.line(last.x,last.y,p.x,p.y,c,1)
 }
 const dir=p.y<165?1:-1
 v.rect(p.x-3,p.y-3,7,7,dark);v.rect(p.x-2,p.y-2,5,5,c)
 v.rect(p.x,p.y-4,1,9,dark)
 v.line(p.x,p.y+dir*4,p.x,p.y+dir*18,'#ff416999',2,4,4)
 last=p
 }
 }else if(k==='tracks'){
 for(const q of e.pools||[]){
 v.oval(q.x,q.y,13,9,'#21476599')
 v.ring(q.x,q.y,14,dark,2)
 v.ring(q.x,q.y,14,c,1,1-u)
 for(const d of [-1,1]){
 v.oval(q.x+d*3,q.y+d*2,2,3,'#222237')
 v.oval(q.x+d*3,q.y+d*2,1,2,pale)
 }
 }
 }else if(k==='scrump'){
 const q=e.target
 v.line(e.x,e.y-12,q.x,q.y,'#2a102780',2,3,5)
 v.line(e.x,e.y-12,q.x,q.y,'#ffce4e',1,3,5)
 v.ring(q.x,q.y,13,dark,2);v.ring(q.x,q.y,13,danger)
 v.ring(q.x,q.y,15,c,1,1-u)
 v.diamond(q.x,q.y-19,4,dark);v.diamond(q.x,q.y-19,3,c)
 }else if(k==='surge'){
 const side=wakeSide(e),y=wakeGap(e)
 for(const ray of e.rays){
 const o=ray.origin!
 v.line(o.x,o.y,o.x+side*42,o.y,'#ff2d5744',3)
 v.diamond(o.x,o.y,5,dark);v.diamond(o.x,o.y,4,c)
 v.line(o.x-side,o.y-2,o.x+side,o.y,dark);v.line(o.x+side,o.y,o.x-side,o.y+2,dark)
 }
 const x=339+side*27
 for(const offset of [-11,11])v.line(x,y+offset,x+side*47,y+offset,mint,1,4,6)
 v.line(e.x,e.y-5,339,y,'#88d7be8a',1,2,7)
 }else if(k==='brood'){
 v.ring(e.x,e.y,14+17*u,'#7bded7b5')
 }else if(k==='hedge'){
 const {y,list}=hedge(e)
 for(const side of [-1,1]){
 const x=side===1?29:483
 for(const py of list){
 const n=14+Math.round(24*(1-u))
 v.line(x,py,x+n*side,py,'#ff3259bb',2,2,4)
 v.diamond(x,py,5,dark);v.diamond(x,py,4,c);v.rect(x+side*4-1,py,3,1,pale)
 }
 for(const dy of [-12,12]){
 v.line(x,y+dy,x+side*48,y+dy,'#92f1cc85',1,3,3)
 }
 }
 }else if(k==='cart'||k==='dive'){
 const r=rushWidth(e),end=e.path.at(-1)||e
 const normal=along(e.heading+Math.PI/2)
 const points=Array.from({length:2*r+1},(_,i)=>i-r)
 const dir=along(e.heading)
 // One strip per offset, including the rounded ends used by swept collision.
 v.alpha(.19,()=>{
 for(const i of points){
 const x=normal.x*i,y=normal.y*i,cap=Math.sqrt(r*r-i*i)
 v.line(e.x+x-dir.x*cap,e.y+y-dir.y*cap,end.x+x+dir.x*cap,end.y+y+dir.y*cap,danger,1)
 }
 })
 for(const side of [-1,1]){
 const x=normal.x*r*side,y=normal.y*r*side
 v.line(e.x+x,e.y+y,end.x+x,end.y+y,dark,2,5,4)
 v.line(e.x+x,e.y+y,end.x+x,end.y+y,c,1,5,4)
 for(let i=0;i<r*4;i++){
 if(i%9>5)continue
 const angle=e.heading-Math.PI/2+Math.PI*i/(r*4)
 const off=along(angle,r*side),at=side>0?end:e
 v.rect(at.x+off.x,at.y+off.y,2,2,dark);v.rect(at.x+off.x,at.y+off.y,1,1,c)
 }
 }
 if(k==='dive'||e.hp<e.max*.55)for(let i=e.path.length-1;i>=0;i-=7){
 const at=e.path[i]
 for(const side of [-1,1])v.diamond(at.x+normal.x*r*side,at.y+normal.y*r*side,2,c)
 }
 }
 for(const spot of drops(e))target(v,spot,SPLASH,u)
 if(k==='parade')for(const q of e.rays){
 const a=q.origin!,d=Math.cos(q.angle)
 v.diamond(a.x,a.y,4,dark);v.diamond(a.x,a.y,3,c)
 v.line(a.x,a.y,a.x+d*62,a.y,'#fc2c6177',1,3,3)
 }
 const ring=k==='chorus'||k==='stamp'||k==='wheel'||k==='copy'&&e.load===4
 if(ring)v.ring(e.x,e.y,23+Math.round(12*u),'#ff335b88')
 for(const trace of e.traces){
 const start=Math.floor(trace.length*(ring?.65:e.r>13?.52:.38)),end=Math.ceil(trace.length*(1-.16*u))
 for(let j=start;j<end;j++){
 const a=trace[j]
 if((j-start)%5<3||j===end-1){v.rect(a.x,a.y,2,2,'#341323d6');v.rect(a.x,a.y,1,1,c)}
 }
 const last=trace[Math.min(trace.length-1,end-1)]
 v.diamond(last.x,last.y,1,c)
 }
 if(k==='parcel'){
 const trace=e.traces[0]
 const last=trace[trace.length-1]
 // Index the contested lane with the same seal the carrier holds.
 v.line(last.x,last.y,e.target.x,e.target.y,'#5b162daa',2,2,6)
 v.line(last.x,last.y,e.target.x,e.target.y,c,1,2,6)
 v.oval(last.x,last.y,6,4,dark)
 v.rect(last.x-4,last.y-3,9,7,c)
 v.line(last.x-4,last.y-3,last.x,last.y,dark)
 v.line(last.x+4,last.y-3,last.x,last.y,dark)
 v.rect(last.x-1,last.y,3,2,'#ff254b')
 }
 if(k==='pin')for(const x of pins(e)){
 v.rect(x-7,64,15,194,'#ff275d38')
 v.line(x,67,x,257,dark,2,5,4);v.line(x,67,x,257,c,1,5,4)
 }
}
function target(v:Pixel,p:Point,r:number,part:number){
 v.oval(p.x,p.y,r,r,'#71143b5a')
 v.ring(p.x,p.y,r,dark,2);v.ring(p.x,p.y,r,'#ff5973')
 v.ring(p.x,p.y,r-2,pale,1,1-part)
 v.rect(p.x-3,p.y,7,1,danger);v.rect(p.x,p.y-3,1,7,danger)
}
function enemy(v:Pixel,e:Enemy,t:number,g:Game,motion:boolean){
 if(e.wait>0){
 const r=Math.max(7,Math.min(20,6+e.wait/3))
 v.oval(e.x,e.y,r,4,'#3f193b55');v.ring(e.x,e.y,r,'#70254288',1)
 v.diamond(e.x,e.y-5,5,dark);v.diamond(e.x,e.y-5,4,gold);v.rect(e.x,e.y-7,1,3,dark);v.rect(e.x,e.y-3,1,1,dark)
 return}
 // A hit bends the sprite for four ticks. The announced origin, charge path
 // and collision center stay registered on the ground even during a critical.
 const hit=e.impact
 const flinch=hit&&e.flash&&motion?Math.min(e.r<14?4:2,1+hit.force/11)*[0,-.23,.43,1,.78][e.flash]:0
 const blink=e.flash===4||!e.wind&&e.flash===3
 const offset=along(hit?.angle||0,flinch)
 v.c.save()
 v.c.translate(Math.round(offset.x),Math.round(offset.y-Math.max(0,flinch)*.6))
 const f=e.wind?(e.kind==='beaver'||e.kind==='dormouse'||e.kind==='heron'||e.kind==='pangolin')&&e.wind<=18?5:3:e.charge||e.stun>5?4:[0,1,0,2][Math.floor(e.walk/4)%4]
 let k=e.kind as string
 if(k==='shrike'&&e.wind)k+=e.attack
 if(e.kind==='shrike'&&e.alt){
 v.light(e.x,e.y-10,30,'#f783394c')
 for(let j=0;j<3;j++)v.diamond(e.x+Math.sin(t/22+j*2.1)*20,e.y-14+Math.cos(t/22+j*2.1)*14,1,gold)
 }
 if(k==='barnaby'&&e.wind&&(e.attack==='stamp'||e.attack==='fan'))k+=e.attack
 const unwrapping=e.forwarded&&e.cycle===1&&e.stun>3
 if(e.forwarded&&(!e.cycle||unwrapping)){
 // One turn of the old scarf tied round the courier’s cap. Drop
 // the bundle and go back to throwing rubber bands after the volley.
 const winding=e.wind>0,taut=e.wind>0&&e.wind<=9
 const z=[0,1,-1,2,-2][f],back=-e.dir
 const posture=unwrapping?-2:taut?-2:winding?1:0
 const pull=unwrapping?recoil(e.load,e.stun-3):taut?2:winding?1:0
 const ribbon=['#ffa639','#38e0c3','#75befe','#f487ab'][e.coat]
 v.sprite('carrier'+f,e.x-32,e.y-50,e.dir<0,blink)
 v.line(e.x+back*6,e.y-11+z,e.x+back*16,e.y-14+z,dark,4)
 v.line(e.x+back*6,e.y-11+z,e.x+back*16,e.y-14+z,ribbon,2)
 v.diamond(e.x+back*7,e.y-10+z,2,dark)
 v.diamond(e.x+back*7,e.y-10+z,1,pale)
 v.sprite((unwrapping?'kick':winding&&!taut?'load':'tool')+e.load+'-2',e.x-24+back*pull,e.y-28+z+posture,e.dir<0,blink)
 }else if(k==='hare')hare(v,e,t,e.wind?e.heading:e.dir===1?0:Math.PI,e.coat,e.load)
 else if(e.kind==='cicada'){
 const awake=g.night?.open
 const frame=e.wind?e.wind<14?5:3:e.stun>5?4:[0,1,0,2][Math.floor(t/(awake?4:8))%4]
 v.light(e.x,e.y-8,awake?38:23,awake?'#ffbe5058':'#6beab128')
 v.sprite((awake?'sings':'cicada')+frame,e.x-55,e.y-48,false,blink)
 if(awake){
 v.ring(e.x,e.y-4,21,dark,2)
 v.ring(e.x,e.y-4,21,mint,1,awake/EXPOSURE)
 }
 }
 else if(e.kind==='heron')v.sprite('heron'+(e.wind?e.attack:'')+f,e.x-43,e.y-57,e.dir<0,blink)
 else v.sprite(k+f,e.x-32,e.y-(e.r>=14?44:e.kind==='fisher'||e.kind==='crow'?45:50),e.dir<0,blink)
 v.c.restore()
 if(e.kind==='hare'){
 v.oval(e.x,e.y+9,10,2,'#42142da6')
 v.line(e.x-6,e.y+9,e.x+6,e.y+9,'#ff467e',1)
 }
 if(e.wind){
 const x=e.x+(e.kind==='baker'?17:e.kind==='heron'?(e.dir<0?26:-26):e.kind==='barnaby'?24:e.kind==='shrike'?30:e.kind==='pangolin'?-e.dir*15:e.kind==='beaver'||e.kind==='dormouse'?14:0),y=e.y-(e.r>=14?36:e.kind==='baker'?23:28)
 const u=1-e.wind/e.duration
 v.diamond(x,y,6,dark);v.diamond(x,y,5,u>.72?pale:danger)
 v.rect(x-1,y-3,2,4,dark);v.rect(x-1,y+2,2,1,dark)
 v.rect(x-8,y+6,16,2,dark);v.rect(x-7,y+6,14*u,1,pale)
 }
 if(e.pin){v.rect(e.x-6,e.y+7,13,2,dark);v.rect(e.x-5,e.y+7,11,1,mint)}
 if(e.hp<e.max&&e.r<14&&e.kind!=='hare'){
 v.rect(e.x-7,e.y+12,15,3,dark);v.rect(e.x-6,e.y+13,Math.max(1,13*e.hp/e.max),1,'#ff7757')}
}
export function projectile(v:Pixel,x:number,y:number,m:Material){
 v.oval(x+1,y+5,4,1,'#30153366')
 v.sprite('threat-'+m,x-6,y-6)
}
function bullets(g:Game,v:Pixel){
 for(let s of g.shots)if(s.owner==='nell'){
 if(s.letter&&dist(s,g.p)<14)continue
 const c=s.mat||s.echo||s.letter?mint:gold
 const x=s.x,y=s.y
 const unit=along(Math.atan2(s.v.y,s.v.x))
 v.line(x,y,x-s.v.x*1.4,y-s.v.y*1.4,c+'9b',2)
 if(s.letter){
 const side=along(Math.atan2(s.v.y,s.v.x)+Math.PI/2,2)
 for(const d of [-1,1])v.line(x+d*side.x,y+d*side.y,x+d*side.x-s.v.x*1.78,y+d*side.y-s.v.y*1.78,d<0?'#ffdc66':'#6afce0')
 v.sprite('envelope'+(s.age%8<5?0:1),x-7,y-6,s.v.x<0)
 }else if(s.mat&&s.tool!==3&&s.tool!==6)v.sprite('charge-'+s.mat,x-6,y-6)
 else if(s.tool===0){
 const q=plus(s,vec(-5*unit.x,-5*unit.y))
 v.line(x-1,y-1,q.x-1,q.y-1,dark,4)
 v.line(x,y,q.x,q.y,c,2);v.line(q.x-unit.y*2,q.y+unit.x*2,q.x+unit.y*2,q.y-unit.x*2,pale)
 v.rect(x,y,2,2,pale)
 if(s.pierce)v.line(x,y,x-unit.x*17,y-unit.y*17,mint,2)
 }else if(s.tool===1){
 const slant=unit.x>=0?-1:1
 v.rect(x-3,y-3,7,7,dark);v.rect(x-2,y-2,5,5,s.echo?mint:'#fff1bc')
 v.rect(x-1,y-1,3,1,'#563547');v.rect(x-1,y+1,2,1,'#986047')
 v.rect(x+slant*3,y-2,1,4,mint)
 }else if(s.tool===3){
 v.diamond(x,y,3,dark);v.diamond(x,y,2,c);v.rect(x-1,y-1,2,1,pale)
 }else if(s.tool===4){
 v.oval(x,y,5,4,dark);v.oval(x,y,4,3,s.chain?mint:c);v.diamond(x,y,2,'#784036');v.line(x-1,y,x+1,y,pale)
 }else{
 v.oval(x,y,3,3,dark);v.oval(x,y,2,2,c)
 v.rect(x-1,y-1,2,2,pale)
 }
 if(s.tool===5){
 const spin=along(s.age*.44,4)
 v.line(s.x-spin.x,s.y-spin.y,s.x+spin.x,s.y+spin.y,dark,3)
 v.line(s.x-spin.x,s.y-spin.y,s.x+spin.x,s.y+spin.y,s.returning?mint:gold,2)
 v.rect(s.x,s.y,2,2,pale)
 }
 if(s.bee){
 if(s.orbit!==undefined){v.line(s.x,s.y,s.x-s.v.x*3,s.y-s.v.y*3,mint,1);v.ring(s.x,s.y,5,'#aafabdb5')}
 v.rect(s.x-2,s.y,1,2,dark);v.rect(s.x+1,s.y,1,2,dark)
 const dy=s.age%6<3?-3:-1
 v.rect(s.x-3,s.y+dy,2,2,'#d2ffef');v.rect(s.x+1,s.y+dy,2,2,'#d2ffef')
 }
 if(s.tool===2){v.rect(s.x-1,s.y-5,3,2,'#78d467');v.rect(s.x-2,s.y-1,5,4,'#ed7822')}
 }
 for(const d of g.delays){
 const r=d.left/d.total,u=1-r
 if(d.kind==='lob'){
 const x=d.x*u+d.origin.x*r,y=d.y*u+d.origin.y*r-37*4*r*u
 v.oval(x,y,6,5,dark);v.oval(x,y,5,4,'#ff5584');v.oval(x,y-1,4,3,'#ffda8d');v.rect(x-2,y-3,3,2,pale)
 }else if(d.kind==='cider'){v.diamond(d.x,d.y,5,dark);v.oval(d.x,d.y,4,3,gold);v.ring(d.x,d.y,8,mint,1,u)}
 else if(d.kind==='barbs'){
 if(d.left>8)continue
 v.diamond(d.x,65,4,dark);v.diamond(d.x,65,3,danger);v.rect(d.x,65,1,6,pale)
 }else if(d.kind==='seal'||d.kind==='wind'||d.kind==='sickle'){
 v.ring(d.x,d.y,12+7*r,'#5a1633',2);v.ring(d.x,d.y,12+7*r,'#ff627a',1,u)
 }else{
 const c=d.owner==='nell'?mint:danger
 v.ring(d.x,d.y,7,dark);v.ring(d.x,d.y,6,c,1,u)
 const t=along(d.angle,10)
 v.line(d.x,d.y,d.x+t.x,d.y+t.y,c,2)
 }
 }
 for(let s of g.shots)if(s.owner!=='nell'){
 if(s.registered){
 v.oval(s.x+1,s.y+6,6,2,'#40132966')
 v.sprite('registered'+Math.floor(s.age/3)%4,s.x-8,s.y-6)
 }else projectile(v,s.x,s.y,s.mat||'ink')
 }
}
export function board(v:Pixel,x:number,y:number){
 for(let s of [-1,1]){
 v.line(x-11,y-6*s,x+9,y+6*s,dark,4)
 v.line(x-11,y-6*s,x+9,y+6*s,'#bb6936',3)
 v.line(x-11,y-6*s,x+9,y+6*s,'#ffce77',1)
 for(let i of [-1,1])v.rect(x+8*i,y+1+i*s*5,2,2,dark)
 }
}
export function actors(g:Game,v:Pixel,t:number,drawFx:()=>void,motion=true){
 const p=g.p
 if(g.lesson){
 const l=g.lesson
 lessonMat(v,g,t,motion,()=>{
 v.shadow(l.duck,16)
 gauge(v,l.duck,t,l.result==='sent'?1:l.live?Math.min(.86,l.clock/143):p.tagged?.74:.14,motion)
 v.shadow(p,8)
 hare(v,p,t,p.dash?p.dashAngle:0,p.coat,p.item,p,true)
 drawFx()
 bullets(g,v)
 })
 return
 }
 const layers:{y:number,draw:()=>void}[]=[]
 if(has(g,'poise')&&p.focus){
 for(let s of [-1,1]){
 const d=16-p.focus*.23
 v.line(p.x+s*d,p.y+6,p.x+s*(d+3),p.y+9,dark,2)
 v.line(p.x+s*d,p.y+6,p.x+s*(d+3),p.y+9,p.focus>=20?gold:mint)
 }
 }
 function add(a:Point,w:number,draw:()=>void,y=a.y){
 v.shadow(a,w)
 layers.push({y,draw})
 }
 if(g.room.place==='post')for(const nest of g.nests){
 const live=nest.latched
 const phase=live?nest.count/150:1
 const col=nest.real?mint:danger
 const r=live?15:13
 v.oval(nest.x,nest.y+5,11,4,'#18172b99')
 v.ring(nest.x,nest.y,r+1,dark,2)
 v.ring(nest.x,nest.y,r,col,1,phase)
 if(live){
 const hop=nest.count>135?((nest.count-135)/15)**2*26:nest.count<38&&nest.count%6<3?2:0
 v.sprite(nest.real?'guest':'brood',nest.x-9,nest.y-15-hop)
 if(!nest.real&&nest.count<38)v.light(nest.x,nest.y,21,'#ff34624f')
 }else{
 v.diamond(nest.x,nest.y,4,dark);v.diamond(nest.x,nest.y,3,col)
 }
 if(nest.real){
 v.line(nest.x-4,nest.y-19,nest.x,nest.y-16,dark,3);v.line(nest.x,nest.y-16,nest.x+4,nest.y-19,dark,3)
 v.line(nest.x-4,nest.y-19,nest.x,nest.y-16,mint,2);v.line(nest.x,nest.y-16,nest.x+4,nest.y-19,mint,2)
 }
 }
 const old=g.stage!=='home'
 for(const id of old?g.room.old?.tenants||[]:g.book.saved){
 const s=tenants[id].place
 const at=vec(s.x,s.y-13)
 add(at,18,()=>v.alpha(old?.77:1,()=>v.sprite(id+'-place'+Number(old),s.x-32,s.y-44)))
 }
 for(const f of g.apples){
 const t=Math.min(1,f.age/32)
 const x=f.branch.x*(1-t)+f.x*t
 const y=(f.branch.y-29)*(1-t)+f.y*t-27*t*(1-t)*4
 v.alpha(f.age>=330&&f.age%12<6?.52:1,()=>{
 v.oval(f.x,f.y,7,3,'#431b3360')
 v.light(f.x,f.y,16,'#cff45150')
 v.ring(f.x,f.y,10,mint,1,1-f.age/375)
 v.sprite('windfall',x-6,y-8)
 })
 }
 if(hasRace(g)&&(g.stage==='fight'||g.stage==='duel'))for(const y of [122,199]){
 const surge=g.enemies.some(e=>e.attack==='surge'&&e.wind>0)
 v.alpha(g.millCD&&!surge?.35:.93,()=>{
 for(let side of [-1,1]){
 const x=TRENCH+bankReach*side
 v.line(x,y-5,x,y+5,dark,3)
 v.line(x,y-4,x,y+4,mint)
 for(const d of [-1,1]){
 v.line(x,y+5*d,x-3*side,y+5*d,mint)
 v.line(x-8*side,y+3*d,x-11*side,y,surge&&t%16<8?pale:mint)
 }
 }
 v.diamond(TRENCH,y,6,dark);v.diamond(TRENCH,y,5,mint)
 for(let k=-1;k<2;k++)v.rect(TRENCH+k*2,y-2,1,5,dark)
 })
 }
 if(g.room.index===3&&g.stage==='clear'&&g.partner){
 const x=nightDoor.x,y=nightDoor.y
 v.oval(x,y,20,10,'#19162b')
 for(let j=-3;j<3;j++){
 v.rect(x-12+j,y+2*j,25,2,j<1?'#744035':'#b57643')
 v.rect(x-10+j,y+2*j,20,1,j<1?'#a86a48':'#efb655')
 }
 v.sprite('skeleton',x-4,y-15)
 const q=vec(x+18,y+2),old=g.partner
 add(q,11,()=>hare(v,q,t,aim(q,p),old.coat,old.tool))
 }
 if(g.night){
 const n=g.night
 const old=n.other
 if(g.stage==='clear'){
 const q=vec(280,119)
 add(q,10,()=>hare(v,q,t,Math.PI,old.coat,old.tool))
 add(chest,10,()=>v.sprite('singer',219,100))
 }else if(n.hand&&n.open){
 const h=n.hand
 const target=g.enemies[0]
 v.ring(h.x,h.y,16,mint,1,n.open/EXPOSURE)
 add(h,9,()=>v.alpha(dist(h,p)<31?.24:.85,()=>hare(v,h,t,target?aim(h,target):0,old.coat,old.tool)))
 }else if(!n.sleep&&!n.settled){
 const [a,b]=doorAt(n)
 const hit=onGrip(n,p)
 const active=n.hand||n.pause===0
 const tint=active?mint:'#ad9cb3'
 v.line(a.x,a.y,b.x,b.y,dark,3)
 v.line(a.x,a.y,b.x,b.y,tint,1,3,3)
 if(active){
 const d=(t%39)/39
 const from=n.hand||(hit===1?b:a),to=n.to||(hit===1?a:b)
 v.diamond(from.x+(to.x-from.x)*d,from.y+(to.y-from.y)*d,2,pale)
 }
 for(const [i,mark]of [a,b].entries()){
 const x=mark.x,y=mark.y
 v.oval(x,y,grip,grip,'#15172b8c')
 v.ring(x,y,grip,dark,2)
 v.ring(x,y,grip,tint,1,n.pause?Math.max(0,1-n.pause/138):1)
 v.alpha(dist(mark,p)<21?.32:active?.98:.44,()=>v.sprite('skeleton',x-8,y-11,i===1))
 if(i===hit||n.hand&&dist(n.hand,mark)<1){
 v.light(x,y,25,'#6bffb450')
 const q=vec(x,y-3)
 add(q,10,()=>v.alpha(n.hand?.76:.28,()=>hare(v,q,t,aim(mark,p),old.coat,old.tool)))
 }
 }
 }
 }
 if(g.stage==='home'){
 if(g.book.ida)add(husk,9,()=>v.sprite('singer',husk.x-11,husk.y-18+Math.floor(Math.sin(t/10)*1.4)))
 add(LEVER,8,()=>v.sprite(g.room.wet?'wet':'dry',LEVER.x-32,LEVER.y-37))
 add(neighbor,9,()=>local(v,neighbor,'vale',t))
 if(g.book.guest){
 const home=vec(96,81)
 add(home,11,()=>v.sprite('cuckoo'+[0,1,0,2][Math.floor(t/20)%4],home.x-32,home.y-44))
 }
 for(let id of g.book.saved){
 let s=tenants[id].place
 for(let dx of [-11,10]){let f=vec(s.x+dx,s.y+(dx>0?3:0))
 add(f,8,()=>local(v,f,id,t+dx+15,dx>0))}
 }
 }
 if(g.screen){
 const s=g.screen,u=s.n,rot=vec(-u.y,u.x)
 const c1=plus(s,vec(rot.x*23,rot.y*23)),c2=plus(s,vec(-rot.x*23,-rot.y*23))
 v.alpha(s.ticks<42&&s.ticks%8<4?.53:1,()=>{
 v.line(c1.x-3,c1.y-3,c2.x-3,c2.y-3,'#2b1727',7)
 v.line(c1.x-2,c1.y-2,c2.x-2,c2.y-2,'#9d4c29',5)
 v.line(c1.x-2,c1.y-2,c2.x-2,c2.y-2,'#e48e3b',3)
 v.line(c1.x-2,c1.y-2,c2.x-2,c2.y-2,'#ffcf68',1)
 for(let i=0;i<s.pips;i++){const b=(i-(s.pips-1)/2)*5;v.diamond(s.x+b*rot.x,s.y+b*rot.y,2,dark);v.diamond(s.x+b*rot.x,s.y+b*rot.y,1,mint)}
 })
 }
 if(g.room.old&&g.stage==='fight'&&g.time<205){
 let owner=g.room.old
 v.alpha(g.time<165?.95:(205-g.time)/40,()=>hare(v,{x:owner.boarded?124:104,y:67},t,.41,owner.coat,owner.tool))
 }
 if(!g.reveal&&g.stage==='clear'&&g.room.index<4){
 const n=[0,1,0,2][Math.floor(t/13)%4]
 for(let j of [-2,-1,0]){
 let p=vec(stall.x+j*16,stall.y+3+j*2)
 add(p,7,()=>v.sprite((j?'tiny':'crab')+n,p.x-22,p.y-19))
 }
 }
 if(g.stage==='home'){
 // Counterweight cable links the brass pin to the shop shutter below.
 v.line(269,44,305,44,'#553039',2)
 v.line(269,44,305,44,'#f4b951')
 v.line(305,44,305,72,'#704235',2)
 v.oval(305,44,4,4,dark);v.oval(305,44,3,3,gold);v.rect(304,43,2,2,dark)
 v.rect(301,g.year.boarded?48:62,9,8,dark);v.rect(303,g.year.boarded?48:62,5,7,'#bc682d')
 }
 if(g.year.boarded&&g.stage==='home'||g.room.index===1&&g.pinned>0){
 board(v,256,50)
 if(g.stage!=='home'){
 v.rect(239,67,34,4,dark);v.rect(240,68,32*g.pinned/240,2,gold)}
 }
 if(g.stage==='home'?g.year.boarded:g.room.old?.boarded&&g.stage!=='duel'&&g.stage!=='clear'){
 board(v,103,55);v.rect(100,50,6,7,'#ffebb3');v.rect(101,53,4,1,'#cc7537')
 }
 if(g.stage==='tenant'&&g.room.old){
 let old=g.room.old
 const waiting=old.boarded?vec(125,82):oldSpot
 add(waiting,9,()=>hare(v,waiting,t,aim(waiting,p),old.coat,old.tool))
 const set=old.charms||[];for(const [i,icon]of set.entries()){
 const x=waiting.x+15*(i-(set.length-1)/2)
 v.sprite('relic'+icon,x-8,waiting.y+15)
 }}
 if(!g.reveal&&g.stage==='clear'&&(!g.cache||g.room.index===4)){
 add(chest,9,()=>{v.sprite('box',chest.x-32,chest.y-43)
 v.rect(chest.x-1,chest.y-13,3,17,gold);v.rect(chest.x-8,chest.y-6,17,2,gold)
 v.light(chest.x,chest.y-4,21,'#ffab424c')})}
 for(let b of g.blocks){
 if(b.kind==='well')add(b,21,()=>{
 v.sprite('well',b.x-32,b.y-35)
 const home=g.stage==='home'
 if(home&&g.book.ward==='share'){
 for(const dx of [-10,9]){
 const x=b.x+dx
 v.rect(x-1,b.y-11,5,3,dark);v.rect(x,b.y-10,3,2,gold)
 v.rect(x+1,b.y-8,2,8,'#48acbd');v.rect(x+1,b.y-8+Math.floor((t+dx+40)/5)%7,1,2,mint)
 }
 }
 if(home&&g.isHard)board(v,b.x,b.y-15)
 for(let i=0;i<3;i++){
 const x=b.x-10+(i*8+Math.floor(t/7))%19
 v.rect(x,b.y+1+i,2,1,'#c2ffff94')
 }
 },b.y+4)
 else if(b.kind==='bed'||b.kind==='bank'||b.kind==='lock'||b.kind==='axle'||b.kind==='capstan'){
 const below=(q:Point)=>b.y>q.y&&b.y-q.y<48&&Math.abs(b.x-q.x)<30
 const fade=below(p)||g.enemies.some(below)
 const art=b.kind==='bed'?'bed'+(g.room.index===3?2:g.room.index):b.kind==='capstan'||b.kind==='axle'?b.kind+(Math.floor(t/7)%8):b.kind
 add(b,b.r+1,()=>v.alpha(fade?.45:1,()=>{
 v.sprite(art,b.x-27,b.y-31,b.kind==='bank'&&!!(b.x%2))
 if(b.kind==='lock')for(let j=0;j<3;j++)v.rect(b.x-9+j*8,b.y+2+(Math.floor(t/4)+j*3)%9,2,1,'#b8fff4')
 }))
 }
 else if(b.kind==='stock'){
 const behind=(q:Point)=>b.y>q.y-4&&b.y-q.y<46&&Math.abs(b.x-q.x)<29
 add(b,20,()=>v.alpha(behind(p)||g.enemies.some(behind)?.35:1,()=>v.sprite('apple-tree'+(b.x%2===0?0:1),b.x-28,b.y-37)))
 }
 else if(b.kind==='drum')add(b,12,()=>v.sprite('drum',b.x-18,b.y-20))
 else add(b,11,()=>v.sprite('box',b.x-32,b.y-38))
 }
 for(let e of g.enemies){
 if(e.meter){
 add(e,15,()=>{
 v.alpha(p.y<e.y&&dist(p,e)<33?.4:1,()=>gauge(v,e,t,g.practice.left||g.practice.rest?pressure(g,e):0,motion))
 })
 continue
 }
 telegraph(v,e,t);add(e,e.wait?0:e.r,()=>enemy(v,e,t,g,motion))
 if(e.kind==='hare'&&e.wind&&e.attack==='copy'){
 for(const glyph of testimony(g,e)){
 v.oval(glyph.x,glyph.y,9,9,'#31182ea6')
 v.ring(glyph.x,glyph.y,9,danger,1,1-e.wind/e.duration)
 v.sprite('relic'+glyph.icon,glyph.x-8,glyph.y-8)
 }}
 }
 for(const d of g.delays)if(d.kind==='lob')target(v,d,SPLASH,d.left/d.total)
 if(g.stage==='lost'&&g.outro){
 const u=(40-g.outro)/40
 const frozen={...p,dash:0,hurt:11,moving:false,x:p.x,y:p.y-Math.sin(u*Math.PI)*6}
 add(p,7,()=>v.alpha(1-1.8*u,()=>hare(v,frozen,t,p.angle,p.coat,p.item,frozen,true)),p.y+1)
 }else add(p,p.dash?6:8,()=>v.alpha(p.inv&&p.inv%7<3?.57:1,()=>hare(v,p,t,p.angle,p.coat,p.item,p)),p.y+1)
 layers.sort((a,b)=>a.y-b.y).forEach(a=>a.draw())
 // Keep the identity legible if a tall landmark covers a crossing.
 if(g.stage!=='lost'&&(g.blocks.some(b=>b.y>=p.y-4&&Math.abs(b.x-p.x)<b.r+4&&b.y-p.y<(b.kind==='well'?34:14))||g.enemies.some(e=>e.r>=14&&dist(e,p)<32&&e.y>=p.y))){
 v.alpha(.77,()=>hare(v,p,t,p.angle,p.coat,p.item,p))
 }
 drawFx()
 if(!p.inv&&!g.done&&p.dash<SAFE&&g.shots.some(s=>s.owner!=='nell'&&dist(p,s)<54)){
 v.oval(p.x,p.y,3,3,dark)
 v.oval(p.x,p.y,2,2,mint)
 v.rect(p.x-1,p.y-1,2,2,pale)
 }
 if(g.stage==='duel'){
 // The current Nell has a bright chevron at her feet even if both coats match.
 const x=p.x,y=p.y+10
 v.line(x-4,y,x,y+2,dark,2);v.line(x,y+2,x+4,y,dark,2)
 v.line(x-4,y,x,y+2,mint);v.line(x,y+2,x+4,y,mint)
 }
 bullets(g,v)
}
