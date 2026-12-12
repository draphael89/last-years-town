import {browser} from './browser.mjs'
import assert from 'node:assert/strict'
// Pause the clock, press and release real inputs, poll once, then draw.
// This is a stricter check than tapping at a convenient frame boundary.
await browser(async(p,shot)=>{
 await p.evaluate(()=>{
 const {scene,g,input}=lab
 scene.manual=true
 lab.advance=async n=>{
 for(let j=0;j<n;j++)scene.simulate(input.poll(g))
 scene.draw()
 await new Promise(done=>scene.game.events.once('postrender',done))
 const {x,y,load,dash,cut,dashCD,angle}=g.p
 return {x,y,load:load[0],dash,dashCD,cut,angle,rolls:g.stats.dodges}
 }
 })
 const go=n=>p.evaluate(n=>lab.advance(n),n)
 const start=await go(1)
 await p.keyboard.press('j')
 const firing=await go(1)
 assert.equal(firing.load,start.load-1)
 await go(12)
 await p.keyboard.press('ArrowRight')
 const again=await go(1)
 assert.equal(again.load,start.load-2)
 assert.equal(again.angle,0)
 await p.keyboard.press('d')
 await p.keyboard.press('Space')
 const launched=await go(1)
 assert.equal(launched.dash,24)
 await go(7)
 await p.keyboard.press('s')
 await p.keyboard.press('Space')
 await go(4);await shot('curve-1')
 const turn=await go(4);await shot('curve-2')
 assert(turn.cut)
 await go(3)
 await p.keyboard.press('ArrowUp')
 const landing=await go(5);await shot('curve-3')
 assert.equal(landing.load,start.load-2)
 const after=await go(1)
 assert.equal(after.load,start.load-3)
 assert.equal(after.rolls,1)
 assert.equal(after.angle,-Math.PI/2)
 assert(after.y>launched.y+15)
 assert(after.x>launched.x+28)
 console.log({start,firing,launched,turn,after})
})
await browser(async p=>{
 await p.evaluate(()=>lab.scene.manual=true)
 const pt=async selector=>{
 const b=await p.locator(selector).boundingBox()
 assert(b)
 return {x:b.x+b.width*.83,y:b.y+b.height*.5}
 }
 const a=await pt('[data-stick=aim]'),m=await pt('[data-stick=move]')
 const ptr=await p.context().newCDPSession(p)
 for(let [i,point] of [a,m].entries()){
 await ptr.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{id:2,...point}]})
 await ptr.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
 const [one,two]=await p.evaluate(()=>[lab.input.poll(lab.g),lab.input.poll(lab.g)])
 if(i===0){
 assert(one.shoot&&one.aim.x>300)
 assert(!two.shoot)
 }else{
 assert(one.x>.8)
 assert(!two.x)
 }
 }
 console.log('One motion and one directed shot retained on subframe touch release')
},{isMobile:true,hasTouch:true,viewport:{width:844,height:390}})
await browser(async p=>{
 const rows=await p.evaluate(async()=>{
 const {scene,input,g}=lab
 scene.manual=true
 const r=[]
 for(const t of [0,9,14,22,39,201]){
 const e=new WheelEvent('wheel',{deltaY:10})
 Object.defineProperty(e,'timeStamp',{value:t})
 input.canvas.dispatchEvent(e)
 r.push(input.poll(g).swap)
 }
 return r
 })
 assert.deepEqual(rows,[true,false,false,false,false,true])
 console.log('Wheel momentum tail consumed once per gesture')
})
