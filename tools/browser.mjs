import {chromium} from 'playwright-core'
import fs from 'node:fs'
import {fileURLToPath,pathToFileURL} from 'node:url'
export const dir=process.env.BB_SCRATCH || 'test-results'
fs.mkdirSync(dir,{recursive:true})
export const url=process.env.BB_URL || 'http://127.0.0.1:5284/?lab'
export async function browser(script,options={}){
 const executablePath=process.env.BB_CHROMIUM||process.env.HOME+'/Library/Caches/ms-playwright/chromium_headless_shell-1254/chrome-headless-shell-mac-arm64/chrome-headless-shell'
 const b=await chromium.launch({executablePath,headless:true})
 try{
 const p=await b.newPage({viewport:{width:1280,height:720},...options})
 const errors=[]
 p.on('pageerror',e=>{console.error(e);errors.push(String(e))})
 p.on('console',m=>{if(['error','warning'].includes(m.type()))console.log(m.text().slice(0,280))})
 await p.goto(url,{waitUntil:'load'})
 await p.waitForFunction(()=>document.getElementById('loading')?.hidden,null,{timeout:12000})
 await p.evaluate(()=>document.fonts.ready)
 const shot=async(name,params={})=>p.screenshot({path:dir+'/'+name+'.png',...params})
 await script(p,shot)
 if(errors.length)throw Error(errors[0])
 } finally{await b.close()}
}
if(process.argv[1]===fileURLToPath(import.meta.url))await browser(async(p,shot)=>{
 await p.waitForTimeout(570)
 await shot('home')
 console.log(await p.evaluate(()=>({screen:window.lab?.scene.frameId,action:lab.g.action?.id,t:lab.g.time,p:lab.g.p,canvas:document.querySelector('canvas').getBoundingClientRect().toJSON()})))
 await p.keyboard.press('e')
 await p.waitForTimeout(1610);await shot('street')
 await p.keyboard.press('Escape');await shot('pause')
})
