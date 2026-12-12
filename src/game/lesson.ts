import type {Game} from './game'
import {idle,hero,type Pad,type Enemy} from './types'
import {START} from '../world/geometry'
import {vec,dist} from './math'
import {player,queueDodge} from './player'
import {bolt,shots} from './shots'
import {practice} from './practice'

// The slip borrows the same input, collision, turn, stamp and reply code as
// the street. Detach the entire attempt from the upstairs ledger.
const mark=vec(204,159),target=vec(303,159)
export const chalk={mark,target,x:-264,y:-146,scale:2}
function saveStreet(g:Game){
 const {p,blocks,enemies,practice,stats,shots,delays,serial,marks,time,charms,flare,spark}=g
 return {p,blocks,enemies,practice,stats,shots,delays,serial,marks,time,charms,flare,spark}
}
export type Lesson={
 street:ReturnType<typeof saveStreet>,duck:Enemy,
 live:boolean,started:boolean,paused:boolean,flight:boolean,
 result:''|'miss'|'caught'|'sent',wait:number,count:number,clock:number
}
function reset(g:Game,l:Lesson){
 l.started=l.paused=l.flight=false
 l.result='';l.wait=0;l.count++;l.clock=0
 g.p=Object.assign(hero(),mark,{coat:l.street.p.coat,item:l.street.p.item})
 g.practice=practice()
 g.stats={...l.street.stats,dodges:0,stolen:0,replies:0}
 g.shots=[];g.delays=[]
 l.duck.flash=0
 g.entered++
 if(!l.live){
 // Stop the first practice shot just before it reaches the takeoff mark.
 const s=bolt(g,target,Math.PI,1.52,'squirrel','band')
 s.x=mark.x+43
 }
}
export function startLesson(g:Game){
 if(g.stage!=='home'||g.lesson||g.dialog||g.done)return
 const meter=g.enemies.find(e=>e.meter)
 if(!meter)return
 const duck={...meter,...target,flash:0,pin:0}
 const street=saveStreet(g)
 const l:Lesson={street,duck,live:false,started:false,paused:false,flight:false,result:'',wait:0,clock:0,count:0}
 g.lesson=l
 g.blocks=[];g.marks=[];g.charms=[];g.enemies=[duck]
 g.flare=g.flare.map(()=>0);g.spark=g.spark.map(()=>0)
 g.bannerT=g.toastT=g.transition=g.freeze=0
 reset(g,l)
 g.fx('paper',g.p)
 g.record('lesson')
}
export function endLesson(g:Game){
 const l=g.lesson
 if(!l)return
 const complete=l.live&&l.result==='sent'
 Object.assign(g,l.street)
 g.lesson=null
 g.entered++
 g.freeze=0
 g.record('practice finished',+complete)
 g.fx('paper',g.p)
 if(complete)g.say('Delivered · turn before or after the catch',140)
}
function grade(g:Game,l:Lesson,result:Lesson['result']){
 l.result=result;l.wait=result==='sent'?(l.live?120:90):74
 g.record('practice result',l.count,result)
 if(result==='sent'){g.fx('bank',l.duck);g.fx('clear',l.duck)}
}
export function lessonTick(g:Game,l:Lesson,input:Pad){
 if(input.use){endLesson(g);return}
 const p=g.p
 if(l.wait){
 if(l.duck.flash)l.duck.flash--
 if(g.p.dash)player(g,idle())
 if(!--l.wait){
 if(l.result==='sent'){
 if(l.live){endLesson(g);return}
 l.live=true;l.count=0
 }
 reset(g,l)
 }
 return
 }
 // The first catch holds until a different direction is committed. It
 // does not extend the safe window in the second pass or in a real run.
 if(l.paused){
 if(!input.dodge)return
 queueDodge(p,input)
 if(p.bend===undefined)return
 l.paused=false
 }
 l.clock++
 if(l.live&&l.clock===35)g.fx('warning',l.duck,Math.PI,'band')
 if(l.live&&l.clock===58)bolt(g,target,Math.PI,1.52,'squirrel','band')
 const pad={...idle(),x:input.x,y:input.y,aim:input.aim,dodge:input.dodge}
 if(!l.started&&input.dodge)l.started=true
 if(!l.live&&!l.started)return
 if(l.started&&!l.flight)player(g,pad)
 if(l.started&&p.dash===0)l.flight=true
 shots(g)
 if(!l.live&&p.tagged&&p.address&&!p.cut&&p.bend===undefined)l.paused=true
 if(l.duck.flash){grade(g,l,'sent');return}
 const cork=g.shots.find(s=>s.owner!=='nell')
 if(!p.tagged&&(l.flight||cork&&cork.x<mark.x-17||l.clock>200&&l.live)){
 grade(g,l,'miss')
 }else if(p.tagged&&p.dash<7&&!g.stats.replies)grade(g,l,'caught')
 else if(l.flight&&!g.shots.length)grade(g,l,'miss')
}
export function lessonReady(g:Game){
 return g.stage==='home'&&!g.lesson&&!g.dialog&&!g.practice.left&&!g.practice.rest&&
 !g.p.dash&&!g.p.reload&&!g.p.cd&&g.time<615&&g.time>=15&&dist(g.p,START)<21
}
export function practiceCue(g:Game){
 const l=g.lesson
 if(!l||l.result||l.paused)return ''
 if(l.started)return 'turn'
 const cork=g.shots[0]
 if(!cork)return 'wait'
 const d=dist(g.p,cork)
 return !l.live||d<68?'jump':'wait'
}
