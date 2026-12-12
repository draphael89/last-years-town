import {pressure,SAMPLE} from '../game/practice'
import {Pixel} from '../view/pixel'
import type {Game} from '../game/game'
import {magazine} from '../game/player'
import type {Prefs} from '../game/history'
import {clamp} from '../game/math'

const ink='#1b1629',edge='#643141',orange='#ba5627',gold='#ffbf47',cream='#fff7ce',green='#66e6bb'
function track(v:Pixel,x:number,y:number,w:number,f:number,hot:boolean,trailing=0){
 v.rect(x-1,y-2,w+2,8,ink);v.rect(x-2,y-1,w+4,6,ink)
 v.rect(x,y-1,w,6,edge);v.rect(x-1,y,w+2,4,edge)
 v.rect(x,y,w,4,hot?'#491f34':'#223748')
 v.rect(x,y,w*f,4,hot?'#ce3334':'#1a948c')
 v.rect(x,y,w*f,2,hot?'#ff7b37':green)
 v.rect(x,y,w*f,1,hot?'#ffb556':'#aefae2')
 if(f>0)v.rect(x+w*f-1,y,1,4,cream)
 if(trailing>f)v.rect(x+w*f,y,(trailing-f)*w,4,'#fff3b2')
}
export class Trim{
 v:Pixel
 lost=0
 life=0
 oldHp=0
 trail=0
 boss=-1
 tick=-1
 constructor(scene:Pixel,public prefs:Prefs){
 const a=document.getElementById('trim') as HTMLCanvasElement
 const c=a.getContext('2d')!
 c.imageSmoothingEnabled=false
 this.v=new Pixel(c,scene.atlas,scene.places,scene.white)
 }
 draw(g:Game){
 const v=this.v,c=v.c,p=g.p,t=g.tick
 const mobile=matchMedia('(pointer:coarse)').matches
 const quiet=!this.prefs.motion
 c.clearRect(0,0,512,288)
 const dt=quiet?0:clamp(g.tick-this.tick,0,3)
 this.tick=g.tick
 if(this.oldHp>p.hp){this.life=25;this.lost=p.hp}
 this.oldHp=p.hp
 this.life=quiet?0:Math.max(0,this.life-dt)
 // The kerchief behind the hearts changes with the coat upstairs.
 const x=46,w=p.max*13,wind=quiet?0:Math.floor(t/10)%6
 v.sprite('scarf-'+p.coat+'-'+clamp(p.max,6,8)+'-'+wind,35,0)
 for(let i=0;i<p.max;i++)v.oval(x+6+i*13,14,7,6,'#21142bb0')
 for(let i=0;i<p.max;i++){
 const px=x+i*13
 const full=i<p.hp
 const skip=!quiet&&p.hp<=1&&full&&t%57<8?1:0
 v.sprite(full?'heart':'hollow',px,8-skip)
 if(i===this.lost&&this.life){
 const u=(25-this.life)/25
 v.alpha(1-u,()=>{
 for(let j=0;j<5;j++){
 const a=j*1.35
 v.diamond(px+7+Math.cos(a)*u*13,14+Math.sin(a)*u*10-11*u,2,j%2?cream:'#ff945e')
 }
 })
 }
 }
 const cd=p.perks.includes(0)?31:39
 track(v,47,31,w-9,1-p.dashCD/cd,false)
 for(let i=1;i<6;i++){
 const dx=47+Math.round(i*(w-9)/6)
 v.line(dx,30,dx+1,28,'#231729')
 v.line(dx,31,dx+1,29,!p.dashCD?'#fff8bd':'#bb7553')
 }
 v.sprite('ink-pen',x+w-11,22)
 const blink=!quiet&&t%237>230
 const flinch=!quiet&&p.hurt>0
 v.sprite('cameo'+p.coat+(flinch?2:blink?1:p.hp===1?3:0),3+(flinch&&t%4<2?-1:0),0)
 if(!p.dashCD&&!quiet&&t%180<34){
 const z=47+(t%180)/34*(w-11)
 v.rect(z,31,2,3,cream)
 }
 v.sprite('stamp',51,38)
 for(let i=0;i<g.charms.length;i++){
 const id=g.charms[i],px=80+Math.min(15,Math.floor(94/g.charms.length))*i
 const glow=g.spark[id]>0
 if(glow){v.light(px+8,43,13,'#ffbe3a93');v.rect(px+4,51,8,1,green)}
 v.sprite('relic'+id,px,glow&&!quiet?35:37)
 }
 const roomTag=g.room.index===0?131:g.room.index===3?114:g.room.old||g.room.place!=='mill'&&g.room.place!=='summer'?97:83
 v.sprite('place'+roomTag,492-roomTag,2)
 v.sprite('wax',477,3)
 const boss=g.enemies.find(e=>!e.meter&&(e.kind==='hare'||e.r>13))
 if(g.stage==='home'&&g.practice.left){
 const e=g.enemies.find(e=>e.meter)!
 v.sprite('hem0',144,0)
 track(v,204,29,104,Math.min(1,pressure(g,e)),false)
 track(v,204,39,104,g.practice.left/SAMPLE,true)
 }
 if(boss){
 const cloth=boss.kind==='heron'?0:boss.kind==='barnaby'?1:boss.kind==='shrike'?2:boss.kind==='hare'?3:boss.kind==='cicada'?4:5
 v.sprite('hem'+cloth,144,0)
 const pct=Math.max(0,boss.hp/boss.max)
 if(boss.kind==='shrike'){
 const h=Math.min(1,g.water/g.waterMax)
 track(v,189,39,134,h,g.water<=300)
 for(let i=0;i<3;i++){
 const x=168+i*7;v.diamond(x,41,4,ink);v.diamond(x,41,3,g.refills>i?'#495469':'#9cffeb');if(g.refills<=i)v.rect(x-1,40,2,1,cream)}
 }
 if(g.night){
 const n=g.night
 for(let i=0;i<5;i++){
 const x=194+i*9,y=42
 const lit=i>=n.spent
 v.oval(x,y,4,4,ink);v.oval(x,y,3,3,lit?gold:'#535772')
 v.rect(x-1,y-2,2,2,ink)
 v.rect(x,y,1,2,ink)
 }
 }
 if(this.boss!==boss.id)this.trail=pct
 this.boss=boss.id
 this.trail=Math.max(pct,this.trail-.004*dt)
 track(v,189,29,134,pct,true,quiet?0:this.trail)
 const segments=g.night?3:4
 for(let i=1;i<segments;i++)v.rect(189+134*i/segments,28,g.night?2:1,6,ink)
 // The tank and the claim use exactly the same scale. A brass slider
 // bridges the two, so the gap is readable without doing percentages.
 if(boss.kind==='shrike'){
 const water=Math.min(1,g.water/g.waterMax)
 const x=189+134*water
 v.rect(x-1,33,3,8,ink);v.rect(x,32,1,8,cream)
 v.diamond(x,36,3,ink)
 v.diamond(x,36,2,g.topUp?green:gold)
 v.rect(x-1,36,2,1,cream)
 }
 for(let x of [188,324]){
 v.diamond(x,31,5,ink);v.diamond(x,31,4,gold);v.diamond(x,31,2,orange);v.rect(x-1,29,2,2,cream)}
 }
 // A tool belt, no floating card. Empty slots show how far the next reload is.
 const y=mobile?48:259
 if(!mobile)v.sprite('leather',3,y-3)
 const offset=-3
 const bob=!quiet&&p.kick>3?-1:0
 v.sprite('tool'+p.item+'-2',offset-41+bob,y-48,false,false,2)
 const n=magazine(p)
 const bx=50
 for(let i=0;i<n;i++){
 const x=bx+5*i,loaded=i<p.load[p.item]
 v.line(x+1,y+12,x,y+18,ink,4)
 if(loaded){
 const pop=!quiet&&p.kick>3&&i===p.load[p.item]-1?-1:0
 v.rect(x+1,y+14+pop,2,7,orange);v.rect(x+1,y+14+pop,1,6,gold)
 v.rect(x,y+13+pop,4,3,orange)
 v.rect(x,y+13+pop,4,2,gold);v.rect(x+1,y+12+pop,2,2,cream)
 }
 else v.rect(x+1,y+15,2,3,'#88565c')
 }
 if(g.flare[p.item])v.light(24,y+9,19,'#7afbe561')
 if(!mobile&&!g.toastT&&g.stage!=='clear'&&g.stage!=='tenant'){
 const ready=!g.pinUsed||g.screen||g.pinned
 v.alpha(ready?1:.7,()=>v.sprite(ready?'readyPin':'spentPin',477,256))
 }
 }
}

