import type {Game} from './game'
import {vec,dist,type Point} from './math'
import {START,canStand} from '../world/geometry'
import {gap} from './patterns'

// The first letter must have a fair route through *this* year's cover, even
// when the mill sluice and last year's crates occupy the same side. Prefer
// a straight walking lane wide enough to jink into on keys.
export function letterbox(g:Game,side:number,others:Point[]){
 let best=vec(START.x+side*116,START.y),budget=-Infinity
 for(const slope of [0,-1,-.24,.24,-.55,-.75,-1.3,-1.6,-.35,.36]){
 for(const dir of [side,-side])for(const distance of [114,126,103,137,94,85,76]){
 const x=distance/Math.hypot(1,slope)
 const p=vec(Math.round(START.x+x*dir),Math.round(START.y+x*slope))
 if(!canStand(p,g.blocks,12))continue
 const room=Math.min(...g.blocks.filter(b=>b.hp>0).map(b=>gap(b,p,START)-b.r))
 if(room<3)continue
 const space=Math.min(...others.map(q=>dist(q,p)))
 const cost=Math.min(room,10)+Math.min(space,48)*.34-(slope===0?0:slope===-1?4:8)
 -Math.abs(distance-114)*.16+(side===dir?1:0)
 if(cost>budget){budget=cost;best=p}
 if(cost>26)return best
 }
 }
 return best
}
export function sign(g:Game){
 const p=g.p
 if(g.express||g.room.place!=='rain'||!p.registered||!p.tagged||!p.cut||p.dash<7||g.done)return
 g.express=true
 g.say('Signed for · take both from the parcel',166)
 g.fx('bank',p,0,'signed')
 g.record('signed')
}
