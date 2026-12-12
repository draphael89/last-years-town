// A single trace through an unmodified game. The stage directions below supply controller
// inputs, wait on a state, or choose a visible letter. No position, health or deal changes.
import {turns} from './turns.ts'
import {along,plus} from '../src/game/math.ts'
import {choice,navigate,danger} from './pilot.ts'
import {notch} from '../src/game/player.ts'

export function* take(lab,branch,duet=false,reply=true){
 const {g,scene,hud,idle}=lab
 const press=(pad)=>scene.simulate({...idle(),...pad})
 const pause=function*(sec,title){
 for(let n=0;n<Math.round(sec*60);n++){
 if(!scene.title.open)press()
 else scene.title.time++
 yield title
 }
 }
 const walk=function*(id,label=id){
 for(let i=0;i<430;i++){
 const action=navigate(g,id)
 const ok=!g.p.dash&&!g.transition&&!g.freeze
 if(g.dialog)throw Error('unread letter '+id)
 press(action)
 yield label
 if(action.use&&ok)return
 }
 throw Error('unreachable '+id)
 }
 const fight=function*(label,first=false){
 let act=idle()
 for(let n=0;n<9400;n++){
 if(g.dialog||g.done||g.stage==='clear'||g.stage==='tenant')return
 if(n%7===0){
 act=g.night?turns(g):choice(g,first?0:2)
 if(!first&&!g.night){
 const egg=g.nests.find(a=>a.real)
 if(egg){
 const d=Math.hypot(egg.x-g.p.x,egg.y-g.p.y)
 if(d>12||egg.latched){
 act.x=egg.x-g.p.x;act.y=egg.y-g.p.y
 act.dodge=egg.latched&&d<54
 }
 }
 if(notch(g.p))act.reload=true
 act.pin=g.stage==='boss'&&!g.screen&&!g.pinUsed&&g.shots.some(s=>s.owner!=='nell'&&Math.hypot(s.x-g.p.x,s.y-g.p.y)<48)
 }
 }
 const p=g.p
 if(reply&&!first&&!g.night&&p.tagged&&!p.cut&&p.bend===undefined&&p.dash>=9&&p.dash<=15&&!g.freeze){
 const turn=[-1,1].map(d=>along(p.dashAngle+d*Math.PI/2))
 const loss=v=>danger(g,plus(p,{x:v.x*13,y:v.y*13}),10)
 const safe=turn.sort((a,b)=>loss(a)-loss(b))[0]
 if(loss(safe)<65)act={...act,...safe,dodge:true}
 }
 press(act);act.dodge=false;act.reload=false;act.pin=false
 yield label+(g.stage==='boss'&&g.room.place!=='post'?'Boss':'')
 }
 throw Error('combat timed out')
 }
 const select=function*(id,n,howLong=1.65,label=id){
 if(g.dialog?.id!==id)throw Error('expected '+id+' saw '+g.dialog?.id+' '+g.stage)
 yield* pause(howLong*.6,label)
 hud.selected=n;hud.highlight()
 yield* pause(howLong*.4,label)
 hud.activate(n)
 }
 const collect=function*(id){
 yield* walk('reward','to-'+id)
 const d=g.dialog
 const ret=d.choices.findIndex(c=>c.icon==='redirect')
 if(id!=='second'&&!d.choices[1].icon?.startsWith('relic')&&ret>=0){
 yield* select('cache',ret,1.72,'redraw-'+id)
 }
 yield* select('cache',1,1.8,'loot-'+id)
 }
 yield* pause(2.3,'title')
 scene.title.go()
 yield* pause(1.4,'home')
 press({pin:true,swap:true});yield 'board'
 yield* pause(1.1,'board')
 yield* walk('water')
 yield* pause(.64,'water')
 yield* walk('well')
 yield* fight('first',true)
 if(g.stage!=='lost')throw Error('first-year pilot survived')
 yield* pause(2.2,'lost')
 hud.activate(0)
 yield* pause(1.45,'return')
 yield* walk('well','secondWell')
 yield* fight('street')
 yield* walk('tenant','meet')
 yield* select('tenant',duet?1:0,2.7)
 if(!duet)yield* fight('duel')
 if(g.dialog?.id==='inherit')yield* select('inherit',0,2.25)
 if(g.dialog?.id==='rescue')yield* select('rescue',0,2.1,'fen')
 yield* pause(.58,'clear')
 yield* walk('shop')
 yield* select('market',0)
 yield* collect('first')
 if(branch){
 yield* walk('post')
 yield* select('post',0,2.4,'invitation')
 yield* fight('clerk')
 yield* select('post',0,2.6,'received')
 yield* pause(.65,'backToStreet')
 }
 yield* walk(branch?'mill':'orchard','route')
 yield* fight('routeFight')
 if(g.dialog?.id==='rescue')yield* select('rescue',0,1.6,'neighbor')
 yield* collect('second')
 yield* walk('down')
 yield* fight('rain')
 if(g.dialog?.id==='rescue')yield* select('rescue',0,1.6,'lastNeighbor')
 yield* collect('third')
 hud.toggleBag();yield* pause(2.1,'pocket');hud.toggleBag()
 yield* walk(duet?'summer':'works')
 if(duet)yield* select('summer',0,2.7,'invitation17')
 yield* fight(duet?'ida':'pump')
 if(g.stage!=='clear')throw Error('no charter, '+g.lastHit+' '+g.p.hp+' '+g.water)
 yield* walk('charter')
 yield* select(duet?'duet':'end',0,2.1)
 yield* pause(2.86,'charterSigned')
 hud.activate(0)
 yield* pause(3.5,'thirdSpring')
}

