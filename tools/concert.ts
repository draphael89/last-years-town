import {Game} from '../src/game/game'
import {fresh} from '../src/game/history'
import {idle} from '../src/game/types'
import {prng} from '../src/game/math'
import {tools} from '../src/game/items'
import {equip} from '../src/game/player'
import {turns} from './turns'
import {mkdirSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const base=Number(process.argv[3]||8467513),n=Number(process.argv[2]||20),r=prng(base)
const seeds=Array.from({length:n},()=>Math.floor(r()*2**32))
const modes=['still','poor','rich','bare','dealt',...tools.map(t=>t.short)]
const match=[[0,3,11],[0,4,11],[0,2,3],[0,2,8],[0,2,9],[0,2,3],[0,2,8]]
function run(seed:number,mode:string){
 const g=new Game(fresh(seed))
 g.enter(1,'autumn');g.finish(false);g.home()
 g.partner=g.book.history[0]
 g.track=true
 const i=tools.findIndex(t=>t.short===mode)
 if(mode==='still'||mode==='rich'){g.charms=[0,2,3];g.shell=0;equip(g,3)}
 if(mode==='poor'){g.charms=[4,9,10];g.shell=1;equip(g,0)}
 if(mode==='bare'){g.charms=[];equip(g,0)}
 if(i>=0){g.charms=match[i];g.shell=0;equip(g,i)}
 if(mode==='dealt')equip(g,g.p.pocket[1])
 g.enter(4,'summer')
 let pad=idle()
 for(let j=0;j<7200&&!g.done&&g.stage!=='clear';j++){
 if(j%7===0)pad=turns(g,mode==='still'?0:2)
 g.step(pad)
 pad.dodge=pad.reload=false
 g.fxQueue.length=0
 }
 const night=g.night!
 return {seed,mode,item:g.p.item,win:g.stage==='clear',timeout:!g.done&&g.stage!=='clear',damage:g.stats.hits,attacks:g.events.filter(e=>e.kind==='attack').length,seconds:+(g.time/60).toFixed(2),keys:night.spent,bills:night.bills,spent:g.lastHit==='summer'}
}
const all=modes.flatMap(mode=>seeds.map(seed=>run(seed,mode)))
const rows=modes.map(mode=>{
 const sample=all.filter(a=>a.mode===mode)
 const avg=(k:'seconds'|'keys'|'damage'|'attacks')=>+(sample.reduce((v,r)=>v+r[k],0)/n).toFixed(1)
 return {mode,n,wins:sample.filter(a=>a.win).length,timeout:sample.filter(a=>a.timeout).length,noKeys:sample.filter(a=>a.spent).length,keys:avg('keys'),injuries:avg('damage'),attacks:avg('attacks'),sec:avg('seconds')}
})
console.table(rows)
const out=process.env.BB_SCRATCH||'test-results'
mkdirSync(out,{recursive:true})
writeFileSync(out+'/duet-'+base+'.json',JSON.stringify({n,base,rows,all},null,1))
assert(!all.some(a=>a.timeout))
