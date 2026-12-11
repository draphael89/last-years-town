export type Point = {x:number,y:number}
export const WIDTH=512, HEIGHT=288, TAU=Math.PI*2, STEP=1000/60
export const vec = (x=0,y=0)=>({x,y})
export const along = (a:number,r=1)=>vec(Math.cos(a)*r,Math.sin(a)*r)
export const plus=(a:Point,b:Point)=>vec(a.x+b.x,a.y+b.y)
export const dist=(a:Point,b:Point)=>Math.hypot(b.x-a.x,b.y-a.y)
export const aim=(a:Point,b:Point)=>Math.atan2(b.y-a.y,b.x-a.x)
export const clamp=(x:number,min:number,max:number)=>Math.max(min,Math.min(max,x))
export function prng(seed:number){
 let v=seed>>>0
 return ()=>{ v=(Math.imul(v,1664525)+1013904223)>>>0; return v/4294967296 }
}
export const sector=(angle:number)=>(Math.round(2-angle*4/Math.PI)+8)%8
export function nearest<T extends Point>(p:Point,arr:T[],range=Infinity){
 let best:T|undefined
 for(const a of arr){const d=dist(a,p);if(d<range){range=d;best=a}}
 return best
}
export const pos=(p:Point)=>vec(p.x,p.y)
