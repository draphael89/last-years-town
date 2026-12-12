import {startLesson} from '../game/lesson'
import {padActive} from './input'
import {Pixel,cel} from '../view/pixel'
import type {Game} from '../game/game'
import type {Prefs} from '../game/history'
import {prng} from '../game/math'
import {Hud} from './hud'
const r=prng(54)
const specks=Array.from({length:33},()=>({x:r()*512,y:r()*288,v:.4+r()}))
export class Title{
 open=true
 notes=false
 selection=0
 time=0
 el=document.getElementById('launch')!
 constructor(public v:Pixel,public g:Game,public hud:Hud,public prefs:Prefs,public save:()=>void,public start:()=>void){
 this.el.hidden=false
 const returning=g.book.year>1
 this.el.innerHTML='<nav><button class="main"><b>›</b> '+(returning?'Next spring':'Play')+' <b>‹</b></button><button class="notes">Field notes</button></nav><div class="stamp">'+(returning?'Spring '+g.book.year+'  /  '+g.book.saved.length+' shared keys':'No. 9  ·  Plum Street')+'</div><aside><button aria-label="Toggle sound" class="speaker"></button></aside>'
 this.el.querySelector<HTMLButtonElement>('.main')!.onclick=()=>this.go()
 this.el.querySelector<HTMLButtonElement>('.notes')!.onclick=()=>this.showNotes()
 this.el.querySelector<HTMLButtonElement>('.speaker')!.onclick=()=>{this.prefs.music=this.prefs.sfx=!(this.prefs.music||this.prefs.sfx);this.save();this.sound()}
 this.el.querySelectorAll<HTMLButtonElement>('nav button').forEach((el,i)=>{el.onpointerenter=()=>this.select(i);el.onfocus=()=>this.select(i)})
 this.select(0)
 this.sound()
 }
 select(i:number){
 this.selection=i
 this.el.dataset.active=String(i)
 }
 sound(){
 let on=this.prefs.music||this.prefs.sfx
 this.el.querySelector('.speaker')!.innerHTML='<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M1 6h3l4-4v12l-4-4H1Z" fill="#ffe4ad"/><path stroke-width="1.6" stroke="#ffe4ad" d="'+(on?'M10 5Q13 8 10 11M12 2Q18 8 12 14':'M10 5L15 10M15 5L10 10')+'"/></svg>'
 }
 showNotes(){
 if(!this.open)return
 this.notes=true;this.el.hidden=true
 this.g.show({id:'notes',by:'Plum Street • May 1',title:'The second receipt',body:'Each spring the World Tree grows a fresh copy of town. You are Nell, the hare who boards up last year’s empty houses. This morning someone slid a rent receipt under your door. Your address. Your handwriting. Paid yesterday.',
 choices:[{name:'Turn the page',description:'Controls and the rules of the street',action:()=>this.keys()},{name:'Play',description:'',action:()=>this.go()}],cancel:true})
 this.hud.menu()
 }
 keys(){
 this.g.show({id:'notes',by:'Field notes • 2 / 2',title:'One tap per address',body:matchMedia('(pointer:coarse)').matches?'Drag the left stick to run. Hold the right stick to fire. Aim by sliding it. Dodge through a shot to steal it. Turn and tap Dodge again to bend your landing. Pin a door or pry it open. Tap Load on gold for power. Tap Nell’s face to compare tools. Beat the Collector before the tank runs dry.':padActive()?'Left stick to move. Right stick to shoot. A to dodge through a shot and steal it. Turn and press A again to bend your landing. X to interact. B to pin or pry. Y swaps tools. LB on gold for a stronger shot. View opens your bag. Beat the Collector before the tank runs dry.':'WASD to move. Aim with the mouse and hold to fire. Space to dodge through a shot and steal its trick. Turn and press Space again in midair to bend your landing. E to use a door. F to hold the flank or pry it open. Q swaps tools. R on gold for a stronger shot. I opens your bag. Beat the Collector before the tank runs dry.',
 choices:[{name:'Play',description:'',action:()=>this.go()},{name:'Practice the return',description:'Try both dodge presses with the brass duck.',action:()=>{this.go();startLesson(this.g)}},{name:'Back',description:'',action:()=>this.hideNotes()}],cancel:true})
 }
 hideNotes(){this.el.hidden=false;this.notes=false;this.g.dialog=null;this.hud.menu();document.getElementById('hud')!.hidden=true}
 go(){
 if(!this.open)return
 this.open=false;this.el.hidden=true;this.el.replaceChildren();this.notes=false
 this.g.dialog=null;this.g.transition=0
 this.hud.menu();this.start()
 }
 key(code:string){
 if(this.notes){
 if(['Escape','Tab','KeyP'].includes(code)){this.hideNotes();return true}
 return this.hud.key(code)}
 if(code==='ArrowUp'||code==='ArrowDown'){this.select(1-this.selection);return true}
 if(this.selection===1&&['Enter','Space','KeyE'].includes(code)){this.showNotes();return true}
 if(['Enter','Space','KeyE','KeyW','KeyA','KeyS','KeyD','KeyJ'].includes(code)){
 this.go();return !['KeyW','KeyA','KeyS','KeyD'].includes(code)}
 if(code==='KeyH'||code==='Tab'||code==='Escape')this.showNotes()
 return true
 }
 draw(){
 const v=this.v,t=this.prefs.motion?this.time:0
 v.sprite('cover',0,0)
 if(this.prefs.motion){
 for(const [i,x] of [301,348,387,445,292].entries()){
 const y=i===4?169:109
 const gust=Math.sin(t/65)*4
 for(let j=0;j<5;j++){
 const u=((t+j*26+i*87)%131)/131
 const d=2+u*2.9
 v.alpha(.27*(1-u),()=>v.oval(x+Math.sin(t/26+j)*1.4+u*(8+gust),y-u*35,d,d,'#ffe4ae'))
 }
 }
 // Two postal rounds, offset by a year.
 for(const [n,xx,yy,width] of [[0,298,126,107],[1,310,188,116]]){
 const phase=(t+n*480)%(width*7)
 const left=phase>width*3.5
 const x=xx+Math.round((left?width*7-phase:phase)/3.5)
 v.sprite('courier'+Math.floor((t+n*60)/6)%4,x-7,yy-13,left)
 }
 for(let j=0;j<3;j++){
 const phase=(t+j*72)%216/216
 const x=185+phase*124
 const y=181+phase*6-13*Math.sin(phase*Math.PI)+Math.sin(phase*11)*7
 v.alpha(Math.sin(phase*Math.PI)*.8,()=>v.sprite('bill'+[0,1,2,3,2,1][Math.floor((t+j*13)/11)%6],x,y))
 }
 for(const [i,x]of [300,382,425].entries()){
 const y=[118,74,173][i]
 v.light(x,y,13+Math.cos(t/19+i)*3,'#ffd2844a')
 }
 for(let i of [0,1,2]){let a=(t+i*30)%88/88
 v.rect(428,122+Math.floor(52*a),2,2,'#ffda76')
 v.rect(429,183+Math.floor(45*a),1,3,'#ffc865')}
 }
 
 for(const pt of specks){
 let x=(pt.x+t*pt.v*.34+Math.sin(t*.035+pt.x)*3+512)%512,y=(pt.y+t*pt.v*.13+Math.sin(t*.047+pt.y)*2+288)%288
 v.rect(x,y,2,1,'#ffefa4a3');v.rect(x+1,y-1,1,1,'#ffd45c98')}
 for(const x of [338,427,411,294,360,459]){
 let y=x===338||x===427?141:176
 v.light(x,y,14,'#ff802043')}
 for(let i=0;i<3;i++){
 let x=226+i*9+Math.sin(t/190)*14,y=78+i*4+Math.sin(t/33+i*2)*4
 let z=Math.floor((t+i*9)/11)%3-1
 v.line(x-3,y+z,x,y+1,'#573d4e');v.line(x,y+1,x+3,y+z,'#573d4e')
 }
 v.sprite('post'+this.selection,7,119)
 v.sprite('sound',478,256)
 v.oval(187,206,12,2,'#21182b88')
 v.sprite('lookout'+[0,1,2,1,0,2][cel([410,280,245,225,465,285],t*1000/60)],141,133)
 v.sprite('title',0,19)
 if(this.notes&&!this.g.dialog)this.hideNotes()
 }
}
