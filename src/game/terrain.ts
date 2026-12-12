import type {Game} from './game'
import {canStand,wetAt,barrier,inspect,type Barrier} from '../world/geometry'
import {along,dist,prng,plus,vec,type Point} from './math'
import {blast} from './shots'

export type Fruit = Point & {age:number,branch:Point}
export function routeTerrain(seed:number,mill:boolean){
 const r=prng(seed^0x051ad162)
 const lots=mill?[
 [[91,124],[175,202],[392,145],[276,129]],
 [[123,98],[228,163],[404,202],[130,206]],
 [[113,155],[191,124],[423,132],[303,202]],
 [[230,153],[180,226],[76,190],[397,175]]
 ]:[
 [[116,160],[327,122],[422,202]],
 [[123,109],[190,195],[370,152]],
 [[189,149],[405,130],[91,206]],
 [[105,179],[198,106],[317,178],[422,166]],
 [[130,127],[370,204],[307,146]]
 ]
 const lot=lots[Math.floor(r()*lots.length)]
 for(let attempt=0;attempt<12;attempt++){
 const pieces=lot.map(([x,y])=>{
 const dx=Math.round((r()-.5)*16),dy=Math.round((r()-.5)*18)
 return barrier(vec(x+dx,y+dy),mill?'drum':'stock',mill?12:14,mill?24:Infinity)
 })
 if(inspect(pieces))return pieces
 }
 throw Error('Impassable route at '+seed)
}
export function windfall(g:Game){
 const trees=g.blocks.filter(b=>b.kind==='stock')
 const first=((g.room.seed>>>9)+g.wave)%trees.length
 for(const tree of trees.slice(first,first+1)){
 const side=tree.x<256?0:Math.PI
 for(const spin of [.48,-.64,1.17,-1.25]){
 const place=plus(tree,along(side+spin,45))
 if(!canStand(place,g.blocks,12))continue
 g.apples.push({...place,branch:tree,age:0});break
 }
 }
}
export function terrain(g:Game){
 const p=g.p
 if(g.room.place==='orchard'){
 for(const f of g.apples){
 if(++f.age===32)g.fx('step',f,0,'land')
 if(f.age<32||!p.dash||dist(f,p)>17)continue
 f.age=999
 g.fx('steal',p,0,'dough')
 p.stamp='dough';p.counter=Math.max(p.counter,2)
 blast(g,f,46,56)
 g.record('apple')
 }
 g.apples=g.apples.filter(f=>f.age<375)
 }
 if(g.room.place==='mill'&&g.stage==='fight'){
 if(g.millCD)g.millCD--
 if(!g.millCD&&wetAt(p)&&p.dash>0&&p.load[p.item]<g.capacity){
 g.millCD=94;p.reload=0;p.load[p.item]=g.capacity
 g.fx('water',p);g.fx('ready',p);g.fx('steal',p,0,'band')
 g.record('mill')
 }
 }
}
// A cracked flour drum neutralizes nearby red shots. Other drums survive the puff.
export function dust(g:Game,place:Barrier){
 for(const s of g.shots)if(s.owner!=='nell'&&dist(s,place)<=54)s.life=0
 g.fx('burst',place,0,'flour',54)
 g.record('dust')
}
