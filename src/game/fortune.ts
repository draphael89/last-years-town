import {prng} from './math'
import type {Game} from './game'
import type {Shot} from './types'
import {tools} from './items'
// New sealed bags for each spring. Drawing encounters never consumes the shop stream.
// UI draws and route previews are pure, so canceling the parcel cannot roll it again.
export function bag(n:number,seed:number){
 const cards=Array.from({length:n},(_,i)=>i)
 const rnd=prng(seed>>>0)
 for(let i=n-1;i>0;i--){
 const j=Math.floor((i+1)*rnd())
 const v=cards[i];cards[i]=cards[j];cards[j]=v
 }
 return cards
}
export const keepsakes=[
 {id:'briar',name:'Briar cuff',effect:'Deal 70% more within one jump of a target.',brief:'Close range +70%'},
 {id:'kite',name:'Paper kite',effect:'Shots that fly 95 paces or more hit twice as hard.',brief:'Long flight ×2'},
 {id:'pea',name:'Last pea',effect:'The last round of every strip deals triple damage.',brief:'Last round ×3'},
 {id:'reed',name:'Hollow reed',effect:'The first shot on a fresh strip fans out in three.',brief:'First shot splits'},
 {id:'amber',name:'Amber button',effect:'Carbon Copy echoes twice. Your first shot after a dodge repeats.',brief:'Echo after dodging'},
 {id:'silk',name:'River silk',effect:'Cross one shot. Use its trick for three shots of your own.',brief:'Steal three uses'},
 {id:'clock',name:'Borrowed minute',effect:'The reservoir lasts 6s longer. Hostile shots travel 10% slower.',brief:'Slower threats · 6s more water'},
 {id:'bobbin',name:'Red bobbin',effect:'Shots deal double damage for a second after landing.',brief:'Dodge then fire ×2'},
 {id:'comb',name:'Honeycomb',effect:'Every sixth hit on one target calls three homing bees.',brief:'Six hits call bees'},
 {id:'shellac',name:'Shellac',effect:'Striking a pinned foe doubles damage. Every fifth hit pins.',brief:'Pinned targets take ×2'},
 {id:'star',name:'Lodestar',effect:'Your rounds bend toward nearby targets. Bursts reach 50% farther.',brief:'Seeking shots · larger bursts'},
 {id:'flywheel',name:'Mill penny',effect:'Run to cut a third off the time between shots.',brief:'Run to raise fire rate'},
 {id:'wattle',name:'Wattle comb',effect:'Each shot your plank stops sends three paper wasps back.',brief:'Block shots to call wasps'},
 {id:'clasp',name:'Magpie clasp',effect:'Swap tools to steal a nearby shot for two uses. Recharges in 1s.',brief:'Swap beside a shot'},
 {id:'wax',name:'Vermilion wax',effect:'Tap reload on the gold notch to release a swarm.',brief:'Time reload to call wasps'},
 {id:'poise',name:'Heron’s foot',effect:'Stand still for a third of a second to deal 80% more damage.',brief:'Hold still for +80%'}
] as const
export type Relic=typeof keepsakes[number]['id']
export const has=(g:Game,id:Relic)=>g.charms.some(i=>keepsakes[i].id===id)
export function deal(seed:number){
 const satchel=bag(tools.length-1,seed^0x39aad8b7).map(n=>n+1)
 const charms=bag(keepsakes.length,seed^0x753dbacd)
 const shell=bag(5,seed^0xc41bea62)
 return {satchel,charms,shell}
}
export function award(g:Game,n:number){
 if(n===undefined||g.charms.includes(n))return
 g.charms.push(n)
 g.fx('choose',g.p)
 g.say(keepsakes[n].name+' · '+keepsakes[n].brief,164)
 g.record('keepsake',n,keepsakes[n].id)
}
export function parcel(g:Game,index=g.room.index,branch=g.branch,redrawn=g.redrawn){
 const seed=g.year.plan.seed^Math.imul(index+76*branch,0x7f4a7c15)
 let order=bag(keepsakes.length,seed^0x6638e913).filter(i=>!g.charms.includes(i))
 const armory=bag(tools.length-1,seed^0x271bab34).map(n=>n+1).filter(i=>!g.p.pocket.includes(i))
 // Route identity shapes the draw without guaranteeing a particular combo.
 if(index===2){
 const taste=branch?['kite','amber','shellac','silk','clock','poise','wax']:['pea','briar','comb','reed','bobbin','wattle','clasp']
 order=order.sort((a,b)=>Number(taste.includes(keepsakes[b].id))-Number(taste.includes(keepsakes[a].id)))
 }
 const registered=index===3&&g.express||index===2||season(g)===3&&index===1||redrawn||((seed^(seed>>>16))>>>0)%5<2
 return {registered,charm:order[redrawn?1:0],tool:armory[redrawn?1:0]}
}
// A posted manifest is a truthful forecast. Opening a letter or inheriting
// an item invalidates it, looking at it never draws again.
function manifest(g:Game){
 return [0,1].map(i=>{
 const entry=parcel(g,2,i,false)
 return {tool:entry.tool,charm:entry.charm,...keepsakes[entry.charm]}
 })
}
const notices=new WeakMap<Game,{key:string,stock:ReturnType<typeof manifest>}>()
export function routes(g:Game){
 const key=g.year.plan.seed+'-'+g.charms.join('.')+'-'+g.p.pocket.join('.')
 const old=notices.get(g)
 if(old?.key===key)return old.stock
 const stock=manifest(g)
 notices.set(g,{key,stock})
 return stock
}
export const seasonNames=['High water','The late post','A lean harvest','Two Aprils'] as const
export function season(g:Game){return g.year.plan.seed>>>15&3}
export const weather=[
 'High water adds 2s. The sluice starts open.',
 'The late post brings second deliveries for five stamps.',
 'A lean harvest. Broth restores two hearts at every stop.',
 'Two Aprils. The first parcel always carries a keepsake.'
]
export function postage(g:Game){return season(g)===1?5:9}
export function soup(g:Game){return season(g)===2?2:1}
export function reserve(g:Game){
 return (21+(has(g,'clock')?6:0)+(season(g)===0?2:0)-(g.isHard?2:0))*60
}
export function drain(g:Game){
 if(g.room.index!==4||g.stage!=='boss'||g.enemies.every(e=>e.kind!=='shrike'||e.wait>0))return
 if(g.water<=0)return
 if(!(--g.water)){
 g.lastHit='dry';g.ending='The collector shut the tap. You hear six empty kettles whistle.'
 g.finish(false);return
 }
 if(g.water<=300&&g.water%60===0)g.fx('warning',g.p,0,'time')
}
export function earnTime(g:Game){
 if(g.stage!=='boss'||g.room.place!=='works'||g.refills>=3)return
 g.refills++;g.water+=60;g.topUp=45
 g.fx('water',g.p,0,'bonus');g.record('fill',g.refills)
}
export function boost(g:Game,s:Shot,d:number,close:number,pinned:boolean){
 let amp=1
 if(has(g,'briar')&&close<=74)amp*=1.7
 if(has(g,'kite')&&d>=95)amp*=2
 if(has(g,'shellac')&&pinned)amp*=2
 // Diminishing returns preserve a boss phase even on powerful combinations.
 return s.damage*Math.min(amp,3.4)
}

