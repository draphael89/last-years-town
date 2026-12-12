import type {Game} from '../game/game'
import {Postmark} from './postmark'
import {Strokes} from './strokes'
import type {Fx} from '../game/types'
import {Pixel} from './pixel'
import {along,TAU,type Point,vec,prng} from '../game/math'
type Mote=Point&{v:Point,z:number,dz:number,size:number,life:number,ttl:number,col:string,kind:string}
export class Effects{
 bills:{x:number,y:number,dx:number,n:number,t:number}[]=[]
 receipts:{x:number,y:number,n:number}[]=[]
 motes:Mote[]=[]
 scars:Mote[]=[]
 rings:{p:Point,n:number,ttl:number,size:number,c:string}[]=[]
 post=new Postmark()
 strokes=new Strokes()
 rng=prng(71)
 kick=vec()
 trauma=0
 shake=vec()
 age=0
 clear(){this.bills=[];this.receipts=[];this.motes=[];this.scars=[];this.rings=[];this.post.waves=[];this.strokes.reset();this.trauma=0;this.kick=vec();this.shake=vec()}
 scatter(p:Point,n:number,palette:string[],speed=1,life=20,kind='spark',a=0,arc=TAU){
 for(let i=0;i<n;i++){
 const v=along(a+(this.rng()-.5)*arc,(.34+this.rng())*speed)
 const ttl=Math.round(life*(.6+this.rng()*.7))
 this.motes.push({x:p.x,y:p.y,v,z:0,dz:kind==='chip'?1.7+this.rng()*1.4:0,size:this.rng()>.68?2:1,life:ttl,ttl,col:palette[Math.floor(this.rng()*palette.length)],kind})
 }}
 pulse(p:Point,size:number,c:string,ttl=13){this.rings.push({p,n:ttl,ttl,size,c})}
 trigger(f:Fx,reduced:boolean,g?:Game){
 const gold=['#fff6a2','#ffa637','#ffe476','#fffce4'],mint=['#5dfae2','#d4fff1','#7adac2'],warm=['#ffab46','#e4763c','#fff086','#763c32'],red=['#ff275b','#ff9493','#ffdc86']
 this.strokes.strike(f,reduced,g)
 const a=f.angle,o=f.tone
 let shake=0
 switch(f.name){
 case 'settle':this.post.cancel(f,reduced);break
 case 'fire':{
 const c=f.material||o==='1'?mint:gold
 this.scatter(f,3,c,1.7,10,'spark',a,1.4);this.scatter(f,1,warm,.9,32,'chip',a+1.9,.65)
 if(!reduced&&f.amount>0)this.kick=along(a+Math.PI,(f.amount>1?1.38:1)*[1.15,.74,1.5,1.96,1.61,.66,.81][+o])
 break}
 case 'hit':{
 const stack=(f.contact?.hits||0)>=4
 this.scatter(f,f.amount>1?7:3,o?mint:gold,stack?2.65:1.95,11,'spark',a,2.4)
 if(stack&&!reduced){
 this.pulse(f,14,'#fff3a69e',7)
 this.scatter(f,4,warm,1.65,16,'chip',a,1.4)
 }
 break}
 case 'defeat':
 if(!reduced&&o!=='nell'){
 this.receipts.push({x:f.x,y:f.y,n:42})
 for(let i=0;i<2*f.amount;i++)this.bills.push({x:f.x,y:f.y,dx:(i%2?-1:1)*(.45+this.rng()*.8),n:0,t:22+Math.floor(this.rng()*12)})
 }
 this.scatter(f,19*f.amount,gold,2.8,22);this.scatter(f,9,['#fff7da','#fcdb94','#9c654f'],1.3,36,'chip');this.pulse(f,f.amount*17,'#ffed9fbb');shake=f.amount*1.65;break
 case 'burst':if(o==='flour'){this.scatter(f,37,['#fdf6c9','#f5ddbb','#d2b8aa'],4.3,26,'dust');this.pulse(f,f.amount,'#fffcd7');shake=1.8;break}
 this.scatter(f,18,o==='box'?warm:gold,2.5,16);this.scatter(f,9,warm,1.3,37,'chip');this.pulse(f,f.amount,'#f9d16f');shake=1.55;break
 case 'ouch':this.pulse(f,33,'#ff7482');this.scatter(f,19,red,2.3,21);shake=3.2;break
 case 'bank':this.scatter(f,8,mint,1.45,13);this.pulse(f,12,'#fff5a9',9);break
 case 'snap':this.scatter(f,11,gold,2.5,12);this.pulse(f,19,'#ffda82',11);break
 case 'steal':this.pulse(f,17,mint[1],10);this.scatter(f,11,mint,2.3,16);this.scatter(f,6,gold,1.67,15,'spark',a+.55,1.9);break
 case 'reply':
 this.scatter(f,10,mint,2.7,15,'spark',a,.9)
 this.scatter(f,7,gold,1.88,13,'spark',a+Math.PI,1.15)
 if(!reduced)this.kick=along(a+Math.PI,1.46)
 break
 case 'cut':this.scatter(f,9,gold,1.9,13,'spark',a+Math.PI,1.5);this.pulse(f,12,'#ffe790bc',8);break
 case 'jump':this.scatter(f,11,['#fce09e','#fff2b2','#c9935a'],1,18,'dust',a+Math.PI,2.5);break
 case 'step':if(o==='land'){this.scatter(f,13,['#ebd898','#d2a867','#fff0b2'],1.52,16,'dust',a+Math.PI,2.6);break}this.scatter(f,2,['#ebd898','#d2a867'],.56,10,'dust',a+Math.PI,1.9);break
 case 'stomp':case 'puff':this.scatter(f,14,o==='land'?warm:red,1.5,12);this.pulse(f,22,'#ff5f6caa');shake=1.8*f.amount;break
 case 'crack':this.scatter(f,4,gold,1,9,'spark',a+Math.PI,2);break
 case 'pry':case 'nail':this.scatter(f,8,warm,1.35,18,'chip');break
 case 'splash':case 'water':this.scatter(f,6,mint,1.1,11,'dust');break
 case 'heart':case 'choose':this.scatter(f,12,gold,1.05,20);break
 case 'reload':this.scatter(f,3,warm,1.2,24,'chip',a+1,2.1);break
 }
 if(!reduced)this.trauma=Math.max(this.trauma,shake)
 }
 step(){
 this.bills=this.bills.filter(m=>++m.n<m.t)
 this.receipts=this.receipts.filter(m=>--m.n>0)
 this.age++;this.shake=along(this.age*2.6,this.trauma)
 this.trauma=Math.max(0,this.trauma*.73-.08);this.kick.x*=.55;this.kick.y*=.55
 for(const m of this.motes){
 m.life--;m.x+=m.v.x;m.y+=m.v.y;m.v.x*=.92;m.v.y*=.92
 if(m.kind==='chip'){
 m.z+=m.dz;m.dz-=.24
 if(m.z<0){m.z=0;m.dz=-m.dz*.4}
 if(m.life<=0)this.scars.push(m)
 }}
 this.scars=this.scars.slice(-65)
 this.motes=this.motes.filter(m=>m.life>0).slice(-350)
 this.rings=this.rings.filter(m=>--m.n>0)
 this.strokes.step();this.post.step()
 }
 ground(v:Pixel){
 this.strokes.ground(v)
 this.post.draw(v)
 v.alpha(.56,()=>{for(const m of this.scars)v.rect(m.x,m.y+7,m.size+1,1,m.col)})
 }
 draw(v:Pixel,p:Point){
 for(let {p,n,ttl,size,c}of this.rings)v.alpha(n/ttl,()=>v.ring(p.x,p.y,size*(1-(n/ttl)**2),c,1))
 for(const m of this.motes){
 const s=m.size*(m.life/m.ttl>.32?1:.6)
 let y=m.y-m.z+(m.kind==='chip'||m.kind==='dust'?7:0)
 if(m.kind==='chip'){v.rect(m.x,m.y+8,2,1,'#2b203966');v.rect(m.x-1,y,3,2,'#512a38')}
 v.rect(m.x,y,s+(m.kind==='chip'?1:0),s,m.col)
 }
 for(const m of this.bills){
 const u=m.n/m.t,x=m.x-7+m.n*m.dx,y=m.y-4-26*Math.sin(u*Math.PI)+4*u
 v.alpha(.82*(1-u*u),()=>v.sprite('bill'+[0,1,2,3,2,1][Math.floor(m.n/3)%6],x,y,m.dx<0))
 }
 for(const receipt of this.receipts){
 const u=(42-receipt.n)/42,dx=u**2.4,dy=u**1.6
 const x=receipt.x+(58-receipt.x)*dx,y=receipt.y+(41-receipt.y)*dy-18*Math.sin(u*Math.PI)
 v.alpha(.86,()=>v.sprite('stamp',x-7,y-5))
 }
 this.strokes.draw(v,p)
 }
}
