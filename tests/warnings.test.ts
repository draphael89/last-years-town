import test from 'node:test'
import assert from 'node:assert/strict'
import {keepsakes} from '../src/game/fortune'
import {Game} from '../src/game/game'
import {think,spawn,warn} from '../src/game/enemies'
import {vec,dist,along,pos} from '../src/game/math'
import {barrier} from '../src/world/geometry'
import {rushWidth} from '../src/game/patterns'
import {shots} from '../src/game/shots'

function blank(mill=false){
 const g=new Game()
 if(mill)g.enter(2,'mill');else g.enter(4,'works')
 g.enemies=[];g.blocks=[];g.shots=[];g.stage='boss';g.charms=[]
 Object.assign(g.p,vec(240,125))
 return g
}

for(const [kind,r] of [['shrike',21],['fisher',12],['barnaby',20]] as const){
 test(kind+' only makes contact inside the displayed charge lane',()=>{
 for(const y of [r,r-1,-r,1-r]){
 const g=blank(),e=spawn(g,kind,vec(120,125),0,400)
 warn(g,e,kind==='barnaby'?'cart':'dive')
 assert.equal(rushWidth(e),r)
 assert(e.path.length)
 g.p.y+=y
 // A knock during wind-up cannot displace a marker. Isolate contact from lateral quills.
 e.knock=vec(0,5)
 while(e.wind||e.charge)think(g)
 assert.equal(e.y,125)
 assert.equal(g.p.hp,g.p.max-(Math.abs(y)<r?1:0))
 }
 })
}
test('committed charges stop at cover even when the cover disappears',()=>{
 for(const remove of [true,false]){
 const g=blank(),e=spawn(g,'shrike',vec(120,125),0,400)
 if(remove)g.blocks.push(barrier(vec(204,125),'box',11,30))
 warn(g,e,'dive')
 const end=pos(e.path.at(-1)!)
 if(remove)g.blocks=[]
 else g.blocks.push(barrier(vec(204,125),'box',11,30))
 while(e.wind||e.charge)think(g)
 assert(e.x<177)
 if(remove)assert.deepEqual(pos(e),end)
 else assert(e.x<end.x)
 assert.equal(g.p.hp,g.p.max)
 }
})
test('all crow trajectories match the preview, including slow-time curves and ink variants',()=>{
 for(const mill of [false,true])for(const clock of [false,true]){
 const g=blank(mill),e=spawn(g,'crow',vec(120,143),0,400)
 if(clock)g.charms=[keepsakes.findIndex(k=>k.id==='clock')]
 warn(g,e,'call')
 assert.equal(e.traces.length,mill?6:4)
 while(e.wind)think(g)
 assert.equal(g.shots.length,e.traces.length)
 const live=g.shots.slice()
 for(const [i,s] of live.entries()){
 assert.equal(s.mat,mill?'ink':'feather')
 assert(dist(s.v,along(e.rays[i].angle,e.rays[i].speed*(clock?.9:1)))<1e-6)
 }
 for(let n=0;n<e.traces[0].length;n++){
 shots(g)
 for(const [i,s] of live.entries())assert(dist(s,e.traces[i][n])<1e-6)
 }
 }
})
