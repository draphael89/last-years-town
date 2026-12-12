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
 this.g.show({id:'notes',by:'Field notes • 2 / 2',title:'One tap per address',body:'WASD to move. Aim with the mouse and hold to fire. Space to dodge through a shot and steal its trick. E to use a door. F to hold the flank or pry it open. Q swaps tools. I opens your bag. The Collector closes the tap when the water runs out. Build a combination that can beat the clock.',
 choices:[{name:'Play',description:'',action:()=>this.go()},{name:'Back',description:'',action:()=>this.hideNotes()}],cancel:true})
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