export function start(trace,branch,duet=false,reply=true){
 const lab=window.lab
 const {g,hud,score,scene}=lab
 scene.manual=true
 const generator=take(lab,branch,duet,reply)
 let frame=0
 const log={parts:{},events:[]}
 const animations=new WeakMap()
 let last=[],done=false
 function advance(paint){
 if(done)return
 lab.audioTime=frame/60
 const next=generator.next()
 if(next.done){done=true;return}
 if(paint){
 if(scene.title.open){scene.title.draw();score.update(g,false)}
 else scene.draw()
 }else{
 if(!scene.title.open)hud.draw()
 scene.flush();score.update(g,hud.paused||!!g.dialog)
 }
 if(paint||g.dialog||g.done||hud.paused)for(const a of document.getAnimations()){
 if(!animations.has(a)){
 a.pause();animations.set(a,frame)
 }
 a.currentTime=(frame-animations.get(a))*1000/60
 }
 const title=next.value
 const details=log.parts[title]??={start:frame,end:0,peak:0,hits:0,steals:0}
 details.end=frame;details.peak=Math.max(details.peak,g.shots.filter(s=>s.owner!=='nell').length)
 if(g.stats.replies!==last[3]||g.p.hp!==last[0]||g.stats.stolen!==last[1]||g.events.length!==last[2]&&['return egg','boss','turn','apple','mill'].includes(g.events.at(-1)?.kind)){
 const type=g.events.at(-1)?.kind
 log.events.push({title,frame,hp:g.p.hp,stolen:g.stats.stolen,replies:g.stats.replies,type})
 if(g.stats.stolen!==last[1])details.steals++
 if(g.stats.replies!==last[3]||g.p.hp!==last[0])details.hits++
 }
 last=[g.p.hp,g.stats.stolen,g.events.length,g.stats.replies]
 frame++
 }
 lab.log=log
 lab.advance=advance
 lab.goTo=async at=>{
 while(frame<at&&!done)advance(false)
 if(!done)advance(true)
 await new Promise(resolve=>scene.game.events.once('postrender',resolve))
 return frame
 }
 lab.finish=()=>{while(!done&&frame<18000)advance(false);return {frame,year:g.book.year,ida:g.book.ida,chronicle:g.book.history.map(h=>({tool:h.tool,s:h.ending,night:h.night})),tank:g.water,log}}
}
