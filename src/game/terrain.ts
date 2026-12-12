import type {Game} from './game'
import {canStand,barrier,inspect,type Barrier,START,TRENCH} from '../world/geometry'
import {along,dist,prng,plus,vec,type Point} from './math'
import {blast} from './shots'
import {deliver} from './charges'

export type Fruit=Point&{age:number,branch:Point}
export const hasTrees=(g:Game)=>g.room.place==='orchard'||(g.room.place==='rain'&&!g.branch)
export const hasRace=(g:Game)=>g.room.place==='mill'||(g.room.place==='rain'&&!!g.branch)
// Fourteen pixels of water plus the six-pixel footprint used by terrain collision.
export const bankReach=20
export const crosses=(p:Point)=>Math.abs(p.x-TRENCH)<=bankReach&&p.y>96&&p.y<226
// Each plan has one protected approach and one open line. The banks overlap
// the boundary, so there is never a one-pixel alley behind the leaves.
const orchards=[
 {banks:[[106,244],[139,236],[161,212],[372,77],[401,92],[418,117]],trees:[[126,129],[305,192],[193,102],[409,188]]},
 {banks:[[99,79],[125,102],[136,128],[334,246],[365,228],[397,221]],trees:[[100,202],[216,123],[408,137],[311,160]]},
 {banks:[[145,250],[174,234],[200,224],[365,77],[380,103],[395,125]],trees:[[132,162],[288,149],[394,200],[189,95]]},
 {banks:[[94,245],[127,244],[386,244],[418,243],[192,82],[190,113]],trees:[[93,151],[278,175],[385,153],[291,111]]},
 {banks:[[152,244],[164,214],[181,184],[419,77],[397,98],[376,119]],trees:[[92,131],[223,113],[321,183],[414,204]]}
]
const foundries=[
 {axes:[[123,237],[184,80]],drums:[[100,134],[200,183],[393,154],[274,129]]},
 {axes:[[116,80],[182,238]],drums:[[99,184],[222,142],[414,202],[264,159]]},
 {axes:[[112,238],[95,81]],drums:[[113,157],[197,111],[423,134],[297,158]]},
 {axes:[[214,246],[132,81]],drums:[[163,155],[298,177],[92,183],[407,143]]}
]
export function routeTerrain(seed:number,mill:boolean){
 const r=prng(seed^0x051ad162)
 for(let n=0;n<16;n++){
 const pieces:Barrier[]=[]
 const choose=(x:number,y:number)=>vec(x+Math.round(r()*10-5),y+Math.round(r()*10-5))
 if(mill){
 const floor=foundries[Math.floor(r()*foundries.length)]
 for(const y of [76,161,249])pieces.push(barrier(vec(TRENCH,y),'lock',y===161?21:24))
 for(const [x,y] of floor.axes)pieces.push(barrier(vec(x,y),'axle',22))
 for(const [x,y] of floor.drums)pieces.push(barrier(choose(x,y),'drum',12,24))
 }else{
 const floor=orchards[Math.floor(r()*orchards.length)]
 for(const [x,y] of floor.banks)pieces.push(barrier(vec(x,y),'bank',20))
 for(const [x,y] of floor.trees)pieces.push(barrier(choose(x,y),'stock',15))
 }
 if(inspect(pieces))return pieces
 }
 throw Error('Impassable route at '+seed)
}
// Water and seeds fall through cracks in the street. Preserve the exact crates
// and saved well. Test positions before adding the new obstruction.
export function spill(g:Game){
 if(g.branch){
 for(const y of [161,152,170,143,179]){
 const next=barrier(vec(TRENCH,y),'lock',21)
 if(canStand(next,g.blocks,21)&&inspect([...g.blocks,next])){
 g.blocks.push(next);break
 }
 }
 }else{
 const options=[vec(143,149),vec(378,169),vec(183,119),vec(376,133),vec(93,172),vec(427,137),vec(285,136),vec(187,180)]
 const offset=g.room.seed%options.length
 for(let i=0;i<options.length;i++){
 const at=options[(i+offset)%options.length]
 const next=barrier(at,'stock',15)
 if(canStand(next,g.blocks,20)&&inspect([...g.blocks,next])){g.blocks.push(next);break}
 }
 }
}
export function windfall(g:Game){
 const trees=g.blocks.filter(b=>b.kind==='stock')
 if(!trees.length)return
 const first=((g.room.seed>>>9)+g.wave)%trees.length
 // A fruit rolls across each retreat in front of Nell. Diegetic rings show
 // where it lands and how long she has to reach it.
 const a=g.wave?g.p:START
 const flip=(g.room.seed&1?1:-1)*(g.wave%2?-1:1)
 const width=g.room.place==='rain'?1:2
 for(let j=0;j<width;j++){
 const sign=flip*(j?-1:1)
 const tree=trees[(first+j)%trees.length]
 const choices=[[34*sign,-18],[38*sign,13],[17*sign,-32],[8*sign,28],[-25*sign,-18],[-28*sign,24]].map(([x,y])=>plus(a,vec(x,y)))
 for(const theta of [0,.78,1.57,-.79,3.14])choices.push(plus(tree,along(theta,46)))
 const at=choices.find(v=>canStand(v,g.blocks,10)&&g.apples.every(f=>dist(f,v)>30))
 if(at)g.apples.push({...at,branch:tree,age:0})
 }
}
function interrupt(g:Game,at?:Point){
 for(const e of g.enemies){
 if(!e.wind||e.hp<=0)continue
 if(at?e.attack!=='scrump'||dist(at,e.target)>1:e.attack!=='surge')continue
 e.attack=null;e.wind=0;e.stun=70;e.cd=24;e.cycle++
 g.fx('snap',e);g.record('interrupt',e.id,e.kind)
 g.say(at?'Caught the dormouse · two bursting shots':'Broke the wave · two bouncing shots',55)
 if(!at)deliver(g.p,'band',2,true)
 }
}
export function plant(g:Game,at:Point){
 const options=[at,...[0,1,2,3,4,5].map(i=>plus(at,along(i*Math.PI/3,19)))]
 const pos=options.find(q=>canStand(q,g.blocks,8))
 if(!pos)return false
 g.apples.push({x:pos.x,y:pos.y,branch:{x:at.x,y:at.y+19},age:0})
 return true
}
export function terrain(g:Game){
 const p=g.p
 if(g.apples.length){
 for(const f of g.apples){
 if(++f.age===32)g.fx('step',f,0,'land')
 if(f.age<32||!p.dash||dist(f,p)>20)continue
 f.age=999
 interrupt(g,f)
 g.fx('steal',p,0,'dough')
 deliver(p,'dough',2,true)
 blast(g,f,46,56)
 g.record('apple')
 }
 g.apples=g.apples.filter(f=>f.age<375)
 }
 if(hasRace(g)&&(g.stage==='fight'||g.stage==='duel')){
 if(g.millCD)g.millCD--
 const wave=g.enemies.some(e=>e.attack==='surge'&&e.wind>0)
 if(p.dash)g.shore=5
 else if(g.shore)g.shore--
 if(g.shore&&crosses(p)){
 // A spent refill can never suppress an interrupt on the next surge.
 if(wave){
 interrupt(g);g.fx('steal',p,0,'band')
 }
 if(!g.millCD&&p.load[p.item]<g.capacity){
 g.millCD=94;p.reload=0;p.load[p.item]=g.capacity
 g.fx('water',p);g.fx('ready',p)
 g.record('mill')
 }
 }
 }
}
export function dust(g:Game,place:Barrier){
 for(const s of g.shots)if(s.owner!=='nell'&&dist(s,place)<=54)s.life=0
 g.fx('burst',place,0,'flour',54)
 g.record('dust')
}
