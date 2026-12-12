import {Game} from '../src/game/game'
import {fresh} from '../src/game/history'
import {choice} from './pilot'
import {equip} from '../src/game/player'
import {idle} from '../src/game/types'
import {dist} from '../src/game/math'
type Numbers = ReturnType<typeof bucket>
function bucket(){return {ticks:0,noFoe:0,frozen:0,shots:0,risky:0,full:0,issued:0,strikes:0,crossings:0,enemy:0,aim:0,fired:0,bestGap:0,deadTime:0,ready:0}}
const info:Record<string,Numbers>={}
const observe=(name:string,g:Game,entry:Numbers,pad:ReturnType<typeof idle>)=>{
 const e=g.enemies.filter(v=>v.wait===0)
 entry.ticks++
 if(!e.length){entry.noFoe++;entry.deadTime++;entry.bestGap=Math.max(entry.bestGap,entry.deadTime)}
 else entry.deadTime=0
 entry.frozen+=+!!g.freeze
 const q=g.shots.filter(s=>s.owner!=='nell')
 entry.shots+=q.length
 entry.full+=+(q.length>=10)
 entry.risky+=+q.some(s=>dist(s,g.p)<45)
 entry.enemy+=e.length
 entry.aim+=+pad.shoot
 entry.ready+=+(g.p.reload===0)
}
function probe(seed:number,tool:number,route:number){
 const g=new Game(fresh(seed));g.track=true
 g.enter(1,'autumn');equip(g,tool)
 let pad=idle(),last=''
 for(let i=0;i<15000;i++){
 if(g.done)break
 if(g.stage==='clear'){
 if(g.dialog){g.choose(0);continue}
 const ix=g.room.index
 if(ix===4)break
 g.branch=route;g.enter(ix+1 as 2|3|4,ix===1?(route?'mill':'orchard'):ix===2?'rain':'works')
 }
 if(g.transition){g.step(idle());continue}
 if(i%7===0)pad=choice(g)
 const name=g.room.place+' '+(g.stage==='boss'?'boss':'locals')
 const e=info[name]??=bucket()
 if(name!==last)e.deadTime=0
 last=name;observe(name,g,e,pad);g.step(pad);pad.dodge=false
 for(let f of g.fxQueue){
 if(f.name==='fire')e.fired++
 if(f.name==='steal')e.crossings++
 if(f.name==='release')e.issued++
 if(f.name==='ouch')e.strikes++
 }
 g.fxQueue.length=0
 }
}
for(let i=0;i<10;i++)probe(237099+i*19277,i%5,i%2)
const f=(v:number)=>Math.round(v*100)/100
console.table(Object.entries(info).map(([name,e])=>{const n=name.startsWith('mill')||name.startsWith('orchard')?5:10
return {name,sec:f(e.ticks/60/n),idle:f(e.noFoe/e.ticks),pauseSec:f(e.bestGap/60),enemies:f(e.enemy/e.ticks),bullets:f(e.shots/e.ticks),over10:f(e.full/e.ticks),threat:f(e.risky/e.ticks),fired:f(e.fired/n),foeAttacks:f(e.issued/n),hits:f(e.strikes/n),stolen:f(e.crossings/n)}}))

