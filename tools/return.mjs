import fs from 'node:fs'
import assert from 'node:assert/strict'
import {browser,dir} from './browser.mjs'
await browser(async(p,screen)=>{
 const result=await p.evaluate(async()=>{
 const {g,scene,view,idle}=lab
 scene.manual=true
 const {vec,pos,TAU}=await import('/src/game/math.ts')
 const {spawn}=await import('/src/game/enemies.ts')
 const {bolt}=await import('/src/game/shots.ts')
 const {makeCanvas}=await import('/src/view/pixel.ts')
 const page=makeCanvas(1260,768)
 g.enter(2,'mill')
 g.time=160;g.transition=0;g.blocks=g.blocks.filter(s=>s.x>291||s.y<88||s.x<146||s.y>214);g.enemies=[]
 g.bannerT=g.toastT=0
 const p=g.p
 Object.assign(p,vec(168,183))
 g.charms=[]
 const bird=spawn(g,'fisher',vec(101,87),0,184)
 Object.assign(bird,vec(101,87))
 bird.stun=240
 const miller=spawn(g,'beaver',vec(418,192),0,181)
 miller.stun=240
 const post=spawn(g,'squirrel',vec(361,116),0,184)
 post.stun=240
 const items=['band','dough','ink','feather']
 for(let i=0;i<35;i++){
 const a=-.35+i*.049
 for(let j of [0,1]){
 const s=bolt(g,bird,a,1.09,'fisher',items[3])
 const r=147+j*48
 Object.assign(s,vec(bird.x+Math.cos(a)*r,bird.y+Math.sin(a)*r))
 }
 }
 const shot=bolt(g,bird,Math.PI*.26,1.03,'fisher','feather')
 Object.assign(shot,vec(194,177))
 const frame=async()=>{
 scene.draw()
 await new Promise(r=>scene.game.events.once('postrender',r))
 }
 lab.nextShot=async(start,end)=>{
 for(let j=start;j<=end;j++){
 scene.simulate({...idle(),dodge:j===0||j===8,x:+(j===0),y:j===8?-1:0})
 if(j%2===0&&j<24){
 scene.draw()
 const i=Math.floor(j/2)
 page.drawImage(view.v.c.canvas,127,90,140,128,i%3*420,Math.floor(i/3)*192,210,192)
 page.filter="grayscale(100%)";page.drawImage(view.v.c.canvas,127,90,140,128,i%3*420+210,Math.floor(i/3)*192,210,192)
 page.filter="none"
 }
 }
 await frame()
 return {image:end>=24?page.canvas.toDataURL():null,stats:g.stats,shots:g.shots.filter(s=>s.owner!=='nell').length,stamp:g.p.stamp,life:p.hp}
 }
 return lab.nextShot(0,7)
 })
 await screen('stampA')
 console.log(result)
 await p.evaluate(()=>lab.nextShot(8,12));await screen('stampB')
 const res=await p.evaluate(()=>lab.nextShot(13,29))
 fs.writeFileSync(dir+'/mailstrip.png',Buffer.from(res.image.split(',')[1],'base64'))
 delete res.image
 console.log(res)
 assert.equal(res.stats.stolen,1)
 assert.equal(res.stats.replies,1)
},{viewport:{width:1536,height:864}})

