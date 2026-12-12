import {Game} from '../src/game/game'
import {vec,dist,prng,pos} from '../src/game/math'
import {spawn,think,warn} from '../src/game/enemies'
import {shots} from '../src/game/shots'
import {idle} from '../src/game/types'
import {fresh} from '../src/game/history'
import {season} from '../src/game/fortune'
import test from 'node:test'
import assert from 'node:assert/strict'

test('the upstairs sluice selects the downstairs boss, including on a high water year',()=>{
 const r=prng(832332)
 const bosses=new Set<string>()
 for(let i=0;i<64;i++){
 const g=new Game(fresh(Math.floor(r()*2**32)))
 const crowded=season(g)===0
 assert.equal(g.room.wet,crowded)
 if(i%2)g.actions.find(a=>a.id==='water')!.act()
 const wet=Boolean(i%2)!==crowded
 assert.equal(g.room.wet,wet)
 g.enter(1,'autumn')
 assert.equal(g.room.wet,wet)
 g.wave=2;g.transition=0;g.enemies=[]
 for(let j=0;j<43;j++)g.step(idle())
 assert.equal(g.enemies[0].kind,wet?'heron':'barnaby')
 bosses.add(g.enemies[0].kind)
 }
 assert.equal(bosses.size,2)
})
test('Hattie samples real, sufficiently separated positions and locks them during the warning',()=>{
 const g=new Game()
 g.enter(1,'autumn');g.blocks=[];g.room.wet=true;g.enemies=[];g.transition=0;g.stage='boss'
 const e=spawn(g,'heron',vec(116,112),0,200)
 Object.assign(g.p,vec(100,175))
 for(let j=0;j<80;j++)g.step({...idle(),x:1})
 warn(g,e,'tracks')
 const pools=e.pools?.map(pos)
 assert.equal(pools?.length,3)
 assert.deepEqual(pools?.[1],g.tracks.at(-38))
 Object.assign(g.p,vec(400,240))
 while(e.wind)think(g)
 assert.deepEqual(e.pools,pools)
 assert.equal(g.shots.length,24)
 assert(g.shots.every(s=>pools?.some(p=>dist(s,p)<.01)))
})
for(const attack of ['linen','rinse','tracks']as const)test('the '+attack+' preview agrees with the first step of each projectile',()=>{
 const g=new Game()
 g.enter(1,'autumn');g.blocks=[];g.enemies=[];g.room.wet=false
 const e=spawn(g,'heron',vec(170,150),0,200)
 warn(g,e,attack)
 // A stationary player on a mark would consume the whole volley on contact.
 Object.assign(g.p,vec(439,147))
 while(e.wind)think(g)
 assert(e.traces.length>=8)
 const live=g.shots.slice()
 if(attack==='linen'){
 const x=live.map(s=>s.x).sort((a,b)=>a-b)
 assert.equal(x.filter((u,j)=>j&&u-x[j-1]>40).length,2)
 }
 shots(g)
 for(const [i,s]of live.entries())assert(dist(s,e.traces[i][0])<.01)
})
test('one footprint costs one heart, or gives exactly one stolen charge through a jink',()=>{
 for(const jink of [false,true]){
 const g=new Game()
 g.enter(1,'autumn');g.blocks=[];g.enemies=[];g.room.wet=false;g.stage='boss'
 const e=spawn(g,'heron',vec(170,150),0,200)
 Object.assign(g.p,vec(350,130),{inv:0,dash:0})
 warn(g,e,'tracks')
 while(e.wind)think(g)
 assert.equal(g.shots.length,8)
 const hp=g.p.hp
 if(jink)g.p.dash=16
 shots(g)
 assert.equal(g.p.hp,hp-(jink?0:1))
 assert.equal(g.stats.stolen,jink?1:0)
 assert.equal(g.p.stamp,jink?'ink':null)
 assert.equal(g.shots.filter(s=>s.life>0).length,0)
 }
})
