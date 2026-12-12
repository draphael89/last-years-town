import {Game} from '../src/game/game'
import {fresh} from '../src/game/history'
import {choice} from './pilot'
import {equip,notch} from '../src/game/player'
import {prng} from '../src/game/math'
import {parcel,has,keepsakes,season,postage} from '../src/game/fortune'
import {idle} from '../src/game/types'
import {browse} from '../src/game/market'
import {tools} from '../src/game/items'
import {writeFileSync,mkdirSync} from 'node:fs'
import assert from 'node:assert/strict'

const trace=process.env.BB_TRACE?.split(',')
const timed=!!process.env.BB_GOLD
const modes=['stationary-rich','circle-rich','reactive-poor','reactive-rich','reactive-starter','ordinary','adapt']as const
type Mode=typeof modes[number]
function affinity(n:number,charms:number[]){
 // A fixed, intentionally small heuristic. No seed lookahead.
 const scores=[
 [5,5,4,7,4,5,5], [4,4,3,0,4,5,4], [3,3,5,5,4,4,4], [5,4,3,3,4,4,4],
 [1,5,1,2,1,2,2], [2,2,2,3,2,2,2], [3,3,3,3,3,3,3], [2,2,2,2,2,2,2],
 [2,3,1,6,1,3,5], [1,2,1,1,6,2,1], [2,3,4,2,2,2,2], [4,4,3,4,3,3,3],
 [1,1,1,2,1,1,1],[1,1,1,1,1,1,1],[1,2,2,3,2,2,2],[2,3,2,1,2,2,2]]
 return [2,4,1,3,2,2,2][n]+charms.reduce((x,i)=>x+scores[i][n],0)
}
function favor(g:Game,mode:Mode){
 if(mode==='ordinary'||mode==='adapt'){
 const old=g.p.pocket[1]
 if(mode==='ordinary'||affinity(old,g.charms)>affinity(0,g.charms))equip(g,old)
 return
 }
 g.charms=[]
 if(mode.endsWith('rich')){g.charms=[0,2,3];g.shell=0;equip(g,3)}
 else if(mode.endsWith('poor')){g.charms=[4,9,10];g.shell=1;equip(g,0)}
}
function claim(g:Game,mode:Mode){
 const adapt=mode==='adapt'
 if(!adapt&&mode!=='ordinary')return
 if(g.shell<0){
 const j=g.stock.slice(0,2).reduce((prev,id,i)=>id===0?i:prev,0)
 browse(g);g.choose(j)
 }
 const act=g.actions.find(a=>a.id==='reward')
 if(!act)return
 act.act()
 const z=parcel(g)
 if(!adapt){g.choose(1);return}
 if(g.p.hp<3&&g.cash>=6){g.cancel();browse(g);g.choose(2);act.act()}
 // A replacement sacrifices this parcel's keepsake. Redraw only if both present options are weak.
 const best=()=>Math.max(...g.p.pocket.map(n=>affinity(n,g.charms)))
 if(g.cash>=postage(g)&&(!z.registered||affinity(z.tool,g.charms)<=best()&&affinity(g.p.item,[...g.charms,z.charm])-affinity(g.p.item,g.charms)<2)){
 const n=g.dialog!.choices.findIndex(o=>o.icon==='redirect')
 if(n>=0)g.choose(n)
 }
 const {charm,tool,registered}=parcel(g)
 const afterArtifact=registered?Math.max(...g.p.pocket.map(n=>affinity(n,[...g.charms,charm]))):best()
 g.choose(affinity(tool,g.charms)>afterArtifact+1?0:1)
 const target=g.p.pocket.slice().sort((a,b)=>affinity(b,g.charms)-affinity(a,g.charms))[0]
 equip(g,target,false)
}
function run(seed:number,mode:Mode,route:number,forcedTool?:number){
 const g=new Game(fresh(seed))
 favor(g,mode)
 if(forcedTool!==undefined) {
 const t=forcedTool
 equip(g,t)
 g.charms=[[0,3,11],[0,4,11],[0,2,3],[0,2,8],[0,2,9],[0,2,3],[0,2,8]][t]
 }
 const start=g.p.item
 g.enter(1,'autumn')
 const skill=mode==='stationary-rich'?0:mode==='circle-rich'?1:2
 let pad=idle(),win=false,last=0,bossTicks=0,tank=0,left=0,direct=0,echo=0,damage=0
 for(let i=0;i<15500;i++){
 if(g.done)break
 if(trace&&i%500===0)console.log(i,g.room.place,g.p.hp,Math.round(g.p.x),Math.round(g.p.y),g.enemies.map(e=>[e.kind,Math.round(e.x),Math.round(e.y),e.hp,e.blind,e.detour?.length,e.cycle]))
 if(g.dialog){g.choose(0);continue}
 if(g.stage==='clear'){
 const j=g.room.index
 if(j===4){win=true;break}
 claim(g,mode)
 g.branch=route
 g.enter(j+1 as 2|3|4,j===1?route?'mill':'orchard':j===2?'rain':'works')
 continue
 }
 if(i%(skill===2?7:10)===0){
 pad=choice(g,skill)
 if(timed&&skill===2)pad.reload=notch(g.p)
 }
 const before=g.enemies.find(e=>e.kind==='shrike'&&!e.wait)
 const startHp=before?.hp||0
 g.step(pad);pad.dodge=pad.reload=false
 if(before){
 bossTicks++;tank=g.waterMax;left=g.water
 if(startHp>before.hp)damage+=startHp-before.hp
 direct+=g.fxQueue.filter(f=>f.name==='fire').length;echo+=g.fxQueue.filter(f=>f.name==='tap'&&f.tone==='echo').length}
 g.fxQueue.length=0
 last=i
 }
 if(!win&&!g.done)console.warn('Simulation stalled',seed,mode,route,g.room.place,g.blocks)
 return {mode,seed,route,snaps:g.stats.snaps,start,tank:tank/60,boss:+(bossTicks/60).toFixed(2),left:+(left/60).toFixed(2),direct,echo,damage:Math.round(damage),end:g.p.item,season:season(g),relics:g.charms,win,dead:g.lastHit==='dry',stuck:!win&&!g.done,hits:g.stats.hits,sec:+(last/60).toFixed(1),rooms:g.stats.rooms,steals:g.stats.stolen}
}
if(trace){
 console.log(run(+trace[0],trace[1] as Mode,+trace[2]))
 process.exit(0)
}
const n=Number(process.argv[2]||12)
const base=Number(process.argv[3]||535157),rnd=prng(base)
const seeds=Array.from({length:n},()=>Math.floor(rnd()*2**32))
const all:ReturnType<typeof run>[]=[]
function wilson(w:number,n:number){
 const p=w/n,z=1.96,f=1+z*z/n,m=(p+z*z/(2*n))/f,h=z*Math.sqrt(p*(1-p)/n+z*z/(4*n*n))/f
 return Math.round((m-h)*100)+'–'+Math.round((m+h)*100)+'%'
}
const out=process.env.BB_SCRATCH||'test-results'
mkdirSync(out,{recursive:true})
const rows=[]
for(const mode of modes){
 const sample=seeds.map((s,j)=>run(s,mode,j%2))
 const wins=sample.filter(r=>r.win).length
 const percent=(n:number)=>n+'%'
 const average=(fn:(r:typeof sample[0])=>number)=>+(sample.reduce((s,r)=>s+fn(r),0)/n).toFixed(2)
 const row={mode,n,wins,range:wilson(wins,n),boss:average(r=>r.boss),spare:average(r=>r.left),dps:average(r=>r.damage/(r.boss||1)),dry:sample.filter(r=>r.dead).length,stuck:sample.filter(r=>r.stuck).length,seconds:average(r=>r.sec),injuries:average(r=>r.hits),rooms:average(r=>r.rooms),steals:average(r=>r.steals)}
 rows.push(row);all.push(...sample);console.log(mode,wins,'wins',row.dry,'dry',row.stuck,'stuck')
}
console.table(rows)
const forced=[]
const perRoute=Math.min(n,Number(process.env.BB_FORCE||6))
for(let j=0;j<tools.length;j++){
 const list=[]
 for(let dir=0;dir<2;dir++){
 const trial=seeds.slice(0,perRoute).map(s=>run(s,'reactive-rich',dir,j))
 assert(!trial.some(r=>r.stuck))
 list.push(trial.filter(r=>r.win).length)
 }
 forced.push({tool:tools[j].short,orchard:list[0],mill:list[1]})
}
console.table(forced)
writeFileSync(out+'/balance-'+base+(timed?'-gold':'')+'.json',JSON.stringify({n,base,timed,perRoute,rows,forced,all},null,1))
assert(!all.some(r=>r.stuck))

