import {browser,dir} from './browser.mjs'
import {mixer} from './mixer.mjs'
import assert from 'node:assert/strict'
// Identical listener conditions, all seven tools. Three notes, three impacts,
// one supported gold reload.
await browser(async p=>{
 await p.evaluate(()=>lab.scene.manual=true)
 const init=await mixer(p,14,dir+'/tools.raw')
 const result=await p.evaluate(async()=>{
 const {score}=lab
 for(let n=0;n<7;n++){
 for(let j=0;j<3;j++){
 lab.audioTime=2*n+.05+j*.35
 score.event({x:188,name:'fire',tone:String(n),amount:j===2?2:1})
 lab.audioTime+=.119
 score.event({x:340,name:'hit',tone:'',amount:j===2?2:1})
 }
 lab.audioTime=2*n+1.04
 score.event({x:184,name:'beat',tone:'lift'})
 lab.audioTime+=5/60
 score.event({x:184,name:'beat',tone:'open'})
 lab.audioTime+=.085
 score.event({x:184,name:'snap'})
 }
 return lab.renderSound(14)
 })
 console.log({init,...result})
 assert(result.peak<1&&result.peak>.1&&result.rms>.002)
})
