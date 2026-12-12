import {Game} from '../src/game/game'
import {canStand,inspect,fence,START} from '../src/world/geometry'
import {vec,prng} from '../src/game/math'
import {fresh} from '../src/game/history'
import {equip,notch} from '../src/game/player'
import {idle} from '../src/game/types'
import {choice} from './pilot'
import {writeFileSync,mkdirSync} from 'node:fs'
const n=+(process.argv[2]??128),base=+(process.argv[3]??494231)
const rnd=prng(base),seeds=Array.from({length:n},()=>Math.floor(rnd()*2**32))
const streets=[[1,'autumn'],[2,'orchard'],[2,'mill'],[3,'rain'],[4,'works']]as const
const results=[]
for(const [floor,place]of streets){
 let total=0,clear=0,straight=0,blocked=0,carried=0
 for(const [i,seed]of seeds.entries()){
 const g=new Game(fresh(seed))
 g.branch=+(place==='mill'||place==='rain'&&i%2===1)
 g.enter(floor,place)
 let line=true
 for(let x=fence.left;x<=fence.right;x+=2){
 if(!canStand(vec(x,fence.bottom),g.blocks,6))line=false
 for(let y=fence.top;y<=fence.bottom;y+=2){
 clear+=+canStand(vec(x,y),g.blocks,6)
 total++
 }
 }
 straight+=+line
 if(!inspect(g.blocks))blocked++
 if(floor===3)carried+=+g.blocks.some(b=>b.kind===(g.branch?'lock':'stock'))
 }
 results.push({place,n,walkable:+(100*clear/total).toFixed(1),straight,blocked,carried})
}
console.table(results)
function trial(seed:number,dir:number,routeAware:boolean){
 const g=new Game(fresh(seed))
 g.track=true;g.branch=dir
 equip(g,g.p.pocket[1])
 g.enter(2,dir?'mill':'orchard')
 let act=idle(),passed=false,t=0
 for(;t<6000;t++){
 if(g.stage==='clear'){passed=true;break}
 if(g.done)break
 if(t%7===0){
 act=choice(g,2)
 if(routeAware){
 act.reload=notch(g.p)
 const p=g.p
 const ripe=g.apples.filter(f=>f.age>=32).map(f=>({...f,d:Math.hypot(f.x-p.x,f.y-p.y)})).sort((a,b)=>a.d-b.d)[0]
 if(!dir&&ripe&&!p.dashCD&&ripe.d<74){
 act.x=ripe.x-p.x;act.y=ripe.y-p.y;act.dodge=true
 }else if(dir&&!p.dashCD&&!g.millCD&&p.load[p.item]<g.capacity&&p.x>190&&p.x<420){
 act.x=p.x<339?1:-1;act.y=Math.abs(p.y-197)<20||Math.abs(p.y-121)<20?0:p.y>160?Math.sign(197-p.y):Math.sign(121-p.y)
 act.dodge=Math.abs(p.x-339)<66&&!act.y
 }
 }
 }
 g.step(act);act.dodge=act.reload=false
 g.fxQueue=[]
 }
 const used=(key:string)=>g.events.filter(e=>e.kind===key).length
 return {seed,dir,routeAware,t,passed,apple:used('apple'),mill:used('mill'),drum:used('dust'),hurt:g.stats.hits,stuck:!g.done&&!passed}
}
const trials=[]
for(const directional of [false,true])for(const dir of [0,1]){
 const runs=seeds.map(seed=>trial(seed,dir,directional))
 trials.push(...runs)
 const count=(f:(r:ReturnType<typeof trial>)=>boolean)=>runs.filter(f).length
 console.log({dir,directional,apple:count(r=>!!r.apple),mill:count(r=>!!r.mill),drum:count(r=>!!r.drum),passed:count(r=>r.passed),stuck:count(r=>r.stuck)})
}
const dir=process.env.BB_SCRATCH||'test-results'
mkdirSync(dir,{recursive:true})
writeFileSync(dir+'/districts-'+base+'.json',JSON.stringify({base,n,results,trials},null,2))
