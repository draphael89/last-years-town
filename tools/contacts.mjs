import {browser,dir} from './browser.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
await browser(async p=>{
 const {data,count}=await p.evaluate(async()=>{
 const {g,scene,view,idle}=lab
 scene.manual=true
 const {damage}=await import('/src/game/shots.ts')
 const {spawn,warn}=await import('/src/game/enemies.ts')
 const {vec}=await import('/src/game/math.ts')
 const {makeCanvas}=await import('/src/view/pixel.ts')
 const sheet=makeCanvas(1440,1352)
 const kinds=['squirrel','baker','crow','fisher','beaver','dormouse','barnaby','shrike','cuckoo','heron','hare','cicada','pangolin']
 for(let [j,kind]of kinds.entries()){
 g.enter(2,'mill');g.time=2;g.transition=0;g.blocks=[];g.enemies=[]
 const e=spawn(g,kind,vec(256,137),0,200)
 Object.assign(e,vec(256,137))
 g.fxQueue=[];view.fx.clear()
 const tick=()=>scene.simulate(idle())
 const sample=i=>{scene.draw();sheet.drawImage(view.v.c.canvas,209,86,100,69,i*160,j*104,150,103)}
 tick()
 sample(0)
 const talk=kind==='pangolin'?'parcel':kind==='shrike'?'fan':kind==='cicada'?'chorus':kind==='heron'?'linen':'band'
 warn(g,e,talk)
 damage(g,e,14,0,null,vec(e.x-10,e.y))
 scene.flush()
 sample(1)
 tick()
 sample(2)
 tick();tick()
 sample(3)
 if(kind==='cicada'){e.kind='cuckoo'}
 damage(g,e,2200,0,null)
 if(kind==='cicada')g.fxQueue.at(-1).tone='cicada'
 scene.flush()
 sample(4)
 for(let n=0;n<12;n++){
 tick()
 if([2,4,6,10].includes(n))sample(5+[2,4,6,10].indexOf(n))
 }
 }
 return {count:kinds.length,data:sheet.canvas.toDataURL()}
 })
 assert.equal(count,13)
 fs.writeFileSync(dir+'/clears.png',Buffer.from(data.split(',')[1],'base64'))
})
