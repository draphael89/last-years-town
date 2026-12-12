import test from 'node:test'
import assert from 'node:assert/strict'
import {Game} from '../src/game/game'
import {idle} from '../src/game/types'
import {pinAction} from '../src/game/carpentry'
import {pin} from '../src/game/town'
import {notch,windowFor,equip,givePerk,magazine} from '../src/game/player'
import {spawn} from '../src/game/enemies'
import {vec} from '../src/game/math'
import {readBook,fresh} from '../src/game/history'
import {earnTime} from '../src/game/fortune'
import {tools} from '../src/game/items'

test('a swap during any roll tick is taken exactly once on landing',()=>{
 for(let at=1;at<=24;at++){
 const g=new Game();g.transition=0
 const next=g.p.pocket[1]
 g.step({...idle(),dodge:true})
 assert.equal(g.p.dash,24)
 for(let t=1;t<=30;t++){
 g.step({...idle(),swap:t===at})
 assert.equal(g.p.item,t<24?0:next)
 assert.equal(g.p.swapQueued,t<24&&t>=at)
 }
 }
})
test('hit stop preserves swap, deploy and reload edges',()=>{
 const g=new Game()
 g.enter(2,'mill');g.transition=0;g.freeze=3
 const t=g.p.pocket[1]
 g.p.load[t]--
 g.step({...idle(),swap:true,pin:true,reload:true})
 for(let i=0;i<3;i++)g.step(idle())
 assert.equal(g.p.item,t)
 assert(g.screen)
 assert(g.p.reload)
 g.step(idle());assert(g.screen)
})
test('shutter, plank and cross-to-recover prompts describe the same pin',()=>{
 const g=new Game()
 assert.equal(pinAction(g),'board')
 pin(g);assert.equal(pinAction(g),'pryDoor')
 g.enter(1,'autumn')
 assert.equal(pinAction(g),'pryDoor')
 pin(g);assert.equal(pinAction(g),'brace')
 g.room.place='post';g.stage='boss';g.wave=0;g.pried=false
 assert.equal(pinAction(g),'brace')
 pin(g);assert.equal(pinAction(g),'pull')
 g.screen=null;assert.equal(pinAction(g),'recover')
 pin(g);assert.equal(pinAction(g),'recover')
 g.stage='clear';assert.equal(pinAction(g),'none')
})
test('9 exact timing ticks on all seven tools, including speed perk, single reward for one input',()=>{
 for(const fast of [true,false])for(let i=0;i<tools.length;i++){
 const g=new Game()
 g.enter(4,'works');g.stage='boss';g.transition=0;g.charms=[]
 if(fast)givePerk(g.p,4)
 equip(g,i)
 const w=windowFor(g.p)
 let count=0
 for(let r=1;r<=w.total;r++){
 g.p.reload=r
 if(notch(g.p))count++
 }
 assert.equal(count,9)
 g.p.load[i]=0
 g.p.reload=w.first+1
 g.step({...idle(),reload:true});assert.equal(g.p.result,'early')
 g.step({...idle(),reload:true});assert(!g.p.snap);assert.equal(g.stats.snaps,0)
 g.p.spent=false;g.p.reload=w.last
 g.step({...idle(),reload:true});assert.equal(g.p.result,'gold')
 assert.equal(g.p.load[i],magazine(g.p));assert(g.p.snap)
 g.step({...idle(),shoot:true})
 assert.equal(g.stats.bossSnaps,1);assert(!g.p.snap)
 assert.equal(g.shots[0].damage,tools[i].power*1.5)
 }
})
test('testing the pressure gives no rewards, persists no damage and allows a normal descent',()=>{
 const g=new Game(fresh(82453));g.transition=0
 g.track=true
 for(let i=0;i<535&&!g.practice.rest;i++)g.step({...idle(),shoot:true,reload:notch(g.p)})
 assert(g.events.some(e=>e.kind==='pressure'&&e.id>0))
 assert(g.practice.gold>0)
 assert.equal(g.stats.settled+g.stats.snaps+g.cash,0)
 assert.equal(g.book.year,1)
 g.step({...idle(),use:true})
 assert.equal(g.room.index,1)
 assert(!g.enemies.some(e=>e.meter))
 assert(!g.p.snap)
})
test('three crossings each earn a whole second. A dry receipt carries race numbers into the ledger',()=>{
 let data=''
 const g=new Game(fresh(),b=>data=JSON.stringify(b))
 g.enter(4,'works');g.transition=0;g.stage='boss';g.enemies=[]
 const e=spawn(g,'shrike',vec(125,155),0,90)
 for(let i=0;i<5;i++)earnTime(g)
 assert.equal(g.refills,3);assert.equal(g.water,g.waterMax+180)
 e.hp=e.max*.125;g.water=1
 g.step(idle())
 assert.equal(g.lastHit,'dry')
 assert.deepEqual(readBook(data).history[0].race,{remaining:13,snaps:0,reloads:0,refills:3})
})
test('buffering an input through hit-stop does not refresh keepsake cooldowns or hide their cues',()=>{
 const g=new Game()
 g.enter(2,'mill');g.transition=0
 g.charms=[12];g.spark[12]=20;g.flare[3]=30;g.rafters=12;g.freeze=1
 g.step({...idle(),use:true})
 g.step(idle())
 assert.deepEqual([g.spark[12],g.flare[3],g.rafters],[19,29,11])
})
test('a plank follows the current aim sample, including a flick toward the right on the pin tick',()=>{
 const g=new Game()
 g.enter(4,'works');g.transition=0
 g.blocks=[]
 g.step({...idle(),aim:vec(470,204),pin:true})
 assert(g.screen)
 assert.deepEqual([g.screen.x,g.screen.y,g.p.angle],[278,204,0])
})
test('the receipt only counts gold windows that actually open before the last tick',()=>{
 for(const early of [true,false]){
 const g=new Game()
 g.enter(4,'works');g.transition=0;g.stage='boss';g.enemies=[];g.charms=[]
 spawn(g,'shrike',vec(125,155),0,300)
 equip(g,3);g.p.load[3]=0
 g.water=early?12:49
 while(!g.done)g.step({...idle(),reload:notch(g.p)})
 const r=g.book.history[0].race!
 assert.deepEqual([r.snaps,r.reloads],early?[0,0]:[1,1])
 }
})
test('the last six reveal frames hold shot, swap, dodge and directed plank inputs for the first live tick',()=>{
 for(let lead=1;lead<=7;lead++)for(const press of ['dodge','shoot','swap','pin']as const){
 const g=new Game()
 g.enter(2,'mill');g.blocks=[];g.fxQueue=[]
 g.transition=lead
 const kit=g.p.pocket[1]
 g.step({...idle(),y:1,aim:vec(402,204),[press]:true})
 while(g.transition)g.step(idle())
 assert.equal(g.time,0);assert.equal(g.p.item,0)
 assert.equal(g.fxQueue.length,0)
 g.step(idle())
 const buffered=lead<=6
 const p=g.p
 assert.equal(g.time,1)
 assert.equal(p.dash===24,buffered&&press==='dodge')
 assert.equal(!!g.shots.length,buffered&&press==='shoot')
 assert.equal(p.item===kit,buffered&&press==='swap')
 assert.equal(!!g.screen,buffered&&press==='pin')
 if(g.screen)assert.deepEqual([g.screen.x,g.screen.y],[278,204])
 if(p.dash)assert.equal(p.dashAngle,Math.PI/2)
 if(g.shots.length)assert.equal(p.angle,0)
 }
})
