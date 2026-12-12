import type {Prefs} from '../game/history'
import type {Game} from '../game/game'
import type {Fx} from '../game/types'
export class Score{
 ctx?:AudioContext
 master?:GainNode
 music?:GainNode
 noiseBuffer?:AudioBuffer
 start=0
 beat=0
 key=''
 constructor(public prefs:Prefs){}
 unlock(){
 if(!this.ctx){
 const c=this.ctx=new AudioContext()
 const bus=this.master=c.createGain(),m=this.music=c.createGain(),limiter=c.createDynamicsCompressor()
 limiter.threshold.value=-15;limiter.ratio.value=6;limiter.attack.value=.003;limiter.release.value=.09
 bus.gain.value=.65;m.gain.value=.5;m.connect(bus);bus.connect(limiter);limiter.connect(c.destination)
 const buf=this.noiseBuffer=c.createBuffer(1,c.sampleRate,c.sampleRate),v=buf.getChannelData(0)
 for(let i=0;i<v.length;i++)v[i]=Math.random()*2-1
 }
 if(this.ctx.state==='suspended')void this.ctx.resume()
 }
 voice(start:number,end:number,vol:number,span:number,kind:OscillatorType|'hiss',delay=0,music=false){
 const c=this.ctx;if(!c||!music&&!this.prefs.sfx)return
 const t=c.currentTime+delay,env=c.createGain()
 env.gain.setValueAtTime(.0001,t)
 env.gain.linearRampToValueAtTime(vol,t+(music?.012:.002))
 env.gain.exponentialRampToValueAtTime(.0001,t+span)
 env.connect(music?this.music!:this.master!)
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
 const play=(a:number,b:number,v=.12,d=.1,k:OscillatorType|'hiss'='triangle',t=0)=>this.voice(a,b,v,d,k,t)
 const trill=(pitches:number[],v=.1)=>pitches.forEach((a,i)=>play(a,a*.998,v,.33,'triangle',.064*i))
 const m=f.tone
 switch(f.name){
 case 'fire':{
 const pitch=Number([218,376,138,106,172,514,282][+m]||410)*(1+Math.random()*.05)
 play(4900,610,.29,.085,'hiss');play(pitch,59,.34,.116);play(1800,860,.06,.035,'square',.009);play(280,74,.09,.12,'sine',.018)
 if(m==='5'){play(1220,620,.089,.21,'sine',.025);play(1620,740,.055,.24,'sine',.06)}
 if(m==='6'){play(480,212,.068,.18,'sawtooth');play(610,238,.062,.16,'sawtooth',.018)}
 if(m==='3'||m==='2')play(920,280,.35,.23,'hiss')
 if(m==='stamp'||m==='1')play(930,480,.1,.13,'sine')
 break}
 case 'hit':play(920,110,.17,.076);play(2500,1150,.11,.07,'hiss');break
 case 'crack':play(1440,990,.027,.065);break
 case 'step':play(460,230,.053,.058,'hiss');break
 case 'jump':play(800,4300,.23,.16,'hiss');play(220,520,.09,.088);break
 case 'steal':trill([790,1185,1580]);break
 case 'ouch':play(340,70,.19,.26,'sawtooth');play(770,110,.35,.29,'hiss');break
 case 'defeat':play(160,48,.31,.25);play(990,160,.34,.26,'hiss');if(m==='nell')trill([392,330,294,220],.22);else play(610,1140,.073,.11);break
 case 'snap':trill([880,1760],.14);play(1610,680,.106,.092,'square');break
 case 'ready':play(1300,910,.075,.066,'square');play(3200,1800,.11,.055,'hiss',.026);break
 case 'reload':play(620,350,.065,.05,'square');play(2700,900,.15,.12,'hiss',.04);break
 case 'warning':
 if(m==='time'){play(530,370,.17,.27,'triangle');play(218,139,.18,.35)}
 else if(m==='brood'){play(633,610,.17,.18,'sine');play(487,459,.17,.2,'sine',.2)}
 else if(m==='hedge'){play(170,400,.15,.54,'sawtooth');trill([276,415,553],.125)}
 else if(m==='cart'||m==='dive'||m==='sweep')play(220,710,.133,.43,'triangle')
 else if(m==='stamp'||m==='wheel'||m==='pin')play(128,320,.14,.47,'sawtooth')
 else if(m==='lob')play(480,210,.124,.22)
 else play(420,870,.098,.23)
 break
 case 'release':play(620,175,.14,.11,'square');play(3100,900,.14,.14,'hiss');break
 case 'stomp':case 'burst':play(134,46,.36,.31);play(920,85,.38,.25,'hiss');break
 case 'choose':trill([659,880]);break
 case 'heart':case 'clear':trill([392,494,587,784]);break
 case 'victory':trill([262,330,392,523,659,784,1046],.16);break
 case 'tap':play(730,450,.09,.14);break
 case 'nail':play(197,130,.28,.104);play(1450,600,.22,.132,'hiss');break
 case 'pry':play(260,540,.083,.16,'sawtooth');play(630,70,.3,.3,'hiss');break
 case 'paper':play(4000,1400,.13,.122,'hiss');break
 case 'water':case 'splash':play(2600,920,.12,.168,'hiss');play(240,499,.067,.095);break
 case 'drop':play(410,90,.124,.48);break
 }
 }
 update(g:Game,paused:boolean){
 const c=this.ctx;if(!c||!this.music||c.state!=='running')return
 const home=g.room.index===0,pressure=g.stage==='boss'||g.stage==='duel',key=home?'home':pressure?'boss':'street'
 let now=c.currentTime
 const volume=this.prefs.music&& !g.done?(paused?.13:.53):0
 this.music.gain.setTargetAtTime(volume,now,.03)
 if(!volume)return
 if(key!==this.key||this.start<now-.15){this.start=now+.04;this.beat=0;this.key=key}
 const pulse=60/(home?96:pressure?146:123)/4
 while(this.start<now+.119){
 const step=this.beat%16,bar=Math.floor(this.beat/16)%8
 const dt=Math.max(0,this.start-now),chord=(home?[50,45,47,43,50,45,43,45]:[47,43,50,45,47,43,40,42])[bar]
 const note=(n:number,d:number,v:number,w:OscillatorType='triangle',late=0)=>{
 const hz=440*Math.pow(2,(n-69)/12)
 this.voice(hz,hz*.998,v,pulse*d,w,dt+late,true)
 }
 if(step===0||step===8){note(chord-12+(step===8?7:0),6,.18);note(chord,8,.05,'sine')}
 const minor=chord===47||chord===40||chord===42
 const lead=[0,7,12,minor?15:16,19,14,12,7]
 if(step%2===0)note(chord+lead[step/2],home?4:2,home?.072:.09)
 if(home){
 const tune=[[69,71,74,78,76],[73,69,64,64,66],[66,69,71,74,73],[71,69,67,66,64],[62,66,69,73,74],[76,73,69,71,69],[67,71,74,73,71],[69,64,66,61,62]]
 const j=[0,3,6,10,14].indexOf(step)
 if(j!==-1){
 let n=tune[bar][j];note(n,5,.1,'sine');note(n+12,2,.015)
 if(g.book.saved.includes('fen'))note(n-12,4,.066,'triangle',.058)
 if(g.book.saved.includes('pip')&&j%2===0)note(n+7,3,.047,'sine',.096)
 }
 if(g.book.saved.includes('roan')&&step%4===2)note(chord+12,3,.064,'triangle',.052)
 }else{
 if([0,6,8,11].includes(step))this.voice(142,48,.225,.155,'sine',dt,true)
 if(step%8===4)this.voice(1900,740,.177,.155,'hiss',dt,true)
 if(step%4===2||pressure&&step%2===1)this.voice(7800,5700,.054,.075,'hiss',dt,true)
 if([0,3,7,10,14].includes(step))note(chord+[12,19,22,19,14][[0,3,7,10,14].indexOf(step)],pressure?4:3,.04,'square')
 }
 this.start+=pulse;this.beat++
 }
 }
}
