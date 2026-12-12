import {sent} from './docket'
import type {Game} from './game'
import {deliver,discharge} from './charges'
import {missedStrip} from './practice'
import {light,activate,pairFor} from './tandem'
import {clearLine} from './sight'
import {has} from './fortune'
import {dist,aim,along,vec,nearest,plus,pos} from './math'
import {move,wetAt} from '../world/geometry'
import {tools} from './items'
import type {Hero,Pad,Delay} from './types'
import {bolt,blast,swarm} from './shots'
export const magazine=(p:Hero,i=p.item)=>tools[i].cap+(p.perks.includes(1)?2:0)
export const reloadTime=(p:Hero)=>Math.round(tools[p.item].reload*(p.perks.includes(4)?.67:1))
export const SAFE=9
export function windowFor(p:Hero){
 const n=reloadTime(p),center=Math.round(n*.38)
 return {first:center+4,last:center-4,total:n}
}
export const notch=(p:Hero)=>{
 const w=windowFor(p)
 return !p.spent&&p.reload>0&&p.reload<=w.first&&p.reload>=w.last
}
export function equip(g:Game,t:number,fill=true){
 const p=g.p
 if(!p.pocket.includes(t)){
 if(p.pocket.length===2)p.pocket[p.pocket.indexOf(p.item)]=t
 else p.pocket.push(t)
 }
 p.swapQueued=false;p.feedback=0;p.result=''
 p.item=t;p.reload=0;p.kick=0;p.snap=false;p.spent=false
 if(fill)p.load[t]=magazine(p)
 g.fx('choose',p)
}
function reload(g:Game){
 const p=g.p
 if(p.reload||p.load[p.item]===magazine(p))return
 p.spent=false;p.offered=false;p.reload=reloadTime(p);g.fx('reload',p)
 if(g.stage!=='home')g.stats.reloads++
 g.record('reload',p.item)
 if(g.shell===4){g.shots=g.shots.filter(s=>s.owner==='nell'||dist(s,p)>26);g.fx('burst',p,0,'stamp',26)}
}
function fire(g:Game){
 const p=g.p,t=p.item,w=tools[t],first=p.load[t]===magazine(p),a=p.angle
 p.cd=has(g,'flywheel')&&p.momentum>=22?Math.round(w.gap*.68):w.gap;p.kick=6;p.load[t]--;p.shoot=0
 const origin=plus(p,along(a,7)),m=p.stamp
 const last=!p.load[t],boost=(last&&has(g,'pea')?3:1)*(p.bonus&&has(g,'bobbin')?2:1)*(p.snap?1.5:1)*(has(g,'poise')&&p.focus>=20?1.8:1)
 const power=w.power*boost*(m?(p.perks.includes(3)?3.5:1.75):1)
 const echo=has(g,'amber')
 const rolling=p.momentum>=22
 const long=t===0&&rolling&&pairFor(g,0)&&(magazine(p)-p.load[t])%4===0
 if(rolling)light(g,'flywheel')
 if(first)light(g,'reed')
 if(last)light(g,'pea')
 if(p.bonus)light(g,'bobbin')
 if(p.focus>=20)light(g,'poise')
 if(long)activate(g,t,p)
 if(t===1&&echo)activate(g,t,p)
 if(p.nextEcho&&echo)light(g,'amber')
 g.fx('fire',origin,a,String(t),m||boost>1?2:1,m)
 if(m)g.stats.counters++
 if(m&&g.shell===2)g.delays.push({...pos(origin),left:30,total:30,kind:'echo',angle:a,owner:'nell',power:power*.9,origin:pos(origin)})
 const split=m==='feather'||g.shell===0&&last||first&&has(g,'reed')
 for(let i=0,n=t===3?split?7:5:t===6?split?5:3:split?3:1;i<n;i++){
 const b=a+(i-(n-1)*.5)*(t===3?.132:t===6?.7:.136)
 let shot=bolt(g,origin,b,w.speed*(m==='band'?1.25:1),'nell',m,power)
 shot.tool=t;shot.bounce=m==='band'?2:first&&p.perks.includes(5)?1:0
 sent(g,shot)
 if(long){shot.pierce=true;shot.bounce=Math.max(1,shot.bounce)}
 if(t===2&&last&&i===Math.floor(n/2)&&pairFor(g,t))shot.plant=true
 if(t===3)shot.life=30
 if(t===2)shot.life=42
 if(t===5)shot.life=105
 if(t===6){shot.life=88;shot.bee=true;shot.homing=.098}
 }
 if(t===1||echo&&p.nextEcho){
 g.delays.push({...pos(origin),left:60,total:60,kind:'echo',angle:a,owner:'nell',power,origin:pos(origin)})
 if(t===1&&echo)g.delays.push({...pos(origin),left:32,total:32,kind:'echo',angle:a,owner:'nell',power,origin:pos(origin)})
 }
 p.nextEcho=false;p.snap=false
 if(m)discharge(p)
 if(!p.load[t]){missedStrip(g);reload(g)}
}
export function queueDodge(p:Hero,input:Pad){
 const directional=Math.hypot(input.x,input.y)>.12
 const angle=directional?Math.atan2(input.y,input.x):input.aim?aim(p,input.aim):p.angle
 if(p.dash>=7){
 // Only an intentional second press on a different heading can turn
 // the final part of a jump. Its invulnerability clock never restarts.
 // A fresh aim can steer a second press just as it steers the first.
 // Passing underneath a stationary cursor must not flip the landing.
 const aimed=input.aim&&dist(input.aim,p)>7&&(!p.rollAim||dist(input.aim,p.rollAim)>3)
 if((directional||aimed)&&p.bend===undefined&&!p.cut&&Math.cos(angle-p.dashAngle)<.78)p.bend=angle
 return
 }
 p.buffer=6;p.bufferAngle=angle;p.rollAim=input.aim?pos(input.aim):undefined
}
export function queueFire(g:Game,input:Pad,angle=facing(g,input)){
 const p=g.p
 p.shoot=p.dash>0&&p.dash<=9?p.dash+1:6
 p.fireAngle=angle
}
// Resolve the aim once so a same-sample turn and plank use the same direction.
export function facing(g:Game,input:Pad){
 const p=g.p
 if(input.aim&&dist(p,input.aim)>1)return aim(p,input.aim)
 if(input.shoot){
 const active=g.enemies.filter(e=>e.wait<=0&&e.hp>0)
 const target=nearest(p,active.filter(e=>clearLine(p,e,g.blocks)))||nearest(p,active)
 if(target)return aim(p,target)
 }
 if(!input.aim&&!input.shoot&&p.shoot>1&&p.fireAngle!==undefined)return p.fireAngle
 if(!input.aim&&!input.shoot&&Math.hypot(input.x,input.y)>.09)return Math.atan2(input.y,input.x)
 return p.angle
}
export function player(g:Game,input:Pad,angle=facing(g,input)){
 const p=g.p
 for(const k of ['cd','kick','inv','hurt','dashCD','dash','buffer','shoot','bonus','swapCD','feedback']as const)if(p[k]>0)p[k]--
 if(input.shoot)queueFire(g,input,angle)
 if(input.dodge)queueDodge(p,input)
 p.angle=angle
 if(input.swap)p.swapQueued=true
 if(p.swapQueued&&p.pocket.length>1&&p.dash<=0){
 equip(g,p.pocket[(p.pocket.indexOf(p.item)+1)%p.pocket.length],false)
 g.say(tools[p.item].name,55)
 if(has(g,'clasp')&&!p.swapCD){
 const found=nearest(p,g.shots.filter(s=>s.owner!=='nell'&&s.mat&&s.life>0),58)
 if(found){
 found.life=0;const count=has(g,'silk')?3:2
 deliver(p,found.mat!,count);p.swapCD=60
 g.stats.stolen++;g.fx('steal',p,0,found.mat||'')
 light(g,'clasp')
 g.say('Magpie clasp · '+count+' charged shots',56)
 }
 }
 }
 // Count a window only once the player could actually act on it. A charge
 // that would open after the tap shuts never belongs on the receipt.
 if(p.reload&&!p.offered&&g.room.index===4&&g.stage==='boss'){
 const w=windowFor(p)
 if(p.reload<=w.first&&p.reload>=w.last){g.stats.bossReloads++;p.offered=true}
 }
 // The reload notch is a single optional timing input. A miss just finishes normally.
 if(input.reload&&p.reload&&!p.spent){
 p.feedback=28
 p.result=notch(p)?'gold':p.reload>windowFor(p).first?'early':'late'
 if(p.result==='gold'){
 if(g.stage!=='home')g.stats.snaps++
 else if(g.practice.left)g.practice.gold++
 if(g.room.index===4&&g.stage==='boss')g.stats.bossSnaps++
 p.reload=1;p.snap=true;g.fx('snap',p);g.record('snap')
 if(has(g,'wax')){
 const crown=p.item===6
 light(g,'wax')
 if(crown)activate(g,p.item,p)
 swarm(g,p,5,13,crown)
 }
 }
 p.spent=true
 }
 if(p.reload>0){
 p.reload--
 if(!p.reload){
 p.load[p.item]=magazine(p)
 if(!p.snap)g.fx('ready',p)
 }else if(!p.spent){
 // A pickup five ticks before gold, then the downbeat on the first visible frame.
 // Tied to the reel instead of a timer so a swap, refill or hit-stop stays in sync.
 const lead=p.reload-windowFor(p).first
 if(lead===5||lead===0)g.fx('beat',p,0,lead?'lift':'open')
 }
 }
 if(input.reload||!p.load[p.item])reload(g)
 const len=Math.hypot(input.x,input.y)
 p.moving=len>.09
 p.focus=p.moving||p.dash||p.buffer?0:Math.min(24,p.focus+1)
 p.momentum=p.moving?Math.min(40,p.momentum+1):Math.max(0,p.momentum-6)
 if(p.moving)p.travel=Math.atan2(input.y,input.x)
 if(p.buffer&&!p.dashCD){
 p.buffer=0;p.dash=24;p.dashCD=p.perks.includes(0)?31:39;p.dashAngle=p.bufferAngle??(p.moving?p.travel:p.angle);p.bufferAngle=undefined;p.bend=undefined;p.cut=false;p.registered=false;p.address=undefined;p.tagged=false;p.bonus=84;p.nextEcho=true;g.fx('jump',p,p.dashAngle);g.stats.dodges++
 }
 const before=pos(p)
 if(p.dash>0){
 if(p.bend!==undefined&&p.dash<=14&&!p.cut){
 p.cut=true;p.dashAngle=p.bend;p.bend=undefined
 g.fx('cut',p,p.dashAngle);g.record('cut',p.dash)
 }
 if(p.dash===6){p.address=undefined;g.fx('step',p,p.dashAngle,'land')}
 const d=p.dash>20?4.5:p.dash>12?3.6:p.dash>7?2.3:.75
 move(p,along(p.dashAngle,d),g.blocks,6)
 for(const a of g.delays)if(a.kind==='cider'&&dist(a,p)<17)a.left=1
 }else{
 if(p.moving){
 const localSpeed=len>1?1:len
 move(p,along(p.travel,(g.stage==='home'?2.08:1.87)*localSpeed),g.blocks)
 p.walk+=dist(before,p)
 if(Math.floor(p.walk/19)!==Math.floor((p.walk-dist(before,p))/19))g.fx(g.room.wet&&wetAt(p)?'splash':'step',p,p.travel)
 }else p.walk=0
 if(p.shoot&&p.cd===0&&p.reload===0&&p.load[p.item])fire(g)
 }
 if(p.dash&&g.room.wet&&wetAt(p)&&p.dash%3===0)g.fx('splash',p,p.dashAngle)
}
export function hurt(g:Game,angle:number,source:string){
 const p=g.p
 if(p.inv||p.dash>=SAFE||g.stage==='home'||g.done||g.stage==='clear')return
 p.hp--;p.inv=86;p.hurt=16;g.stats.hits++;g.fx('ouch',p,angle);g.freeze=3;g.lastHit=source
 // Clear a small personal space on impact so a single mistake is a single heart.
 g.shots.forEach(s=>{if(s.owner!=='nell'&&dist(s,p)<33)s.life=0})
 if(p.hp<=0)g.finish(false)
}
export function givePerk(p:Hero,i:number){
 if(!p.perks.includes(i)){
 p.perks.push(i)
 if(i===1)p.load=p.load.map(x=>x+2)
 if(i===2){p.max++;p.hp=Math.min(p.max,p.hp+2)}
 }
}
