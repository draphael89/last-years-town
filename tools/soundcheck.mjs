import {browser,dir} from './browser.mjs'
import {mixer} from './mixer.mjs'
import assert from 'node:assert/strict'
await browser(async(p)=>{
 await p.evaluate(()=>lab.scene.manual=true)
 const init=await mixer(p,25,dir+'/mix.raw')
 const result=await p.evaluate(async()=>{
 const pilot=await import('/tools/pilot.ts')
 let pad=lab.idle()
 const {scene,g}=lab
 for(let f=0;f<24*60;f++){
 lab.audioTime=f/60
 if(f===9*60)g.enter(1,'autumn')
 if(g.room.index&&f%7===0)pad=pilot.choice(g)
 scene.simulate(pad,true)
 pad.dodge=false
 lab.score.update(g,false)
 }
 return lab.renderSound(24)
 })
 console.log({init,...result})
 assert(result.peak<1&&result.peak>.06&&result.rms>.005)
})
