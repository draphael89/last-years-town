import test from 'node:test'
import assert from 'node:assert/strict'
import {Game} from '../src/game/game'
import {fresh,readBook} from '../src/game/history'
import {idle} from '../src/game/types'
import {doorAt,handles,onGrip,NIGHT_KEYS,EXPOSURE} from '../src/game/summer'
import {damage} from '../src/game/shots'
import {meet} from '../src/game/town'
import {aim,vec,along} from '../src/game/math'

function pair(seed=2715){
 const g=new Game(fresh(seed))
 g.enter(1,'autumn')
 g.p.item=4
 g.finish(false);g.home();g.enter(1,'autumn')
 g.enemies=[];g.stage='tenant';meet(g);g.choose(1)
 if(g.dialog)g.choose(0)
 assert.equal(g.partner?.tool,4)
 g.enter(3,'rain');g.stage='clear'
 const door=g.actions.find(a=>a.id==='summer')!
 door.act();g.choose(0)
 g.transition=0
 g.track=true
 return g
}
function over(g:Game,from=0){
 const n=g.night!,parts=doorAt(n)
 Object.assign(g.p,parts[from],{dash:0,dashCD:0})
 const d=along(aim(parts[from],parts[1-from]))
 for(let i=0;i<24;i++)g.step({...idle(),...d,dodge:!i})
 assert(n.open)
}
test('either hand can open every lock with one real jump, then her old tool answers',()=>{
 for(let j=0;j<handles.length;j++)for(const from of [0,1]){
 const g=pair()
 g.night!.order[0]=j
 over(g,from)
 const n=g.night!
 assert(n.spent===1&&n.hand)
 assert.deepEqual(n.hand,doorAt({...n,spent:0})[from])
 assert(n.open>EXPOSURE-22)
 for(let i=0;i<8;i++)g.step(idle())
 assert(g.fxQueue.some(f=>f.name==='fire'&&f.tone==='4'))
 }
})
test('a false start costs nothing and the sealed cicada cannot be destroyed with ordinary fire',()=>{
 const g=pair(),e=g.enemies[0],n=g.night!
 assert.equal(onGrip(n,g.p),-1)
 for(let i=0;i<86;i++){
 g.step({...idle(),x:i<24?-1:0,y:i===0?-1:0,dodge:i===0,shoot:true})
 damage(g,e,100000,0,'ink')
 }
 assert.equal(n.spent,0);assert.equal(n.bills,0)
 assert.equal(e.hp,e.max)
})
test('damage stops at each third. After three seals the new neighbor and signature persist',()=>{
 const g=pair(),e=g.enemies[0],n=g.night!
 for(let i=0;i<3;i++){
 over(g)
 damage(g,e,20000,0,null)
 damage(g,e,20000,0,null)
 assert.equal(n.bills,i+1)
 assert.equal(e.hp,e.max*(2-i)/3)
 for(let j=0;j<148;j++)g.step(idle())
 }
 assert.equal(g.stage,'clear')
 g.actions.find(a=>a.id==='charter')!.act()
 g.choose(0)
 const book=readBook(JSON.stringify(g.book))
 assert.equal(book.wins,1)
 assert.equal(book.ida,2)
 assert.equal(book.ward,'share')
 assert.deepEqual(book.history[0].night,{friend:1,keys:3,bills:3})
 const next=new Game(book)
 assert(!next.partner)
 assert(next.actions.some(a=>a.id==='ida'))
})
test('leftover damage survives a closing. Three misses settle the impossible case early',()=>{
 const g=pair(),e=g.enemies[0],n=g.night!
 for(let i=0;i<3;i++){
 over(g)
 damage(g,e,1,0,null)
 e.cd=2000
 for(let j=0;j<EXPOSURE+65;j++)g.step(idle())
 assert(e.hp<e.max-i)
 }
 assert.equal(g.lastHit,'summer')
 assert.equal(g.book.history[0].night?.keys,3)
 assert.equal(g.book.history[0].race,undefined)
 assert.equal(g.stage,'lost')
})
test('the new stair requires a key and never replaces the well',()=>{
 const g=pair()
 g.enter(3,'rain');g.stage='clear'
 assert(g.actions.some(a=>a.id==='works')&&g.actions.some(a=>a.id==='summer'))
 g.partner=null
 assert(!g.actions.some(a=>a.id==='summer'))
 g.enter(4,'summer')
 assert.equal(g.room.place,'rain')
 g.enter(4,'works')
 assert.equal(g.room.place,'works')
})
test('two misses still leave three winnable keys. No extra tank refills in the root chamber.',async()=>{
 const g=pair(),n=g.night!,e=g.enemies[0]
 const {earnTime}=await import('../src/game/fortune')
 earnTime(g);assert.equal(g.refills,0)
 e.cd=6000
 for(let i=0;i<NIGHT_KEYS;i++){
 over(g)
 if(i>=2)damage(g,e,5000,0,null)
 for(let j=0;j<EXPOSURE+70&&!g.done&&g.stage==='boss';j++)g.step(idle())
 assert(!g.done)
 }
 assert.equal(n.spent,5)
 assert.equal(n.bills,3)
 assert.equal(g.stage,'clear')
})
