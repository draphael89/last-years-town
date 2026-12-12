import {Game} from '../src/game/game'
import {idle} from '../src/game/types'
import {dist,pos,vec} from '../src/game/math'
import {SAFE} from '../src/game/player'
import {stick} from '../src/ui/input'
import assert from 'node:assert/strict'
import test from 'node:test'
function track(){
 const g=new Game();g.transition=0;g.blocks=[];g.enemies=[];g.track=true
 g.charms=[]
 Object.assign(g.p,vec(202,133))
 return g
}
test('a second press redirects the unspent distance, adds no invulnerability and does not roll twice',()=>{
 for(let when=1;when<=17;when++){
 const g=track(),p=g.p
 let moved=0,free=0
 for(let j=0;j<40;j++){
 const before=pos(p)
 g.step({...idle(),x:+(j===0),y:j>when?-1:+(j===when),dodge:!j||j===when||j===when+1})
 if(j<24)moved+=dist(before,p)
 free+=+(p.dash>=SAFE)
 if(j===23)assert(p.y>133&&p.x<265)
 }
 assert.equal(free,16)
 assert(Math.abs(moved-63.55)<.001)
 assert.equal(g.stats.dodges,1)
 assert.equal(g.events.filter(e=>e.kind==='cut').length,1)
 }
})
test('an unpressed change of direction never drags the straight dodge off line',()=>{
 const g=track()
 for(let j=0;j<24;j++)g.step({...idle(),x:+!j,y:+!!j,dodge:!j})
 assert.equal(g.p.y,133)
 assert(Math.abs(g.p.x-265.55)<.001)
})
test('a buffered tap in recovery fires exactly once on landing, in the direction touched',()=>{
 for(let j=15;j<24;j++){
 const g=track()
 for(let i=0;i<37;i++){
 g.step({...idle(),x:1,dodge:!i,aim:i===j?vec(401,30):null,shoot:i===j})
 if(i<24)assert.equal(g.p.load[0],8)
 if(i===24)assert.equal(g.p.load[0],7)
 }
 const fired=g.fxQueue.filter(f=>f.name==='fire')
 assert.equal(fired.length,1)
 assert(fired[0].angle<-.49)
 }
})
test('the dodge accepts its direction through a freeze even if the stick has centered',()=>{
 const g=track()
 g.freeze=2
 g.step({...idle(),y:1,dodge:true})
 g.step(idle());g.step(idle())
 assert.equal(g.p.dashAngle,Math.PI/2)
})
test('radial dead zones preserve shallow angles, reject drift, and cap diagonal speed',()=>{
 assert.deepEqual(stick(.08,.12),vec())
 assert(Math.abs(stick(.97,.11).y/stick(.97,.11).x-.11/.97)<.0001)
 assert(Math.abs(dist(stick(1,1),vec())-1)<.0001)
})

test('a deliberate mouse-only or right-stick turn accepts the same dodge as WASD',()=>{
 for(const change of [true,false]){
 const g=track(),p=g.p
 const east=vec(p.x+16,p.y)
 for(let i=0;i<35;i++)g.step({...idle(),aim:change&&i>=9?vec(p.x,32):east,dodge:i===0||i===9})
 assert.equal(g.events.filter(k=>k.kind==='cut').length,+change)
 assert.equal(p.y<124,change)
 }
})
