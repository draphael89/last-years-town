import {strike,rings} from './contact'
import {Ensemble} from './ensemble'
import {arrangement} from './tune'
import type {Prefs} from '../game/history'
import type {Game} from '../game/game'
import type {Fx} from '../game/types'
export class Score{
 ctx?:AudioContext
 master?:GainNode
 music?:GainNode
 noiseBuffer?:AudioBuffer
 band?:Ensemble
 reflections?:GainNode
 pan=0
 action?:GainNode
 paidAt=-1
 lastCrack=-1
 lastHit=-1
 lastHeavy=-1
 lastRelease=-1
 hold=0
 level=-1
 start=0
 beat=0
 key=''
 constructor(public prefs:Prefs){}
 unlock(){
 if(!this.prefs.sfx&&!this.prefs.music)return
 if(!this.ctx){
 this.attach(new AudioContext({latencyHint:'interactive'}))
 }
 if(this.ctx?.state==='suspended')void this.ctx.resume()
 }
 attach(c:AudioContext){
 this.ctx=c
 const bus=this.master=c.createGain(),m=this.music=c.createGain(),limiter=c.createDynamicsCompressor()
 limiter.threshold.value=-15;limiter.ratio.value=6;limiter.attack.value=.003;limiter.release.value=.09
 bus.gain.value=1;m.gain.value=.68;m.connect(bus);bus.connect(limiter);limiter.connect(c.destination)
 this.action=c.createGain()
 this.action.connect(bus)
 this.lastCrack=this.lastHit=this.lastHeavy=this.lastRelease=-1;this.hold=0
 const buf=this.noiseBuffer=c.createBuffer(1,c.sampleRate,c.sampleRate),v=buf.getChannelData(0)
 for(let i=0;i<v.length;i++)v[i]=Math.random()*2-1
 this.band=new Ensemble(c,m)
 const damp=c.createBiquadFilter(),room=this.reflections=c.createGain()
 damp.type='lowpass';damp.frequency.value=1750
 room.connect(damp)
 for(const [sec,level,position]of [[.046,.125,-.32],[.089,.075,.35],[.141,.051,-.2]]){
 const tap=c.createDelay(.2),echo=c.createGain(),pan=c.createStereoPanner()
 tap.delayTime.value=sec;echo.gain.value=level;pan.pan.value=position
 damp.connect(tap).connect(echo).connect(pan).connect(bus)
 }
 }
 voice(start:number,end:number,vol:number,span:number,kind:OscillatorType|'hiss',delay=0,music=false,background=false){
 const c=this.ctx;if(!c||!music&&!this.prefs.sfx)return
 const t=c.currentTime+delay,env=c.createGain()
 env.gain.setValueAtTime(.0001,t)
 env.gain.linearRampToValueAtTime(vol,t+(music?.012:.002))
 // Give action sounds a short body before release. A straight exponential
 // to silence loses the useful transients within the first few milliseconds.
 if(!music)env.gain.exponentialRampToValueAtTime(vol*(kind==='square'?.29:.49),t+span*.22)
 env.gain.exponentialRampToValueAtTime(.0001,t+span)
 if(music)env.connect(this.music!)
 else{const pan=c.createStereoPanner();pan.pan.value=this.pan;env.connect(pan).connect(background?this.action!:this.master!);pan.connect(this.reflections!)}
 if(kind==='hiss'){
 const node=c.createBufferSource(),filter=c.createBiquadFilter()
 node.buffer=this.noiseBuffer!;filter.type='bandpass';filter.frequency.setValueAtTime(start,t);filter.frequency.exponentialRampToValueAtTime(end,t+span)
 node.connect(filter);filter.connect(env);node.start(t,Math.random()*.4);node.stop(t+span)
 }else{
 const node=c.createOscillator();node.type=kind;node.frequency.setValueAtTime(start,t);node.frequency.exponentialRampToValueAtTime(end,t+span)
 node.connect(env);node.start(t);node.stop(t+span)}
 }
 event(f:Fx){
 if(!this.ctx||!this.prefs.sfx)return
 const now=this.ctx.currentTime
 const close=f.name==='fire'||f.name==='hit'||f.name==='step'||f.name==='crack'||f.name==='tap'||f.name==='splash'||f.name==='burst'||f.name==='water'
 const cue=f.name==='warning'||f.name==='beat'||f.name==='steal'||f.name==='reply'||f.name==='snap'||f.name==='ouch'
 if(cue&&this.action){
 // Leave space for the next actionable sound. Don't restart the envelope on
 // each overlapping voice. The tails still sound through the room sends.
 const hold=now+(f.name==='warning'?.145:f.name==='ouch'?.174:.071)
 if(hold>=this.hold||f.name==='ouch'){
 const level=this.action.gain
 level.cancelScheduledValues(now)
 level.setTargetAtTime(f.name==='ouch'?.35:f.name==='warning'?.52:.62,now,.006)
 this.hold=Math.max(hold,this.hold)
 level.setTargetAtTime(1,this.hold,.066)
 }
 }
 const play=(a:number,b:number,v=.12,d=.1,k:OscillatorType|'hiss'='triangle',t=0)=>this.voice(a,b,v,d,k,t,false,close)
 const trill=(pitches:number[],v=.1)=>pitches.forEach((a,i)=>play(a,a*.998,v,.33,'triangle',.064*i))
 this.pan=Math.max(-.62,Math.min(.62,(f.x-256)/335))
 const m=f.tone
 const signature=rings
 switch(f.name){
 case 'fire':strike(f,play);break
 case 'hit':{
 const thick=f.amount>1
 if(now-(thick?this.lastHeavy:this.lastHit)<.029)break
 if(thick)this.lastHeavy=now
 this.lastHit=now
 const tune=.94+Math.random()*.12
 play((thick?603:721)*tune,178,.126,.064)
 play(3300*tune,750,thick?.229:.149,.082,'hiss')
 play(153,thick?42:77,thick?.183:.103,thick?.181:.106,'sine')
 if(thick)play(912,525,.112,.064,'triangle',.022)
 if((f.contact?.hits||0)>=4){
 // A full hand of roof tiles buckles. A high edge follows the low snap.
 play(278,69,.142,.112,'triangle',.009)
 play(1530,2620,.115,.064,'hiss',.033)
 play(1240,1180,.057,.147,'sine',.044)
 }
 if(m)play(1320,1010,.071,.095,'sine',.01)
 break}
 case 'crack':
 if(now-this.lastCrack<.044)break
 this.lastCrack=now
 if(m==='wood'){play(366,140,.083,.066);play(760,340,.127,.106,'hiss')}
 else if(m==='bounce')play(1440,1830,.055,.096)
 else play(1740,960,.028,.064)
 break
 case 'step':if(m==='land'){play(162,71,.137,.107,'sine');play(686,241,.14,.131,'hiss')}else play(460,230,.052,.058,'hiss');break
 case 'cut':play(3700,610,.178,.095,'hiss');play(738,1110,.077,.085,'triangle',.018);play(123,46,.12,.115,'sine');break
 case 'jump':play(800,4300,.23,.16,'hiss');play(220,520,.09,.088);break
 case 'reply':
 play(3200,620,.29,.164,'hiss')
 play(190,64,.256,.178,'sine')
 play(988,1480,.158,.091,'triangle')
 play(1490,1980,.129,.111,'sine',.042)
 break
 case 'steal':{
 const pitch=signature[m as keyof typeof signature]||790
 trill([pitch*.5,pitch*.75,pitch],.13)
 break}
 case 'ouch':play(340,70,.19,.26,'sawtooth');play(770,110,.35,.29,'hiss');break
 case 'defeat':play(160,48,.31,.25);play(990,160,.34,.26,'hiss');if(m==='nell')trill([392,330,294,220],.22);else if(f.amount>1)trill([392,494,587,784],.152);else play(609,1104,.058,.102);break
 case 'settle':{
 if(f.amount){
 const pressure=Math.min(1,.36+f.amount/45)
 play(440,2800,.13*pressure,.21,'hiss')
 play(2700,540,.14*pressure,.32,'hiss',.125)
 }
 if(m==='paid'){
 this.paidAt=now
 play(210,39,.265,.186,'sine',.1)
 play(1270,240,.21,.13,'hiss',.1)
 play(422,334,.089,.095,'triangle',.17)
 play(1175,1173,.125,.435,'sine',.226)
 }
 break}
 case 'bank':
 if(m==='signed'){
 play(121,57,.175,.154,'sine',.125);play(730,190,.13,.08,'hiss',.118)
 for(const [i,hz] of [660,880,1109,1320].entries())play(hz,hz,.084,.245,'triangle',.14+i*.075)
 }else trill([659,989,1318],.052)
 break
 case 'beat':
 if(m==='lift'){play(735,742,.087,.077,'triangle');play(2200,2600,.081,.075,'hiss')}
 else {play(1108,1105,.107,.151,'triangle');play(2216,2210,.052,.077,'sine')}
 break
 case 'snap':trill([880,1760],.14);play(1610,680,.106,.092,'square');break
 case 'ready':play(1300,910,.075,.066,'square');play(3200,1800,.11,.055,'hiss',.026);break
 case 'reload':play(620,350,.065,.05,'square');play(2700,900,.15,.12,'hiss',.04);break
 case 'warning':
 if(m==='time'){play(535,370,.187,.27,'triangle');play(218,139,.192,.35);play(815,801,.107,.115,'sine',.115)}
 else if(m==='parcel'){
 for(let j=0;j<4;j++){play(1890,580,.075,.072,'hiss',j*.084);play(164+j*41,109+j*39,.067,.086,'triangle',j*.084)}
 play(370,550,.109,.216,'sine',.19);play(659,616,.095,.165,'triangle',.42)
 }
 else if(m==='chorus'||m==='parade'||m==='shiver'){
 const tone=m==='chorus'?465:m==='shiver'?740:554
 for(let j=0;j<3;j++){
 play(tone*.93,tone*(1+j*.24),.08,.125,'triangle',j*.143)
 play(4200,1800,.118,.125,'hiss',j*.143)
 }}
 else if(m==='linen'){play(360,720,.13,.28,'triangle');play(540,1080,.112,.28,'triangle',.22);play(420,2900,.12,.37,'hiss',.34)}
 else if(m==='tracks'){for(let j=0;j<3;j++){play(110+j*58,377+j*93,.115,.13,'sine',j*.14);play(580,290,.13,.089,'hiss',j*.14)}}
 else if(m==='rinse'){play(1250,320,.17,.54,'hiss');play(560,280,.08,.36)}
 else if(m==='scrump'){play(680,980,.095,.17,'sine');play(810,1200,.103,.2,'sine',.17);play(1010,1470,.1,.21,'sine',.37)}
 else if(m==='surge'){play(240,92,.14,.45);play(420,1090,.235,.45,'hiss',.19);play(170,110,.18,.25,'sine',.26)}
 else if(m==='brood'){play(633,610,.17,.18,'sine');play(487,459,.17,.2,'sine',.2)}
 else if(m==='hedge'){play(170,400,.15,.54,'sawtooth');trill([276,415,553],.125)}
 else if(m==='cart'||m==='dive'||m==='sweep')play(220,710,.133,.43,'triangle')
 else if(m==='stamp'||m==='wheel'||m==='pin')play(128,320,.14,.47,'sawtooth')
 else if(m==='lob')play(480,210,.124,.22)
 else play(420,870,.117,.24)
 break
 case 'release':
 if(m==='parcel'){play(1670,340,.143,.205,'hiss');play(314,121,.125,.128);play(880,836,.061,.23,'sine',.08);break}
 if(now-this.lastRelease<.037)break
 this.lastRelease=now
 play(825,255,.085,.097,'square');play(3100,900,.168,.139,'hiss');break
 case 'stomp':case 'burst':play(134,46,.36,.31);play(920,85,.38,.25,'hiss');break
 case 'choose':trill([659,880]);break
 case 'heart':case 'clear':if(now-this.paidAt>.22)trill([392,494,587,784]);break
 case 'victory':trill([262,330,392,523,659,784,1046],.16);break
 case 'tap':
 if(m==='honey'){play(520,712,.051,.054,'sawtooth');play(770,583,.057,.123,'sawtooth',.041)}
 else if(m==='echo'){play(492,657,.069,.153);play(3400,1120,.092,.106,'hiss')}
 else play(730,450,.087,.131)
 break
 case 'nail':play(197,130,.28,.104);play(1450,600,.22,.132,'hiss');break
 case 'pry':play(260,540,.083,.16,'sawtooth');play(630,70,.3,.3,'hiss');break
 case 'speak':
 if(m==='post'){play(548,517,.13,.135,'sine');play(421,408,.123,.166,'sine',.154)}
 else if(m==='tenant'||m==='inherit')trill([392,330,294],.092)
 else if(m==='market'){play(775,958,.103,.083);play(919,848,.092,.108,'triangle',.086);play(1055,931,.079,.103,'triangle',.18)}
 else if(m==='rescue'||m==='twins'){play(396,519,.081,.11);play(450,670,.076,.145,'triangle',.124)}
 else if(m==='cache')trill([330,494,659],.089)
 break
 case 'paper':play(4000,1400,.13,.122,'hiss');break
 case 'water':case 'splash':play(2600,920,.12,.168,'hiss');play(240,499,.067,.095);break
 case 'drop':play(410,90,.124,.48);break
 }
 }
 update(g:Game,paused:boolean){
 const c=this.ctx;if(!c||!this.music||c.state!=='running')return
 const home=g.room.index===0,pressure=g.stage==='boss'||g.stage==='duel'
 const key=g.room.place+(pressure?'-boss':'')
 const now=c.currentTime
 const level=this.prefs.music&&!g.done?(paused?.216:.76):0
 if(this.level!==level){this.level=level;this.music.gain.setTargetAtTime(level,now,.042)}
 if(!level||!this.band)return
 if(key!==this.key||this.start<now-.15){this.start=now+.033;this.beat=0;this.key=key}
 const pulse=60/(home?94:pressure?g.room.place==='post'?133:146:g.room.place==='rain'?119:124)/4
 while(this.start<now+.11){
 arrangement(g,this,this.band,this.start,pulse,this.beat)
 this.start+=pulse;this.beat++
 }
 }
}
