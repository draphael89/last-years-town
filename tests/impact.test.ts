import test from 'node:test'
import assert from 'node:assert/strict'
import {Game} from '../src/game/game'
import {damage} from '../src/game/shots'
import {spawn} from '../src/game/enemies'
import {vec} from '../src/game/math'
import {idle} from '../src/game/types'
import {equip} from '../src/game/player'

test('a full hand makes one heavy contact on each target without changing damage',()=>{
 const g=new Game()
 g.enter(2,'mill')
 g.blocks=[];g.enemies=[]
 const targets=[200,300].map(x=>spawn(g,'baker',vec(x,134),0,200))
 for(let i=-2;i<=2;i++)for(const e of targets){
 damage(g,e,7,i*.1,i===1?'band':null,vec(e.x-9,e.y+i*3))
 }
 const hits=g.fxQueue.filter(f=>f.name==='hit')
 assert.equal(hits.length,2)
 for(const [i,h] of hits.entries()){
 const e=targets[i]
 assert.equal(e.max-e.hp,35)
 assert.equal(h.contact?.hits,5)
 assert.equal(h.contact?.force,35)
 assert.equal(h.amount,2)
 assert.equal(h.tone,'band')
 assert.equal(h.y,134)
 assert.ok(Math.abs(h.angle)<1e-6)
 }
 g.tick++
 damage(g,targets[0],7,0,null)
 assert.equal(g.fxQueue.filter(f=>f.name==='hit').length,3)
 assert.equal(g.fxQueue.at(-1)?.amount,1)
})
test('a close Tin Roof fan produces one distinct heavy sound on the beat',()=>{
 const g=new Game()
 g.enter(2,'mill');g.transition=0;g.blocks=[];g.enemies=[];g.charms=[]
 Object.assign(g.p,vec(180,150))
 equip(g,3)
 const e=spawn(g,'barnaby',vec(260,150),0,200)
 e.x=215;e.y=150;e.stun=80
 for(let i=0;i<12;i++)g.step({...idle(),aim:vec(340,150),shoot:i===0})
 assert.equal(e.max-e.hp,35)
 const hits=g.fxQueue.filter(f=>f.name==='hit')
 assert.ok(hits.some(h=>h.amount===2&&h.contact!.hits>=4),JSON.stringify(hits))
})
