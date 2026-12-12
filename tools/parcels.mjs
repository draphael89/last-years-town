import {browser} from './browser.mjs'
import assert from 'node:assert/strict'
for(const [width,height,touch]of [[1280,720,false],[667,375,true],[844,390,true]]){
 await browser(async(p,shot)=>{
 const stats=await p.evaluate(async()=>{
 const {g,scene,hud}=lab
 const {pairs,forecast}=await import('/src/game/tandem.ts')
 const {keepsakes}=await import('/src/game/fortune.ts')
 const {tools}=await import('/src/game/items.ts')
 scene.manual=true;hud.prefs.motion=false
 g.enter(2,'mill')
 g.transition=0;g.enemies=[];g.stage='clear';g.p.hp=2;g.cash=131
 const longest={bottom:0,icon:'',margin:0},bad=[]
 const setup=(i,source)=>{
 const relic=keepsakes.findIndex(k=>pairs[i].id===k.id)
 g.charms=source?[relic]:[];g.p.item=source?0:i
 g.p.pocket=source?[0,i===2?5:2]:[i,i===0?3:0]
 g.actions.find(a=>a.id==='reward').act()
 const d=g.dialog
 const slot=source?0:1
 const entry=source?tools[i]:keepsakes[relic]
 const key=source?'tool'+i:'relic'+relic
 d.choices[slot]={...d.choices[slot],name:entry.name,description:entry.effect,icon:key}
 hud.menu()
 hud.selected=slot;hud.highlight()
 scene.draw()
 }
 lab.parcel=setup
 const box=sel=>document.querySelector(sel).getBoundingClientRect()
 for(let i=0;i<7;i++)for(const source of [true,false]){
 if(i===0&&source)continue
 setup(i,source)
 let c=g.dialog.choices[hud.selected]
 const panel=box('.panel'),bottom=box('.pick.redirect')
 const d=(bottom.bottom-panel.y)/panel.height
 if(d>longest.bottom){longest.bottom=d;longest.margin=panel.bottom-bottom.bottom;longest.icon=c.icon}
 const tag=box('.tag'),header=box('.tag span'),note=box('.panel p')
 const name=forecast(g,c.icon).name
 const active=document.querySelector('.pick.active')
 let fault=d>.933||header.width>tag.width*.88||document.querySelector('.tag span').textContent!==name||!active.innerText.includes(name)
 const clips=[...document.querySelectorAll('.pick')].some(el=>{
 const b=el.getBoundingClientRect(),s=el.querySelector('span').getBoundingClientRect()
 return s.height>b.height+2||s.bottom>b.bottom+2||s.top<b.top-2
 })
 if(fault||clips)bad.push({i,source,d,clips,header:header.width/tag.width})
 }
 setup(2,true)
 return {longest,bad}
 })
 console.log(width,stats)
 await shot('parcel-'+width)
 for(let k=1;k<=3;k++){
 await p.keyboard.press('ArrowDown')
 if(width===1280)await shot('parcel-option'+k)
 }
 await p.keyboard.press('i')
 assert(await p.locator('.pocket').isVisible())
 await p.keyboard.press('i')
 const {i,s}=await p.evaluate(()=>({i:lab.hud.selected,s:document.querySelector('.tag span').textContent}))
 assert.equal(i,3);assert.equal(s,'New mail')
 if(touch)await p.tap('.pick.redirect')
 else await p.keyboard.press('Enter')
 const [cash,rerolled]=await p.evaluate(()=>[lab.g.cash,lab.g.redrawn])
 assert(cash<131&&rerolled)
 assert(await p.locator('.unwrapped').isVisible())
 await p.keyboard.press('Digit2')
 assert(await p.evaluate(()=>lab.g.cache&&lab.g.dialog===null))
 assert.equal(stats.bad.length,0)
 },{viewport:{width,height},hasTouch:touch,isMobile:touch})
}
