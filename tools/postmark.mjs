import {browser} from './browser.mjs'
import assert from 'node:assert/strict'
await browser(async (p,snap)=>{
 const result=await p.evaluate(async()=>{
 const {g,scene,view,step,score}=lab
 const {spawn}=await import('/src/game/enemies.ts')
 const {bolt}=await import('/src/game/shots.ts')
 const {vec,along,plus}=await import('/src/game/math.ts')
 scene.manual=true
 lab.impact=(motion=true)=>{
 score.prefs.motion=motion
 g.book.saved=[];g.home();g.enter(1,'autumn');g.enemies=[];g.blocks=[]
 g.stage='boss';g.transition=0;g.bannerT=0;g.toastT=0
 const boss=spawn(g,'barnaby',vec(270,156),0,56)
 const a=vec(270,156);Object.assign(boss,a)
 bolt(g,a,0,2,'nell','band',880)
 // One shot would deal damage on the same tick, if still live.
 bolt(g,g.p,0,1,'barnaby','ink')
 for(let n of [62,118,196])for(let j=0;j<24;j++){
 const b=j*Math.PI/12,c=plus(a,along(b,n))
 if(c.y>65&&c.y<256)bolt(g,c,b,1,'barnaby','feather')
 }
 const count=g.shots.length-1
 step()
 return {count,held:g.reveal,hp:g.p.hp,stolen:g.stats.stolen,drops:g.shots.length,visible:view.fx.post.waves[0]?.letters?.length,text:g.dialog?.id,saved:g.book.saved.slice(),hidden:document.querySelector('#curtain').hidden}
 }
 return lab.impact()
 })
 console.log(result)
 assert(result.count>20&&result.held===21)
 assert.equal(result.hp,6);assert.equal(result.stolen,0)
 assert.equal(result.drops,0)
 assert.equal(result.visible,result.count);assert(result.hidden)
 assert.equal(result.text,'rescue')
 for(const j of [0,3,3,4,4,5]){
 await p.evaluate(dt=>lab.step(dt),j)
 await snap('cancel-'+await p.evaluate(()=>21-lab.g.reveal))
 }
 await p.keyboard.press('Space')
 assert(await p.locator('#curtain').isVisible())
 assert.deepEqual(await p.evaluate(()=>lab.g.book.saved),[])
 assert.equal(await p.evaluate(()=>lab.g.dialog.id),'rescue')
 await p.keyboard.press('Space')
 assert.deepEqual(await p.evaluate(()=>lab.g.book.saved),['fen'])
 console.log('First press shows letter, second signs.')
 await p.evaluate(()=>{lab.impact();lab.step(20)})
 assert.equal(await p.evaluate(()=>lab.g.reveal),1)
 await p.evaluate(()=>lab.step())
 assert(await p.locator('#curtain').isVisible())
 const quiet=await p.evaluate(()=>lab.impact(false))
 assert.equal(quiet.held,0);assert(!quiet.hidden);assert(!quiet.visible)
 console.log('Autoplay 21 ticks and reduced motion both pass.')
},{viewport:{width:1536,height:864}})
