import type {Fx} from '../game/types'
import {aim,along,dist,clamp,type Point} from '../game/math'
import type {Pixel} from './pixel'

type Mail=Point&{delay:number,drift:Point,lift:number,flip:boolean,spins:number}
type Wave=Point&{age:number,paid:boolean,light:boolean,letters:Mail[]}
const flipbook=[0,1,1,2,3,4,5,5,4,3,2,1]

// A bullet ceases to be dangerous in the first frame of the cancellation.
// No pink dots, incoming paths or warning symbols survive the impact.
export class Postmark{
 waves:Wave[]=[]
 cancel(f:Fx,reduced:boolean){
 if(reduced)return
 const paid=f.tone==='paid',light=f.tone==='break'
 const letters=(f.letters||[]).map((p,j)=>{
 const r=dist(p,f)
 const d=along(aim(f,p),.5+(j%5)*.14)
 return {...p,delay:Math.min(9,Math.floor(r/34)),drift:d,lift:7+(5*j%13),flip:d.x<0,spins:j%3+2}
 })
 if(letters.length||paid)this.waves.push({x:f.x,y:f.y,age:0,paid,light,letters})
 }
 step(){this.waves=this.waves.filter(w=>++w.age<(w.paid?74:34))}
 draw(v:Pixel){
 for(const w of this.waves){
 const {age:t,paid,light}=w
 // A dry emboss, the wooden handle's second bounce, then its impression.
 if(paid&&t>=4){
 const x=clamp(w.x,64,448),y=clamp(w.y+6,88,227)
 const z=[-16,-5,1,-1,-2,-1,0][Math.min(6,t-4)]
 const u=Math.min(1,(74-t)/36)*Math.min(1,(t-3)*.35)
 v.alpha(u*(t<17?1:t<24?.91:.74),()=>{
 if(t<19)v.light(x,y,54,'#ffbf3e67')
 v.sprite('paid',x-43,y-27+z,false,t===6)
 })
 }
 if(t<12&&w.letters.length>4&&!light){
 const r=t*25+10
 v.alpha((12-t)/21,()=>{
 for(let k=0;k<r*.45+6;k++){
 const a=k*6.283/(r*.45+6)
 const x=w.x+r*Math.cos(a),y=w.y+r*Math.sin(a)
 if(y>66&&y<256&&x>24&&x<488)v.line(x,y,x+Math.cos(a)*6,y+Math.sin(a)*6,'#ffeda9',1)
 }
 })
 }
 if(t>33)continue
 for(const m of w.letters){
 const f=t-m.delay
 if(f<0){
 v.diamond(m.x,m.y,3,'#6a4736')
 v.diamond(m.x,m.y,2,'#fff6c0')
 continue
 }
 const u=f/(light?16:23)
 if(u>=1)continue
 const x=m.x+m.drift.x*16*(2*u-u*u)+(m.flip?-1:1)*Math.sin(u*8)*2
 const y=m.y+u*(m.drift.y*11+7)
 const z=Math.sin(u*Math.PI)*m.lift
 const i=flipbook[Math.floor(f*m.spins/5)%12]
 v.alpha((light?.7:1)*Math.min(1,3*(1-u)),()=>{
 v.rect(x-3,y+3,6,1,'#2417327a')
 v.sprite('postmark'+i,x-6,y-z-6,m.flip,f===0)
 if(f===4||f===5){v.rect(x-5,y-z-6,1,5,'#fffdd3');v.rect(x-7,y-z-4,5,1,'#ffde85')}
 })
 }
 }
 }
}
