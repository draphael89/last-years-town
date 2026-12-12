import {prng} from '../game/math'
type Timbre='lute'|'whistle'|'reed'|'bass'|'mallet'
// One pluck per instrument, built from partials once. Tuning follows equal temperament.
// The second string is a fraction sharp. A little pitch wobble brings out the held reeds.
const strings={
 lute:[1,.48,.29,.09,.16,.047,.08],
 whistle:[1,.09,.035,.007],
 reed:[1,.06,.19,.04,.12,.05,.028],
 bass:[1,.32,.19,.1,.046],
 mallet:[1,.036,.017,.26,.05,.04,.004,.09]
}
function sample(c:BaseAudioContext,name:Timbre){
 const rate=24000,n=Math.round(rate*1.6)
 const base=name==='bass'?110:name==='lute'?220:440
 const b=c.createBuffer(1,n,rate)
 const a=b.getChannelData(0),noise=prng(82213)
 const p=strings[name],air=name==='whistle'||name==='reed'
 let last=0,angle=0
 for(let i=0;i<n;i++){
 const t=i/rate
 const vibrato=air?.0026*Math.sin(t*34)*Math.min(1,t*7):.0045*Math.exp(-82*t)
 angle+=(1+vibrato)*base*Math.PI*2/rate
 last=last*.46+(noise()-.5)*.32
 let v=0
 for(let j=0;j<p.length;j++){
 const k=j+1,cache=angle*k
 const exp=air?Math.exp(-.65*t):Math.exp(-t*(1.6+.8*j))
 const tension=name==='lute'?k*k*.00017:name==='mallet'?(.0005*k*k):0
 let wave=Math.sin(cache*(1+tension))
 if(name==='lute')wave=wave*.72+Math.sin(cache*1.003)*.28
 v+=p[j]*wave*exp
 }
 a[i]=(v+last*(air?.19:.77*Math.exp(-118*t)))*Math.min(1,t*(air?47:540))*.66
 }
 return {base,b}
}
export class Ensemble{
 samples:Record<Timbre,ReturnType<typeof sample>>
 room:GainNode
 constructor(public c:BaseAudioContext,public out:GainNode){
 this.samples=Object.fromEntries((Object.keys(strings)as Timbre[]).map(s=>[s,sample(c,s)])) as Ensemble['samples']
 const delay=c.createDelay(),shelf=c.createBiquadFilter()
 this.room=c.createGain();this.room.gain.value=.14
 delay.delayTime.value=.174;shelf.type='lowpass';shelf.frequency.value=2450
 this.room.connect(shelf).connect(delay).connect(out)
 }
 note(tone:Timbre,midi:number,t:number,len:number,level:number,pan=0){
 const {c}=this,s=c.createBufferSource(),env=c.createGain(),stereo=c.createStereoPanner()
 const {b,base}=this.samples[tone]
 s.buffer=b
 s.playbackRate.value=440*2**((midi-69)/12)/base
 const held=tone==='reed'||tone==='whistle'
 const end=t+Math.min(len,b.duration/s.playbackRate.value-.015)
 const onset=Math.min(t+(held?.023:.005),t+(end-t)*.4)
 env.gain.value=0
 env.gain.setValueAtTime(.0001,t)
 env.gain.linearRampToValueAtTime(level,onset)
 if(held)env.gain.setValueAtTime(level*.86,onset+.38*(end-onset))
 env.gain.exponentialRampToValueAtTime(.0001,end)
 stereo.pan.value=pan
 s.connect(env).connect(stereo).connect(this.out)
 if(tone!=='bass')stereo.connect(this.room)
 s.start(t);s.stop(end+.012)
 }
}
