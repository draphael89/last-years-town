import {browser,dir} from './browser.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const rows=[]
for(const [width,height]of [[844,390],[667,375],[932,430]]){
 await browser(async(p,snap)=>{
 const ptr=await p.context().newCDPSession(p)
 await p.tap('#launch .main')
 await p.tap('[data-pad=KeyE]')
 await p.waitForFunction(()=>lab.g.room.index===1&&lab.g.time>6)
 const point=async(selector,id,delta=0)=>{
 let b=await p.locator(selector).boundingBox()
 assert.ok(b)
 return {x:b.x+b.width*(.5+delta),y:b.y+b.height*.5,id}
 }
 const start=await p.evaluate(()=>[lab.g.p.x,lab.g.p.load[0]])
 const left=await point('[data-stick="move"]',0,.25),right=await point('[data-stick="aim"]',1)
 const touch=(type,touchPoints)=>ptr.send('Input.dispatchTouchEvent',{type,touchPoints})
 await touch('touchStart',[left,right])
 await p.waitForFunction(([x,n])=>lab.g.p.x>x+10&&lab.g.p.load[0]<n,start,{timeout:2000})
 await touch('touchMove',[left,{...right,x:right.x+24}])
 await p.waitForFunction(()=>lab.g.p.angle===0,null,{timeout:1200})
 await touch('touchEnd',[])
 await p.waitForFunction(()=>!lab.input.stickFire&&lab.input.left.x===0&&lab.input.right.x===0,null,{timeout:1000})
 await p.tap('[data-pad=Space]')
 await p.waitForFunction(()=>lab.g.p.dash>0)
 await p.waitForFunction(()=>lab.g.p.dash===0,{timeout:1000})
 await p.tap('[data-pad=KeyQ]')
 await p.waitForFunction(()=>lab.g.p.item!==0)
 await p.tap('#satchel')
 assert(await p.locator('.pocket').isVisible())
 await p.tap('.pocket .pick')
 await p.tap('#pause')
 await p.waitForTimeout(230)
 assert((await p.innerText('.panel')).includes('Left'))
 const edges=await p.evaluate(()=>[...document.querySelectorAll('#curtain .pick,.toggles button')].map(el=>el.getBoundingClientRect()).every(b=>b.left>0&&b.right<innerWidth&&b.top>0&&b.bottom<innerHeight))
 assert(edges)
 await p.tap('#curtain .pick:first-of-type');await p.waitForTimeout(120)
 await snap('touch-'+width)
 const s=await p.evaluate(()=>({t:lab.g.time,moved:lab.g.p.x,swapped:lab.g.p.item,rolled:lab.g.stats.dodges}))
 rows.push({width,height,edges,...s})
 },{viewport:{width,height},hasTouch:true,isMobile:true})
}
await browser(async(p,snap)=>{
 await p.evaluate(()=>{
 const controller={connected:true,axes:[0,0,0,0],buttons:Array.from({length:16},()=>({pressed:false}))}
 Object.defineProperty(navigator,'getGamepads',{configurable:true,value:()=>[controller]})
 lab.pad=controller
 })
 async function press(i){
 await p.evaluate(i=>lab.pad.buttons[i].pressed=true,i)
 await p.waitForFunction(i=>lab.input.pressedPad.has(i),i,{timeout:1250})
 await p.evaluate(i=>lab.pad.buttons[i].pressed=false,i)
 await p.waitForFunction(i=>!lab.input.pressedPad.has(i),i,{timeout:1250})
 }
 await press(13)
 assert(await p.evaluate(()=>lab.scene.title.selection===1))
 await press(0)
 assert(await p.evaluate(()=>lab.scene.title.notes))
 await press(9);await press(12);await press(0)
 assert(await p.evaluate(()=>!lab.scene.title.open))
 await press(2)
 await p.waitForFunction(()=>lab.g.room.index===1&&lab.g.time>=2)
 await p.evaluate(()=>{lab.pad.axes=[-.8,0,1,0]})
 await p.waitForFunction(()=>lab.g.p.x<238&&lab.g.p.load[0]<8,null,{timeout:2050})
 await p.evaluate(()=>{lab.pad.axes=[0,0,0,0]})
 await press(5);await press(8)
 assert(await p.evaluate(()=>lab.hud.bag))
 await press(9)
 assert(await p.evaluate(()=>!lab.hud.bag&&lab.g.stats.dodges===1))
 console.log('Synthetic standard-mapping gamepad passed title, menu, travel, aim, dodge, gear and return')
})
console.table(rows)
fs.writeFileSync(dir+'/touch.json',JSON.stringify(rows,null,2))
