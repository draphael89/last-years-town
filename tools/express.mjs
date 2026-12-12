import assert from 'node:assert/strict'
import {browser} from './browser.mjs'

for(const [width,height,touch]of [[1280,720,false],[667,375,true],[844,390,true]]){
 await browser(async(p,shot)=>{
 const status=await p.evaluate(async()=>{
 const {g,score,scene,step}=lab
 scene.manual=true
 score.prefs.sfx=false;score.prefs.music=false
 const {fresh}=await import('/src/game/history.ts')
 const {parcel,keepsakes}=await import('/src/game/fortune.ts')
 const {pairs}=await import('/src/game/tandem.ts')
 const {dist}=await import('/src/game/math.ts')
 const found=new Set()
 const bad=[]
 const test=(key)=>{
 g.book=fresh(key);g.home();g.enter(3,'rain')
 g.p.hp=3;g.cash=51
 }
 const open=()=>{
 g.enemies=[];g.shots=[];g.delays=[];g.transition=0;g.stage='clear'
 g.actions.find(a=>a.id==='reward').act()
 scene.draw()
 }
 lab.openSigned=open
 let start=0
 for(let i=1237;i<2137;i++){
 test(i)
 const {charm,tool}=parcel(g)
 const match=pairs[tool].id===keepsakes[charm].id
 if(!match||found.has(tool))continue
 found.add(tool)
 if(g.enemies[0].y===g.p.y&&g.enemies[0].x>g.p.x)start=i
 g.express=true
 open()
 const box=selector=>document.querySelector(selector).getBoundingClientRect()
 const panel=box('.panel'),bottom=box('.pick.redirect')
 const text=document.querySelector('.pick.active').innerText,label=document.querySelector('.panel p').innerText
 const fits=[...document.querySelectorAll('.pick')].every(el=>{
 const b=el.getBoundingClientRect(),s=el.querySelector('span').getBoundingClientRect()
 return s.height<=b.height+2&&s.bottom<=b.bottom+2&&s.top>=b.top-2
 })
 if(!fits||!text.includes(pairs[tool].name)||!label.includes(keepsakes[charm].name)||(bottom.bottom-panel.y)/panel.height>.933)bad.push({tool,fits,text,label})
 if(found.size===6&&start)break
 }
 if(!start)for(let i=441;i<945;i++){
 test(i)
 if(g.enemies[0].y===g.p.y&&g.enemies[0].x>g.p.x){start=i;break}
 }
 test(start)
 g.p.hp=6
 step(54)
 return {start,bad,found:[...found]}
 })
 console.log(width,status)
 assert.equal(status.found.length,6);assert(status.start>0)
 if(!touch)await shot('letter-tell')
 await p.evaluate(()=>lab.step(33))
 if(!touch)await shot('letter-curl')
 await p.evaluate(async()=>{
 const {step,g}=lab
 for(let i=0;i<110;i++){
 const s=g.shots.find(s=>s.registered)
 if(s&&s.x-g.p.x<48)return
 step()
 }
 throw Error('Missed the drop')
 })
 await shot('letter-air-'+width)
 await p.evaluate(()=>{
 const {step}=lab
 step(1,{x:1,dodge:true});step(7)
 step(1,{y:-1,dodge:true});step(7)
 })
 assert(await p.evaluate(()=>lab.g.express))
 await shot('letter-got-'+width)
 await p.evaluate(()=>{lab.g.p.hp=3;lab.openSigned()})
 await p.waitForTimeout(280)
 await shot('letter-both-'+width)
 const count=await p.evaluate(()=>lab.g.charms.length)
 if(touch)await p.tap('.pick.active')
 else await p.keyboard.press('Digit1')
 assert.equal(await p.evaluate(()=>lab.g.charms.length),count+1)
 assert.equal(status.bad.length,0)
 },{viewport:{width,height},hasTouch:touch,isMobile:touch})
}
