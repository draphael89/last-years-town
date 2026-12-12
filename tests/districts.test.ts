import {Game} from '../src/game/game'
import {parcel,routes} from '../src/game/fortune'
import {fresh} from '../src/game/history'
import {prng,vec} from '../src/game/math'
import {inspect,canStand,START} from '../src/world/geometry'
import {clearLine} from '../src/game/sight'
import {meterSpot} from '../src/game/practice'
import {spawn,think} from '../src/game/enemies'
import {routeTerrain} from '../src/game/terrain'
import assert from 'node:assert/strict'
import test from 'node:test'

test('saved streets inherit both branches without moving the original well or blocking the pump',()=>{
 const rand=prng(73239)
 for(let i=0;i<1000;i++){
 const g=new Game(fresh(Math.floor(rand()*2**32)))
 const plan=structuredClone(g.year.plan)
 const gauge=meterSpot(g)
 assert(canStand(gauge,g.blocks,17))
 assert(clearLine(START,gauge,g.blocks),'starting practice lane '+g.year.plan.seed)
 g.book.history=[g.year,g.year]
 for(const dir of [0,1]){
 g.branch=dir
 g.enter(3,'rain')
 assert(inspect(g.blocks))
 assert(g.blocks.some(b=>b.kind===(dir?'lock':'stock')),'route spill '+g.room.seed)
 assert.deepEqual(g.room.old!.plan,plan)
 }
 g.enter(4,'works')
 assert(inspect(g.blocks))
 }
})
test('sightline recovery breaks a standoff without changing the attack mid-tell',()=>{
 const g=new Game(fresh(3661703350));g.enter(2,'orchard')
 g.blocks=routeTerrain(g.room.seed,false)
 g.enemies=[];Object.assign(g.p,vec(305.78,131.76))
 const e=spawn(g,'squirrel',vec(394.14,77.69),0,15)
 assert(!clearLine(e,g.p,g.blocks))
 let found=false
 for(let i=0;i<800;i++){
 think(g)
 if(clearLine(e,g.p,g.blocks)){found=true;break}
 }
 assert(found)
})
test('a posted delivery survives opening, comparing, closing and choosing the route',()=>{
 const seed=prng(21098712)
 for(let i=0;i<200;i++){
 const g=new Game(fresh(Math.floor(seed()*2**32)))
 g.enter(1,'autumn');g.stage='clear';g.redrawn=true
 const dir=i%2
 const posts=routes(g)
 assert.notEqual(posts[0].charm,posts[1].charm)
 for(let j=0;j<5;j++)assert.deepEqual(routes(g),posts)
 g.actions.find(a=>a.id===(dir?'mill':'orchard'))!.act()
 const sent=parcel(g)
 assert(sent.registered)
 assert.equal(sent.charm,posts[dir].charm)
 assert.equal(sent.tool,posts[dir].tool)
 }
})
