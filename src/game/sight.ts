import type {Point} from './math'
import {dist,vec,aim,along} from './math'
import {canStand,fence,type Barrier} from '../world/geometry'
import {gap} from './patterns'
import type {Enemy} from './types'

export function clearLine(from:Point,to:Point,blocks:Barrier[],extra=1.6){
 return !blocks.some(b=>b.hp===Infinity&&gap(b,from,to)<b.r+extra)
}
// Breadth first to the nearest firing position, only after a prolonged blind spot.
// Reject cells and connecting edges that the creature cannot traverse, including
// obstacles on a diagonal. No teleporting or changing a locked attack.
function pathToSight(from:Point,to:Point,blocks:Barrier[],r:number){
 const step=8,w=Math.floor((fence.right-fence.left)/step)+1,h=Math.floor((fence.bottom-fence.top)/step)+1
 const coords=(id:number)=>vec(fence.left+3+id%w*step,fence.top+3+Math.floor(id/w)*step)
 const parent=new Int32Array(w*h).fill(-2)
 const open:number[]=[]
 const safe=(p:Point,q:Point)=>canStand(q,blocks,r+.15)&&blocks.every(b=>b.hp<=0||gap(b,p,q)>=b.r+r-.01)
 const x=Math.round((from.x-fence.left-3)/step),y=Math.round((from.y-fence.top-3)/step)
 for(let a=Math.max(0,y-1);a<=Math.min(h-1,y+1);a++)for(let b=Math.max(0,x-1);b<=Math.min(w-1,x+1);b++){
 const id=a*w+b
 if(safe(from,coords(id))){open.push(id);parent[id]=-1}
 }
 for(let i=0;i<open.length;i++){
 const id=open[i],p=coords(id)
 if(clearLine(p,to,blocks,4)){
 const path:Point[]=[]
 for(let n=id;n!==-1;n=parent[n])path.push(coords(n))
 return path.reverse()
 }
 for(const n of [id+w,id-w,id-1,id+1,id-w-1,id-w+1,id+w-1,id+w+1]){
 if(parent[n]!==-2||Math.abs(n%w-id%w)>1)continue
 const q=coords(n)
 if(!safe(p,q))continue
 open.push(n);parent[n]=id
 }
 }
 return []
}
export function flank(e:Enemy,p:Point,blocks:Barrier[]){
 if(clearLine(e,p,blocks,2)){
 e.blind=0;e.detour=undefined;return
 }
 e.blind=(e.blind||0)+1
 if(e.blind<24)return
 if(e.detour?.length&&dist(e,e.detour[0])>22)e.detour=undefined
 if(!e.detour?.length&&(e.blind===24||e.blind%17===0))e.detour=pathToSight(e,p,blocks,e.r)
 if(!e.detour?.length)return
 while(e.detour.length&&dist(e,e.detour[0])<1.2)e.detour.shift()
 if(e.detour.length)return along(aim(e,e.detour[0]),Math.min(1.4,dist(e,e.detour[0])))
}
