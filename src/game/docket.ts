import type {Game} from './game'
import type {Shot} from './types'
import {has} from './fortune'
import {pairFor} from './tandem'
import {tools} from './items'

// Only direct shots fired during the Collector's working hours enter the
// account. A home test, the advance party, a delayed echo or a windfall
// blast cannot pad the hit count. A returning shuttle gets one receipt.
export const docket=()=>({shots:tools.map(()=>0),hits:tools.map(()=>0),far:0,near:0})
export function sent(g:Game,shot:Shot){
 if(g.stage!=='boss'||g.room.place!=='works'||!g.enemies.some(e=>e.kind==='shrike'&&!e.wait))return
 shot.countable=true
 g.docket.shots[shot.tool]++
}
export function landed(g:Game,shot:Shot,range:number){
 if(!shot.countable)return
 shot.countable=false
 g.docket.hits[shot.tool]++
 if(range<=74)g.docket.near++
 if(shot.travel>=95)g.docket.far++
}
const total=(arr:number[])=>arr.reduce((a,b)=>a+b,0)
export function advice(g:Game,action:string){
 const race=g.year.race
 if(!race)return ''
 const {hits,shots,near,far}=g.docket
 const landed=total(hits),attempts=total(shots)
 const spare=g.p.pocket.find(i=>i!==g.p.item&&!!pairFor(g,i)&&shots[i]===0)
 const fan=shots[3],connected=hits[3]
 if(race.reloads>0&&race.snaps<race.reloads*.4)return 'Tap '+action+' on gold for a faster reload and a stronger shot.'
 if(spare!==undefined&&!pairFor(g))return tools[spare].short+' had '+pairFor(g,spare)!.name+' in reserve. Try swapping.'
 if(fan>=15&&fan>attempts*.5&&connected<fan*.57){
 return connected+'/'+fan+' shingles hit. Move closer to land the whole fan.'
 }
 if(landed>=6&&has(g,'kite')&&far<landed*.44){
 return 'Paper kite boosted '+far+'/'+landed+' direct hits. Give shots 95 paces to fly.'
 }
 if(landed>=6&&has(g,'briar')&&near<landed*.44){
 return 'Briar cuff boosted '+near+'/'+landed+' direct hits. Stay within a jump.'
 }
 if(race.refills<3)return 'Each of your first three shot crossings buys a second.'
 if(attempts>=12&&landed<attempts*.4&&shots[2]===0)return landed+'/'+attempts+' direct shots hit. Let the Collector finish a dive before firing.'
 return 'Match a tool to your keepsakes. Check both routes for a better delivery.'
}
