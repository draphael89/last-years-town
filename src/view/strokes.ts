import type {Game} from '../game/game'
import {stampSite} from './stamp'
import {cel,clocks,type Pixel} from './pixel'
import {along,sector,dist,type Point} from '../game/math'
import type {Hero,Fx} from '../game/types'

type Stroke=Point&{key:string,t:number,flip:boolean,ink:boolean,heavy:boolean}
type Trail=Point&{key:string,t:number,flip:boolean,tint:string}
type Fragment=Point&{t:number,tone:string,kind:'claim'|'dust',angle:number}
const heads=[[0,10],[12,9],[19,-1],[13,-10],[5,-15]]
const weight=[4,3,5,6,5,3,2]
export const recoil=(item:number,t:number)=>[0,-.18,-.12,.25,.63,.94,1][Math.min(6,t)]*(weight[item]??4)
function view(angle:number){
 const s=sector(angle)
 return {k:s>4?8-s:s,flip:s>4}
}
// Keep motion samples on the simulation clock. At 120 Hz two paints may draw
// one frame. At 30 Hz the turn still leaves the correct path on the street.
export class Strokes{
 steals:(Point&{dir:number,t:number,mark:string,site:ReturnType<typeof stampSite>})[]=[]
 laps:Trail[]=[]
 marks:Stroke[]=[]
 feet:Fragment[]=[]
 clears:Fragment[]=[]
 reset(){this.steals=[];this.laps=[];this.marks=[];this.feet=[];this.clears=[]}
 step(){
 this.steals=this.steals.filter(s=>++s.t<22)
 this.laps=this.laps.filter(f=>++f.t<8)
 this.marks=this.marks.filter(f=>++f.t<(f.key.startsWith('flash')?5:7))
 this.feet=this.feet.filter(f=>++f.t<12)
 this.clears=this.clears.filter(f=>++f.t<21)
 }
 trace(p:Hero){
 if(p.dash<7||p.dash%2!==0)return
 const {k,flip}=view(p.dashAngle)
 const i=cel(clocks.roll,(24-p.dash)*1000/60)
 this.laps.push({x:p.x,y:p.y,t:0,flip,key:'nell'+p.coat+'-'+k+'-roll'+i,tint:p.tagged?'#79ffeb':'#ffdf72'})
 }
 strike(f:Fx,reduced:boolean,g?:Game){
 const {k,flip}=view(f.angle)
 if(f.name==='steal'&&f.tone&&!g?.lesson){
 const dir=!reduced&&f.amount>1?(Math.round(4*f.angle/Math.PI)+8)%8:-1
 this.steals.push({x:f.x,y:f.y,dir,t:0,mark:f.tone,site:stampSite(f,g,reduced)})
 }
 if(f.name==='fire'){
 const tool=+f.tone
 const main=f.amount>0
 const offset=along(f.angle,-(main?7+recoil(tool,6):0))
 const [cx,cy]=heads[k]
 const x=f.x+offset.x+(flip?-cx-1:cx),y=f.y+offset.y+cy
 this.marks.push({x,y,t:0,flip,ink:!!f.material,key:'flash'+tool+'-'+k+'-',heavy:f.amount>1})
 }else if(f.name==='hit'){
 // A fan landing on one cheek makes one strong contact print.
 const close=this.marks.find(m=>m.t<2&&m.key.startsWith('strike')&&dist(m,f)<13)
 if(close){close.heavy=true;return}
 this.marks.push({x:f.x,y:f.y,t:0,flip,ink:!!f.tone,key:'strike'+(+!!f.tone)+'-'+k+'-',heavy:f.amount>1})
 }else if(!reduced&&(f.name==='cut'||f.name==='step'&&f.tone==='land'||f.name==='jump')){
 this.feet.push({x:f.x,y:f.y+7,t:0,angle:f.angle,kind:'dust',tone:f.name})
 }else if(f.name==='defeat'&&f.tone!=='nell'){
 this.clears.push({x:f.x,y:f.y,t:0,angle:f.angle,kind:'claim',tone:f.tone})
 }
 }
 ground(v:Pixel){
 for(const h of this.steals){
 if(h.dir>=0&&h.t<10){
 const d=along(h.dir*Math.PI/4,Math.min(h.t*1.4,8))
 v.sprite('harvest'+h.dir+'-'+(h.t>>1),h.x-37+d.x,h.y-37+d.y)
 }
 }
 for(const f of this.feet){
 const frame=Math.floor(f.t/3)
 v.alpha((1-f.t/15)*(f.tone==='cut'?.58:.78),()=>v.sprite('dust'+frame,f.x-22,f.y-12))
 }
 for(let i=0;i<this.laps.length;i++){
 const m=this.laps[i],u=1-m.t/8
 if(m.t===0)continue
 v.alpha(.245*u,()=>v.sprite(m.key,m.x-24,m.y-30,m.flip,true))
 const b=this.laps[i+1]
 if(b&&dist(m,b)<19)v.alpha(.66*u,()=>v.line(m.x,m.y+1,b.x,b.y+1,m.tint,2))
 }
 for(const m of this.clears){
 const frame=Math.min(3,m.t>>2)
 v.alpha(Math.min(1,(21-m.t)/10),()=>v.sprite('claim'+frame,m.x-19,m.y-19))
 releasePrint(v,m)
 }
 }
 draw(v:Pixel,p:Point){
 for(const m of this.steals){
 const t=m.t
 // Commit to one side for its whole life. A moving badge would
 // look like a second target weaving through the volley.
 const {x,compact}=m.site
 const y=compact?m.site.y:Math.round(m.site.y+9*(1-Math.min(1,t/9))**2-Math.max(0,t-15)*.75)
 if(compact){
 if(dist({x,y},p)>23)v.alpha(Math.min(1,(22-t)/6),()=>v.sprite('mail-'+m.mark,x-9,y-9,false,false,.75))
 continue
 }
 const wing=[0,1,2,1][Math.floor(t/3)%4]
 v.alpha(Math.min(1,(22-t)/7),()=>{
 if(t<7)v.light(x,y,21,'#92f7df59')
 if(t>0){
 const spread=Math.min(9,t*3)
 v.sprite('flap'+wing,x-spread-16,y-9)
 v.sprite('flap'+wing,x+spread,y-9,true)
 }
 v.sprite('mail-'+m.mark,x-12,y-12,false,t===0)
 const u=Math.min(1,t/4),z=Math.floor(5*Math.sin(Math.PI*Math.min(1,t/15)))
 if(z){
 v.line(x,y-17-z,x,y-17+z,'#ffffe1')
 v.line(x-z+1,y-17,x+z-1,y-17,'#a2ffe8')
 v.diamond(x,y-17,Math.round(u*2),'#fff7bb')
 }
 })
 }
 for(const m of this.marks){
 const flash=m.key.startsWith('flash'),size=flash?23:20
 const t=m.t
 const i=flash?(t===0?0:t<3?1:2):(t<1?0:t<3?1:t<5?2:3)
 if(t<2&&(flash||m.heavy))v.light(m.x,m.y,m.heavy?28:18,m.ink?'#6cfdd447':'#ffad4770')
 v.sprite(m.key+i,m.x-size+(flash&&!m.flip?1:0),m.y-size+(flash?1:0),m.flip)
 }
 }
}

