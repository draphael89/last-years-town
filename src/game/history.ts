import {choosePlan,type Plan} from '../world/geometry'
import type {Point} from './math'
import {tools} from './items'
export type Resident='fen'|'pip'|'roan'
export type Year={number:number,plan:Plan,boarded:boolean,wet:boolean,coat:number,tool:number,ending:'lost'|'won'|'first',spot:Point,marks:Point[],tenants:Resident[],floor:number,charms?:number[]}
export type Book={version:1,seed:number,year:number,history:Year[],saved:Resident[],wins:number,best:number,ward:'share'|'upstairs'|null,unlocks:number[],deaths:number}
export type Prefs={sfx:boolean,music:boolean,motion:boolean,assist:boolean}
export const BOOK_KEY='last-years-town.ledger.v1'
export const PREF_KEY='last-years-town.settings.v1'
export const defaults:Prefs={sfx:true,music:true,motion:true,assist:false}
export function fresh(seed=82441):Book{return {version:1,seed,year:1,history:[],saved:[],wins:0,best:0,ward:null,unlocks:[0,1],deaths:0}}
export function draft(book:Book):Year{
 const i=book.year,plan=choosePlan((book.seed^Math.imul(i+21,0x9e3779b1))>>>0,i<=1)
 return {number:i,boarded:false,wet:false,plan,tool:0,coat:(i-1)%4,ending:'first',spot:{x:256,y:201},marks:[],tenants:[...book.saved],floor:1}
}
export function archive(b:Book,y:Year):Book{
 if(y.number!==b.year||y.ending==='first')return b
 return {...b,history:[structuredClone(y),...b.history.slice(0,1)],year:b.year+1,wins:b.wins+(y.ending==='won'?1:0),deaths:b.deaths+(y.ending==='lost'?1:0),best:Math.max(b.best,y.floor)}
}
const point=(p:Point)=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.x>=0&&p.y>=0&&p.x<=512&&p.y<=288
export function readBook(raw:string|null):Book{
 if(raw)try{
 let b:Book=JSON.parse(raw)
 if(b.version===1&&Number.isSafeInteger(b.year)&&b.year>0&&Number.isSafeInteger(b.seed)&&Array.isArray(b.saved)&&b.saved.every(id=>['fen','pip','roan'].includes(id))&&b.unlocks.includes(0)&&b.unlocks.every(t=>Number.isInteger(t)&&tools[t])&&b.history.length<=2&&b.history.every((y,i)=>y.number===b.year-i-1&&point(y.spot)&&y.marks.every(point)&&y.plan.boxes.length<=5&&y.plan.boxes.every(point)&&tools[y.tool]&&Array.isArray(y.tenants)))return b
 }catch{}
 return fresh()
}
export function storage(labSeed?:number){
 let ready=true
 function get(key:string){try{return localStorage.getItem(key)}catch{ready=false;return null}}
 function set(key:string,value:any){try{localStorage.setItem(key,JSON.stringify(value))}catch{ready=false}}
 const raw=get(BOOK_KEY)
 const book=raw?readBook(raw):fresh(labSeed??crypto.getRandomValues(new Uint32Array(1))[0])
 // A new installation gets its own first spring. Refreshing preserves its deal.
 if(!raw)set(BOOK_KEY,book)
 let prefs={...defaults}
 try{const source=JSON.parse(get(PREF_KEY)||'{}');for(const k of Object.keys(defaults)as (keyof Prefs)[])if(typeof source[k]==='boolean')prefs[k]=source[k]}catch{}
 return {book,prefs,save:(b:Book)=>set(BOOK_KEY,b),settings:()=>set(PREF_KEY,prefs),works:()=>ready}
}
