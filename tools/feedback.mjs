import fs from 'node:fs'
import assert from 'node:assert/strict'
import {browser,dir} from './browser.mjs'
await browser(async p=>{
const {sheet,hook,gun,taps}=await p.evaluate(async()=>{
 const {g,view,scene,idle}=lab
 scene.manual=true
 const {equip}=await import('/src/game/player.ts')
 const {idle:blank}=await import('/src/game/types.ts')
 const {spawn}=await import('/src/game/enemies.ts')
 const {makeCanvas}=await import('/src/view/pixel.ts')
 const {vec,along,plus}=await import('/src/game/math.ts')
 const strip=makeCanvas(1350,1008),arc=makeCanvas(1280,672),tools=makeCanvas(1232,784)
 const canvas=view.v.c.canvas
 const taps=[]
 const start=(tool)=>{
 g.home();g.enter(2,'mill');g.transition=0;g.enemies=[];g.blocks=[];g.charms=[]
 g.toastT=g.bannerT=0;g.fxQueue=[];g.time=300
 Object.assign(g.p,vec(194,147))
 equip(g,tool)
 view.fx.clear()
 }
 const paint=pad=>{scene.simulate({...idle(),...pad},true);scene.draw()}
 for(let tool=0;tool<7;tool++){
 for(let dir=0;dir<8;dir++){
 start(tool)
 paint({shoot:true,aim:plus(g.p,along(dir*Math.PI/4,120))})
 tools.drawImage(canvas,156,108,77,56,154*dir,112*tool,154,112)
 }
 start(tool)
 for(let [i,at]of [0,1,2,3,4,5].entries()){
 if(!i)paint({aim:vec(400,147)})
 else paint({shoot:i===1,aim:vec(400,147)})
 strip.drawImage(canvas,171,116,75,48,225*i,144*tool,225,144)
 }
 start(tool)
 const target=spawn(g,'squirrel',vec(264,147),0,204)
 target.stun=204
 let hit=0,px=0
 for(let i=0;i<28;i++){
 scene.simulate({...blank(),shoot:i===0,aim:vec(337,147)})
 if(view.fx.strokes.marks.some(s=>s.key.startsWith('strike'))){
 const m=view.fx.strokes.marks.find(s=>s.key.startsWith('strike'))
 hit=i;px=Math.round(Math.hypot(target.x-m.x,target.y-m.y));break
 }
 }
 taps.push({tool,hit,px})
 }
 start(0)
 for(let j=0;j<28;j++){
 paint({x:j<8?1:0,y:j===8?1:0,dodge:!j||j===8})
 if(j%2===1){
 const k=(j-1)/2
 arc.drawImage(canvas,168,107,128,84,(k%4)*320,Math.floor(k/4)*168,320,168)
 }
 }
 return {sheet:strip.canvas.toDataURL(),hook:arc.canvas.toDataURL(),gun:tools.canvas.toDataURL(),taps}
})
for(const [k,v]of Object.entries({sheet,hook,gun}))fs.writeFileSync(dir+'/fx-'+k+'.png',Buffer.from(v.split(',')[1],'base64'))
console.table(taps)
assert(taps.every(t=>t.hit&&t.px<=13))
})
