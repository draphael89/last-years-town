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
