import fs from 'node:fs'
// Route the game's own Web Audio graph to a PCM buffer. The simulation provides the clock.
// No microphone, browser profile, recorder extension, or system audio controls are involved.
export async function mixer(p,span,file){
 fs.writeFileSync(file,'')
 await p.exposeFunction('appendAudioSamples',str=>fs.appendFileSync(file,Buffer.from(str,'base64')))
 return p.evaluate(total=>{
 const c=new OfflineAudioContext(2,Math.ceil(total*48000),48000)
 const {score}=lab
 Object.assign(score.prefs,{music:true,sfx:true})
 lab.audioTime=0
 const offline=new Proxy(c,{
 get(target,prop){
 if(prop==='currentTime')return lab.audioTime
 if(prop==='state')return 'running'
 if(prop==='suspend'||prop==='resume')return async()=>{}
 const obj=Reflect.get(target,prop,target)
 return typeof obj==='function'?obj.bind(target):obj
 }})
 const started=performance.now()
 score.attach(offline)
 const took=performance.now()-started
 lab.renderSound=async part=>{
 const b=await c.startRendering()
 const a=b.getChannelData(0),z=b.getChannelData(1)
 let max=0,sq=0
 const w=Math.min(Math.round(part*48000),b.length)
 for(let i=0;i<w;i+=12000){
 const n=Math.min(w-i,12000)
 const f=new Float32Array(n*2)
 for(let j=0;j<n;j++){
 const l=a[i+j],r=z[i+j]
 f[2*j]=l;f[2*j+1]=r;max=Math.max(max,Math.abs(l),Math.abs(r));sq+=l*l+r*r
 }
 const b=new Uint8Array(f.buffer)
 let str=''
 for(let k=0;k<b.length;k+=8192)str+=String.fromCharCode(...b.subarray(k,k+8192))
 await window.appendAudioSamples(btoa(str))
 }
 return {peak:max,rms:Math.sqrt(sq/(w*2)),seconds:w/48000}
 }
 return took
 },span)
}
