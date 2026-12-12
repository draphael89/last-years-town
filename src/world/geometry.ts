import {clamp,dist,prng,vec,type Point} from '../game/math'
export const WELL=vec(256,146),SHED=vec(256,66), LEVER=vec(310,91), NOTICE=vec(174,73)
export const START=vec(256,204),RIGHT=vec(470,157),LEFT=vec(42,157),SOUTH=vec(256,248)
export const TRENCH=339
export const wetAt=(p:Point)=>Math.abs(p.x-TRENCH)<13&&!(p.y>88&&p.y<113||p.y>205&&p.y<230)
export type Barrier=Point&{r:number,hp:number,kind:'well'|'box'|'rock'|'post'|'cart'|'drum'|'stock'|'bed'|'bank'|'axle'|'capstan'|'lock'}
export type Plan={seed:number,boxes:Point[],layout:number,gardens?:boolean}
export const fence={left:35,right:477,top:76,bottom:250}
const patterns=[
 [[134,187],[390,128]],[[152,124],[382,205]],[[114,136],[400,161],[203,217]],
 [[154,205],[379,115],[424,183]],[[110,183],[172,111],[410,193]],
 [[124,114],[389,214],[203,190]],[[89,190],[153,127],[412,119],[388,204]],
 [[152,166],[382,168],[441,121]],
 [[195,106],[190,209],[302,165],[435,140]],
 [[131,99],[143,207],[362,211],[435,126]],
 [[71,147],[182,191],[297,119],[400,122]],
 [[134,202],[174,95],[228,98],[429,136]],
 [[101,141],[302,203],[384,122],[430,147]],
 [[108,108],[180,203],[284,121],[438,131]],
 [[90,163],[190,205],[395,122],[363,213]],
 [[143,99],[225,165],[290,190],[408,133]]]
export function makePlan(seed:number,layout=(seed>>>8)%patterns.length):Plan{
 const rnd=prng(seed)
 return {seed,layout,gardens:true,boxes:patterns[layout].map(([x,y])=>vec(x+Math.round(rnd()*18-9),y+Math.round(rnd()*12-6)))}
}
export const barrier=(p:Point,kind:Barrier['kind'],r:number,hp=Infinity):Barrier=>({...p,kind,r,hp})
export function walls(plan:Plan,well=true){
 // The raised beds belong to the address. Saves predating them retain their old footprints.
 const ledges:Barrier[]=[]
 if(well&&plan.gardens){
 const s=plan.seed
 const l=106+((s>>>16)%61),r=372+((s>>>10)%49)
 const side=s&1
 ledges.push(barrier(vec(l,246),'bed',22),barrier(vec(r,246),'bed',22))
 if(s&4)ledges.push(barrier(vec(side?37:475,112),'bed',19))
 else ledges.push(barrier(vec(side?37:475,202),'bed',19))
 }else if(!well){
 const flip=Boolean(plan.seed&1)
 ledges.push(barrier(vec(flip?99:142,244),'capstan',23),barrier(vec(flip?409:421,78),'capstan',23))
 // The pump has its own loading dock. Retain a crate only if its full margin
 // leaves a connected floor, including corners behind a capstan.
 for(const p of plan.boxes){
 const crate=barrier(p,'box',11,30)
 if(canStand(p,ledges,14)&&inspect([...ledges,crate]))ledges.push(crate)
 }
 return ledges
 }
 return [...well?[barrier(WELL,'well',18)]:[],...ledges,...plan.boxes.map(p=>barrier(p,'box',11,30))]
}
export function canStand(p:Point,walls:Barrier[],r:number){
 return p.x>=fence.left&&p.x<=fence.right&&p.y>=fence.top&&p.y<=fence.bottom&&walls.every(b=>b.hp<=0||dist(p,b)>=r+b.r-.01)
}
export function move(p:Point,delta:Point,blocks:Barrier[],r=6){
 let x=clamp(p.x+delta.x,fence.left,fence.right),y=clamp(p.y+delta.y,fence.top,fence.bottom)
 for(const b of blocks){
 const dx=x-b.x,dy=y-b.y,rad=b.r+r
 if(b.hp<=0||dx*dx+dy*dy>rad*rad)continue
 const d=Math.hypot(dx,dy)
 x=b.x+(d?dx/d:1)*rad;y=b.y+(d?dy/d:0)*rad
 }
 x=clamp(x,fence.left,fence.right);y=clamp(y,fence.top,fence.bottom)
 if(canStand({x,y},blocks,r)){p.x=x;p.y=y}
}
// A flood fill with a player-sized margin. Every node has an unobstructed path to the next.
export function inspect(blocks:Barrier[]){
 const w=71,h=28,size=w*h,s=new Uint8Array(size),q=new Int32Array(size)
 let count=0,first=-1
 for(let k=0;k<size;k++){
 const x=46+k%w*6,y=82+Math.floor(k/w)*6
 if(canStand({x,y},blocks,8)){s[k]=1;count++;if(first<0)first=k}}
 if(first<0)return false
 let n=0;q[n++]=first;s[first]=2
 for(let j=0;j<n;j++){
 const k=q[j]
 for(const a of [k-w,k+w,k%w?k-1:-1,k%w!==w-1?k+1:-1])if(s[a]===1){q[n++]=a;s[a]=2}
 }
 return count===n&&[START,LEFT,RIGHT,SOUTH,LEVER,vec(256,85),vec(256,177)].every(p=>canStand(p,blocks,6))
}
export function choosePlan(seed:number,initial=false){
 for(let i=0;i<16;i++){let plan=makePlan((seed+Math.imul(i,6163))>>>0,i===15?0:initial?[0,5,9,13,0,4,10,12][((seed>>>29)+i)%8]:undefined)
 if(inspect(walls(plan)))return plan}
 throw Error('No usable street for '+seed)
}
