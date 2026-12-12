import {Game} from '../src/game/game'
import {startLesson,practiceCue,endLesson} from '../src/game/lesson'
import {idle} from '../src/game/types'
import {vec} from '../src/game/math'
import {bolt} from '../src/game/shots'
import {stampSite} from '../src/view/stamp'
import assert from 'node:assert/strict'
import test from 'node:test'

function next(g:Game,fn:()=>unknown,limit=275){
 for(let i=0;i<limit;i++){
 if(fn())return
 g.step(idle())
 }
 throw Error('No practice transition')
}
const street=(g:Game)=>structuredClone([g.p,g.stats,g.cash,g.marks,g.spark,g.charms,g.blocks,g.enemies,g.year,g.book,g.shots,g.serial,g.tea,g.delays])
test('first lesson holds a genuine shot for a turn. The live lesson leaves accounting and kit untouched',()=>{
 const g=new Game()
 g.p.item=1;g.p.load[1]=2;g.p.stamp='ink';g.p.counter=2
 const before=street(g)
 startLesson(g)
 assert.equal(practiceCue(g),'jump')
 g.step({...idle(),x:1,dodge:true})
 next(g,()=>g.lesson!.paused)
 assert.equal(g.p.stamp,'band');assert.equal(g.stats.replies,0)
 const hold=g.p.dash
 for(let i=0;i<89;i++)g.step({...idle(),x:1,dodge:i%5===0})
 assert.equal(g.p.dash,hold)
 g.step({...idle(),y:-1,dodge:true})
 next(g,()=>g.lesson!.result==='sent')
 assert.equal(g.stats.replies,1)
 next(g,()=>g.lesson!.live)
 assert.equal(practiceCue(g),'wait')
 next(g,()=>g.shots[0]?.x<253)
 assert.equal(practiceCue(g),'jump')
 g.step({...idle(),x:1,dodge:true})
 for(let i=0;i<4;i++)g.step(idle())
 g.step({...idle(),y:-1,dodge:true})
 next(g,()=>g.lesson!.result==='sent')
 assert(!g.lesson!.paused)
 assert.equal(g.stats.replies,1)
 next(g,()=>!g.lesson)
 assert.deepEqual(street(g),before)
})
test('a miss and a catch without a turn can be retried, and use exits without descending',()=>{
 const g=new Game(),before=street(g)
 startLesson(g)
 g.step({...idle(),y:-1,dodge:true})
 next(g,()=>g.lesson!.result==='miss')
 next(g,()=>!g.lesson!.result)
 g.step({...idle(),x:1,dodge:true})
 next(g,()=>g.lesson!.paused)
 g.step({...idle(),y:1,dodge:true})
 next(g,()=>g.lesson!.live)
 next(g,()=>g.shots[0]?.x<255)
 g.step({...idle(),x:1,dodge:true})
 next(g,()=>g.lesson!.result==='caught')
 g.step({...idle(),use:true})
 assert(!g.lesson)
 assert.deepEqual(street(g),before)
})
test('a practice reply cannot survive a room transition or advance the ledger',()=>{
 const g=new Game()
 startLesson(g)
 g.step({...idle(),x:1,dodge:true})
 next(g,()=>g.p.tagged)
 g.enter(1,'autumn')
 endLesson(g)
 assert(!g.p.stamp&&!g.lesson)
 assert.equal(g.room.index,1)
 assert.equal(g.stats.replies+g.stats.dodges+g.stats.stolen,0)
})
test('a returning stamp avoids an incoming lane even before the threat reaches it',()=>{
 const g=new Game()
 const mark=vec(245,154)
 const open=stampSite(mark,g,false)
 assert.equal(open.x,245)
 bolt(g,vec(292,115),Math.PI,2.5,'crow','feather')
 const away=stampSite(mark,g,false)
 assert(Math.abs(away.x-open.x)>30||Math.abs(away.y-open.y)>30)
 assert(stampSite(mark,g,true).compact)
})
