import test from 'node:test'
import assert from 'node:assert/strict'
import {Game} from '../src/game/game'
import {idle} from '../src/game/types'
import {archive,fresh,readBook} from '../src/game/history'
import {choosePlan,inspect,walls,move,canStand,LEVER,SHED,WELL,wetAt} from '../src/world/geometry'
import {prng,vec,dist,along,pos} from '../src/game/math'
import {equip} from '../src/game/player'
import {think,spawn} from '../src/game/enemies'
import {pin} from '../src/game/town'
const run=(g:Game,n:number)=>{for(let i=0;i<n;i++){g.step(idle());g.fxQueue.length=0}}
test('1,000 new streets have reachable exits, connected walking space and repeatable footprints',()=>{
 let seed=prng(9918225),rerolls=0
 let seen=new Set()
 for(let i=0;i<1000;i++){
 let s=(seed()*2**32)>>>0,plan=choosePlan(s),bs=walls(plan)
 rerolls+=+(s!==plan.seed)
 seen.add(JSON.stringify(plan.boxes))
 assert.deepEqual(plan,choosePlan(s));assert(inspect(bs))
 let p=vec(256,204)
 for(let m=0;m<200;m++){
 move(p,along(seed()*Math.PI*2,6),bs)
 assert(canStand(p,bs,6))
 }
 }
 console.log('Distinct footprints',seen.size,'rerolls',rerolls)
 assert(seen.size>970)
})
test('archive restores neighbors, the two last years and their actual details after loss, win and reload',()=>{
 let save=''
 let g=new Game(fresh(),b=>save=JSON.stringify(b))
 for(const [i,id]of (['fen','pip','roan']as const).entries()){
 const origin=structuredClone(g.year.plan)
 if(i!==1)pin(g)
 const t=i+1;equip(g,t)
 g.rescue(id)
 assert(readBook(save).saved.includes(id));assert.equal(readBook(save).year,i+1)
 g.enter(1,'autumn');g.mark(vec(30,100))
 const spot=vec(182,119);Object.assign(g.p,spot)
 g.finish(i===1)
 assert.equal(g.book.year,i+2)
 assert.equal(archive(g.book,g.year),g.book)
 g=new Game(readBook(save),b=>save=JSON.stringify(b))
 assert.equal(g.book.saved.length,i+1)
 assert(g.actions.find(a=>a.id===id))
 g.enter(1,'autumn')
 assert.deepEqual(g.room.old?.plan,origin)
 assert.deepEqual(g.room.old?.spot,spot)
 assert.equal(g.room.old?.tool,t)
 assert.equal(g.room.old?.boarded,i!==1)
 assert.equal(g.room.old?.coat,i%4)
 if(i){g.enter(3,'rain');assert.equal(g.room.old?.number,i)}
 g.home()
 }
 assert.equal(g.book.wins,1);assert.equal(g.book.history.length,2)
})
test('invalid ledger data cannot poison a new game',()=>{
 for(const bad of ['{"version":1}',null,'[',JSON.stringify({...fresh(),history:[null]})])
 assert.deepEqual(readBook(bad),fresh())
})
test('F or house action buys four seconds. The sluice changes a real crossing in the same coordinate system',()=>{
 const frames:number[]=[]
 for(const wet of [false,true])for(const closed of [false,true]){
 const g=new Game();g.track=true;run(g,22)
 if(wet){Object.assign(g.p,LEVER);assert.equal(g.action?.id,'water');g.step({...idle(),use:true})}
 if(closed){Object.assign(g.p,{x:SHED.x,y:82});g.step({...idle(),use:true})}
 assert.equal(g.year.boarded,closed)
 Object.assign(g.p,vec(256,195));g.step({...idle(),use:true})
 assert.equal(g.room.wet,wet);assert.equal(g.room.index,1)
 g.enemies.length=0
 run(g,340)
 const release=g.events.find(e=>e.kind==='wave'&&e.id===2)
 assert(release);frames.push(release.at)
 }
 assert.equal(frames[1]-frames[0],240);assert.equal(frames[3]-frames[2],240);assert.equal(frames[0],frames[2])
 let trial=(type:'squirrel'|'fisher',wet:boolean)=>{
 const g=new Game()
 g.enter(1,'autumn');g.room.wet=wet;g.enemies=[]
 let pt=vec(339,160);assert(wetAt(pt));let f=spawn(g,type,pt,0,60)
 think(g);return dist(f,pt)
 }
 const ratio=trial('squirrel',true)/trial('squirrel',false)
 assert(Math.abs(ratio-.44)<.001)
 assert.equal(trial('fisher',true),trial('fisher',false))
 console.log('Flank releases',frames,'water to dry speed ratio',ratio)
})
