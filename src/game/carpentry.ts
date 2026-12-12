import type {Game} from './game'
import {dist,vec,type Point,along,plus,pos} from './math'
import {canStand,inspect,LEVER,NOTICE,SHED,START,walls,WELL,type Barrier} from '../world/geometry'
export type Screen=Point&{n:Point,ticks:number,pips:number}
export const footprint=(p:Point,b:Screen)=>{
 const x=p.x-b.x,y=p.y-b.y
 return Math.abs(x*b.n.x+y*b.n.y)<4&&Math.abs(x*b.n.y-y*b.n.x)<24
}
export function pinAction(g:Game){
 if(g.stage==='home')return g.year.boarded?'pryDoor':'board'
 if(g.stage==='clear'||g.stage==='tenant'||g.done)return 'none'
 if(g.screen)return 'pull'
 if(g.pinned>0)return 'pryDoor'
 if(g.pinUsed)return 'recover'
 if(g.stage==='fight'&&g.room.index===1&&g.wave<2&&!g.pried)return 'board'
 return 'brace'
}
// In a fight the same pin can hold a shutter, or catch three projectiles on a plank.
// A clean crossing puts a pin back in the pouch. Only one board can exist at once.
export function brace(g:Game){
 if(g.screen){g.screen=null;g.fx('pry',g.p);g.pinUsed=false;g.say('Pin recovered',38);return}
 if(g.pinUsed){g.say('Cross a shot to recover a pin',59);return}
 let n=along(Math.round(g.p.angle*4/Math.PI)*Math.PI/4)
 let p=plus(g.p,along(g.p.angle,22))
 if(p.x<24||p.y<65||p.x>488||p.y>259||g.blocks.some(b=>dist(p,b)<b.r+2)){
 g.say('Aim into open space',49);return}
 g.pinUsed=true;g.screen={...p,n,ticks:225,pips:g.shell===1?6:3}
 g.fx('nail',p);g.record('brace')
}
export function pry(g:Game){
 g.pinned=0;g.pried=true;g.pinUsed=false
 g.fx('pry',SHED);g.say('Pried open · loaded one strip')
 g.p.load[g.p.item]=g.capacity;g.p.reload=0
 // Bring the jammed release forward once. No repeat rewards from opening and closing.
 if(g.next)g.next=Math.min(g.next,g.time+10)
}
export function shove(g:Game,b:Barrier){
 const t=Math.atan2(b.y-g.p.y,b.x-g.p.x)
 const v=along(Math.round(t*2/Math.PI)*Math.PI/2,24)
 const next=vec(Math.round(b.x+v.x),Math.round(b.y+v.y))
 const blocks=g.blocks.filter(other=>other!==b)
 const keep=[SHED,LEVER,NOTICE,START,WELL,vec(256,110),vec(403,91),vec(148,148),vec(100,78),vec(91,213),vec(420,202),vec(369,162),...(g.book.ida?[vec(399,137)]:[])]
 const ok=g.enemies.every(e=>!e.meter||dist(e,next)>32)&&canStand(next,blocks,23)&&next.x>=66&&next.x<=446&&next.y>=103&&next.y<=224&&
 keep.every(p=>dist(p,next)>31)&&inspect([...blocks,{...b,...next}])
 if(!ok){g.say('That would block a path',57);return}
 Object.assign(b,next)
 g.year.plan.boxes=g.blocks.filter(b=>b.kind==='box').map(pos)
 g.fx('nail',next);g.record('move box')
 g.say('Crate moved · this street sinks next spring',99)
}
