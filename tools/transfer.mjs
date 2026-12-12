import {browser} from './browser.mjs'
import assert from 'node:assert/strict'
for(const [width,height] of [[667,375],[844,390]]){
 await browser(async p=>{
 const cdp=await p.context().newCDPSession(p)
 const button=p.locator('[data-pad=KeyE]')
 const fire=await p.locator('[data-stick=aim]').boundingBox()
 assert(fire)
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{id:0,x:fire.x+fire.width/2,y:fire.y+fire.height/2}]})
 await p.waitForFunction(()=>lab.g.p.reload>0&&lab.g.practice.left>0)
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
 await p.waitForFunction(()=>lab.g.p.reload===0)
 assert.equal(await button.innerText(),'Load')
 await button.tap()
 await p.evaluate(()=>lab.step(2))
 assert.equal(await p.evaluate(()=>lab.g.stage),'home')
 // Force the last two ticks of the rest to test the reassignment interval.
 const ok=await p.evaluate(()=>{
 const {g,step,input}=lab
 g.practice.left=0;g.practice.rest=2
 step(2)
 const el=document.querySelector('[data-pad=KeyE]')
 el.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerType:'touch'}))
 return el.textContent==='Use'&&!input.poll(g).use
 })
 assert(ok)
 await p.waitForTimeout(216)
 await button.tap()
 await p.evaluate(()=>lab.scene.simulate(lab.input.poll(lab.g)))
 assert.equal(await p.evaluate(()=>lab.g.room.index),1)
 console.log(width,'late tap kept practice safe, fresh tap worked')
 },{isMobile:true,hasTouch:true,viewport:{width,height}})
}
await browser(async p=>{
 await p.evaluate(()=>{const {g,step}=lab;g.enter(4,'works');g.lastHit='dry';g.finish(false);step(6)})
 await p.keyboard.press('r')
 assert(await p.locator('.pick').first().isVisible())
 assert.equal(await p.evaluate(()=>lab.g.stage),'lost')
 await p.keyboard.press('r')
 assert.equal(await p.evaluate(()=>lab.g.room.index),1)
 assert.equal(await p.evaluate(()=>lab.g.year.number),2)
 console.log('Protected receipt, deliberate retry passed')
})
await browser(async p=>{
 await p.evaluate(()=>{lab.step(1);lab.g.blocks=[]})
 const key='Space'
 const point=(x,y)=>p.mouse.move(x*2.5,y*2.5)
 await point(450,204);await p.keyboard.press(key)
 await p.evaluate(()=>{lab.step(1,lab.input.poll(lab.g));lab.step(8)})
 await point(293,80);await p.keyboard.press(key)
 const end=await p.evaluate(()=>{
 const {g,scene,input}=lab
 for(let i=0;i<19;i++)scene.simulate(input.poll(g))
 return {cut:g.p.cut,x:g.p.x,y:g.p.y}
 })
 assert(end.cut&&end.y<192)
 console.log('Pointer turn',end)
})
