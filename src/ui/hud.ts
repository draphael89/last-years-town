import type {Game} from '../game/game'
import {tools,stampName,benefits} from '../game/items'
import {magazine} from '../game/player'
import {clamp} from '../game/math'
import type {Prefs} from '../game/history'
import type {Dialog} from '../game/types'
import {Pixel} from '../view/pixel'
import data from '../assets/index.json'
const $=(id:string)=>document.getElementById(id)!
const html=(id:string,value:string)=>{
 const el=$(id)
 if(el.dataset.html!==value){el.innerHTML=value;el.dataset.html=value;el.hidden=!value}
}
const set=(id:string,value:string)=>{
 const el=$(id)
 if(el.textContent!==value)el.textContent=value
 el.hidden=!value
}
const key=(s:string)=>'<kbd>'+s+'</kbd>'
export class Hud{
 paused=false
 selected=0
 lastTool=-1
 lastDialog:Dialog|null|undefined=undefined
 lastStage=''
 changed=()=>{}
 unstick=()=>{}
 get blocked(){return this.paused||!!this.g.dialog||this.g.done}
 constructor(public g:Game,public pix:Pixel,public prefs:Prefs,public save:()=>void,public writable:()=>boolean){
 $('pause').onclick=()=>this.pause()
 $('prompt').onclick=()=>{if(!this.blocked)this.g.action?.act()}
 }
 pause(){
 if(this.g.done||this.g.dialog)return
 this.paused=!this.paused;this.unstick();this.menu()
 }
 key(code:string){
 if(code==='Escape'||code==='KeyP'||code==='Tab'){
 if(this.g.dialog)this.g.cancel()
 else this.pause()
 return true}
 if(!this.blocked)return false
 if(code==='ArrowUp'||code==='KeyW')this.select(-1)
 if(code==='ArrowDown'||code==='KeyS')this.select(1)
 if(['Enter','Space','KeyE'].includes(code))this.activate(this.selected)
 if(/^Digit[1-9]$/.test(code))this.activate(Number(code.at(-1))-1)
 if(this.g.done&&code==='KeyR')this.activate(1)
 return true
 }
 select(d:number){
 const n=document.querySelectorAll('#curtain .pick').length
 if(n){this.selected=(this.selected+n+d)%n;this.highlight()}
 }
 highlight(){document.querySelectorAll('#curtain .pick').forEach((el,i)=>el.classList.toggle('active',this.selected===i))}
 activate(i:number){
 this.unstick()
 if(this.paused){
 if(i===0)this.pause()
 else if(i===1){this.paused=false;this.g.finish(false);this.menu()}
 }else if(this.g.done){
 if(i>1)return
 this.g.home()
 if(i===1)this.g.enter(1,'autumn')
 }else if(this.g.dialog)this.g.choose(i)
 this.menu()
 }
 menu(){
 const g=this.g,box=$('curtain'),p=g.p
 this.lastDialog=g.dialog;this.lastStage=g.stage
 box.hidden=!this.blocked
 $('hud').hidden=this.blocked
 if(!this.blocked){box.innerHTML='';this.changed();return}
 this.unstick();this.selected=0
 let by='',title='',body='',opts:string[][]=[],extra=''
 if(this.paused){
 by='Municipal field notes  /  Spring '+g.book.year
 title='On break'
 body= g.room.index===0?'Board up last year’s houses. Take the well down. One tap per address, even when the Tree grows two of you.': tools[p.item].name+' · '+tools[p.item].effect+' Dodge through a shot to steal its property.'
 extra='<div class="help">'+['WASD|Move','Mouse|Aim and fire','Space|Dodge','E|Use or speak','F|Board or pry','Q|Swap tools','R|Reload','J|Auto-aim and fire'].map(s=>{let [k,v]=s.split('|');return '<span>'+key(k)+' '+v+'</span>'}).join('')+'</div>'
 extra+='<div class="tiny">'+(p.perks.length?p.perks.map(i=>benefits[i].name).join(' • '):this.writable()?'Local saves • '+g.book.wins+' charters signed':'Local saves unavailable')+'</div>'
 opts=[['Resume','']]
 if(g.room.index!==0)opts.push(['End this year','Return to a new spring. This counts as a loss.'])
 }else if(g.done){
 const won=g.stage==='won'
 by='Spring '+g.year.number+'  /  '+g.room.name
 title=won?'Signed in duplicate':'Another spring'
 body=(won?g.ending:g.lastHit+' took your last heart.')+' The next Nell will find your '+tools[g.year.tool].name+' downstairs.'
 extra='<div class="tiny">'+g.stats.settled+' claims settled • '+g.stats.stolen+' shots stolen • '+Math.floor(g.elapsed/3600)+'m '+Math.floor(g.elapsed%3600/60)+'s</div>'
 opts=[['Back to Plum Street','See who came home.'],['Quick descent','R  ·  Straight to last year’s town.']]
 }else if(g.dialog){
 by=g.dialog.by;title=g.dialog.title;body=g.dialog.body
 opts=g.dialog.choices.map(c=>[c.name,c.description])
 }
 const panel=document.createElement('section');panel.className='panel';panel.setAttribute('role','dialog');panel.setAttribute('aria-label',title)
 panel.innerHTML='<div class="tiny">'+by+'</div><h1>'+title+'</h1><p>'+body+'</p>'+extra
 for(let [i,[s,t]]of opts.entries()){
 const btn=document.createElement('button');btn.className='button pick'
 btn.innerHTML='<b>0'+(i+1)+'</b><span>'+s+(t?'<small>'+t+'</small>':'')+'</span><em>›</em>'
 btn.onclick=()=>this.activate(i);btn.onpointerenter=()=>{this.selected=i;this.highlight()}
 panel.append(btn)
 }
 if(this.paused){
 const controls=document.createElement('div');controls.className='toggles'
 for(const [id,label]of [['music','Music'],['sfx','Sound'],['motion','Shake']]as const){
 const btn=document.createElement('button')
 const sync=()=>{btn.className='button '+(this.prefs[id]?'on':'');btn.textContent=label+(this.prefs[id]?' on':' off')}
 btn.onclick=()=>{this.prefs[id]=!this.prefs[id];this.save();sync();btn.blur()};sync();controls.append(btn)}
 panel.append(controls)
 }
 box.replaceChildren(panel);this.highlight();this.changed()
 }
 draw(){
 const g=this.g,p=g.p
 if(this.lastDialog!==g.dialog||this.lastStage!==g.stage)this.menu()
 if(this.blocked)return
 const place=g.room.index?['','Last Year',g.room.place==='mill'?'Millrace':'Cider Walk','Two Years Ago','First Tap'][g.room.index]:'Plum Street'
 html('place','<small>'+(g.room.index?'0'+g.room.index:'Spring '+g.book.year)+'</small>'+place)
 html('hearts',Array.from({length:p.max},(_,i)=>'<i class="heart'+(i<p.hp?'':' empty')+'"></i>').join(''))
 html('charge','<i style="width:'+Math.round(100*(1-p.dashCD/(p.perks.includes(0)?31:39)))+'%"></i>')
 set('pay',String(g.cash))
 if(this.lastTool!==p.item){
 this.lastTool=p.item;const thumb=$('thumb')as HTMLCanvasElement,c=thumb.getContext('2d')!
 const idx=data.index as Record<string,number[]>,[sx,sy]=idx['tool'+p.item+'-2']
 c.clearRect(0,0,28,24);c.drawImage(this.pix.atlas,sx+22,sy+18,26,24,0,0,26,24)
 }
 set('gun',tools[p.item].short)
 html('ammo',Array.from({length:magazine(p)},(_,i)=>'<i class="'+(i<p.load[p.item]?'':'used')+'"></i>').join(''))
 set('stamp',p.stamp?stampName[p.stamp]:'')
 html('board',g.room.index<=1&&(g.wave<2)?key('F')+(g.pinned>0||g.stage==='home'&&g.year.boarded?' Pry door':g.pinUsed?' Pin spent':' Board door'):'')
 const boss=g.enemies.find(e=>e.kind==='hare'||e.r>13)
 html('boss',boss?(boss.kind==='hare'?'Last Year’s Nell':boss.kind==='barnaby'?'Barnaby, Turnip Grocer':'The Rate Collector')+'<div><i style="width:'+Math.ceil(100*boss.hp/boss.max)+'%"></i></div>':'')
 let a=g.action
 html('prompt',a?key('E')+' '+a.label:'')
 if(a){
 let e=$('prompt')
 e.style.left=clamp(a.x*100/512,13,87)+'%'
 e.style.top=clamp((a.y-(a.id==='well'||a.id==='works'?60:48))*100/288,14,78)+'%'
 }
 const quiet=g.stage==='home'
 set('banner',g.bannerT&&!boss?g.banner:'')
 set('toast',g.toastT?g.toast:'')
 let tip=quiet?(g.time<340?key('WASD')+' Move '+key('Mouse')+' Fire '+key('Space')+' Dodge '+key('Q')+' Swap':g.time<560?'Find the matching receipt downstairs.':''):
 g.room.index===1&&g.time<258&&g.book.year<=2?key('Space')+' Cross a shot to steal it':
 g.stage==='clear'&&g.room.index===1?'←  Orchard            Millrace  →':
 g.stage==='tenant'?'Meet the other Nell at the north door':''
 html('tip',g.toastT?'':tip)
 }
}
