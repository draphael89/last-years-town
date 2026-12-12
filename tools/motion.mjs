import fs from 'node:fs'
import assert from 'node:assert/strict'
import {browser,dir} from './browser.mjs'
await browser(async p=>{
 const {bad,pic,seen}=await p.evaluate(async()=>{
 const {g,view,scene}=lab
 scene.manual=true
 const {hare}=await import('/src/view/actors.ts')
 const {Pixel,clocks,makeCanvas}=await import('/src/view/pixel.ts')
 const c=makeCanvas(48,48),v=new Pixel(c,view.v.atlas,view.v.places,view.v.white)
 const out=makeCanvas(8*48*3,8*48*3)
 out.fillStyle='#6d8245';out.fillRect(0,0,1152,1152)
 const bad=[]
 let seen=0
 const p=g.p;p.moving=true
 const a=(i)=>Math.PI/2-i*Math.PI/4
 for(let i=0;i<8;i++)for(let j=0;j<8;j++){
 for(let w=0;w<8;w++){
 p.travel=a(j);p.angle=a(i);p.walk=clocks.run.slice(0,w).reduce((s,x)=>s+x,1)/11.59
 c.clearRect(0,0,48,48)
 hare(v,{x:24,y:30},0,p.angle,0,0,p,true)
 const px=new Uint32Array(c.getImageData(0,0,48,48).data.buffer)
 const regions=[]
 for(let k=0;k<px.length;k++)if(px[k]){
 const q=[k];px[k]=0
 for(let n=0;n<q.length;n++)for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){
 const m=q[n]+dy*48+dx;if(px[m]){px[m]=0;q.push(m)}}
 regions.push(q.length)}
 if(regions.length>1)bad.push({i,j,w,regions})
 if(w===3)out.drawImage(c.canvas,i*144,j*144,144,144)
 seen++
 }
 }
 return {bad,pic:out.canvas.toDataURL(),seen}
 })
 fs.writeFileSync(dir+'/strafing.png',Buffer.from(pic.split(',')[1],'base64'))
 console.log(seen,'aim, pace and frame combinations',bad.length,'splits',bad.slice(0,4))
 assert.equal(bad.length,0)
})

