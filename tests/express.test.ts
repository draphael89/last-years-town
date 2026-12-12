import assert from 'node:assert/strict'
import test from 'node:test'
import {Game} from '../src/game/game'
import {idle} from '../src/game/types'
import {fresh} from '../src/game/history'
import {vec,aim,pos,along,dist,prng} from '../src/game/math'
import {parcel,keepsakes} from '../src/game/fortune'
import {forecast,pairs} from '../src/game/tandem'
import {START} from '../src/world/geometry'
import {gap} from '../src/game/patterns'
import {bolt,shots} from '../src/game/shots'

function storm(seed:number,branch=seed%2){
 const g=new Game(fresh(seed))
 g.branch=branch
 g.enter(3,'rain')
 g.track=true
 return g
}
function cross(g:Game,how:'jink'|'walk'|'straight'='jink'){
 const e=g.enemies.find(e=>e.kind==='pangolin')!
 const theta=aim(g.p,e)
 let since=-1
 for(let t=0;t<216;t++){
 const mail=g.shots.find(s=>s.registered)
 const pad=idle()
 if(since===-1&&mail&&dist(g.p,mail)<48)since=0
 if(since>=0){
 if(since===0&&how!=='walk'){
 pad.dodge=true;pad.aim=pos(e)
 }
 if(since===8&&how==='jink'||since<=10&&how==='walk'){
 pad.dodge=how==='jink'
 Object.assign(pad,along(theta+Math.PI*.5))
 }
 since++
 }
 g.step(pad)
 if(since>29)break
 }
 assert.ok(since>29,'a marked parcel reached the entry in '+g.book.seed)
}
test('Pella has a clear throw on every street, including the carried street furniture',()=>{
 const random=prng(6951241)
 for(let k=0;k<500;k++){
 const g=storm((random()*2**32)>>>0,k%2)
 const [e,...others]=g.enemies
 assert.equal(e.kind,'pangolin')
 assert.ok(g.blocks.every(b=>gap(b,e,START)>=b.r+2),'blocked '+g.book.seed)
 assert.ok(others.every(q=>dist(q,e)>21),'overlap '+g.book.seed)
 if(k>=100)continue
 cross(g)
 assert.equal(g.p.hp,g.p.max,'untouched '+g.book.seed)
 assert.equal(g.express,true,'signed '+g.book.seed)
 assert.equal(g.stats.replies,1)
 assert.equal(g.events.filter(evt=>evt.kind==='signed').length,1)
 assert.equal(parcel(g).registered,true)
 }
})
test('walking and crossing straight are independent ways through the same throw',()=>{
 for(let k=0;k<50;k++){
 const g=storm(17281+k),h=storm(17281+k)
 cross(g,'straight');cross(h,'walk')
 assert.equal(g.stats.stolen,1)
 assert.equal(h.stats.stolen,0)
 assert.equal(h.p.hp,h.p.max)
 assert.equal(g.p.hp,g.p.max)
 assert.equal(g.express,false)
 assert.equal(h.express,false)
 }
})
test('one reply and one receipt when a feather arrives first, even on a previous tick',()=>{
 const g=storm(49367)
 const q=vec(184,163)
 const put=(registered:boolean)=>{
 const s=bolt(g,q,0,.3,'pangolin',registered?'band':'feather')
 Object.assign(s,pos(g.p),{registered})
 }
 g.p.dash=12;g.p.cut=true;g.transition=0
 put(false);shots(g)
 assert.equal(g.stats.replies,1)
 assert.equal(g.express,false)
 put(true);put(true);shots(g)
 assert.equal(g.p.stamp,'feather')
 assert.equal(g.stats.replies,1)
 assert.equal(g.express,true)
 assert.equal(g.events.filter(evt=>evt.kind==='signed').length,1)
 g.enter(4,'works')
 assert.equal(g.express,false);assert.equal(g.p.registered,false)
})
test('a signed parcel posts exactly one pair and also allows refusing the replacement',()=>{
 let matches=0
 for(let k=0;k<180;k++){
 const g=storm(73517+k)
 g.express=true;g.stage='clear';g.cash=200
 const open=()=>g.actions.find(a=>a.id==='reward')!.act()
 open()
 const offer=parcel(g)
 g.cancel()
 assert.deepEqual(parcel(g),offer)
 open()
 if(k%5===0)g.choose(g.dialog!.choices.length-1)
 const {charm,tool}=parcel(g)
 assert.equal(g.dialog!.title,'Signed for')
 assert.ok(g.dialog!.choices[0].name.startsWith('Both'))
 const link=forecast(g,g.dialog!.choices[0].icon)
 if(pairs[tool].id===keepsakes[charm].id){
 assert.equal(link?.name,pairs[tool].name)
 matches++
 }
 const keep=!!(k%2),previous=g.p.item
 g.choose(+keep)
 assert.equal(g.charms.filter(c=>c===charm).length,1)
 assert.equal(g.p.item,keep?previous:tool)
 assert.ok(!g.actions.some(a=>a.id==='reward'))
 }
 assert.ok(matches>2)
})
