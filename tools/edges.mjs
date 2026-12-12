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
