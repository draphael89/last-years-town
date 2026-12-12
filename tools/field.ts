import {Game} from '../src/game/game'
import {fresh} from '../src/game/history'
import {prng,dist} from '../src/game/math'
import {equip,notch} from '../src/game/player'
import {idle} from '../src/game/types'
import {choice} from './pilot'
import {writeFileSync,mkdirSync} from 'node:fs'
type Style='react'|'walk'|'always'|'work'|'pin'
function trial(seed:number,route:number,style:Style){
 const g=new Game(fresh(seed))
 g.track=true
 equip(g,g.p.pocket[1])
 g.enter(1,'autumn')
 const rolls=style!=='walk'
 const arrivals=new Map<number,number>()
 const wind=new Set<number>(),fired=new Set<number>()
 const firsts:number[]=[]
 let first=-1,opening=-1,autumnEnd=-1,total=0,empty=0,flankWait=0,shields=0,dry=0,turn=false
 let before=0,normal=0,vanish=0,free=0,distant=0,preBossHits=-1
 let pad=idle(),won=false
 for(let i=0;i<16000;i++){
 if(g.done)break
 if(g.dialog){g.choose(0);continue}
 if(g.stage==='clear'){
 const level=g.room.index
 if(level===1)autumnEnd=i
 if(level===4){won=true;break}
 const reward=g.actions.find(a=>a.id==='reward')
 if(reward){reward.act();g.choose(1)}
 g.branch=route
 g.enter((level+1) as 2|3|4,level===1?route?'mill':'orchard':level===2?'rain':'works')
 continue
 }
 if(i%7===0){
 pad=choice(g,2)
 if(!rolls)pad.dodge=false
 if(style==='always')pad.dodge=!g.p.dashCD
 if(style==='work'){
 pad.reload=notch(g.p)
 pad.pin=!g.pinUsed&&!g.screen&&g.shots.some(s=>s.owner!=='nell'&&dist(g.p,s)<50)
 }
 if(style==='pin'&&g.room.index===1&&g.time>=16&&g.wave===1&&!g.pinUsed&&!g.pried)pad.pin=true
 }
 for(const e of g.enemies){
 if(!e.wait&&!arrivals.has(e.id))arrivals.set(e.id,i)
 if(e.wind)wind.add(e.id)
 }
 if(g.stage==='boss'&&g.room.index===4){
 if(preBossHits===-1)preBossHits=g.stats.hits
 turn||=g.enemies.some(e=>e.alt)
 }else if(!g.transition){
 total++
 if(!g.enemies.some(e=>!e.wait)){
 empty++
 if(g.pinned&&g.next&&g.time>=g.next)flankWait++
 }
 }
 const prior=g.enemies.slice(),previous=g.events.length
 g.step(pad)
 pad.dodge=false;pad.pin=false;pad.reload=false
 for(const f of g.events.slice(previous)){
 if(f.kind==='attack'){fired.add(f.id);if(opening<0)opening=i}
 if(f.kind==='brace')shields++
 }
 for(const f of g.fxQueue){
 if(f.name==='defeat'&&f.tone!=='nell'&&first<0)first=i
 if(f.name==='fire')before++
 if(f.name==='hit')normal++
 if(f.name==='steal')free++
 }
 for(const e of prior)if(e.hp===0&&e.r<14){
 if(!fired.has(e.id))vanish++
 if(!wind.has(e.id))distant++
 firsts.push(i-(arrivals.get(e.id)??i))
 }
 g.fxQueue=[]
 }
 if(!won&&!g.done&&process.env.BB_DETAIL)console.log(g.room.place,g.p.x,g.p.y,g.blocks,g.enemies.map(e=>({x:e.x,y:e.y,kind:e.kind,hp:e.hp,cycle:e.cycle,age:e.age})))
 if(g.lastHit==='dry')dry=1
 return {seed,style,route,tool:g.p.item,autumnEnd,opening,first,firsts,preBossHits,automatic:g.stats.dodges,won,dry,hearts:g.p.hp,turn,empty,total,flankWait,shields,before,normal,free,vanish,distant,steals:g.stats.stolen,alive:g.p.hp>0,rooms:g.stats.rooms,stopped:!won&&!g.done}
}
const base=Number(process.argv[2]||876531)
const size=Number(process.argv[3]||36)
const r=prng(base)
const seeds=process.env.BB_DETAIL?[base]:Array.from({length:size},()=>Math.floor(r()*2**32))
const all:ReturnType<typeof trial>[][]=[]
const median=(arr:number[])=>{
 const a=arr.slice().sort((a,b)=>a-b)
 return a[Math.floor((a.length-1)/2)]||0
}
for(const style of ['react','walk','always','work','pin']as const){
 const a=seeds.map((seed,i)=>trial(seed,i%2,style))
 const sum=(fn:(v:typeof a[number])=>number)=>a.reduce((n,v)=>n+fn(v),0)
 const n=a.flatMap(x=>x.firsts)
 const result={style,n:size,wins:sum(q=>+q.won),dry:sum(q=>q.dry),lost:sum(q=>+!q.alive),preboss:median(a.map(q=>q.preBossHits)),first:median(a.map(q=>q.first)),firstAttack:median(a.map(q=>q.opening)),firstClear:median(a.map(q=>q.autumnEnd)),ttk:median(n),neverWarn:Math.round(100*sum(q=>q.distant)/n.length),neverShot:Math.round(100*sum(q=>q.vanish)/n.length),idle:Math.round(100*sum(q=>q.empty)/sum(q=>q.total)),pinned:median(a.map(q=>q.flankWait)),dodge:median(a.map(q=>q.automatic)),stolen:median(a.map(q=>q.steals)),stuck:sum(q=>+q.stopped)}
 console.log(JSON.stringify(result))
 all.push(a)
}
const out=process.env.BB_SCRATCH||'test-results'
mkdirSync(out,{recursive:true})
writeFileSync(out+'/field-'+(process.argv[4]||base)+'.json',JSON.stringify(all))
