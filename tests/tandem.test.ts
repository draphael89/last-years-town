import test from 'node:test'
import assert from 'node:assert/strict'
import {Game} from '../src/game/game'
import {spawn} from '../src/game/enemies'
import {equip,magazine,player,windowFor} from '../src/game/player'
import {idle} from '../src/game/types'
import {keepsakes} from '../src/game/fortune'
import {forecast,pairs} from '../src/game/tandem'
import {bolt,shots} from '../src/game/shots'
import {vec,pos} from '../src/game/math'
import {brace} from '../src/game/carpentry'

for(const [id,info]of pairs.entries()){
 test(info.name+' has a real trigger and agrees with its delivery tag',()=>{
 const g=new Game()
 g.enter(1,'autumn');g.transition=0;g.enemies=[];g.blocks=[];g.track=true
 g.p.angle=0;Object.assign(g.p,vec(120,160))
 equip(g,id)
 g.charms=[keepsakes.findIndex(k=>k.id===info.id)]
 const fire=()=>player(g,{...idle(),shoot:true,x:1,aim:vec(380,160)})
 assert.equal(forecast(g,'relic'+g.charms[0])?.name,info.name)
 assert.equal(forecast(g,'tool'+id)?.name,info.name)
 switch(id){
 case 0:
 g.p.momentum=22;g.p.load[0]-=3
 fire();assert(g.shots[0].pierce);assert.equal(g.shots[0].bounce,1);break
 case 1:
 fire();assert.deepEqual(g.delays.map(d=>d.left).sort(),[32,60]);break
 case 2:
 g.p.load[id]=1
 fire();for(let j=0;j<45;j++)shots(g)
 assert.equal(g.apples.length,1);break
 case 3:
 brace(g)
 fire();for(let j=0;j<5;j++)shots(g)
 assert.equal(g.shots.filter(s=>s.bee).length,3);assert.equal(g.screen?.pips,3);break
 case 4:{
 const first=spawn(g,'squirrel',vec(195,160),0,100)
 first.pin=30;spawn(g,'squirrel',vec(196,85),0,30)
 fire();for(let j=0;j<9;j++)shots(g)
 assert(g.shots.some(s=>s.chain&&s.hits.includes(first.id)))
 break}
 case 5:{
 const spool=bolt(g,pos(g.p),0,4,'nell',null)
 spool.tool=5;spool.returning=true;g.p.dash=6;g.p.load[id]--
 shots(g);assert.equal(g.p.load[id],magazine(g.p));break}
 case 6:
 g.p.reload=windowFor(g.p).first;g.p.load[id]=0
 player(g,{...idle(),reload:true})
 assert.equal(g.shots.length,5)
 assert(g.shots.every(s=>s.orbit!==undefined))
 for(let j=0;j<10;j++)shots(g)
 bolt(g,g.shots[0],0,.5,'crow','band')
 shots(g);assert.equal(g.shots.length,4)
 for(let j=0;j<54;j++)shots(g)
 assert(g.shots.every(s=>s.orbit===undefined))
 break
 }
 assert(g.events.some(e=>e.kind==='pair'&&e.id===id))
 assert(g.spark[g.charms[0]])
 })
}
test('a crossing preserves the tool voice and spends the exact number of marked shots',()=>{
 for(let id=0;id<7;id++){
 const g=new Game()
 g.enter(1,'autumn');g.enemies=[];g.blocks=[]
 equip(g,id)
 g.charms=[keepsakes.findIndex(k=>k.id==='silk')]
 g.p.dash=15;g.p.tagged=false
 bolt(g,g.p,0,1,'fisher','feather');shots(g)
 assert.equal(g.p.counter,3)
 g.p.dash=0
 for(let i=0;i<3;i++){
 g.p.cd=0
 player(g,{...idle(),shoot:true})
 const f=g.fxQueue.filter(e=>e.name==='fire').at(-1)
 assert.equal(f?.tone,String(id));assert.equal(f?.material,'feather')
 assert.equal(g.p.counter,2-i)
 }
 assert.equal(g.p.stamp,null)
 }
})
