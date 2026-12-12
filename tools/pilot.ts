import {has} from '../src/game/fortune'
import {Game} from '../src/game/game'
import {aim,along,clamp,dist,nearest,plus,pos,prng,TAU,vec,type Point} from '../src/game/math'
import {idle,type Pad,type Enemy} from '../src/game/types'
import {canStand,move,WELL} from '../src/world/geometry'
import {fresh,archive} from '../src/game/history'
import {equip} from '../src/game/player'

export function shotBlocked(g:Game,from:Point,to:Point){
 let angle=aim(from,to),distance=dist(from,to)
 for(const b of g.blocks){
 if(b.hp!==Infinity)continue
 const dx=b.x-from.x,dy=b.y-from.y
 const t=clamp(dx*Math.cos(angle)+dy*Math.sin(angle),0,distance)
 if(Math.hypot(dx-t*Math.cos(angle),dy-t*Math.sin(angle))<b.r+1.5)return true
 }
 return false
}
export function danger(g:Game,p:Point,future:number){
 let loss=0
 for(const s of g.shots){
 if(s.owner==='nell')continue
 const d=Math.hypot(s.x+s.v.x*future-p.x,s.y+s.v.y*future-p.y)
 if(d>37)continue
 loss+=d<10?140:d<15?44:d<21?17:2
 }
 for(const d of g.delays){
 if(d.kind!=='lob')continue
 if(Math.abs(d.left-future)<12&&dist(p,d)<29)loss+=100
 }
 for(let e of g.enemies){
 const d=dist(e,p)
 if(e.attack==='cart'||e.attack==='dive'){
 const eta=future-e.wind
 if(eta>=0&&dist(plus(e,along(e.heading,eta*(e.attack==='dive'?6:4.75))),p)<e.r+14)loss+=88
 }
 if(e.wind&&future>=e.wind&&d<e.r+23)loss+=27
 }
 return loss
}
export function choice(g:Game,skill=2){
 const p=g.p
 const active=g.enemies.filter(e=>e.wait===0)
 const clear=active.filter(e=>!shotBlocked(g,p,e))
 let target=nearest(p,clear.length?clear:active)||nearest(p,g.enemies)
 let pad=idle()
 if(!target)return pad
 pad.aim=pos(target);pad.shoot=true
 if(skill===0)return pad
 if(skill===1){
 let d=along(aim(p,vec(256,160))+Math.PI/2+clamp((126-dist(p,vec(256,160)))/135,-.95,.9))
 if(p.y>228||p.y<97)d.y+=(162-p.y)*.019
 pad.x=d.x;pad.y=d.y
 if(g.time%94===0)pad.dodge=true
 return pad}
 let current=danger(g,p,6)+danger(g,p,12),min=Infinity
 for(let i=0;i<=(current>50&&!p.dashCD?24:12);i++){
 let v=i===12?vec():along(i/12*TAU)
 let dash=i>12,loss=dash?20:0,q=pos(p)
 for(let k=1;k<=5;k++){
 const delta=along(i/12*TAU,dash?k<4?15:8:i===12?0:7.2)
 move(q,delta,g.blocks,6)
 if(!dash||k>=4)loss+=danger(g,q,k*4)
 }
 let d=dist(q,target)
 const ideal=p.item===3?49:has(g,'briar')&&!has(g,'kite')?57:has(g,'kite')?139:p.item===2?88:107
 loss+=Math.abs(d-ideal)*.19
 if(d<48)loss+=18
 if(shotBlocked(g,q,target))loss+=67
 if(q.x<70||q.x>440||q.y<99||q.y>226)loss+=5
 if(dist(q,p)<11&&i!==12)loss+=2
 if(loss<min){pad.x=v.x;pad.y=v.y;pad.dodge=dash;min=loss}
 }
 return pad
}
export function play(seed:number,skill:number,tool=0,branch=0,trace=false){
 const g=new Game(fresh(seed))
 g.enter(1,'autumn')
 g.track=true
 equip(g,tool)
 let frames=[0,0,0,0,0],hp=[0,0,0,0,0],attacks:Record<string,number>={}
 let pad=idle()
 let died='timeout'
 for(let i=0;i<16200;i++){
 if(g.done){died=g.stage==='won'?'won':g.room.index+' '+g.lastHit;break}
 if(g.dialog){g.choose(0);continue}
 if(g.stage==='clear'){
 let j=g.room.index;hp[j]=g.p.hp
 if(j===4){g.finish(true);continue}
 g.branch=branch;g.enter((j+1)as 2|3|4,j===1?branch?'mill':'orchard':j===2?'rain':'works')
 continue
 }
 if(i%(skill===2?7:10)===0){pad=choice(g,skill)}
 g.step(pad);pad.dodge=false;g.fxQueue.length=0;frames[g.room.index]++
 }
 for(const e of g.events)if(e.kind==='attack')attacks[e.info]=(attacks[e.info]||0)+1
 return {seed,died,frames:frames.slice(1).map(f=>Math.round(f/6)/10),hp:hp.slice(1),...g.stats,attacks}
}
if(typeof process!=='undefined'&&process.argv[1].endsWith('pilot.ts')){
 const runs=Number(process.argv[2]||6)
 const list=[]
 for(let skill=0;skill<3;skill++)for(let t=0;t<5;t++){
 const trials=Array.from({length:runs},(_,j)=>play((3713*j+337671)>>>0,skill,t,j%2))
 const mean=(get:(a:any)=>number)=>+(trials.reduce((s,r)=>s+get(r),0)/runs).toFixed(2)
 list.push({skill,t,first:mean(v=>+(v.rooms>0)),wins:mean(v=>+(v.rooms===4)),hits:mean(v=>v.hits),steals:mean(v=>v.stolen),rooms:mean(v=>v.rooms),time:mean(v=>v.frames.reduce((a:number,b:number)=>a+b,0))})
 if(trials.some(v=>v.died==='timeout'))console.log('TIMEOUT',trials.filter(v=>v.died==='timeout').map(v=>v.seed))
 }
 console.table(list)
 console.log(play(82441,2,0),play(82441,1,1))
}
// Plan on the actual circle obstacles. The pilot supplies button and movement states only.
export function navigate(g:Game,id:string){
 const goal=g.actions.find(a=>a.id===id)!
 if(!goal)throw Error('action '+id+' absent in '+g.stage)
 if(g.action?.id===id)return {...idle(),use:true}
 let origin=pos(g.p)
 const a=aim(origin,goal)
 if(dist(origin,goal)<70&&canStand(plus(origin,along(a,6)),g.blocks,6))return {...idle(),...along(a)}
 const queue=[{...origin,first:vec()}],seen=new Set<string>()
 for(let i=0;i<queue.length;i++){
 const q=queue[i]
 if(i>0&&dist(q,goal)<Math.min(goal.reach*.91,id==='well'||id==='works'?37:25))return {...idle(),...q.first}
 for(const dx of [-1,0,1])for(const dy of [-1,0,1]){
 if(!dx&&!dy)continue
 const x=q.x+dx*6,y=q.y+dy*6,key=Math.round(x)+','+Math.round(y)
 if(seen.has(key)||!canStand({x,y},g.blocks,6.4))continue
 seen.add(key)
 queue.push({x,y,first:i===0?vec(dx,dy):q.first})
 }
 }
 return {...idle(),...along(aim(origin,goal))}
}
