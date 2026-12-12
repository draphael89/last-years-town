import {fresh,draft} from '../src/game/history'
import {inspect,walls,choosePlan,move,canStand} from '../src/world/geometry'
import {routeTerrain} from '../src/game/terrain'
import {prng,vec,along} from '../src/game/math'
import {Game} from '../src/game/game'
import {formation,count} from '../src/game/encounters'
import assert from 'node:assert/strict'
import test from 'node:test'
test('opening, fully occupied towns and both loot routes all pass the same flood fill',()=>{
 const r=prng(41184),layouts=new Set()
 let checks=0
 const seedWithBlockedLever=1662583410
 assert(inspect(walls(choosePlan(seedWithBlockedLever,true))))
 for(let i=0;i<2200;i++){
 const seed=Math.floor(r()*4294967296)
 const book=fresh(seed),first=draft(book)
 layouts.add(first.plan.layout)
 assert(inspect(walls(first.plan)))
 const next=draft({...book,saved:['pip','roan','fen'],year:i+2})
 assert(inspect(walls(next.plan)),'stall '+seed)
 for(const mill of [true,false]){
 const terrain=routeTerrain(seed,mill)
 assert(inspect(terrain),'terrain '+seed)
 checks++
 const p=vec(256,204)
 for(let n=0;n<20;n++){
 move(p,along(r()*2*Math.PI,5.7),terrain)
 assert(canStand(p,terrain,6))
 }
 }
 }
 console.log(layouts.size,'distinct first-year plans and',checks,'passable routes')
 assert(layouts.size>=6)
})
test('districts have multiple recognizable encounter combinations and a stable replay',()=>{
 const results=[new Set<string>(),new Set<string>()]
 const r=prng(7)
 for(let i=0;i<256;i++){
 const seed=Math.floor(r()*4294967296)
 for(const branch of [0,1]){
 const g=new Game(fresh(seed));g.branch=branch
 g.enter(2,branch?'mill':'orchard')
 const route=()=>Array.from({length:count(g)},(_,n)=>formation(g,n).map(e=>e.kind).join('-')).join('/')
 const record=route();results[branch].add(record)
 assert.equal(record,route())
 }
 }
 console.log('Distinct species orders',results.map(s=>s.size))
 assert(results.every(s=>s.size>=16))
})
