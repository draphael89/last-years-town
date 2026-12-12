import {startLesson,endLesson,lessonReady,practiceCue} from '../game/lesson'
import {directions,onGrip} from '../game/summer'
import {forecast,pairFor} from '../game/tandem'
import {pressure} from '../game/practice'
import {padActive} from './input'
import {pinAction} from '../game/carpentry'
import {notch,windowFor} from '../game/player'
import {showPocket} from './pocket'
import {drawLetter,unpack} from './letter'
import {keepsakes,seasonNames,season,routes} from '../game/fortune'
import {Trim} from './trim'
import {shells} from '../game/market'
import type {Game} from '../game/game'
import {tools,stampName,benefits} from '../game/items'
import {magazine} from '../game/player'
import {clamp} from '../game/math'
import type {Prefs} from '../game/history'
import type {Dialog} from '../game/types'
import {Pixel} from '../view/pixel'
import data from '../assets/index.json'
const touch=()=>matchMedia('(pointer:coarse)').matches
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
const binding:Record<string,string>={J:'RT',E:'X',F:'B',Q:'Y',I:'View',R:'LB',Space:'A',WASD:'Left stick',Mouse:'Right stick'}
const key=(s:string)=>'<kbd>'+(padActive()?binding[s]||s:s)+'</kbd>'
export class Hud{
 paused=false
 bag=false
 pauseBeforeBag=false
 selectionBeforeBag=0
 touchWidth=0
 controlAreas=new Map<HTMLElement,{x:number,y:number,r:number}>()
 selected=0
 trim:Trim
 lastDialog:Dialog|null|undefined=undefined
 lastStage=''
 changed=()=>{}
 unstick=()=>{}
 get blocked(){return this.paused||!!this.g.dialog||this.g.done}
 constructor(public g:Game,public pix:Pixel,public prefs:Prefs,public save:()=>void,public writable:()=>boolean){
 this.trim=new Trim(pix,prefs)
 $('duckLesson').onclick=()=>{
 if(lessonReady(g)){this.unstick();startLesson(g)}
 }
 $('satchel').onclick=()=>this.toggleBag()
 $('pause').onclick=()=>this.pause()
 $('prompt').onclick=()=>{if(!this.blocked)this.g.action?.act()}
 }
 toggleBag(){
 if(this.g.done||this.g.dialog?.id==='notes')return
 if(!this.bag){this.pauseBeforeBag=this.paused;this.selectionBeforeBag=this.selected}
 this.bag=!this.bag
 this.paused=this.bag||this.pauseBeforeBag
 this.unstick()
 this.menu()
 if(!this.bag&&this.blocked){this.selected=this.selectionBeforeBag;this.highlight()}
 }
 pause(){
 if(this.bag){this.toggleBag();return}
 if(this.g.done||this.g.dialog)return
 this.paused=!this.paused;this.unstick();this.menu()
 }
 key(code:string){
 if(!this.blocked&&this.g.lesson){
 if(['Escape','KeyE','Enter','KeyH','Tab','KeyP'].includes(code)){endLesson(this.g);this.unstick();return true}
 return ['KeyI','KeyF','KeyR','KeyQ'].includes(code)
 }
 if(!this.blocked&&this.g.stage==='home'&&code==='KeyH'){this.unstick();startLesson(this.g);return true}
 if(this.g.reveal){
 if(['Enter','KeyE','Space','Escape'].includes(code)){this.g.reveal=0;this.menu()}
 return true
 }
 if(padActive()&&this.blocked&&code==='KeyF')code='Escape'
 if(this.g.done&&this.g.outro){
 if(['Escape','Space','Enter','KeyE','KeyR','Digit1','Digit2'].includes(code)){
 // A last reload can arrive just after the tap runs out. Reveal
 // the receipt on that press. A fresh R opts in to a fast restart.
 this.g.outro=0;this.menu()
 }
 return true
 }
 if(code==='KeyI'){this.toggleBag();return true}
 if(this.bag){
 if(['Escape','KeyP','Tab','Enter','Space','KeyE','Digit1'].includes(code))this.toggleBag()
 if(['ArrowLeft','KeyA','ArrowRight','KeyD'].includes(code)){
 const button=code==='ArrowLeft'||code==='KeyA'?'.prevPage':'.nextPage'
 document.querySelector<HTMLButtonElement>('#curtain '+button)?.click()
 }
 return true
 }
 if(code==='Escape'||code==='KeyP'||code==='Tab'){
 if(this.g.dialog)this.g.cancel()
 else this.pause()
 return true}
 if(!this.blocked)return false
 if(this.paused&&code==='ArrowLeft')this.select(-1)
 if(this.paused&&code==='ArrowRight')this.select(1)
 if(code==='ArrowUp'||code==='KeyW')this.select(-1)
 if(code==='ArrowDown'||code==='KeyS')this.select(1)
 if(['Enter','Space','KeyE'].includes(code))this.activate(this.selected)
 if(/^Digit[1-9]$/.test(code))this.activate(Number(code.at(-1))-1)
 if(this.g.done&&code==='KeyR')this.activate(1)
 return true
 }
 select(d:number){
 const n=document.querySelectorAll('#curtain .pick,#curtain .toggles button').length
 if(n){this.selected=(this.selected+n+d)%n;this.highlight()}
 }
 highlight(){
 document.querySelectorAll('#curtain .pick,#curtain .toggles button').forEach((el,i)=>el.classList.toggle('active',this.selected===i))
 const panel=document.querySelector<HTMLElement>('#curtain [data-type=cache]')
 if(panel)unpack(panel,this.pix,this.g,this.selected)
 }
 activate(i:number){
 const total=document.querySelectorAll('#curtain .pick').length
 if(i<0)return
 if(i>=total){
 if(this.paused)document.querySelectorAll<HTMLButtonElement>('#curtain .toggles button')[i-total]?.click()
 return
 }
 this.unstick()
 if(this.paused){
 if(i===0)this.pause()
 else if(i===1){this.paused=false;this.g.lastHit='';this.g.finish(false);this.menu()}
 }else if(this.g.done){
 if(i>1)return
 this.g.home()
 if(i===1)this.g.enter(1,'autumn')
 }else if(this.g.dialog)this.g.choose(i)
 this.menu()
 }
 menu(){
 const g=this.g,box=$('curtain'),p=g.p
 if(g.reveal&&!this.prefs.motion)g.reveal=0
 if(g.reveal){
 this.lastStage='sealing';this.lastDialog=g.dialog;this.unstick()
 box.hidden=true;$('hud').hidden=true;box.replaceChildren();return
 }
 if(g.done&&g.outro>0&&!this.prefs.motion)g.outro=0
 if(g.done&&g.outro>0){
 this.lastStage='outro';this.lastDialog=null;this.unstick()
 box.hidden=true;$('hud').hidden=true;box.replaceChildren();return
 }
 this.lastDialog=g.dialog;this.lastStage=g.stage
 box.hidden=!this.blocked
 $('hud').hidden=this.blocked
 if(!this.blocked){box.innerHTML='';this.changed();return}
 this.unstick();this.selected=0
 if(this.bag){box.replaceChildren(showPocket(g,this.pix,this.prefs,()=>this.toggleBag()));this.changed();return}
 let by='',title='',body='',opts:string[][]=[],extra=''
 if(this.paused){
 by='Municipal field notes  /  Spring '+g.book.year
 title='On break'
 body= g.room.index===0?'Board up last year’s houses. Take the well down. One tap per address, even when the Tree grows two of you.': tools[p.item].name+' · '+tools[p.item].effect+' Dodge through a shot to steal its property.'
 extra='<div class="help">'+(touch()?['Left|Run','Right|Hold to fire','Dodge|Tap again to turn','Use|Talk or enter','Pin|Board or pry','Swap|Change tool','Load|Tap on gold','Portrait|Open satchel']:padActive()?['Left stick|Move','Right stick|Aim and fire','A|Dodge · again to turn','X|Use or speak','B|Board or pry','Y|Swap tools','LB|Reload · hit gold for power','RT|Auto-aim and fire']:['WASD|Move','Mouse|Aim and fire','Space|Dodge · again to turn','E|Use or speak','F|Board or pry','Q|Swap tools','R|Reload · hit gold for power','J|Auto-aim and fire']).map(s=>{let [k,v]=s.split('|');return '<span>'+key(k)+' '+v+'</span>'}).join('')+'</div>'
 extra+='<div class="tiny">'+(p.perks.length?p.perks.map(i=>benefits[i].name).join(' • '):g.shell>=0?shells[g.shell].name+' · '+shells[g.shell].detail:this.writable()?'Local saves • '+g.book.wins+' charters signed':'Local saves unavailable')+'</div>'
 opts=[['Resume','']]
 if(g.room.index!==0)opts.push(['End this year','Return to a new spring. This counts as a loss.'])
 }else if(g.done){
 const won=g.stage==='won'
 by='Spring '+g.year.number+'  /  '+g.room.name
 title=won?'Signed in duplicate':'Another spring'
 const race=g.year.race
 const dry=g.lastHit==='dry'
 const action=touch()?'Load':padActive()?'LB':'R'
 const spare=p.pocket.find(i=>i!==p.item&&pairFor(g,i))
 const hint=spare!==undefined&&!pairFor(g)?'Your spare had '+pairFor(g,spare)!.name+'. Try '+tools[spare].name+' with it.':''
 const advice=!race?.snaps?'Tap '+action+' on gold for a faster reload and a stronger shot.':hint|| (race.refills<3?'Each of your first three shot crossings buys a second.':'Match a tool to your keepsakes. Check both routes for a better delivery.')
 body=(won?g.ending:g.lastHit==='summer'?'Too few keys left. Each opening breaks one seal at most. Reload before you cross.':dry?'The tank ran dry. The Collector had '+(race?.remaining??0)+'% left. '+advice:g.lastHit?g.lastHit+' took your last heart.':'You handed in your keys.')+' The next Nell will find your '+tools[g.year.tool].name+' downstairs.'
 const receipt=g.night?g.night.bills+'/3 seals  •  '+g.night.spent+'/5 keys used  •  '+p.hp+' hearts':race?(race.reloads?race.snaps+'/'+race.reloads+' gold reloads':'No reloads due')+'  •  '+race.refills+'/3 refills  •  '+p.hp+' hearts':g.stats.settled+' claims  •  '+g.stats.stolen+' steals  •  '+g.stats.snaps+' gold reloads'
 extra='<div class="tiny">'+receipt+'  •  '+Math.floor(g.elapsed/3600)+'m '+Math.floor(g.elapsed%3600/60)+'s</div>'
 opts=[['Back to Plum Street','See who came home.'],['Quick descent',(touch()||padActive()?'':'R  ·  ')+'Straight to last year’s town.']]
 }else if(g.dialog){
 by=g.dialog.by;title=g.dialog.title;body=g.dialog.body
 opts=g.dialog.choices.map(c=>{
 const link=forecast(g,c.icon)
 return link?[c.name+' · '+link.name,link.offer||c.description+' '+link.rule]:[c.name,c.description]
 })
 }
 const panel=document.createElement('section');panel.className='panel';panel.setAttribute('role','dialog');panel.setAttribute('aria-label',title)
 panel.innerHTML='<div class="tiny">'+by+'</div><h1>'+title+'</h1><p>'+body+'</p>'+extra
 for(let [i,[s,t]]of opts.entries()){
 const btn=document.createElement('button');btn.className='button pick'
 const match=forecast(g,g.dialog?.choices[i]?.icon)
 if(match)btn.dataset.link=match.name
 btn.innerHTML='<b>'+(i+1)+'</b><span>'+s+(t?'<small>'+t+'</small>':'')+'</span>'
 btn.onclick=()=>this.activate(i);btn.onpointermove=()=>{if(this.selected!==i){this.selected=i;this.highlight()}}
 panel.append(btn)
 }
 if(this.paused){
 const controls=document.createElement('div');controls.className='toggles'
 for(const [id,label]of [['music','Music'],['sfx','Sound'],['motion','Shake']]as const){
 const btn=document.createElement('button')
 const sync=()=>{btn.className='button '+(this.prefs[id]?'on':'');btn.textContent=label+(this.prefs[id]?' on':' off')}
 btn.onclick=()=>{this.prefs[id]=!this.prefs[id];this.save();sync();btn.blur()};sync();controls.append(btn)}
 const pocket=document.createElement('button');pocket.className='button bagLink';pocket.textContent=touch()?'Satchel':padActive()?'Satchel  [View]':'Satchel  [I]';pocket.onclick=()=>this.toggleBag();controls.prepend(pocket)
 panel.append(controls)
 }
 drawLetter(panel,this.pix,this.g,this.paused,this.prefs)
 if(['cache','market','tool','twins','post','inherit'].includes(g.dialog?.id||'')){
 const bag=document.createElement('button');bag.className='button compare';bag.textContent=touch()?'Compare':padActive()?'Compare  [View]':'Compare  [I]';bag.onclick=()=>this.toggleBag();panel.append(bag)
 }
 box.replaceChildren(panel);this.highlight();this.changed()
 }
 dimNearThreats(){
 // Keep the hit targets fixed. Thin only the paint over live play.
 const g=this.g
 const mobile=$('mobile')
 if(this.touchWidth!==window.innerWidth+window.innerHeight*10000){
 this.touchWidth=window.innerWidth+window.innerHeight*10000
 this.controlAreas.clear()
 }
 for(const control of mobile.children as HTMLCollectionOf<HTMLElement>){
 if(control.hidden)continue
 let area=this.controlAreas.get(control)
 if(!area){
 const bounds=mobile.getBoundingClientRect(),rect=control.getBoundingClientRect()
 if(!bounds.width||!rect.width)continue
 const x=(rect.x-bounds.x+rect.width/2)*512/bounds.width,y=(rect.y-bounds.y+rect.height/2)*288/bounds.height
 area={x,y,r:rect.width/bounds.width*256+8}
 this.controlAreas.set(control,area)
 }
 const {x,y,r}=area
 const near=(p:{x:number,y:number})=>Math.hypot(p.x-x,p.y-y)<r
 const dim=near(g.p)||g.enemies.some(e=>!e.meter&&near(e))||g.shots.some(s=>s.owner!=='nell'&&near(s))
 control.classList.toggle('transparent',dim)
 }
 }
 coach(){
 const g=this.g,l=g.lesson!
 const mode=practiceCue(g)
 const pad=padActive()
 const tap=touch()?'Dodge':pad?'A':'Space'
 const move=touch()||pad?'Hold right':'Hold D'
 const turn=touch()||pad?'Hold up':'Hold W'
 const live=l.live
 const done=l.result==='sent'
 const title=done?(live?'Delivered!':'Good catch'):l.result==='caught'?'Stolen. Now add a turn.':l.result==='miss'?'Another try':l.paused?'Caught!  /  Time stopped':live?'2 of 2  /  Full speed':'1 of 2  /  The catch'
 const note=done?(live?'One dodge. One reply. The stamp stays yours.':'Next, do both at full speed.'):
 l.result==='miss'?'Dodge right when the shot reaches the corner.':l.result==='caught'?'Turn sooner. You can turn before the catch.':
 l.paused?turn+' and tap '+tap+' again to turn.':
 mode==='wait'?'Wait for the shot to reach the turn.':
 mode==='turn'?turn+' and tap '+tap+' again.':
 live?'Dodge right, then dodge up in midair!':move+' and tap '+tap+' to catch the shot.'
 set('banner','Return to sender')
 set('boss',title)
 set('toast',note)
 html('prompt',touch()?'Leave':key('E')+' Leave')
 const el=$('prompt')
 el.style.left='80%';el.style.top='20%'
 if(touch()){
 const use=document.querySelector<HTMLElement>('[data-pad=KeyE]')!
 use.textContent='Leave'
 use.dataset.input='KeyE'
 use.dataset.binding='endPractice'
 const act=document.querySelector<HTMLElement>('[data-pad=Space]')!
 act.textContent='Dodge'
 act.dataset.state=mode==='jump'||l.paused?'now':''
 act.classList.remove('transparent')
 }
 }
 draw(){
 const g=this.g,p=g.p
 if(this.lastStage==='outro'&&g.outro||this.lastStage==='sealing'&&g.reveal)return
 if(this.lastDialog!==g.dialog||this.lastStage!==g.stage)this.menu()
 if(this.blocked)return
 $('hud').classList.toggle('coaching',!!g.lesson)
 if(g.lesson){this.coach();return}
 const place=g.night?'No. 17':g.room.place==='post'?'Dead Letters':g.room.index?['','Last Year',g.room.place==='mill'?'Millrace':'Cider Walk','Two Years Ago','First Tap'][g.room.index]:'Plum Street'
 html('place','<small>'+(g.room.index?g.room.old?'Spring '+g.room.old.number:'0'+g.room.index:'Spring '+g.book.year+' · '+seasonNames[season(g)])+'</small>'+place)
 $('place').dataset.format=g.room.index===0?'date':g.room.index===3?'old':g.room.old||g.room.place!=='mill'&&g.room.place!=='summer'?'year':'floor'
 this.trim.draw(g)
 $('vitals').setAttribute('aria-label',p.hp+' of '+p.max+' hearts')
 set('pay',String(g.cash))
 $('satchel').style.width=(16+g.charms.length*3.1)+'cqw'
 const pair=pairFor(g)
 html('gun',tools[p.item].short+(pair?' <span>'+pair.name+'</span>':''))
 $('gun').dataset.lit=String(!!g.flare[p.item])
 $('slot').setAttribute('aria-label',tools[p.item].short+' '+p.load[p.item]+' of '+magazine(p))
 set('stamp',p.stamp?stampName[p.stamp]+(p.fold?' › '+stampName[p.fold.mat].split(' · ')[0]:''):'')
 const alt=p.pocket.find(id=>id!==p.item)
 html('spare',alt===undefined?'':(touch()?'↔':key('Q'))+' '+tools[alt].short+' <b>'+p.load[alt]+'</b>'+(p.swapQueued?' ›':''))
 const ready=alt===undefined?undefined:pairFor(g,alt)
 const spare=$('spare')
 spare.dataset.next=String(p.swapQueued)
 spare.dataset.pair=String(!!ready)
 const title=ready?ready.name+' · '+ready.rule:''
 if(spare.title!==title)spare.title=title
 const pin=pinAction(g)
 html('board',pin==='none'?'':pin==='recover'?key('Space')+' Cross to re-pin':key('F')+' '+({pryDoor:'Pry door',board:'Board door',pull:'Pull pin',brace:'Brace plank'})[pin])
 const reloadKey=touch()?'Load':'R'
 const cue=$('reloadCue'),lesson=!g.stats.snaps&&!!p.reload&&!p.spent
 const pending=p.reload&&!p.spent&&p.reload>=windowFor(p).last
 const result=p.feedback&&p.result==='gold'?'×1.5':p.feedback&&p.result==='late'?'Late':p.feedback&&p.result==='early'?'Early':''
 html('reloadCue',pending?key(reloadKey):result)
 if(pending||result){
 const dx=p.x>458?-41:20,dy=p.reload&&p.y>241?-24:15
 cue.style.left=clamp((p.x+dx)*100/512,1,94)+'%'
 // Keep the threat visible when a projectile would pass behind the key.
 const crowded=g.shots.some(s=>s.owner!=='nell'&&Math.abs(s.x-p.x-dx-8)<18&&Math.abs(s.y-p.y-dy)<12)
 cue.style.opacity=crowded?'.15':'1'
 cue.style.top=((p.y+dy)*100/288)+'%'
 cue.dataset.state=pending?notch(p)?'now':'wait':p.result==='gold'?'gold':'miss'
 }
 const boss=g.enemies.find(e=>!e.meter&&(e.kind==='hare'||e.r>13))
 const training=g.stage==='home'&&g.practice.left>0
 const duck=lessonReady(g)&&!padActive()?g.enemies.find(e=>e.meter):null
 html('duckLesson',duck?(touch()?'':key('H')+' ')+'Practice a return':'')
 if(duck){
 const button=$('duckLesson')
 button.style.left=duck.x/5.12+'%'
 button.style.top=(duck.y-45)/5.12+'cqw'
 }
 html('boss',training?'Collector pace · '+Math.floor(100*pressure(g,g.enemies.find(e=>e.meter)!))+'%':boss?(boss.kind==='cicada'?'Ida, Last to Wake':boss.kind==='hare'?'Nell, Spring '+g.room.old?.number:boss.kind==='heron'?'Hattie, Keeper of Linen':boss.kind==='cuckoo'?'The Unlisted Clerk':boss.kind==='barnaby'?'Barnaby, Turnip Grocer':'The Rate Collector'):'')
 set('water',training?Math.ceil(g.practice.left/60)+'s':boss?.kind==='shrike'?Math.ceil(g.water/60)+'s'+(g.topUp?' +1':''):'')
 $('water').dataset.clock=String(boss?.kind==='shrike'&&!training)
 $('water').dataset.low=String(!training&&g.water<=300)
 $('water').dataset.fill=String(!!g.topUp)
 let a=g.action
 if(touch()){
 this.dimNearThreats()
 const pad=document.querySelector<HTMLElement>('[data-pad=KeyE]')!
 // A late gold tap must never become a descent or a purchase. The
 // in-world prompt is independently tappable throughout practice.
 const practicing=g.stage==='home'&&(training||g.practice.rest>0||p.cd>0)
 const role=a&&!p.reload&&!practicing?'Use':'Load'
 const binding=role==='Load'?'load':a!.id
 if(pad.dataset.binding!==binding){
 if(pad.dataset.binding&&role==='Use')pad.dataset.safeAfter=String(performance.now()+175)
 else delete pad.dataset.safeAfter
 pad.dataset.binding=binding
 }
 pad.dataset.state=notch(p)?'now':''
 if(pad.textContent!==role)pad.textContent=role
 pad.dataset.input=role==='Use'?'KeyE':'KeyR'
 const pinButton=document.querySelector<HTMLElement>('[data-pad=KeyF]')!
 pinButton.hidden=pin==='none'||pin==='recover'
 const title=pin==='pryDoor'?'Pry':pin==='pull'?'Pull':pin==='board'?'Pin':'Brace'
 if(pinButton.textContent!==title)pinButton.textContent=title
 const dodge=document.querySelector<HTMLElement>('[data-pad=Space]')!
 const move=pin==='recover'?'Steal':'Dodge'
 delete dodge.dataset.state
 if(dodge.textContent!==move)dodge.textContent=move
 }
 html('prompt',a&&(touch()||!training||a.id==='well')?(touch()?'':key('E')+' ')+a.label:'')
 if(a){
 let e=$('prompt')
 const edge=a.id==='mill'||a.id==='orchard'?17:14
 e.style.left=clamp(a.x*100/512,edge,100-edge)+'%'
 e.style.top=clamp((a.y-(a.id==='well'||a.id==='works'?60:48))*100/288,14,78)+'%'
 }
 const quiet=g.stage==='home'
 set('banner',g.bannerT&&!boss&&!training?g.banner:'')
 const text=touch()?g.toast.replace('F to board','Pin to board').replace('F to pry','Tap Pry'):padActive()?g.toast.replace('F to ','B to '):g.toast
 const turning=g.night&&g.stage==='boss'&&onGrip(g.night,p)>=0
 const saying=g.toastT&&!turning
 set('toast',saying?text:'')
 const duet=g.night&&g.stage==='boss'?onGrip(g.night,p)>=0?key('Space')+' Dodge toward the other key':directions(g.night):''
 let tip=duet|| (training?'Keep firing · aim for 100% in 7s':quiet?(g.time<340?key('WASD')+' Move '+key('Mouse')+' Fire '+key('Space')+' Dodge '+key('I')+' Bag':g.time<620?key('I')+' '+keepsakes[g.charms[0]].name+' · '+keepsakes[g.charms[0]].brief:g.time<945?key('J')+' Fire at the brass duck to test your tools':g.time<1290?key('Space')+' Steal, turn + tap again to reply':padActive()?'Meet the duck to learn a return':key('H')+' Practice a return'):
 g.room.index===1&&g.time<258&&g.book.year<=2?key('Space')+' Cross a shot to steal it':
 g.stage==='clear'&&g.room.index===1?'←  '+routes(g)[0].name+'   '+key('I')+' Compare   '+routes(g)[1].name+'  →':
 g.stage==='tenant'?g.room.old?.boarded?'Pry the boards off No. 9 · top left':'Meet the other Nell at the north door':g.stage==='clear'&&g.room.index<4?g.room.index===3&&g.partner?'← Root stairs · Well for the Collector':'Spend stamps at the shell queue':'')
 $('tip').classList.toggle('lesson',lesson)
 if(ready&&alt!==undefined&&!pair&&!duet&&((g.stage==='clear'&&g.room.index===3&&!g.partner)||(g.room.index===4&&g.stage==='fight')||training&&g.practice.left<180)){
 tip=(touch()?'Swap':key('Q'))+' '+tools[alt].short+' · '+ready.name
 }
 if(lesson&&!g.toastT&&!duet)tip=key(reloadKey)+' on gold · fast load + ×1.5'
 html('tip',saying?'':tip)
 }
}
