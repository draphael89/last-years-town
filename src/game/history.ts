import {keepsakes} from './fortune'
import {choosePlan,type Plan,canStand,barrier,inspect,walls} from '../world/geometry'
import type {Point} from './math'
import {tools} from './items'
export type Resident='fen'|'pip'|'roan'
export type Year={number:number,plan:Plan,boarded:boolean,wet:boolean,coat:number,tool:number,ending:'lost'|'won'|'first',spot:Point,marks:Point[],tenants:Resident[],floor:number,night?:{keys:number,bills:number,friend:number},charms?:number[],dry?:boolean,stolen?:number,settled?:number,race?:{remaining:number,snaps:number,reloads:number,refills:number}}
export type Book={ida?:number,guest?:number,version:1,seed:number,year:number,history:Year[],saved:Resident[],wins:number,best:number,ward:'share'|'upstairs'|null,unlocks:number[],deaths:number}
export type Prefs={sfx:boolean,music:boolean,motion:boolean,assist:boolean}
export const BOOK_KEY='last-years-town.ledger.v1'
export const PREF_KEY='last-years-town.settings.v1'
export const defaults:Prefs={sfx:true,music:true,motion:true,assist:false}
export function fresh(seed=82441):Book{return {version:1,seed,year:1,history:[],saved:[],wins:0,best:0,ward:null,unlocks:[0,1],deaths:0}}
export function draft(book:Book):Year{
 const i=book.year,plan=choosePlan((book.seed^Math.imul(i+21,0x9e3779b1))>>>0,i<=1)
 const stalls={fen:{x:369,y:154},roan:{x:420,y:194},pip:{x:91,y:205}}
 const streets=[{x:148,y:146},...(book.ida?[{x:399,y:137}]:[]),{x:403,y:89},...book.saved.map(id=>stalls[id])]
 for(const b of plan.boxes){
 if(streets.every(t=>Math.hypot(t.x-b.x,t.y-b.y)>34))continue
 const blocks=walls(plan).filter(other=>other.x!==b.x||other.y!==b.y)
 const slots=[{x:115,y:111},{x:296,y:190},{x:393,y:123},{x:188,y:201},{x:188,y:106},{x:437,y:140},{x:93,y:159}]
 const empty=slots.find(a=>canStand(a,blocks,25)&&streets.every(t=>Math.hypot(t.x-a.x,t.y-a.y)>34)&&inspect([...blocks,barrier(a,'box',11)]))
 if(empty)Object.assign(b,empty)
 }
 return {number:i,boarded:false,wet:false,plan,tool:0,coat:(i-1)%4,ending:'first',spot:{x:256,y:201},marks:[],tenants:[...book.saved],floor:1}
}
export function archive(b:Book,y:Year):Book{
 if(y.number!==b.year||y.ending==='first')return b
 return {...b,history:[structuredClone(y),...b.history.slice(0,1)],year:b.year+1,wins:b.wins+(y.ending==='won'?1:0),deaths:b.deaths+(y.ending==='lost'?1:0),best:Math.max(b.best,y.floor)}
}
const point=(p:Point)=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.x>=0&&p.y>=0&&p.x<=512&&p.y<=288
const num=(n:number,limit=10000000)=>Number.isSafeInteger(n)&&n>=0&&n<=limit
const residents=(list:Resident[])=>Array.isArray(list)&&list.length<=3&&new Set(list).size===list.length&&list.every(id=>['fen','pip','roan'].includes(id))
function validYear(y:Year,n:number){
 return y.number===n&&point(y.spot)&&num(y.coat,3)&&num(y.floor,4)&&num(y.tool,tools.length-1)&&
 (y.ending==='lost'||y.ending==='won')&&typeof y.wet==='boolean'&&typeof y.boarded==='boolean'&&
 Array.isArray(y.marks)&&y.marks.length<=16&&y.marks.every(point)&&residents(y.tenants)&&
 (y.plan.gardens===undefined||typeof y.plan.gardens==='boolean')&&num(y.plan.seed,0xffffffff)&&num(y.plan.layout,15)&&Array.isArray(y.plan.boxes)&&y.plan.boxes.length<=5&&
 y.plan.boxes.every(point)&&inspect(walls(y.plan))&&
 (y.charms===undefined||Array.isArray(y.charms)&&y.charms.length<=7&&y.charms.every(x=>num(x,keepsakes.length-1)))&&
 (y.race===undefined||y.race&&num(y.race.remaining,100)&&num(y.race.snaps)&&num(y.race.reloads)&&num(y.race.refills,3))&&
 (y.night===undefined||y.night&&num(y.night.keys,5)&&num(y.night.bills,3)&&num(y.night.friend)&&y.night.friend<y.number)&&
 (y.stolen===undefined||num(y.stolen))&&(y.settled===undefined||num(y.settled))
}
export function readBook(raw:string|null):Book{
 if(raw)try{
 const b:Book=JSON.parse(raw)
 if(b.version===1&&num(b.year)&&b.year>0&&num(b.seed,0xffffffff)&&residents(b.saved)&&
 Array.isArray(b.unlocks)&&b.unlocks.length<=5&&b.unlocks.includes(0)&&b.unlocks.every(t=>num(t,tools.length-1))&&
 (b.ida===undefined||num(b.ida))&&
 (b.guest===undefined||num(b.guest))&&num(b.best,4)&&num(b.wins)&&num(b.deaths)&&
 (b.ward===null||b.ward==='upstairs'||b.ward==='share')&&
 Array.isArray(b.history)&&b.history.length<=2&&b.history.every((y,i)=>validYear(y,b.year-i-1)))return b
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
