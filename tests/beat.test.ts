import test from 'node:test'
import assert from 'node:assert/strict'
import {Game} from '../src/game/game'
import {equip,windowFor,givePerk,notch} from '../src/game/player'
import {idle} from '../src/game/types'
test('the audible pickup precedes visible gold by five active ticks at both reload speeds',()=>{
 for(const speed of [true,false])for(let i=0;i<7;i++){
 const g=new Game()
 g.transition=0
 const p=g.p
 equip(g,i)
 if(speed)givePerk(p,4)
 p.load[i]=0
 const {first,total}=windowFor(p)
 const found=[]
 for(let t=0;t<=total+3;t++){
 g.fxQueue.length=0
 if(t===total-first-2)g.freeze=2
 g.step(idle())
 for(const f of g.fxQueue)if(f.name==='beat')found.push([f.tone,p.reload,notch(p)])
 }
 assert.deepEqual(found,[['lift',first+5,false],['open',first,true]])
 }
})
test('missed, switched and cancelled strips make no ghost timing cues',()=>{
 for(const why of ['miss','swap','fill']){
 const g=new Game()
 g.transition=0
 g.p.reload=windowFor(g.p).first+7
 g.p.load[g.p.item]=1
 if(why==='fill')g.p.reload=0
 g.step({...idle(),reload:why==='miss',swap:why==='swap'})
 for(let n=0;n<60;n++)g.step(idle())
 assert(!g.fxQueue.some(f=>f.name==='beat'))
 }
})
