import {Game} from '../src/game/game'
import {advice} from '../src/game/docket'
import {vec} from '../src/game/math'
import {idle} from '../src/game/types'
import {spawn} from '../src/game/enemies'
import {equip} from '../src/game/player'
import {bolt} from '../src/game/shots'
import assert from 'node:assert/strict'
import test from 'node:test'
function testStreet(tool:number,d:number){
 const g=new Game()
 g.enter(4,'works')
 g.charms=[];g.enemies=[];g.blocks=[];g.stage='boss';g.transition=0
 Object.assign(g.p,vec(100,151))
 const e=spawn(g,'shrike',vec(100+d,151),0,2000)
 e.stun=2000
 equip(g,tool)
 return {g,e}
}
function practice(g:Game,x:number,n=8){
 for(let i=0;i<35*n;i++){
 const t=g.docket.shots[g.p.item]
 g.step({...idle(),aim:vec(x,151),shoot:t<n})
 }
}
function sum(g:Game){
 g.stats.bossReloads=g.stats.bossSnaps=4
 g.refills=3
 g.finish(false)
 return advice(g,'R')
}
test('Tin Roof reports actual direct pellet hits. Neither echoes nor the opening wave count.',()=>{
 const {g,e}=testStreet(3,170)
 bolt(g,e,0,1,'nell','feather',15).echo=true
 practice(g,e.x,15)
 assert.equal(g.docket.shots[3],15)
 assert.equal(g.docket.hits[3],3)
 assert.match(sum(g),/3\/15 shingles hit/)
 const closer=testStreet(3,132)
 practice(closer.g,closer.e.x,15)
 assert.equal(closer.g.docket.hits[3],9)
 const close=testStreet(3,58)
 practice(close.g,close.e.x,15)
 assert.equal(close.g.docket.hits[3],15)
})
test('a returning spool still counts once toward its range fraction',()=>{
 const {g,e}=testStreet(5,110)
 g.charms=[1]
 practice(g,e.x)
 assert.equal(g.docket.hits[5],8)
 assert.equal(g.docket.far,0)
 assert.match(sum(g),/Paper kite boosted 0\/8/)
})
test('the slip picks a missed close-range effect or an unused matched spare, and resets for the next spring',()=>{
 const {g,e}=testStreet(0,139)
 g.p.pocket=[0,3];g.charms=[0]
 practice(g,e.x)
 assert.match(sum(g),/Briar cuff boosted 0\/8/)
 g.home()
 assert.deepEqual(g.docket.hits,Array(7).fill(0))
 const h=testStreet(0,139)
 h.g.p.pocket=[0,1];h.g.charms=[4]
 practice(h.g,h.e.x)
 assert.match(sum(h.g),/Carbon had Triplicate/)
})
