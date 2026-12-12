import {browser,dir} from './browser.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const rows=[]
for(const [width,height,touch]of [[1280,720,false],[667,375,true],[844,390,true]]){
 await browser(async (p,snap)=>{
 await p.evaluate(async()=>{
 const {g,hud,scene}=lab
 scene.manual=true
 hud.prefs.motion=false
 const {spawn}=await import('/src/game/enemies.ts')
 const {enterPost}=await import('/src/game/post.ts')
 const {notch}=await import('/src/game/player.ts')
 const {vec}=await import('/src/game/math.ts')
 const {browse}=await import('/src/game/market.ts')
 lab.probe=(id)=>{
 if(hud.bag)hud.toggleBag()
 if(hud.paused)hud.pause()
 g.home()
 g.book.year=18;g.year.number=18
 g.book.unlocks=[0,1,2,3,4]
 g.p.pocket=[5,6];g.p.item=5
 g.charms=[7,14,0,12,10,1,2]
 g.p.perks=[1,2,3,4];g.shell=0;g.cash=131
 const action=id=>g.actions.find(a=>a.id===id).act()
 if(id==='busy') {
 g.enter(2,'mill');g.transition=0
 Object.assign(g.p,vec(407,218),{reload:14,spent:false})
 g.enemies=[];spawn(g,'squirrel',vec(93,227),0,82)
 scene.draw()
 return
 }
 if(id==='kit'){g.charms=[11,4,2,12,9];action('tools')}
 if(id==='pause')hud.pause()
 if(id==='stock')browse(g)
 if(id==='bag'){
 g.enter(3,'rain');hud.toggleBag()
 }
 if(id==='manifest'){
 g.enter(1,'autumn');g.stage='clear';g.charms=[4,12,9];g.p.perks=[3];hud.toggleBag()
 }
 if(id==='claim'){
 g.enter(3,'rain')
 g.stage='clear';g.p.hp=2
 action('reward')
 }
 if(id==='death'){
 g.enter(4,'works')
 g.stage='boss';g.enemies=[]
 spawn(g,'shrike',vec(143,133),0,94)
 g.lastHit='dry';g.stats.bossSnaps=12;g.stats.bossReloads=16;g.refills=3
 g.finish(false)
 }
 hud.menu()
 scene.draw()
 }
 })
 for(const id of ['busy','pause','bag','manifest','kit','claim','stock','death']){
 await p.evaluate(id=>lab.probe(id),id)
 const stats=await p.evaluate(()=>{
 const panel=document.querySelector('#curtain .panel')
 if(!panel)return {}
 const paper=panel.querySelector('.paper').getBoundingClientRect()
 const els=[...panel.querySelectorAll('h1,p,.tiny,.pick,.toggles button,section,button.compare,.pages button')].filter(x=>x.getBoundingClientRect().width)
 const boxes=els.map(el=>el.getBoundingClientRect())
 const clipped=els.filter((el,i)=>{
 const {top,bottom,left,right}=boxes[i]
 return top<0||bottom>innerHeight||left<0||right>innerWidth||bottom>paper.bottom||right>paper.right||top<paper.top||left<paper.left
 }).map(el=>el.innerText.slice(0,18))
 return {clipped:clipped.join(' '),margin:Math.round(Math.min(innerHeight,paper.bottom)-Math.max(...boxes.map(r=>r.bottom))),loaded:boxes.length}
 })
 rows.push({width,id,...stats})
 if(width!==844)await snap('panel-'+width+'-'+id)
 if(id==='bag'){
 const pages=p.locator('.pages span')
 assert.equal(await pages.textContent(),'1 / 2')
 if(touch)await p.tap('.nextPage')
 else await p.keyboard.press('ArrowRight')
 assert.equal(await pages.textContent(),'2 / 2')
 assert((await p.innerText('.inventory')).includes('Dry powder'))
 const fits=await p.evaluate(()=>[...document.querySelectorAll('.inventory section:not([hidden]),.pocket .pick')].every(el=>el.getBoundingClientRect().bottom<innerHeight))
 assert(fits)
 if(touch)await p.tap('.prevPage')
 else await p.keyboard.press('ArrowLeft')
 assert.equal(await pages.textContent(),'1 / 2')
 }
 if(id==='kit'){
 await p.keyboard.press('ArrowDown')
 const active=()=>p.locator('.pick.active').innerText()
 const first=await active()
 assert(first.includes('Carbon')&&first.includes('echoes twice'))
 if(touch)await p.tap('.compare')
 else await p.keyboard.press('i')
 if(touch)await p.tap('.pocket .pick')
 else await p.keyboard.press('Escape')
 assert.equal(await active(),first)
 }
 if(touch&&id==='busy'&&width===667){
 assert(await p.locator('[data-pad=KeyQ].transparent').count())
 assert(await p.locator('[data-pad=KeyF].transparent').count())
 }
 }
 },{viewport:{width,height},hasTouch:touch,isMobile:touch})
}
fs.writeFileSync(dir+'/panels.json',JSON.stringify(rows,null,2))
console.table(rows)
assert(!rows.some(row=>row.clipped||row.margin<row.width*.018))
