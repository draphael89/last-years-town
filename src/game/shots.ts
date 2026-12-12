import {impact} from './impact'
import {sign} from './express'
import {landed} from './docket'
import {activate,pairFor,light} from './tandem'
import {magazine} from './player'
import {openDamage} from './summer'
import {deliver} from './charges'
import {testHit} from './practice'
import {SPLASH} from './patterns'
import {dust,plant} from './terrain'
import {has,earnTime,boost} from './fortune'
import {wetAt} from '../world/geometry'
import {footprint} from './carpentry'
import type {Game} from './game'
import {along,vec,pos,aim,dist,plus,TAU,nearest,clamp} from './math'
import type {Point} from './math'
import type {Material} from './items'
import type {Shot,Enemy,Delay} from './types'
import {hurt,SAFE} from './player'
export function bolt(g:Game,p:Point,a:number,speed:number,owner:Shot['owner'],mat:Material|null,damage=1){
 if(owner!=='nell'&&has(g,'clock'))speed*=.9
 const s:Shot={start:pos(p),travel:0,returning:false,homing:owner==='nell'&&has(g,'star')?.061:0,bee:false,...pos(p),id:g.serial++,age:0,v:along(a,speed),owner,mat,damage,life:405,r:owner==='nell'?2.5:3.2,bounce:0,echo:false,tool:0,hits:[],curve:0}
 g.shots.push(s);return s
}
export function swarm(g:Game,origin:Point,n=3,power=9,crown=false){
 const target=nearest(origin,g.enemies.filter(e=>e.hp>0&&!e.wait))
 const angle=target?aim(origin,target):g.p.angle
 for(let j=0;j<n;j++){
 const bee=bolt(g,origin,angle+(j-(n-1)/2)*.45,4.24,'nell',null,power)
 bee.homing=.16;bee.bee=true;bee.life=crown?140:80;bee.tool=7
 if(crown)bee.orbit=j*TAU/n
 }
 g.fx('tap',origin,0,'honey')
}
export function damage(g:Game,e:Enemy,n:number,a:number,m:Material|null,contact?:Point){
 if(e.hp<=0||e.wait>0||g.done)return
 if(e.meter){if(m==='ink')e.pin=16;testHit(g,e,n,a);return}
 if(e.kind==='cicada'){
 n=openDamage(g,e,n)
 if(n<=0)return
 }
 // Sum pellets within one simulation step, never once per paint.
 const total=n+(e.flash===4?e.impact?.force||0:0)
 e.impact={angle:a,force:total}
 e.flash=4;e.hp-=n
 if(e.hp<.00001)e.hp=0
 if(e.r<14)e.knock=along(a,m==='ink'?4:1.3)
 if(m==='ink')e.pin=e.r>14?16:52
 impact(g,e,contact||e,a,n,m||'')
 if(e.hp<=0){
 e.hp=0;g.fx('defeat',e,a,e.kind,e.r>13?2:1)
 g.freeze=Math.max(g.freeze,e.r>13?3:2)
 if((g.stage==='boss'||g.stage==='duel')&&!g.enemies.some(q=>q.hp>0))g.cancelVolley(e,'paid')
 g.stats.settled++
 if(g.shell===3&&g.p.dash&&++g.heals%2===0){g.p.hp=Math.min(g.p.max,g.p.hp+1);g.fx('heart',g.p)}
 if(e.kind!=='hare')g.cash+=e.r>13?5:1
 }
}
export function blast(g:Game,p:Point,n:number,rad=31,except?:number){
 if(has(g,'star'))rad*=1.5
 g.fx('burst',p,0,'stamp',rad)
 for(const e of g.enemies)if(e.id!==except&&dist(p,e)<e.r+rad)damage(g,e,n,aim(p,e),'ink')
}
function delayed(g:Game,d:Delay){
 if(d.kind==='echo'||d.kind==='enemyEcho'){
 const ours=d.owner==='nell',s=bolt(g,d,d.angle,ours?6:1.64,d.owner,ours?null:'ink',d.power)
 s.echo=true;s.tool=1;g.fx('tap',d,d.angle,'echo')
 }else if(d.kind==='lob'){
 g.fx('puff',d,0,'dough')
 if(dist(d,g.p)<SPLASH)hurt(g,aim(d,g.p),'The baker’s mixing bowl')
 for(let i=0;i<4;i++)bolt(g,d,i*TAU/4,1.18,d.owner,'dough')
 }else if(d.kind==='cider')blast(g,d,d.power,39)
 else if(d.kind==='barbs'){
 const barb=bolt(g,d,Math.PI/2,1.8*d.power,d.owner,'ink');barb.r=3
 }else{
 const spread=d.kind==='sickle',twist=d.kind==='wind'
 const n=spread?10:twist?18:26
 for(let i=0;i<n;i++){
 const dir=d.angle+(i-(n-1)*.5)*(spread?.2:TAU/n)
 const q=bolt(g,d,dir,(spread?1.54:1.3)*d.power,d.owner,spread||twist?'feather':'ink')
 q.curve=spread?(d.owner==='shrike'?.007:0):twist?(d.total===20?-.009:.009):0
 }
 g.fx('tap',d,d.angle,'stamp')
 }
}
function end(g:Game,s:Shot,hits?:number){
 s.life=0
 if(s.owner==='nell'){
 if(s.partner)return
 if(s.plant&&plant(g,s))activate(g,2,s)
 if(s.mat==='dough')blast(g,s,15,34,hits)
 if(s.tool===2){
 if(hits!==undefined)blast(g,s,18,31,hits)
 else g.delays.push({...pos(s),origin:pos(s),angle:0,kind:'cider',owner:'nell',left:60,total:60,power:26})
 }
 }
}
const cause={pangolin:'Pella’s registered letter',cicada:'Ida’s chorus',heron:'Hattie’s laundry',beaver:'The miller’s tail wave',dormouse:'A stolen apple pip',cuckoo:'A wrongly addressed egg',squirrel:'The postman’s rubber band',baker:'A splatter of dough',barnaby:'Barnaby’s claim',fisher:'A stray kingfisher quill',crow:'The crow patrol',shrike:'The shrike’s pins',hare:'Last year’s equipment'}
// Only the first real projectile crossed in this jink carries an address.
// The reply follows the original posting point. A moving sender can escape,
// and cover still matters. The stamp remains in the player's hand.
function reply(g:Game){
 const p=g.p
 if(!p.address||!p.cut||p.dash<7||g.done)return
 const heading=aim(p,p.address)
 p.address=undefined
 const mail=bolt(g,p,heading,7.6,'nell',null,24)
 mail.letter='sealed'
 mail.homing=0
 mail.life=73
 g.fx('reply',p,heading)
 g.stats.replies++
 g.record('reply',mail.id)
 // A single beat of emphasis. The dash clock and all hazards pause together.
 g.freeze=Math.max(g.freeze,1)
 if(g.stats.replies===1&&(!g.toastT||g.toast.startsWith('Steal and turn')))g.say('Return to sender · keep the stamp',92)
}
export function shots(g:Game){
 const p=g.p
 for(const d of g.delays)if(--d.left===0)delayed(g,d)
 g.delays=g.delays.filter(d=>d.left>0)
 for(const s of g.shots){
 if(s.life<=0||g.done)continue
 const player=s.owner==='nell'
 s.age++
 if(--s.life<=0){end(g,s);continue}
 if(s.orbit!==undefined){
 if(s.age<=60){
 const a=s.orbit+s.age*.082
 const next=plus(p,along(a,Math.min(23,s.age*4)))
 s.v=along(a+Math.PI/2,2)
 Object.assign(s,next)
 const block=g.shots.find(o=>o.owner!=='nell'&&o.life&&dist(o,s)<8)
 if(block){s.life=block.life=0;g.fx('crack',s,a,'bounce');light(g,'wax')}
 continue
 }
 const foe=nearest(s,g.enemies.filter(e=>!e.wait))
 s.v=along(foe?aim(s,foe):p.angle,4.24);s.orbit=undefined
 }
 if(player&&!s.partner&&s.tool===5&&s.age>=27&&!s.returning){s.returning=true;s.hits=[]}
 if(player&&s.returning){
 if(dist(s,p)<8){
 s.life=0;g.fx('tap',p,0,'return')
 if(p.dash&&pairFor(g,5)&&p.load[5]<magazine(p,5)){
 p.load[5]++
 if(p.item===5)p.reload=0
 activate(g,5,p)
 }
 continue}
 s.v=along(aim(s,p),6.7)
 }else if(s.homing>0&&s.age>3){
 const target=nearest(s,g.enemies.filter(e=>e.wait<=0&&!s.hits.includes(e.id)),s.bee?265:115)
 if(target){
 const a=Math.atan2(s.v.y,s.v.x),d=aim(s,target)-a,turn=clamp(Math.atan2(Math.sin(d),Math.cos(d)),-s.homing,s.homing)
 s.v=along(a+turn,Math.hypot(s.v.x,s.v.y))
 }}
 s.travel+=Math.hypot(s.v.x,s.v.y)
 if(s.curve)s.v=along(Math.atan2(s.v.y,s.v.x)+s.curve,Math.hypot(s.v.x,s.v.y))
 const count=player?Math.ceil(Math.hypot(s.v.x,s.v.y)/3):1
 for(let n=0;n<count&&s.life>0;n++){
 s.x+=s.v.x/count;s.y+=s.v.y/count
 const a=Math.atan2(s.v.y,s.v.x)
 if(s.x<28||s.x>484||s.y<65||s.y>258){
 if(s.tool===5&&!s.partner&&!s.returning){
 s.returning=true;s.hits=[];s.x=clamp(s.x,30,482);s.y=clamp(s.y,67,256);break}
 if(s.bounce>0){s.bounce--
 if(s.x<28||s.x>484)s.v.x=-s.v.x
 if(s.y<65||s.y>258)s.v.y=-s.v.y
 g.fx('crack',s,a,'bounce')
 }else{if(player){g.fx('crack',s,a,'wall');g.mark(s)}end(g,s)}
 break}
 if(!player&&s.mat==='ink'&&g.room.wet&&wetAt(s)){
 s.life=0;g.fx('splash',s,a);g.record('washed',s.id);break
 }
 if(player&&s.tool===3&&g.screen&&!g.rafters&&pairFor(g,3)&&footprint(s,g.screen)){
 swarm(g,s,3,10);g.rafters=12;activate(g,3,s)
 }
 if(!player&&g.screen&&footprint(s,g.screen)){
 g.fx('crack',s,a,'wood');s.life=0
 if(has(g,'wattle')){swarm(g,s,3,13);light(g,'wattle')}
 if(--g.screen.pips<=0){g.fx('burst',g.screen,0,'box',12);g.screen=null}
 break
 }
 if(!player&&dist(s,p)<s.r+4.2){
 if(p.dash>=SAFE){
 if(s.registered)p.registered=true
 if(!p.tagged&&s.mat){
 p.tagged=true
 p.address=dist(s.start,p)>9?pos(s.start):plus(p,along(a+Math.PI,96))
 light(g,'silk')
 earnTime(g)
 if(!g.pinned)g.pinUsed=false
 if(g.shell===1&&g.screen){g.screen.pips=6;g.screen.ticks=225}
 deliver(p,s.mat,has(g,'silk')?3:1);g.fx('steal',p,p.dashAngle,s.mat,2);g.stats.stolen++
 if(g.stats.stolen===1&&!g.stats.replies&&!g.toastT&&!p.cut)g.say('Steal and turn in one dodge to send a reply',128)
 }
 s.life=0
 }else if(!p.inv){hurt(g,a,cause[s.owner as keyof typeof cause]);s.life=0}
 }
 if(!s.life)break
 const obstacle=g.blocks.find(b=>b.hp>0&&dist(s,b)<b.r+s.r*.5)
 if(obstacle&&!(s.tool===5&&s.returning)){
 if(obstacle.hp!==Infinity){
 obstacle.hp-=player?s.damage:6
 if(obstacle.hp<=0){if(obstacle.kind==='drum')dust(g,obstacle);else g.fx('burst',obstacle,a,'box',16)}}
 if(s.tool===5){s.returning=true;s.hits=[];g.fx('tap',s,0,'thread')}
 else if(s.bounce>0){
 const normal=aim(obstacle,s),theta=2*normal+Math.PI-a
 s.bounce--;s.v=along(theta,Math.hypot(s.v.x,s.v.y))
 Object.assign(s,plus(obstacle,along(normal,obstacle.r+s.r+1)))
 }else{if(player)g.fx('crack',s,a,'stone');end(g,s)}
 break}
 if(!player)continue
 if(s.letter==='sealed'){
 const intercept=g.shots.find(o=>o.owner!=='nell'&&o.life>0&&dist(o,s)<o.r+4)
 if(intercept){
 intercept.life=0;s.letter='opened';g.fx('crack',s,a,'bounce');g.record('intercept',intercept.id)
 }
 }
 for(const e of g.enemies){
 if(e.wait||e.hp<=0||s.hits.includes(e.id)||dist(e,s)>e.r+s.r)continue
 if(e.kind==='cicada'&&!g.night?.open){
 damage(g,e,0,a,null)
 s.life=0
 break
 }
 if(s.letter){
 damage(g,e,s.damage,a,null,s)
 end(g,s,e.id)
 break
 }
 e.strikes++
 const close=dist(p,e)
 if(e.kind==='shrike'&&!e.meter)landed(g,s,close)
 if(close<=74)light(g,'briar')
 if(s.travel>=95)light(g,'kite')
 if(e.pin>0)light(g,'shellac')
 if(s.homing&&s.tool!==7&&!s.bee)light(g,'star')
 const applied=s.partner?s.damage:boost(g,s,s.travel,close,e.pin>0)
 if(s.tool===4&&!s.chain&&e.pin&&pairFor(g,4)){
 const next=nearest(e,g.enemies.filter(q=>q!==e&&q.hp>0&&!q.wait&&!s.hits.includes(q.id)))
 if(next){
 const copy=bolt(g,e,aim(e,next),6.4,'nell','ink',13)
 copy.tool=4;copy.hits=[...s.hits,e.id];copy.chain=true
 activate(g,4,e)
 }
 }
 damage(g,e,applied,a,s.tool===4||has(g,'shellac')&&e.strikes%5===0?'ink':s.mat,s)
 if(e.hp>0&&has(g,'comb')&&e.strikes%6===0&&s.tool!==7){
 light(g,'comb');swarm(g,p)
 }
 s.hits.push(e.id)
 if(s.partner||!s.pierce&&s.tool!==4&&s.tool!==5){end(g,s,e.id);break}
 }
 }
 }
 reply(g)
 sign(g)
 g.shots=g.shots.filter(s=>s.life>0)
 g.enemies=g.enemies.filter(e=>e.hp>0)
 g.blocks=g.blocks.filter(b=>b.hp>0)
}
