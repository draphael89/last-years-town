import type {Game} from './game'
import type {Enemy} from './types'
import type {Point} from './math'

// Resolve the damage of each shingle separately, but make a single tactile
// contact for the cluster. The audio and paint queues flush once per tick.
// The other side of a piercing hit has its own center and its own weight.
export function impact(g:Game,e:Enemy,point:Point,a:number,n:number,tone:string){
 let fx
 for(let i=g.fxQueue.length-1;i>=0;i--){
 const item=g.fxQueue[i]
 if(!item.contact)continue
 if(item.contact.tick!==g.tick)break
 if(item.contact.id===e.id){fx=item;break}
 }
 if(fx?.contact){
 const mark=fx.contact
 mark.force+=n
 mark.hits++
 fx.x+=(point.x-fx.x)/mark.hits
 fx.y+=(point.y-fx.y)/mark.hits
 mark.dx+=Math.cos(a)*n
 mark.dy+=Math.sin(a)*n
 fx.angle=Math.atan2(mark.dy,mark.dx)
 if(tone)fx.tone=tone
 fx.amount=mark.force>=24?2:1
 }else{
 g.fxQueue.push({x:point.x,y:point.y,angle:a,name:'hit',tone,amount:n>=24?2:1,
 contact:{id:e.id,tick:g.tick,force:n,hits:1,dx:Math.cos(a)*n,dy:Math.sin(a)*n}})
 }
}
