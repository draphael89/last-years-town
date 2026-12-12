import {browser,dir} from './browser.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
// Attack fixture. Only the choice of species, position, attack and equipment is forced.
// Count every rendered warning through release at the 60 Hz simulation cadence.
await browser(async p=>{
 const {table,sheet,values}=await p.evaluate(async()=>{
 const {spawn,warn,durations}=await import('/src/game/enemies.ts')
 const {g,scene,score,view,step}=lab
 scene.manual=true
 score.prefs.sfx=score.prefs.music=false
 const tests=[['pangolin','parcel'],...['chorus','shiver','parade'].map(a=>['cicada',a]),...['linen','rinse','tracks'].map(a=>['heron',a]),['dormouse','scrump',0,'orchard'],['dormouse','band'],['beaver','surge',0,'mill'],['beaver','band'],['squirrel','band'],...[0,1,2,3,4,5,6].map(tool=>['squirrel','copy',tool]),['baker','lob'],['crow','call'],['crow','call',0,'mill'],['crow','band'],['fisher','dive'],['fisher','fan'],
 ['cuckoo','brood'],['cuckoo','fan'],...[0,1,2,3,4,5,6].map(tool=>['cuckoo','copy',tool]),
 ...['cart','stamp','fan'].map(attack=>['barnaby',attack]),
 ...[0,1,2,3,4,5,6].map(tool=>['hare','copy',tool]),['hare','band'],['hare','stamp'],
 ...['pin','sweep','wheel','dive','fan','stamp','hedge'].map(attack=>['shrike',attack])]
 const c=document.createElement('canvas')
 c.width=874;c.height=52+tests.length*78
 const brush=c.getContext('2d')
 brush.imageSmoothingEnabled=false;brush.fillStyle='#241d32';brush.fillRect(0,0,c.width,c.height)
 const label=(s,x,y,color='#ffebbe')=>{brush.font='16px "Jersey 10"';brush.fillStyle=color;brush.fillText(s,x,y)}
 label('Street survey   /   warning frames at 60 Hz',12,22,'#fec749')
 for(const [j,s] of ['Rest','First warning','Last warning','Release + 20 frames','+ 56 frames'].entries())label(s,148+[0,96,192,288,508][j],43)
 let i=0
 const table=[]
 const origin=view.v.c.canvas
 for(const [kind,attack,tool=0,district] of tests){
 g.home(); if(district)g.enter(2,district);else g.enter(kind==='shrike'?4:1,kind==='shrike'?'works':'autumn');if(kind==='cuckoo')g.room.place='post';g.p.item=tool
 g.enemies=[];g.blocks=[];g.events=[];g.stage='boss';g.transition=0;g.bannerT=g.toastT=0
 g.fxQueue.length=0;view.fx.clear()
 Object.assign(g.p,{x:240,y:184})
 const x=142,y=158
 const e=spawn(g,kind,{x,y},0,220,tool)
 if(kind==='squirrel'&&attack==='copy'){e.forwarded=true;e.coat=tool%4}
 if(attack==='tracks')g.tracks=Array.from({length:85},(_,k)=>({x:120+k*1.5,y:122+k*.73}))
 if(attack==='scrump')g.apples=[{x:211,y:155,branch:{x:190,y:132},age:63}]
 const line=52+i*78
 const take=(col)=>{
 const w=col<3?92:col===3?216:214,h=74
 const left=[0,96,192,288,508][col]
 brush.drawImage(origin,x-(col<3?46:61),y-49,w,h,148+left,line,w,h)
 }
 scene.draw();take(0)
 warn(g,e,attack)
 const d=durations[attack]
 let n=0,visible=0,min=200
 while(e.wind){
 scene.draw()
 if(!n)take(1);if(n===d-1)take(2)
 const image=view.v.c.getImageData(x-39,y-43,80,27).data
 let pixels=0
 for(let z=0;z<image.length;z+=4){
 if(image[z]===255&&((image[z+1]===41&&image[z+2]===89)||(image[z+1]===246&&image[z+2]===202)))pixels++
 }
 min=Math.min(min,pixels)
 if(pixels>=12)visible++
 if(g.p.hp<g.p.max)throw Error('early damage')
 scene.simulate(lab.idle(),true)
 if(++n>100)throw Error('never released')
 }
 const [tell,release]=['tell','attack'].map(t=>g.events.find(v=>v.kind===t))
 step(20);take(3);step(36);take(4)
 label(kind.toUpperCase()+'   '+attack+(district?' '+district:'')+(attack==='copy'?' '+tool:''),12,line+27)
 label(Math.floor(n*1000/60)+' ms   /   '+visible+' fr',12,line+49,'#79e6da')
 table.push({kind,attack,district,tool,n,visible,min,elapsed:release.at-tell.at})
 i++
 }
 const sheet=c.toDataURL()
 const pixels=brush.getImageData(0,0,c.width,c.height)
 for(let i=0;i<pixels.data.length;i+=4){
 const val=.2126*pixels.data[i]+.7152*pixels.data[i+1]+.0722*pixels.data[i+2]
 pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=val
 }
 brush.putImageData(pixels,0,0)
 return {table,sheet,values:c.toDataURL()}
 })
 for(const [name,data] of [['tells',sheet],['values',values]])fs.writeFileSync(dir+'/'+name+'.png',Buffer.from(data.split(',')[1],'base64'))
 fs.writeFileSync(dir+'/tells.json',JSON.stringify(table,null,2))
 console.table(table)
 for(const row of table){
 assert.equal(row.n,row.elapsed)
 assert.equal(row.visible,row.n)
 assert(row.n>=18)
 }
})
