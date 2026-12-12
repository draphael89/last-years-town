import {bolt} from '../src/game/shots'
import {player} from '../src/game/player'
import {prng} from '../src/game/math'
import {fresh} from '../src/game/history'
import {Game} from '../src/game/game'
import {idle} from '../src/game/types'
import {vec,dist} from '../src/game/math'
import {spawn,think,warn} from '../src/game/enemies'
import test from 'node:test'
import assert from 'node:assert/strict'
for(const mill of [false,true]){
 const species=mill?'beaver':'dormouse',attack=mill?'surge':'scrump'
 function stage(){
 const g=new Game()
 g.branch=+mill;g.enter(2,mill?'mill':'orchard')
 g.transition=0;g.track=true;g.blocks=[];g.enemies=[]
 const goal=vec(339,122)
 g.apples=mill?[]:[{...goal,age:38,branch:vec(410,144)}]
 const e=spawn(g,species,vec(410,142),0,150)
 Object.assign(g.p,vec(289,122))
 warn(g,e,attack)
 return {g,e,goal}
 }
 for(const first of [true,false])test('the '+species+' award and a '+(first?'preceding':'following')+' theft survive the same jump',()=>{
 const {g}=stage()
 g.charms=[]
 bolt(g,vec(first?305:353,122),Math.PI,1.38,'fisher','feather')
 for(let i=0;i<27;i++)g.step({...idle(),x:1,dodge:i===0})
 assert.equal(g.p.stamp,mill?'band':'dough')
 assert.equal(g.p.counter,2)
 assert.deepEqual(g.p.fold,{mat:'feather',count:1})
 for(const mat of [g.p.stamp,g.p.stamp,'feather']){
 g.p.cd=0
 player(g,{...idle(),shoot:true})
 assert.equal(g.shots.at(-1)?.mat,mat)
 }
 assert.equal(g.p.stamp,null);assert.equal(g.p.fold,undefined)
 })
 test('the '+species+' fires from exactly the marked locations',()=>{
 const {g,e}=stage()
 while(e.wind)think(g)
 assert(e.rays.length>=8)
 assert.equal(e.rays.length,g.shots.length)
 for(const [i,s]of g.shots.entries()){
 const o=e.rays[i].origin!
 assert(dist(s,o)<1e-5)
 assert(dist({x:s.x+s.v.x,y:s.y+s.v.y},e.traces[i][0])<.03)
 }
 assert(!g.apples.length)
 })
 test('a timely crossing cancels '+attack+', stuns the owner, grants two stamps and releases no volley',()=>{
 const {g,e}=stage()
 g.p.load[0]=2
 for(let i=0;i<27;i++)g.step({...idle(),x:1,dodge:i===0})
 assert.equal(e.attack,null)
 assert.equal(g.shots.length,0)
 assert.equal(g.p.stamp,mill?'band':'dough')
 assert.equal(g.p.counter,2)
 assert.equal(g.p.load[0],mill?g.capacity:2)
 assert(e.stun>0)
 assert.equal(g.events.filter(e=>e.kind==='interrupt').length,1)
 assert(!g.apples.length)
 })
}
test('the mill respects a full east dodge from spawn when the miller lifts his tail',()=>{
 const inspect=(seed:number)=>{
 const g=new Game(fresh(seed))
 g.enter(2,'mill');g.track=true;g.transition=0
 for(let i=0;i<92&&!g.enemies.some(e=>e.attack==='surge');i++)g.step(idle())
 assert(g.enemies.some(e=>e.attack==='surge'&&e.wind>0))
 for(let i=0;i<24;i++)g.step({...idle(),x:1,dodge:i===0})
 assert(g.events.some(e=>e.kind==='interrupt'),seed+' -> '+g.p.x+','+g.p.y)
 }
 for(const seed of [3335005962,262097691])inspect(seed)
 for(const [base,n]of [[494231,128],[41793,96]]){
 const r=prng(base)
 for(let i=0;i<n;i++)inspect(Math.floor(r()*2**32))
 }
})
test('a second crossing stops a surge even during the first refill cooldown',()=>{
 const g=new Game(fresh(3335005962))
 g.enter(2,'mill');g.track=true;g.transition=0
 for(let i=0;i<2;i++)g.step({...idle(),x:1,shoot:true})
 for(let i=0;i<24;i++)g.step({...idle(),x:1,dodge:i===0})
 assert(g.millCD>0)
 while(g.time<48)g.step(idle())
 assert(g.enemies.some(e=>e.attack==='surge'&&e.wind>0))
 assert(g.millCD>58)
 for(let i=0;i<24;i++)g.step({...idle(),x:1,dodge:i===0})
 assert.equal(g.events.filter(e=>e.kind==='interrupt').length,1)
 assert.equal(g.events.filter(e=>e.kind==='mill').length,1)
})
