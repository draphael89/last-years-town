import {type Point,clamp} from '../game/math'
import type {Game} from '../game/game'

// Look ahead through the short life of the captured stamp. Reserve a
// resting place away from both the live threat and its immediate path.
// The original collision point remains the anchor for the ground arc.
export function stampSite(point:Point,g:Game|undefined,quiet:boolean){
 const points:Point[]=[]
 if(g)for(const s of g.shots){
 if(s.owner==='nell'||s.life<=0)continue
 let a=Math.atan2(s.v.y,s.v.x),x=s.x,y=s.y
 const speed=Math.hypot(s.v.x,s.v.y)
 for(let i=0;i<=22;i++){
 if(i%4===0)points.push({x,y})
 a+=s.curve
 x+=Math.cos(a)*speed;y+=Math.sin(a)*speed
 }
 }
 const options=[[0,-39],[-45,-33],[45,-33],[-54,-5],[54,-5],[-39,31],[39,31],[0,36],[0,-60],[-76,-15],[76,-15]]
 const pick=(compact:boolean)=>{
 const w=compact?16:27,h=compact?16:21
 let best={x:0,y:0,compact,score:Infinity}
 for(const [i,[dx,dy]] of options.entries()){
 const x=clamp(Math.round(point.x+dx),34,478)
 const y=clamp(Math.round(point.y+dy),65,237)
 if(Math.abs(x-point.x)<w+11&&Math.abs(y-point.y)<29)continue
 let score=i*.04
 for(const p of points){
 if(Math.abs(p.x-x)<w&&Math.abs(p.y-y)<h)score+=2
 else if(Math.abs(p.x-x)<w+6&&Math.abs(p.y-y)<h+6)score+=.26
 }
 if(g)for(const e of g.enemies){
 if(!e.wait&&Math.abs(e.x-x)<w+e.r&&Math.abs(e.y-y-10)<h+e.r)score+=1
 if(e.wind&&Math.abs(e.x-x)<w+9&&Math.abs(e.y-y-26)<h+9)score+=2
 }
 if(score<best.score)best={x,y,compact,score}
 if(score===0)break
 }
 return best
 }
 const open=pick(quiet)
 return !quiet&&open.score>1.8?pick(true):open
}
