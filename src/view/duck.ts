import {chalk,practiceCue} from '../game/lesson'
import type {Game} from '../game/game'
import type {Pixel} from './pixel'
import type {Enemy} from '../game/types'
const dark='#241531',brass='#febe43',paper='#fff4b4',mint='#9efcc7'
export function gauge(v:Pixel,e:Enemy,t:number,ratio:number,motion:boolean){
 const x=e.x,y=e.y-(e.flash>2?2:0)
 const key=motion?Math.floor(t/(ratio>0?5:13))%4:0
 v.sprite('meter'+(key||''),x-22,y-28,e.x>256,e.flash===4)
 const a=-2.9+2.62*Math.min(1,ratio)
 const tx=x+Math.cos(a)*6,ty=y-6+Math.sin(a)*6
 v.line(x,y-6,tx,ty,'#862b32',2)
 v.line(x,y-6,tx,ty,'#de4031')
 v.oval(x,y-6,2,2,dark);v.oval(x,y-6,1,1,brass)
}
function numeral(v:Pixel,x:number,y:number,n:number,on:boolean){
 const tint=on?paper:'#c49e62'
 v.oval(x,y,9,9,dark);v.oval(x,y,8,8,tint);v.oval(x,y,6,6,on?'#21605e':'#153d43')
 const type=n===1?['..XX.','.XXX.','X.XX.','..XX.','..XX.','..XX.','XXXXX']:['.XXX.','X..XX','...XX','..XX.','.XX..','XX...','XXXXX']
 for(const [i,row] of type.entries())for(let j=0;j<5;j++)if(row[j]==='X')v.rect(x-2+j,y-3+i,1,1,tint)
}
export function lessonMat(v:Pixel,g:Game,t:number,animate:boolean,figures:()=>void){
 const {x,y,mark,scale}=chalk
 const l=g.lesson!,cue=practiceCue(g),step=l.started?2:1
 v.rect(-5,-5,522,298,'#130c20ab')
 v.sprite('practice-slip',0,0)
 // The two marks are separated by the distance of an early turn.
 // Give the stamp headroom over the real endpoint of the hop.
 const x1=mark.x*scale+x,x2=x1+79,y1=mark.y*scale+y
 const turn=l.paused||cue==='turn'
 const next=turn?mint:brass
 const phase=animate?Math.floor(t/6)%8:0
 v.line(x1+11,y1+5,x2,y1+5,'#082a36',2)
 for(let j=phase;j<69;j+=8)v.rect(x1+11+j,y1+4,4,2,step===1?brass:mint)
 for(let j=phase;j<53;j+=8)v.rect(x2-1,y1+4-j,2,4,next)
 for(let j=0;j<8;j++)v.rect(x2-j,y1-51+j,1+j*2,1,next)
 for(let j=0;j<6;j++)v.rect(x1+38+j,y1-1+j,2,11-2*j,brass)
 for(let x of [x1,x2])v.line(x,y1+9,x,y1+21,'#edbb65')
 numeral(v,x1,y1+30,1,step===1)
 numeral(v,x2,y1+30,2,step===2)
 if(animate&&cue==='jump'){
 v.alpha(.32,()=>v.oval(x1,y1+9,19+Math.floor(3*Math.sin(t*.19)),4,mint))
 }
 const clear=l.result==='sent'
 v.alpha(clear||turn?1:.8,()=>{
 const dy=animate?Math.round(1.5*Math.sin(t*.14)):0
 const cx=clear?chalk.target.x*scale+x:x2,cy=y1-78+dy
 for(const side of [-1,1]){
 v.sprite('flap'+(clear?2:0),cx+(side>0?11:-26),cy-8,side>0)
 for(let i=-1;i<2;i++)v.line(cx+side*28,cy+i*5,cx+side*(i?32:34),cy+i*8,clear?paper:mint,2)
 }
 v.sprite('mail-band',cx-12,cy-12)
 })
 if(l.live&&!l.started&&l.clock>34&&l.clock<58){
 const r=(58-l.clock)/23
 const d=chalk.target.x*scale+x
 v.ring(d,y1-10,32+12*r,'#876442')
 v.ring(d,y1-10,32+12*r,brass,2,1-r)
 }
 const c=v.c
 c.save()
 c.beginPath();c.rect(36,46,430,201);c.clip()
 c.translate(x,y);c.scale(scale,scale)
 figures()
 c.restore()
}
