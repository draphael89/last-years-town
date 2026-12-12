// Exercise the shipped browser controls. No developer handles, no fixed seed.
// Each pass gets a new browser context, so the retirement here cannot touch a real save.
import {browser,dir,url} from './browser.mjs'
import assert from 'node:assert/strict'
if(!process.env.BB_URL) throw Error('Set BB_URL to the published title screen or a local production build')
for(const touch of [false,true]){
 const id=process.env.BB_LABEL||'live'
 const name=id+(touch?'-touch':'')
 await browser(async(p,shot)=>{
 const stats=await p.evaluate(()=>({title:document.title,lab:'lab' in window,boot:Math.round(performance.now()),refs:[...document.querySelectorAll('script[src],link[href]')].map(el=>el.getAttribute('src')||el.getAttribute('href')).filter(x=>!x.startsWith('data:'))}))
 assert.equal(stats.lab,false)
 assert(!stats.refs.some(ref=>ref.startsWith('/')))
 assert.equal(stats.refs.length,url.startsWith('file:')?0:3)
 const bad=[]
 p.on('requestfailed',req=>bad.push(req.url()))
 p.on('response',res=>{if(res.status()>=400)bad.push(res.url())})
 await p.waitForTimeout(310)
 await shot(name+'-title')
 const press=async q=>touch?await p.tap(q):await p.click(q)
 await press('#launch .main')
 await p.waitForFunction(()=>document.querySelector('#place').textContent.includes('Plum Street'))
 await p.waitForTimeout(540)
 await shot(name+'-village')
 if(touch)await press('[data-pad=KeyE]')
 else await p.keyboard.press('e')
 await p.waitForFunction(()=>document.querySelector('#place').textContent.includes('Last Year'))
 await p.waitForTimeout(550)
 if(touch){
 await press('[data-pad=KeyQ]')
 await press('[data-pad=Space]')
 }else{
 await p.keyboard.down('j')
 await p.waitForTimeout(250)
 await p.keyboard.down('d')
 await p.keyboard.press('Space')
 await p.waitForTimeout(132)
 await p.keyboard.up('d')
 await p.keyboard.down('w')
 await p.keyboard.press('Space')
 await p.waitForTimeout(130)
 await p.keyboard.up('w')
 }
 await p.waitForTimeout(750)
 await shot(name+'-combat')
 if(!touch)await p.keyboard.up('j')
 await press('#pause')
 await p.waitForSelector('.panel .pick')
 const options=await p.locator('.panel .pick').allTextContents()
 assert(/end|leave|spring|retire|key/i.test(options[1]))
 await press('.panel .pick:nth-of-type(2)')
 await p.waitForFunction(()=>JSON.parse(localStorage.getItem('last-years-town.ledger.v1')).year===2)
 await p.reload()
 await p.locator('#launch .main').waitFor()
 assert.match(await p.locator('#launch .main').innerText(),/Next spring/i)
 assert.deepEqual(bad,[])
 console.log(name,stats,'saved spring 2',dir)
 },{viewport:touch?{width:844,height:390}:{width:1536,height:864},hasTouch:touch,isMobile:touch})
}
