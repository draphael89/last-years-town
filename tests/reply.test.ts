import {Game} from '../src/game/game'
import {idle} from '../src/game/types'
import {vec,dist,pos} from '../src/game/math'
import {bolt,shots} from '../src/game/shots'
import {spawn} from '../src/game/enemies'
import {barrier} from '../src/world/geometry'
import {SAFE} from '../src/game/player'
import test from 'node:test'
import assert from 'node:assert/strict'

function crossing(){
 const g=new Game();g.enter(1,'autumn')
 g.track=true;g.transition=0;g.time=0;g.charms=[];g.blocks=[];g.enemies=[]
 Object.assign(g.p,vec(123,149))
 g.fxQueue=[]
 const sender=spawn(g,'squirrel',vec(335,149),0,250)
 sender.stun=250
 return {g,p:g.p,sender}
}
for(const timing of ['early','late'])test(timing+' theft with a turn posts one reply, preserving the stamp and the danger window',()=>{
 const {g,p,sender}=crossing()
 let safe=0,k=0
 for(let t=0;t<40;t++){
 if(g.freeze){g.step(idle());continue}
 if(k===(timing==='early'?3:13)){
 for(let i=0;i<4;i++){
 const bullet=bolt(g,sender,Math.PI,.1,'squirrel','band')
 Object.assign(bullet,pos(p))
 }
 }
 g.step({...idle(),x:+(k===0),y:+(k===6),dodge:k===0||k===6})
 if(p.dash>=SAFE)safe++
 k++
 }
 assert.equal(safe,16)
 assert.equal(g.stats.stolen,1)
 assert.equal(g.stats.replies,1)
 assert.equal(g.fxQueue.filter(f=>f.name==='reply').length,1)
 assert.equal(p.load[0],8)
 assert.equal(p.stamp,'band')
 assert.equal(p.counter,1)
 assert.equal(p.hp,p.max)
 assert.equal(sender.max-sender.hp,24)
 g.step({...idle(),shoot:true})
 assert.equal(p.counter,0)
 assert.equal(p.load[0],7)
})
test('the letter spends its edge once and still stops at timber',()=>{
 const {g,p,sender}=crossing()
 p.cut=true;p.address=pos(sender);p.dash=10;p.tagged=true
 g.blocks=[barrier(vec(245,149),'box',9)]
 shots(g)
 const a=bolt(g,vec(188,149),Math.PI,.03,'crow','band')
 const b=bolt(g,vec(203,149),Math.PI,.03,'crow','band')
 for(let j=0;j<33;j++)shots(g)
 assert.equal(a.life,0)
 assert(b.life>0)
 assert.equal(g.events.filter(e=>e.kind==='intercept').length,1)
 assert.equal(g.stats.replies,1)
 assert.equal(sender.hp,sender.max)
 assert(!g.shots.some(s=>s.letter))
})
test('a turn by itself or a straight crossing does not send mail across dodges',()=>{
 const {g,p,sender}=crossing()
 for(let k=0;k<80;k++){
 if(k===4){const s=bolt(g,sender,Math.PI,1,'squirrel','band');Object.assign(s,pos(p))}
 g.step({...idle(),x:+(k===0||k===43),y:+(k===50),dodge:[0,43,50].includes(k)})
 }
 assert.equal(g.stats.dodges,2);assert.equal(g.stats.stolen,1)
 assert.equal(g.stats.replies,0);assert(!p.address)
})
