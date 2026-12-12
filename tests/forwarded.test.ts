import test from 'node:test'
import assert from 'node:assert/strict'
import {Game} from '../src/game/game'
import {fresh,readBook} from '../src/game/history'
import {think} from '../src/game/enemies'
import {drops} from '../src/game/patterns'
import {formation} from '../src/game/encounters'
import {tools} from '../src/game/items'

function miss(seed:number,tool:number,boarded=false,wet=false){
 const g=new Game(fresh(seed))
 g.year.boarded=boarded;g.year.wet=wet
 g.enter(1,'autumn')
 assert.deepEqual(g.enemies.map(e=>e.kind).sort(),['baker','squirrel'])
 g.p.item=tool;g.p.coat=tool%4
 g.finish(Boolean(seed%2))
 const h=new Game(readBook(JSON.stringify(g.book))!)
 h.enter(1,'autumn')
 return h
}
test('last spring sends a courier with the exact load, once, with every ray announced',()=>{
 for(let i=0;i<tools.length;i++){
 const g=miss(7821+i,i)
 const [e,mate]=g.enemies
 assert.equal(e.kind,'squirrel')
 assert(e.forwarded&&!mate.forwarded)
 assert.equal(e.load,i)
 assert.equal(e.coat,i%4)
 g.enemies=[e]
 for(let t=0;t<70&&!e.wind;t++)think(g)
 assert.equal(e.attack,'copy')
 assert.equal(e.wind,30)
 assert.equal(e.traces.length,e.rays.length)
 assert.equal(e.rays.length,[3,3,0,9,17,10,7][i])
 const marks=drops(e).length
 if(!e.rays.length)assert(marks)
 while(e.wind)think(g)
 assert.equal(e.cycle,1)
 assert.equal(g.shots.length,e.rays.length)
 assert.equal(g.delays.length,marks+(i===1?3:0))
 for(let t=0;t<105&&!e.wind;t++)think(g)
 assert.equal(e.attack,'band')
 }
})
test('the witness and the kingfisher remember the previous house and water supply',()=>{
 const kind=(seed:number,b:boolean,w:boolean)=>{
 const g=miss(seed,2,b,w)
 const x=g.enemies[1].kind
 assert.equal(formation(g,0)[1].kind,x)
 return x
 }
 const choices=new Set(),neighbors=new Set()
 for(let i=0;i<20;i++){
 assert.equal(kind(273+i,true,false),'crow')
 assert.equal(kind(273+i,false,true),'fisher')
 choices.add(kind(273+i,true,true))
 neighbors.add(kind(273+i,false,false))
 }
 assert.deepEqual(choices,new Set(['crow','fisher']))
 assert.deepEqual(neighbors,new Set(['baker','squirrel']))
})
