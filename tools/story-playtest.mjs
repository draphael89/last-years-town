import {browser,dir} from './browser.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const detour=Boolean(process.env.BB_DETOUR)
await browser(async(p,snap)=>{
 async function ready(){
 await p.waitForFunction(()=>window.lab?.g.time>1)
 await p.evaluate(async()=>{
 const {g,scene,hud}=lab
 scene.manual=true
 const pilot=await import('/tools/pilot.ts')
 Object.assign(lab,pilot)
 lab.sync=()=>{scene.draw();return {hp:g.p.hp,stage:g.stage,year:g.book.year,old:g.room.old?.number,room:g.room.index,dialog:g.dialog?.id,saved:g.book.saved,cash:g.cash,shell:g.shell,tool:g.p.item,stamp:g.p.stamp,water:g.water,gear:g.charms.slice(),snaps:g.events.filter(e=>e.kind==='snap').length,oldTool:g.room.old?.tool,oldCoat:g.room.old?.coat,coat:g.p.coat,oldBoard:g.room.old?.boarded,place:g.room.place,guest:g.book.guest,envelopes:g.events.filter(e=>e.kind==='return egg').length,cache:g.cache,stamps:g.cash,redrawn:g.redrawn}}
 lab.walk=id=>{
 for(let t=0;t<380;t++){
 const pad=lab.navigate(g,id),ready=!g.p.dash&&!g.transition&&!g.freeze
 if(g.dialog)throw Error('in dialogue '+g.dialog.id)
 scene.simulate(pad,true)
 if(pad.use&&ready)return lab.sync()
 }
 throw Error('stuck going to '+id+' at '+JSON.stringify([g.p.x,g.p.y,g.action?.id]))
 }
 lab.fight=(to,limit=4800)=>{
 let act=lab.idle()
 for(let t=0;t<limit;t++){
 if(g.dialog||g.done||g.stage==='clear'||g.stage==='tenant')break
 if(to==='egg'&&g.nests.some(n=>n.latched&&n.count<135))break
 if(to==='boss'&&g.stage==='boss'&&g.enemies.some(e=>e.wind>2))break
 if(to==='rain'&&g.room.index===3&&g.time>100)break
 if(to==='ring'&&g.enemies.some(e=>e.r>14)&&g.shots.filter(s=>s.owner!=='nell').length>=14&&g.shots.some(s=>s.age>22&&s.owner!=='nell'))break
 if(to==='tenant'&&g.stage==='duel'&&g.enemies.some(e=>e.wind>5))break
 if(t%7===0){
 act=pilot.choice(g,2)
 const egg=g.nests.find(n=>n.real)
 if(egg){
 const dist=Math.hypot(egg.x-g.p.x,egg.y-g.p.y)
 if(dist>12||egg.latched){
 act.x=egg.x-g.p.x;act.y=egg.y-g.p.y
 act.dodge=egg.latched&&dist<54
 }
 }
 // Aim a plank into the next threat and tap reload while the gold segment is lit.
 if(g.p.reload>0&&!g.p.spent&&g.p.reload>=12&&g.p.reload<=19)act.reload=true
 act.pin=g.stage==='boss'&&!g.screen&&!g.pinUsed&&g.shots.some(s=>s.owner!=='nell'&&Math.hypot(s.x-g.p.x,s.y-g.p.y)<48)
 }
 scene.simulate(act,true);act.dodge=false;act.pin=false;act.reload=false
 }
 return lab.sync()
 }
 })
 }
 let record={}
 async function doIt(name,fn,shot=true){
 const state=await p.evaluate(fn)
 record[name]=state;console.log(name,state.stage,state.hp,state.room,state.dialog||'',state.saved)
 if(shot){await p.waitForTimeout(state.dialog||state.stage==='won'||state.stage==='lost'?280:60);await snap((detour?'second-':'story-')+name)}
 return state}
 await ready()
 await doIt('board',()=>{lab.step(1,{swap:true,pin:true});return lab.sync()})
 await doIt('flood',()=>lab.walk('water'))
 await doIt('before',()=>{lab.walk('well');lab.step(80);return lab.sync()})
 const loss=await doIt('loss',()=>{lab.step(1400);return lab.sync()})
 assert.equal(loss.stage,'lost')
 await p.reload();await ready()
 const newyear=await doIt('year2',()=>lab.sync())
 assert.equal(newyear.year,2)
 const old=await doIt('chalk',()=>{lab.walk('well');lab.step(34);return lab.sync()})
 assert.equal(old.oldTool,1);assert.equal(old.oldBoard,true);assert.notEqual(old.coat,old.oldCoat)
 await doIt('boss',()=>lab.fight('boss'))
 await doIt('ring',()=>lab.fight('ring'))
 let s=await doIt('tenant',()=>lab.fight())
 assert.equal(s.stage,'tenant')
 await doIt('letter',()=>lab.walk('tenant'))
 await doIt('duel',()=>{lab.hud.activate(0);return lab.fight('tenant')})
 s=await doIt('heirloom',()=>lab.fight())
 if(s.dialog==='inherit')s=await doIt('key',()=>{lab.hud.activate(0);return lab.sync()})
 assert.equal(s.dialog,'rescue')
 s=await doIt('clear',()=>{lab.hud.activate(0);lab.step(35);return lab.sync()})
 assert.equal(s.tool,1)
 await doIt('shop',()=>lab.walk('shop'))
 await doIt('trade',()=>{lab.hud.activate(0);return lab.sync()},false)
 await doIt('reward',()=>lab.walk('reward'))
 const parcel=await doIt('claimed',()=>{let ret=lab.g.dialog.choices.findIndex(c=>c.name.startsWith('Return to sender'));if(!lab.g.dialog.choices[1].icon?.startsWith('relic')&&ret>=0)lab.hud.activate(ret);lab.hud.activate(1);return lab.sync()},false)
 if(detour){
 await doIt('entry',()=>lab.walk('post'))
 await doIt('clerk',()=>{lab.hud.activate(0);return lab.fight('egg')})
 const letter=await doIt('clerkPrize',()=>lab.fight())
 assert.equal(letter.dialog,'post')
 assert.ok(letter.envelopes>0)
 const returned=await doIt('returned',()=>{lab.hud.activate(0);lab.step(40);return lab.sync()})
 assert.equal(returned.cache,true)
 assert.equal(returned.place,'autumn');assert.equal(returned.redrawn,parcel.redrawn)
 assert.equal(returned.shell,parcel.shell);assert.equal(returned.guest,2)
 assert.ok(returned.gear.length>parcel.gear.length)
 await doIt('mill',()=>{lab.walk('mill');lab.step(150);return lab.sync()})
 }else await doIt('orchard',()=>{lab.walk('orchard');lab.step(65);return lab.sync()})
 s=await doIt('orchardKey',()=>lab.fight())
 if(s.dialog==='rescue')await p.evaluate(()=>lab.hud.activate(0))
 await doIt('orchardLoot',()=>{lab.walk('reward');lab.hud.activate(1);return lab.sync()},false)
 await doIt('rain',()=>{lab.walk('down');return lab.fight('rain')})
 s=await doIt('rainKey',()=>lab.fight())
 if(s.dialog==='rescue')await p.evaluate(()=>lab.hud.activate(0))
 await doIt('rainLoot',()=>{lab.walk('reward');let d=lab.g.dialog;let j=d.choices.findIndex(c=>c.name.startsWith('Return to sender'));if(!d.choices[1].icon?.startsWith('relic')&&j>=0)lab.hud.activate(j);lab.hud.activate(1);return lab.sync()},false)
 await doIt('pump',()=>{lab.walk('works');return lab.fight('boss')})
 await doIt('shrike',()=>lab.fight('ring'))
 s=await doIt('settled',()=>lab.fight())
 assert.equal(s.stage,'clear')
 await doIt('choice',()=>lab.walk('charter'))
 s=await doIt('victory',()=>{lab.hud.activate(0);lab.step(43);return lab.sync()})
 assert.equal(s.stage,'won')
 await p.reload();await ready()
 const next=await doIt('next',()=>lab.sync())
 assert.deepEqual(next.saved,detour?['fen','roan']:['fen','pip','roan']);assert.equal(next.year,3)
 assert.equal(next.hp,7)
 if(detour){
 assert.equal(next.guest,2)
 const talk=await doIt('letterbox',()=>lab.walk('clerk'));assert.equal(talk.dialog,'post')
 await doIt('thirdStreet',()=>{lab.hud.activate(0);lab.walk('well');lab.step(62);return lab.sync()})
 await doIt('thirdTenant',()=>lab.fight())
 const old=await doIt('secondKey',()=>lab.walk('tenant'))
 assert.equal(old.old,2)
 await doIt('thirdClear',()=>{lab.hud.activate(1);return lab.sync()},false)
 await doIt('thirdOrchard',()=>{lab.walk('orchard');return lab.fight()})
 const depth=await doIt('twoBelow',()=>{if(lab.g.dialog)lab.hud.activate(0);lab.walk('down');return lab.fight('rain')})
 assert.equal(depth.old,1);assert.equal(depth.oldBoard,true)
 await doIt('thirdMeeting',()=>lab.fight())
 const original=await doIt('firstLetter',()=>lab.walk('tenant'))
 assert.equal(original.oldTool,1)
 }
 fs.writeFileSync(dir+(detour?'/second':'/story')+'.json',JSON.stringify(record,null,2))
})
