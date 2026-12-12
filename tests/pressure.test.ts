import test from 'node:test'
import assert from 'node:assert/strict'
import {Game} from '../src/game/game'
import {fresh} from '../src/game/history'
import {idle} from '../src/game/types'
import {prng,dist} from '../src/game/math'
import {blast,shots,bolt} from '../src/game/shots'
import {notch,equip} from '../src/game/player'
import {START,canStand} from '../src/world/geometry'
import {clearLine} from '../src/game/sight'

test('a burst registers once on the meter, including Cider direct hits',()=>{
 const g=new Game()
 g.charms=[]
 const e=g.enemies.find(e=>e.meter)!
 blast(g,e,46)
 assert.equal(g.practice.score,46)
 const s=bolt(g,e,0,3.5,'nell',null,22)
 s.tool=2
 shots(g)
 assert.equal(g.delays.length,0)
 assert.equal(g.practice.score,68)
})
for(const [set,n] of [[41793,96],[494231,192]])test('all dealt tools can score from the well in '+n+' rehearsals',()=>{
 const r=prng(set)
 const played=new Set<number>()
 for(let i=0;i<n;i++){
 const seed=Math.floor(r()*2**32)
 const g=new Game(fresh(seed));g.transition=0;g.track=true
 const e=g.enemies.find(e=>e.meter)!
 assert(canStand(e,g.blocks,17)&&clearLine(START,e,g.blocks)&&dist(e,START)<128,seed+' @ '+e.x+','+e.y)
 g.step({...idle(),swap:true})
 played.add(g.p.item)
 for(let t=0;t<540&&!g.practice.rest;t++)g.step({...idle(),shoot:true,reload:notch(g.p)})
 assert(g.events.some(e=>e.kind==='pressure'&&e.id>0),seed+' with tool '+g.p.item)
 assert.equal(g.stats.settled+g.stats.snaps+g.cash,0)
 }
 assert.equal(played.size,6)
})
test('a whole short strip that falls short tells the player to close the distance',()=>{
 const g=new Game()
 g.transition=0;g.blocks=[];g.charms=[]
 const e=g.enemies.find(e=>e.meter)!
 Object.assign(e,{x:41,y:204})
 equip(g,3)
 for(let i=0;i<63;i++)g.step({...idle(),shoot:true})
 assert.equal(g.practice.score,0)
 assert.match(g.toast,/closer/)
})
