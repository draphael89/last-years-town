import {nell,clocks} from './nell.mjs'
import {Ink,scratch} from './ink.mjs'
let bad=[],samples=[],total=0
for(const tag in clocks)for(let v=0;v<8;v++)for(let f=0;f<clocks[tag].length;f++){
 total++
 const a=nell(v,tag,f),px=a.buf.slice()
 const regions=[]
 for(let i=0;i<px.length;i++)if(px[i]){
 let q=[i];px[i]=0
 for(let j=0;j<q.length;j++)for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){
 let m=q[j]+dx+dy*48;if(px[m]){q.push(m);px[m]=0}
 }
 regions.push([q.length,i%48,Math.floor(i/48)])}
 if(regions.length>1){bad.push([tag,v,f,regions]);samples.push(a)}
}
console.log(bad.length+' split frames of '+total,JSON.stringify(bad.slice(0,6)))
if(samples.length){
 process.exitCode=1
 let frame=new Ink(960,Math.ceil(samples.length/5)*192);frame.rect(0,0,frame.w,frame.h,'92a25d')
 samples.forEach((s,i)=>frame.put(s,i%5*192,Math.floor(i/5)*192,4))
 frame.save(scratch+'/split.png')}