// A torn print keeps the hit silhouette for two frames, then lifts off as two
// scraps. It runs below the character layer, including Nell and incoming shots.
function releasePrint(v:Pixel,m:Fragment){
 if(m.t>12)return
 const n=m.t,o=m.tone
 const large=o==='barnaby'||o==='shrike'||o==='cuckoo'
 const xOffset=o==='heron'?43:o==='cicada'?55:o==='hare'?24:32
 const yOffset=o==='heron'?57:o==='cicada'?48:o==='hare'?30:large?44:o==='fisher'||o==='crow'?45:50
 const frame=o==='hare'?'nell0-2-idle0':o+'4'
 const slide=along(m.angle,Math.min(n,5)*1.36)
 const x=Math.round(m.x+slide.x),y=Math.round(m.y+slide.y-1.2*n)
 const gap=Math.max(0,n-2)
 const c=v.c
 if(n<=2){
 v.alpha(1-n*.135,()=>v.sprite(frame,x-xOffset,y-yOffset,Math.cos(m.angle)>0,true))
 return
 }
 for(const d of [-1,1]){
 c.save()
 c.beginPath()
 c.moveTo(x-9+gap*d,y+20)
 c.lineTo(x-2+gap*d,y+1);c.lineTo(x-5+gap*d,y-3);c.lineTo(x+3+gap*d,y-8)
 c.lineTo(x+15+gap*d,y-46)
 c.lineTo(x+52*d,y-47);c.lineTo(x+52*d,y+21)
 c.closePath();c.clip()
 const j=x-xOffset+d*(gap+Math.floor(gap*.45))
 v.alpha(.72*(1-gap/11),()=>v.sprite(frame,j,y-yOffset+d*Math.round(gap*.4),Math.cos(m.angle)>0,n<=4))
 c.restore()
 }
}
