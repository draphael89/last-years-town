import {browser,dir} from './browser.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
// Real input edges, an observer on Phaser's postrender event, and a crop of the visible game
// canvas. The interval starts at delivery to the page, so it excludes hardware/OS latency.
await browser(async p=>{
 await p.waitForFunction(()=>window.lab?.g.time>12)
 await p.mouse.move(1100,510)
 await p.evaluate(()=>{
 const {scene,g}=lab
 lab.trials=[];lab.frames=[]
 const c=scene.game.canvas.getContext('2d',{willReadFrequently:true})
 const sample=()=>{
 let x=Math.round(g.p.x)-23,y=Math.round(g.p.y)-25
 return new Uint32Array(c.getImageData(x,y,48,38).data.buffer)}
 let active=null,last
 function start(kind){
 let u=g.p
 if(g.dialog||g.freeze||g.transition||u.dash||kind==='shot'&&(u.cd||u.reload||!u.load[u.item])||kind==='dodge'&&u.dashCD) throw Error('Trial started while action locked')
 active={before:sample(),kind,t:performance.now(),f:scene.frameId}
 }
 document.addEventListener('keydown',e=>{if(e.code==='Space'&&!e.repeat)start('dodge')},true)
 document.addEventListener('pointerdown',e=>{if(e.button===0)start('shot')},true)
 scene.game.events.on('postrender',()=>{
 const now=performance.now()
 if(last)lab.frames.push(now-last)
 last=now
 if(!active)return
 const {before,kind,t,f}=active
 if((kind==='shot'&&g.p.kick>0)||(kind==='dodge'&&g.p.dash>0)){
 const after=sample()
 let pixels=0
 for(let i=0;i<before.length;i++)pixels+=+(after[i]!==before[i])
 if(pixels>=18){
 lab.trials.push({kind,frames:scene.frameId-f,ms:now-t,pixels})
 active=null
 }
 }
 if(active&&scene.frameId-f>9){lab.trials.push({kind,frames:10,ms:now-t,pixels:0});active=null}
 })
 })
 for(let i=0;i<100;i++){
 // Trigger only when the simulation says the action is legal. Move the next
 // dodge back and forth across the dry lane so the world stays interactive.
 let xy=i%2?[160,510]:[1100,510]
 await p.mouse.move(...xy)
 await p.waitForFunction(()=>!lab.g.p.dash&&!lab.g.p.cd&&!lab.g.p.reload&&!lab.g.transition)
 await p.mouse.click(...xy)
 await p.waitForFunction(n=>lab.trials.length>=n,2*i+1,{timeout:2200})
 await p.waitForFunction(()=>!lab.g.p.dashCD)
 await p.keyboard.press('Space')
 await p.waitForFunction(n=>lab.trials.length>=n,2*i+2,{timeout:2200})
 }
 let {trials,frames}=await p.evaluate(()=>({trials:lab.trials,frames:lab.frames}))
 const q=(list,p)=>list.slice().sort((a,b)=>a-b)[Math.ceil(p*list.length)-1]
 let out={fps:1000/q(frames,.5),interval95:q(frames,.95),n:frames.length}
 for(const kind of ['shot','dodge']){
 const a=trials.filter(t=>t.kind===kind)
 out[kind]={n:a.length,within2:a.filter(t=>t.frames<=2).length,frames95:q(a.map(t=>t.frames),.95),ms95:q(a.map(t=>t.ms),.95),pixelMedian:q(a.map(t=>t.pixels),.5)}
 }
 console.log(out);fs.writeFileSync(dir+'/latency.json',JSON.stringify({out,trials,frames}))
 assert(out.shot.within2>=95&&out.dodge.within2>=95)
})
