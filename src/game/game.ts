import {docket} from './docket'
import {type Lesson,lessonTick,endLesson} from './lesson'
import {beginSummer,summerStep,type Night} from './summer'
import {practice,installMeter} from './practice'
import {brood,type Outside,type Nest} from './post'
import {terrain,routeTerrain,spill,type Fruit} from './terrain'
import {deal,drain,season,keepsakes} from './fortune'
import type {Screen} from './carpentry'
import type {Action,Dialog,Enemy,Fx,FxName,Pad,Room,Stage,Shot,Delay,Floor,Place} from './types'
import {hero} from './types'
import {dist,nearest,pos,vec,type Point} from './math'
import {archive,draft,fresh,type Book,type Resident} from './history'
import {walls,START,choosePlan,type Barrier,WELL} from '../world/geometry'
import {facing,magazine,player,queueDodge,queueFire} from './player'
import {shots} from './shots'
import {think} from './enemies'
import {interactions,progress,pin,begin} from './town'
import {tools,type Material} from './items'
const stats=()=>({dodges:0,hits:0,replies:0,stolen:0,settled:0,counters:0,rooms:0,snaps:0,reloads:0,bossSnaps:0,bossReloads:0})
export class Game{
 lesson:Lesson|null=null
 partner:ReturnType<typeof draft>|null=null
 night:Night|null=null
 book:Book
 year:ReturnType<typeof draft>
 save:(b:Book)=>void
 room!:Room
 p=hero()
 practice=practice()
 stage:Stage='home'
 stats=stats()
 docket=docket()
 blocks:Barrier[]=[]
 shots:Shot[]=[]
 enemies:Enemy[]=[]
 delays:Delay[]=[]
 fxQueue:Fx[]=[]
 tracks:Point[]=[]
 marks:Point[]=[]
 apples:Fruit[]=[]
 millCD=0
 shore=0
 dialog:Dialog|null=null
 serial=0
 tick=0
 time=0
 deferred={reload:false,pin:false,use:false,aim:null as Point|null}
 reveal=0
 freeze=0
 elapsed=0
 entered=0
 track=false
 events:{frame:number,at:number,kind:string,id:number,info:string}[]=[]
 screen:Screen|null=null
 stock:number[]=[]
 charms:number[]=[]
 spark=Array<number>(keepsakes.length).fill(0)
 flare=Array<number>(tools.length).fill(0)
 rafters=0
 outside:Outside|null=null
 visited=false
 nests:Nest[]=[]
 water=0
 waterMax=0
 refills=0
 topUp=0
 express=false
 redrawn=false
 shell=-1
 tea=false
 heals=0
 witness=false
 cash=0
 get capacity(){return magazine(this.p)}
 transition=0
 outro=0
 wave=0
 waveAt=0
 next=0
 pinned=0
 pinUsed=false
 pried=false
 staged=false
 cache=false
 branch=0
 gift=false
 lastHit=''
 ending=''
 banner=''
 bannerT=0
 toast=''
 toastT=0
 onChange=()=>{}
 get isHard(){return this.book.ward==='upstairs'&&this.book.wins>0}
 get done(){return this.stage==='lost'||this.stage==='won'}
 get actions(){return interactions(this)}
 get action(){const actions=this.actions.filter(a=>dist(a,this.p)<=a.reach);return nearest(this.p,actions.filter(a=>a.id!=='move'))||nearest(this.p,actions)}
 constructor(book=fresh(),save=(b:Book)=>{}){
 this.book=book;this.year=draft(book);this.save=save;this.home()
 }
 record(kind:string,id=0,info=''){if(this.track)this.events.push({frame:this.tick,at:this.time,kind,id,info})}
 say(s:string,n=126){this.toast=s;this.toastT=n}
 announce(s:string,n=104){this.banner=s;this.bannerT=n}
 fx(name:FxName,p:Point,angle=0,tone='',amount=1,material?:Material|null){this.fxQueue.push({name,...pos(p),angle,tone,amount,material})}
 // Close outstanding attacks in the simulation immediately. Their cancelled
 // impressions can keep moving on the page, never collecting a hit or a steal.
 cancelVolley(at:Point,how:'paid'|'fold'|'break'){
 const letters=[]
 for(const s of this.shots)if(s.owner!=='nell'&&s.life>0){
 letters.push(pos(s))
 s.life=0
 }
 this.fxQueue.push({...pos(at),name:'settle',tone:how,angle:0,letters,amount:letters.length})
 this.record('letters',letters.length,how)
 }
 mark(p:Point){this.marks.push(pos(p));if(this.marks.length>38)this.marks.shift()}
 show(d:Dialog){this.dialog=d;this.fx('speak',this.p,0,d.id);this.onChange()}
 choose(i:number){
 const opt=this.dialog?.choices[i]
 if(!opt)return
 this.reveal=0;this.dialog=null;this.fx('paper',this.p);opt.action();this.onChange()
 }
 cancel(){if(this.dialog?.cancel){this.reveal=0;this.dialog=null;this.onChange()}}
 home(){
 endLesson(this)
 this.outro=0;this.p=hero();this.year=draft(this.book);this.p.coat=this.year.coat
 this.stats=stats();this.cash=0;this.visited=false;this.partner=null;this.outside=null;this.elapsed=0;this.lastHit='';this.ending='';this.branch=0;this.gift=false;this.shell=-1;this.heals=0;this.witness=false
 const deck=deal(this.year.plan.seed)
 this.stock=deck.shell;this.charms=[deck.charms[0]]
 this.water=this.waterMax=this.refills=0
 this.year.wet=season(this)===0
 this.room={index:0,name:'Plum Street',place:'spring',old:null,wet:this.year.wet,boarded:false,seed:this.year.plan.seed}
 this.stage='home';this.clearRoom()
 this.blocks=walls(this.year.plan);this.blocks.forEach(b=>b.hp=Infinity)
 this.p.pocket=[0,deck.satchel[0]]
 if(this.book.ward==='share')this.p.hp=this.p.max=7
 installMeter(this)
 this.fx('spring',this.p);this.p.angle=.36
 }
 clearRoom(){
 this.deferred={reload:false,pin:false,use:false,aim:null}
 this.docket=docket()
 this.spark.fill(0);this.flare.fill(0);this.rafters=0
 this.reveal=0;this.dialog=null;this.night=null;this.screen=null;this.tea=false;this.express=false;this.redrawn=false;this.time=0;this.topUp=0;this.freeze=0;this.waveAt=0;this.wave=0;this.next=0;this.tracks=[];this.marks=[];this.millCD=0;this.shore=0;this.apples=[];this.nests=[];this.pinned=0;this.pinUsed=false;this.pried=false;this.staged=false;this.cache=false
 this.shots=[];this.delays=[];this.enemies=[]
 this.entered++;this.transition=16;this.bannerT=this.toastT=0
 Object.assign(this.p,START,{walk:0,moving:false,travel:-Math.PI/2,dash:0,dashCD:0,bend:undefined,rollAim:undefined,cut:false,registered:false,tagged:false,address:undefined,bufferAngle:undefined,fireAngle:undefined,reload:0,angle:-Math.PI/2,cd:0,inv:0,kick:0,hurt:0,buffer:0,shoot:0,bonus:0,nextEcho:false,momentum:0,focus:0,snap:false,spent:false,swapCD:0,swapQueued:false,feedback:0,result:''})
 this.p.load=this.p.load.map((_,i)=>magazine(this.p,i))
 this.onChange()
 }
 enter(index:Exclude<Floor,0>,place:Exclude<Place,'post'|'spring'>){
 endLesson(this)
 if(place==='summer'&&(!this.partner||index!==4))return
 if(index===2)this.branch=place==='mill'?1:0
 if(this.room.index===0)this.year.marks=this.marks.slice(-8)
 const old=index===1?this.book.history[0]||null:index===3?this.book.history[1]||null:null
 const plan=old?.plan||(index===1?this.year.plan:choosePlan((this.year.plan.seed^Math.imul(18677,index+this.branch*6))>>>0))
 this.room={index,place,old,seed:plan.seed,wet:place==='mill'||place==='works'&&!this.year.wet||index===1&&this.year.wet||index===3&&(!!old?.wet||!!this.branch),boarded:!!old?.boarded,
 name:{summer:'Seventeenth Summer',post:'Dead Letter Office',spring:'Plum Street',autumn:'Last Year’s Town',orchard:'The Cider Walk',mill:'The Millrace',rain:'Two Springs Down',works:'The First Tap'}[place]}
 this.stage='fight';this.year.floor=index
 this.clearRoom()
 this.blocks=index===2?routeTerrain(this.room.seed,place==='mill'):walls(plan,index!==4)
 if(index===3)spill(this)
 this.fx('drop',this.p)
 this.announce(this.room.name)
 if(place==='summer')beginSummer(this)
 else begin(this)
 this.record('enter',index,place)
 }
 rescue(id:Resident){
 if(!this.book.saved.includes(id)){
 this.book.saved.push(id)
 const t=({fen:2,pip:3,roan:4})[id]
 if(!this.book.unlocks.includes(t))this.book.unlocks.push(t)
 this.save(this.book);this.record('rescue',0,id);this.fx('heart',this.p)
 }
 }
 finish(won:boolean){
 if(this.done)return
 endLesson(this)
 this.year.ending=won?'won':'lost';this.year.tool=this.p.item
 this.year.spot=pos(this.p);this.year.marks=this.year.marks.concat(this.marks).slice(-16);this.year.floor=this.room.index
 this.year.coat=this.p.coat;this.year.charms=[...this.charms]
 this.year.dry=this.lastHit==='dry';this.year.stolen=this.stats.stolen;this.year.settled=this.stats.settled
 if(this.night)this.year.night={keys:this.night.spent,bills:this.night.bills,friend:this.night.other.number}
 else if(this.room.index===4&&(this.stage==='boss'||won)){
 const collector=this.enemies.find(e=>e.kind==='shrike')
 this.year.race={remaining:collector?Math.ceil(collector.hp/collector.max*100):0,snaps:this.stats.bossSnaps,reloads:this.stats.bossReloads,refills:this.refills}
 }
 this.book=archive(this.book,this.year);this.save(this.book)
 this.outro=won||this.lastHit?40:0
 this.stage=won?'won':'lost';this.dialog=null;this.toastT=this.bannerT=0
 this.record('spring',this.year.number,this.year.ending)
 this.fx(won?'victory':'defeat',this.p,0,'nell',2);this.onChange()
 }
 step(input:Pad){
 this.tick++
 if(this.done){if(this.outro>0)this.outro--;return}
 if(this.dialog){if(this.reveal)this.reveal--;return}
 if(this.transition||this.freeze){
 // Swallow stale input under the blackout, but preserve a tap once the
 // new room is legible. All buffered edges resolve on the first live tick.
 if(this.transition){if(--this.transition>=6)return}
 else this.freeze--
 if(input.dodge)queueDodge(this.p,input)
 if(input.shoot)queueFire(this,input)
 if(input.swap)this.p.swapQueued=true
 if(input.pin)this.deferred.aim=input.aim?pos(input.aim):null
 for(const key of ['pin','use','reload'] as const)this.deferred[key]||=input[key]
 return
 }
 if(this.deferred.use||this.deferred.reload||this.deferred.pin){
 input={...input,aim:input.aim||this.deferred.aim,use:input.use||this.deferred.use,pin:input.pin||this.deferred.pin,reload:input.reload||this.deferred.reload}
 this.deferred={reload:false,pin:false,use:false,aim:null}
 }
 if(this.lesson){lessonTick(this,this.lesson,input);return}
 this.time++
 if(this.screen&&--this.screen.ticks<=0){this.fx('pry',this.screen);this.screen=null}
 if(this.room.index>0)this.elapsed++
 if(this.topUp)this.topUp--
 for(const n of this.charms)if(this.spark[n])this.spark[n]--
 for(let i=0;i<this.flare.length;i++)if(this.flare[i])this.flare[i]--
 if(this.rafters)this.rafters--
 if(this.bannerT)this.bannerT--
 if(this.toastT)this.toastT--
 if(input.use&&this.p.dash>0&&this.p.dash<=6)this.deferred.use=true
 if(input.use&&!this.p.dash){
 const act=this.action
 if(act){act.act();return}
 }
 const before=this.night?pos(this.p):null
 this.p.angle=facing(this,input)
 if(input.pin)pin(this)
 player(this,input,this.p.angle)
 if(before)summerStep(this,before)
 if(this.done)return
 if(this.room.index===1&&this.room.wet){
 this.tracks.push(pos(this.p));if(this.tracks.length>87)this.tracks.shift()
 }
 terrain(this)
 think(this)
 if(this.nests.length)brood(this)
 shots(this)
 if(!this.done)drain(this)
 if(!this.done)progress(this)
 }
}
