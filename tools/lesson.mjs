import {browser} from './browser.mjs'
import assert from 'node:assert/strict'
for(const [width,height,kind]of [[1536,864,'keys'],[667,375,'touch'],[844,390,'touch'],[1280,720,'pad'],[1280,720,'mouse']]){
 const label='lesson-'+width+'-'+kind
 const touch=kind==='touch'
 await browser(async(p,snap)=>{
 const cdp=await p.context().newCDPSession(p)
 const where=async(selector,id,dx=0,dy=0)=>{
 const b=await p.locator(selector).boundingBox()
 assert(b)
 return {x:b.x+b.width*(.5+dx),y:b.y+b.height*(.5+dy),id}
 }
 const sim=async(n=1)=>p.evaluate(async n=>{
 const {scene,g,input}=lab
 for(let i=0;i<n;i++)scene.simulate(input.poll(g))
 scene.draw()
 await new Promise(r=>scene.game.events.once('postrender',r))
 const l=g.lesson
 return l?{paused:l.paused,live:l.live,clock:l.clock,result:l.result,d:g.p.dash,r:g.stats.replies,x:g.p.x,y:g.p.y}:null
 },n)
 await p.waitForFunction(()=>lab.g.time>=22)
 await p.evaluate(()=>{
 lab.scene.manual=true
 const {g}=lab
 lab.signature=()=>JSON.stringify([g.p,g.blocks,g.charms,g.stats,g.cash,g.book,g.shots,g.serial])
 lab.original=lab.signature()
 })
 if(kind==='keys')await snap('home-coach')
 if(touch)await p.tap('#duckLesson')
 else if(kind==='mouse')await p.click('#duckLesson')
 else await p.keyboard.press('h')
 if(kind==='pad')await p.evaluate(()=>{
 const controller={connected:true,axes:[0,0,0,0],buttons:Array.from({length:16},()=>({pressed:false}))}
 Object.defineProperty(navigator,'getGamepads',{configurable:true,value:()=>[controller]})
 lab.pad=controller
 })
 async function press(dir){
 if(touch){
 const mv=await where('[data-stick=move]',1,dir==='east'?.3:0,dir==='east'?0:-.3)
 const roll=await where('[data-pad=Space]',2)
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[mv]})
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[mv,roll]})
 await sim()
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
 }else if(kind==='pad'){
 await p.evaluate(right=>{lab.pad.axes=right?[1,0,0,0]:[0,-1,0,0];lab.pad.buttons[0].pressed=true},dir==='east')
 await sim()
 await p.evaluate(()=>{lab.pad.axes=[0,0,0,0];lab.pad.buttons[0].pressed=false})
 }else if(kind==='mouse'){
 await p.mouse.click(dir==='east'?841:502,dir==='east'?432:172,{button:'right'})
 await sim()
 }else{
 const k=dir==='east'?'d':'w'
 await p.keyboard.down(k);await p.keyboard.press('Space');await sim();await p.keyboard.up(k)
 }
 }
 const ready=await sim(3);assert(ready&&!ready.live)
 await snap(label+'-ready')
 await press('east')
 const held=await sim(36)
 assert(held.paused)
 await snap(label+'-hold')
 await press('north')
 const cut=await sim(5)
 assert.equal(cut.r,1)
 await snap(label+'-send')
 const sent=await sim(30)
 assert.equal(sent.result,'sent')
 await snap(label+'-sent')
 let live=await sim(75)
 assert(live.live)
 live=await sim(90-live.clock)
 await snap(label+'-go')
 await press('east')
 await sim(5);await press('north')
 const result=await sim(30)
 assert.equal(result.result,'sent',JSON.stringify(result))
 assert.equal(result.r,1)
 await snap(label+'-done')
 const reset=await p.evaluate(()=>{
 const {scene,g,input}=lab
 for(let i=0;i<148&&g.lesson;i++)scene.simulate(input.poll(g))
 scene.draw()
 const after=JSON.parse(lab.signature())
 return JSON.parse(lab.original).flatMap((o,i)=>JSON.stringify(o)===JSON.stringify(after[i])?[]:[{i,old:o,now:after[i]}])
 })
 assert.deepEqual(reset,[])
 console.log(kind,width,held.d,live.clock,result.r,'both lessons and street restore')
 if(touch){await p.tap('#duckLesson');await sim();await p.tap('#prompt');assert.equal(await sim(),null)}
 },{viewport:{width,height},hasTouch:touch,isMobile:touch})
}
