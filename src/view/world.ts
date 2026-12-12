import {routes} from '../game/fortune'
import {daylight,iris,signOff} from './light'
import type {Game} from '../game/game'
import {clamp,along,prng,vec,type Point} from '../game/math'
import type {Prefs} from '../game/history'
import {actors} from './actors'
import {Pixel,makeCanvas} from './pixel'
import {Effects} from './effects'
const rand=prng(98)
const leaves=Array.from({length:48},()=>({x:512*rand(),y:288*rand(),v:rand()+.4}))
const waves=Array.from({length:26},()=>({x:330+rand()*17,y:rand()*208,v:.7+rand()}))
const rain=Array.from({length:97},()=>({x:512*rand(),y:288*rand(),v:rand()*2+2}))
export class World{
 fx=new Effects()
 pan=vec()
 entered=-1
 constructor(public v:Pixel,public prefs:Prefs){}
 scene(g:Game,t:number){
 const {v}=this,c=v.c,j=g.room.index
 const home=j===0,night=j>=3||g.room.place==='mill'||g.room.place==='post'
 const col=g.night?1:j===2?Number(g.room.place==='orchard'):Number(g.room.wet)
 const row=g.night||g.room.place==='post'?5:[0,1,3,2,4][j]
 c.drawImage(v.places,col*512,row*288,512,288,0,0,512,288)
 const quiet=this.prefs.motion===false
 if(g.room.place==='mill'){
 const n=quiet?0:Math.floor(t/5)%12
 v.sprite('wheel'+n,106,-19)
 v.sprite('wheel'+(11-n),376,-19)
 }
 if(g.room.place==='works'&&g.room.wet){
 for(let i=0;i<6;i++)v.rect(248+i*2,60+(quiet?3:Math.floor((t*.4+i*5)%7)),1,2,'#a8ffdb')
 v.light(255,64,26,'#45d4c644')
 }
 if(g.night){
 v.light(168,21,38,'#ffee9450')
 for(const [i,x]of [27,487,72,438].entries()){
 for(const y of (i<2?[88,149,219]:[45]))v.light(x,y,21+Math.sin(t/10+i*2)*3,y===149?'#6affcd48':'#ffa32e50')
 }
 if(!quiet)for(let j=0;j<18;j++){
 const x=(73*j+t*.15)%512,y=44+j%3*102+6*Math.sin(t/31+j*6)
 if(y>74&&y<245&&x>80&&x<431)continue
 v.rect(x,y,1+(j%3===2?1:0),1,'#ffcc62a1')
 }
 }
 if(g.room.wet)for(let wave of waves){
 let y=67+((wave.y+t*wave.v*(quiet?.12:.44))%208)
 if(y>92&&y<116||y>207&&y<233)continue
 v.rect(wave.x,y,2+wave.v,1,'#8ce3ce80')}
 if(!quiet&&j!==4&&g.room.place!=='mill'&&g.room.place!=='post'){
 for(let leaf of leaves){
 const u=leaf.v*t
 let x=(leaf.x+u*.46+4*Math.cos(u/35))%512,y=(leaf.y+u*.2+5*Math.sin(u/23))%288
 const d=home?'#dbf177aa':'#ffbf4fa6'
 if(y>82&&x>59&&x<459&&y<249&&leaf.v<1.2)continue
 v.rect(x,y,2,1,d);v.rect(x+(u%63<31?1:-1),y-1,2,1,d)
 }
 }
 if(j===3&&!quiet)for(let q of rain){
 let x=(q.x+q.v*t*.22)%512,y=(q.y+q.v*t)%288
 v.line(x,y,x+1,y+4,'#badef641')}
 if(night){
 for(let x of [41,113,173,222,304,369,434,475])v.light(x,51,35+Math.sin(t/9+x)*2,'#ff8b3455')
 for(let x of [36,477])for(let y of [92,216])v.light(x,y,49,'#ff862954')
 }else{
 for(let x of [20,488])v.light(x,120,19,'#ff8c2c46')
 }
 daylight(g,v,t,quiet)
 if(g.room.old){
 const old=g.room.old
 v.alpha(.4,()=>{for(let m of old.marks)v.rect(m.x,m.y,3,1,'#4f2934')})
 if(old.ending==='lost'){
 let {x,y}=old.spot
 v.alpha(.53,()=>{
 const color='#ffefbe'
 for(let dx of [-4,3])v.line(x+dx,y-7,x+dx*2,y-17,color,2)
 v.ring(x,y,8,color);v.ring(x-4,y+10,3,color);v.ring(x+4,y+10,3,color)
 v.rect(x+10,y+1,7,9,'#fbe2ab');v.rect(x+11,y+3,5,1,'#604253');v.rect(x+11,y+5,3,1,'#604253')
 v.rect(x+11,y-4,5,2,'#93522e');v.rect(x+11,y-4,2,2,'#ffd869')})}}
 for(let m of g.marks){v.rect(m.x,m.y,3,2,'#442037');v.rect(m.x,m.y,2,1,'#dc9050')}
 if(!g.lesson)this.fx.ground(v)
 }
 draw(g:Game,t:number,aim:Point|null,pointer:boolean){
 const {v,fx}=this,c=v.c,quiet=!this.prefs.motion
 c.imageSmoothingEnabled=false
 c.save()
 let dx=quiet?0:Math.round(fx.shake.x+fx.kick.x),dy=quiet?0:Math.round(fx.shake.y+fx.kick.y)
 this.pan=vec(dx,dy)
 if(dx||dy){v.rect(0,0,512,288,'#231c2d');c.translate(dx,dy)}
 this.scene(g,t)
 actors(g,v,t,()=>{if(g.lesson)fx.ground(v);fx.draw(v,g.p)},!quiet)
 const selected=g.action
 if(!g.reveal&&!g.lesson)for(let a of g.actions){
 if(a.id==='meter'||a.id==='board'||a.id===selected?.id||a.id==='home'||a.id==='move')continue
 let dy=a.id==='well'?36:a.id==='shed'||a.id==='notice'?29:a.id==='tenant'?38:a.id==='neighbor'?33:25
 let x=a.x,y=a.y-dy+(quiet?0:Math.round(1.3*Math.sin(t/14+a.x)))
 if(a.id==='orchard'||a.id==='mill')y=a.y
 let route=['well','down','orchard','mill','works','summer','charter','tenant','reward','post'].includes(a.id)
 if(route)v.light(x,y,16,'#ffcb5866')
 v.diamond(x,y,route?6:4,'#382433')
 v.diamond(x,y,route?5:3,route?'#ffbc35':'#fff4b6')
 if(route){
 if(a.id==='mill'||a.id==='orchard'){
 const entry=routes(g)[a.id==='mill'?1:0]
 v.line(x,y-5,x,y-15,'#32182d',2);v.line(x,y-5,x,y-15,'#ffc65a')
 v.oval(x,y-21,11,11,'#261629');v.oval(x,y-21,10,10,'#cb7644');v.oval(x,y-21,9,9,'#54313d')
 v.sprite('relic'+entry.charm,x-8,y-29)
 let s=a.id==='mill'?1:-1
 v.line(x-s,y-2,x+s,y,'#4a2a34',2);v.line(x+s,y,x-s,y+2,'#4a2a34',2)
 }else{v.rect(x-2,y-1,5,1,'#5b2d2a');v.rect(x-1,y,3,1,'#5b2d2a');v.rect(x,y+1,1,1,'#5b2d2a')}
 }else v.rect(x,y-1,1,3,'#4c3442')
 }
 if(g.p.hurt>6)v.alpha((g.p.hurt-6)*.022,()=>v.rect(0,0,512,288,'#ff0842'))
 c.restore()
 if(pointer&&aim&&!g.dialog&&!g.done){
 let {x,y}=aim
 for(let [dx,dy] of [[1,0],[0,1],[-1,0],[0,-1]]){
 v.line(x+dx*4-1,y+dy*4-1,x+dx*7-1,y+dy*7-1,'#231330',3)
 v.line(x+dx*4,y+dy*4,x+dx*7,y+dy*7,'#fffada')}
 v.rect(x-1,y-1,3,3,'#291427');v.rect(x,y,1,1,'#ffd541')
 }
 if(g.outro>0)signOff(g,v)
 if(g.transition>0)iris(v,g.transition,quiet)
 }
}
