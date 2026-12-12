import {season} from '../game/fortune'
import type {Game} from '../game/game'
import {prng} from '../game/math'
import type {Pixel} from './pixel'

const r=prng(41025)
const drift=Array.from({length:29},()=>({x:r()*512,y:r()*288,s:r()+.45}))
const hover=[[125,101],[397,145],[120,229],[296,111],[246,232]]
export function daylight(g:Game,v:Pixel,clock:number,still:boolean){
 const t=still?0:clock
 const shift=Math.round(Math.sin(t*.0107)*5)
 const home=g.room.index===0,quiet=home||g.stage==='clear'
 const outside=home||g.room.place==='autumn'||g.room.place==='orchard'
 if(outside){
 v.sprite('treeshadow',-12+shift,32)
 v.sprite('treeshadow',344+shift,15,true)
 const hue=['#24859713','#c5651608','#ff9b3014','#e5557908'][season(g)]
 v.rect(0,0,512,288,hue)
 const weather=season(g)
 if(!still&&weather===0){
 for(let i=0;i<8;i++){
 const x=64+((43*i+t*.33)%405),y=191+Math.cos(t/63+i)*17
 if(x<154||x>351||quiet){v.rect(x,y,5,1,'#265760');v.rect(x+3,y,3,1,'#7ddccc')
 const flap=t%8<4?2:1
 v.line(x+1,y,x-1,y+flap,'#b8ffe4');v.line(x+1,y-1,x,y-flap-1,'#b8ffe4')}
 }
 }
 if(!still&&weather===1)for(let j=0;j<(quiet?6:3);j++){
 const x=(t*.46+j*83)%562-25
 let y=43+Math.sin(t/31+j*8)*9
 if(j%2)y=quiet?211+Math.sin(t/35+j*7)*33:260+Math.cos(t/28+j*2)*6
 v.alpha(.87,()=>v.sprite('bill'+[0,1,2,3,2,1][Math.floor(t/9+j*2)%6],x,y))
 }
 if(!still&&(weather===2||weather===3)){
 for(const n of drift.slice(0,weather===2?12:23)){
 const x=(n.x+n.s*t*.26+Math.cos(n.x+t/47)*8+512)%512,y=(n.y+n.s*t*.18)%288
 if(!quiet&&x>67&&x<448&&y>83&&y<248)continue
 if(weather===2)v.alpha(.55,()=>v.sprite('slip'+(Math.floor(t*n.s/12)%3),x,y))
 else{
 v.rect(x,y,3,2,'#fff0cb');v.rect(x-1,y+1,2,2,'#f9a49b');v.rect(x+1,y+2,2,1,'#ffb278')
 }
 }
 }
 if(home&&!still){
 for(const [j,[baseX,baseY]] of hover.entries()){
 const a=t/(61+j*5)+j*125
 const x=baseX+Math.sin(a*2.4)*16+Math.cos(a*5.4)*4
 const y=baseY+Math.cos(a*1.3)*8+Math.sin(a*4.1)*5
 v.oval(x+4,y+15,3,1,'#2c24344a')
 v.sprite('wingtip'+[0,1,2,1][Math.floor(t/4+j)%4],x,y)
 }
 }
 }else if(!still){
 for(let n of drift){
 const x=n.x+Math.sin(t*n.s/43)*6,y=274-((n.y+t*n.s*.17)%274)
 if(x<78||x>435||y<74||quiet){
 const alpha=.68*Math.max(0,Math.sin(t/31+n.y/3))
 v.alpha(alpha,()=>{v.rect(x,y,1,2,'#ffd984');if(n.s>.82)v.rect(x-1,y,3,1,'#ebbc62')})
 }
 }
 }
}
export function iris(v:Pixel,frames:number,still:boolean){
 const q=frames/16
 if(still)return v.alpha(q,()=>v.rect(0,0,512,288,'#171527'))
 const radius=Math.round((1-q)**1.17*336)
 const x=256,y=190
 for(let j=0;j<288;j+=3){
 const h=Math.max(0,Math.round(Math.sqrt(Math.max(0,radius*radius-(j-y)**2))/3)*3)
 if(h<256){
 v.rect(0,j,x-h,3,'#171527');v.rect(x+h,j,256-h,3,'#171527')
 if(h>0)for(const s of [-1,1]){
 v.rect(x+s*h+(s<0?-3:0),j,3,3,'#60313d')
 v.rect(x+s*h+(s<0?-1:0),j,1,3,'#db8741')
 }
 }
 }
}
export function signOff(g:Game,v:Pixel){
 const {x,y}=g.p,u=(40-g.outro)/40
 const won=g.stage==='won'
 v.alpha(.56*u,()=>v.rect(0,0,512,288,won?'#47334b':'#17152c'))
 const sy=Math.round(y-(won?32:12)-Math.sin(Math.PI*u)*18)
 v.light(x,sy,22+u*28,won?'#74ffd47c':'#fda84e55')
 const frame=[0,1,2,3,2,1][Math.floor(u*11)%6]
 if(!won){
 v.ring(x,y+3,4+u*14,'#ffe5ac9a',1,u)
 v.alpha(Math.min(1,u*3),()=>v.sprite('bill'+frame,x-14,sy-5,false,false,2))
 }else{
 const rise=1-(1-u)**3
 for(let j=0;j<2;j++){
 const dx=(j?1:-1)*Math.round(22*rise)
 v.sprite('bill0',x-14+dx,sy-10,j===1,false,2)
 v.diamond(x+dx,sy-19,4,'#352338');v.diamond(x+dx,sy-19,3,'#ffe072')
 }
 }
}
