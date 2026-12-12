import {createServer} from 'vite'
import {spawn,execFileSync} from 'node:child_process'
import {once} from 'node:events'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {mixer} from './mixer.mjs'
// Contiguous sections are recorded at one real simulation step per displayed frame.
// Keep the signed charter uninterrupted. Every cut has the same audio sample boundaries.
const cuts=[[0,415],[1375,1840],[2410,2747],[2955,3711],[4326,4798],[5258,5538],[6412,6645],[7090,7216],[7498,8849]]
const port=5291
process.env.BB_URL='http://127.0.0.1:'+port+'/?lab&intro'
const {browser,dir}=await import('./browser.mjs')
const svc=await createServer({server:{host:'127.0.0.1',port,strictPort:true,hmr:false,watch:null}})
const child=spawn('ffmpeg',['-y','-hide_banner','-loglevel','error','-f','image2pipe','-framerate','60','-vcodec','png','-i','-','-an','-vf','scale=out_color_matrix=bt709','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-preset','fast','-crf','15','-threads','5',dir+'/film.mp4'],{stdio:['pipe','ignore','inherit']})
const written=once(child,'close')
const total=cuts.reduce((sum,[start,end])=>sum+end-start,0)
const t=Date.now()
try{
 await svc.listen()
 await browser(async p=>{
 const cdp=await p.context().newCDPSession(p)
 await p.evaluate(async()=>{(await import('/tools/take.mjs')).start(true,1)})
 const setup=await mixer(p,154,dir+'/take.raw')
 let n=0
 for(const [start,end]of cuts){
 for(let i=start;i<end;i++){
 const frame=await p.evaluate(k=>lab.goTo(k),i)
 assert.equal(frame,i+1)
 const {data}=await cdp.send('Page.captureScreenshot',{format:'png',fromSurface:true,optimizeForSpeed:true})
 const pixels=Buffer.from(data,'base64')
 if(!child.stdin.write(pixels))await once(child.stdin,'drain')
 if(i===Math.floor((start+end)/2))fs.writeFileSync(dir+'/proof-'+start+'.png',pixels)
 n++
 if(n%240===0)console.log('Recorded',n,'of',total,Math.round((Date.now()-t)/1000)+'s')
 }
 }
 child.stdin.end()
 const take=await p.evaluate(()=>lab.finish())
 assert.equal(take.year,3)
 const sound=await p.evaluate(duration=>lab.renderSound(duration),take.frame/60)
 fs.writeFileSync(dir+'/recording.json',JSON.stringify({cuts,setup,sound,total,take},null,2))
 console.log(take.year,sound)
 assert(sound.peak<1)
 },{viewport:{width:1536,height:864},deviceScaleFactor:1})
 assert.equal((await written)[0],0)
 const raw=fs.readFileSync(dir+'/take.raw')
 const data=new Float32Array(raw.buffer,raw.byteOffset,raw.byteLength/4)
 let out=new Float32Array(total*800*2)
 let q=0
 for(const [start,end]of cuts)for(let k=start*800;k<end*800;k++){
 const val=Math.sin(Math.PI*.5*Math.min(1,(k-start*800)/1750,(end*800-1-k)/2150))
 out[q++]=data[k*2]*val;out[q++]=data[k*2+1]*val
 }
 fs.writeFileSync(dir+'/edited.raw',Buffer.from(out.buffer))
 execFileSync('ffmpeg',['-y','-loglevel','error','-i',dir+'/film.mp4','-f','f32le','-ar','48000','-ac','2','-i',dir+'/edited.raw','-c:v','copy','-c:a','aac','-b:a','192k','-metadata','title=Last Year’s Town • Two springs','-movflags','+faststart',dir+'/Gameplay.mp4'])
 console.log('Finished',total,'frames,',total/60,'s')
}finally{
 if(!child.stdin.writableEnded){child.stdin.end();child.kill()}
 await svc.close()
}
