import {chalk} from '../game/lesson'
import {idle,type Pad} from '../game/types'
import {vec,plus,along,clamp,nearest,type Point} from '../game/math'
import type {Game} from '../game/game'
export const padActive=()=>document.documentElement.dataset.control==='pad'
function method(control:string){
 const root=document.documentElement
 if(root.dataset.control!==control)root.dataset.control=control
}
// Keep the direction of a shallow diagonal. A per-axis dead zone snaps it
// to horizontal or vertical just when the player is lining up a narrow gap.
export function stick(x=0,y=0,dead=.17){
 const r=Math.hypot(x,y)
 if(r<=dead)return vec()
 const n=Math.min(1,(r-dead)/(1-dead))/r
 return vec(x*n,y*n)
}
export class Input{
 held=new Set<string>()
 pressed=new Set<string>()
 cursor:Point|null=null
 down=false
 pointer=false
 touch=false
 stickFire=false
 touchAim:Point|null=null
 touchMove:Point|null=null
 resetSticks:(()=>void)[]=[]
 left=vec()
 right=vec()
 active=true
 pressedPad=new Set<number>()
 constructor(public canvas:HTMLCanvasElement,public callback:(key:string)=>boolean,public audio:()=>void){
 const locate=(e:PointerEvent)=>{
 const r=canvas.getBoundingClientRect()
 return vec((e.clientX-r.left)*512/r.width,(e.clientY-r.top)*288/r.height)
 }
 window.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey)return
 if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyF','KeyE','Tab','Enter'].includes(e.code)&&!(e.target instanceof HTMLButtonElement&&['Enter','Space','Tab'].includes(e.code)))e.preventDefault()
 if(e.repeat)return
 method('keys')
 this.audio()
 if(this.callback(e.code)){e.preventDefault();return}
 this.held.add(e.code);this.pressed.add(e.code)
 })
 window.addEventListener('pointerdown',e=>method(e.pointerType==='touch'?'touch':'keys'),{capture:true,passive:true})
 window.addEventListener('keyup',e=>this.held.delete(e.code))
 canvas.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;this.cursor=locate(e);this.pointer=true})
 canvas.addEventListener('pointerleave',()=>{if(!this.down)this.pointer=false})
 canvas.addEventListener('pointerdown',e=>{
 this.audio()
 if(e.pointerType==='touch'){this.touch=true;this.pointer=false;return}
 this.cursor=locate(e);this.pointer=true
 if(e.button===0){this.down=true;this.pressed.add('Fire')}
 if(e.button===2)this.pressed.add('Space')
 if(e.button===1){e.preventDefault();this.pressed.add('KeyQ')}
 })
 window.addEventListener('pointerup',e=>{if(e.pointerType!=='touch'&&!e.button)this.down=false})
 window.addEventListener('pointercancel',e=>{if(e.pointerType!=='touch')this.down=false})
 canvas.addEventListener('contextmenu',e=>e.preventDefault())
 let wheel=-Infinity
 canvas.addEventListener('wheel',e=>{
 if(e.ctrlKey||!e.deltaY)return
 e.preventDefault()
 // A trackpad sends many wheel events, including its momentum tail.
 if(e.timeStamp-wheel>126)this.pressed.add('KeyQ')
 wheel=e.timeStamp
 },{passive:false})
 for(const el of document.querySelectorAll<HTMLElement>('[data-stick]')){
 let id=-1
 const right=el.dataset.stick==='aim',dot=el.firstElementChild as HTMLElement
 function reset(){dot.style.transform='';id=-1}
 this.resetSticks.push(reset)
 const drag=(e:PointerEvent)=>{
 if(e.pointerId!==id)return
 const r=el.getBoundingClientRect(),d=r.width*.34,x=(e.clientX-r.left-r.width/2)/d,y=(e.clientY-r.top-r.height/2)/d
 const len=Math.max(1,Math.hypot(x,y)),v=vec(x/len,y/len)
 if(right){this.right=v;this.touchAim=v}
 else {this.left=v;this.touchMove=v}
 dot.style.transform='translate('+v.x*d+'px,'+v.y*d+'px)'
 }
 el.onpointerdown=e=>{
 if(id!==-1)return
 this.touch=true;this.pointer=false
 if(right){this.stickFire=true;this.pressed.add('Fire')}
 this.audio();id=e.pointerId;el.setPointerCapture(id);drag(e)
 }
 el.onpointermove=drag
 el.onlostpointercapture=e=>{if(id===e.pointerId){reset();if(right){this.right=vec();this.stickFire=false}else this.left=vec()}}
 el.onpointercancel=e=>{
 if(e.pointerId!==id)return
 if(right){this.touchAim=null;this.pressed.delete('Fire')}else this.touchMove=null
 }
 }
 for(const el of document.querySelectorAll<HTMLElement>('[data-pad]')){
 el.onpointerdown=e=>{
 e.preventDefault();this.audio()
 if(el.dataset.safeAfter&&performance.now()<Number(el.dataset.safeAfter))return
 this.pressed.add(el.dataset.input||el.dataset.pad!)
 }
 }
 }
 clear(){this.held.clear();this.pressed.clear();this.down=false;this.stickFire=false;this.left=vec();this.right=vec();this.touchMove=null;this.touchAim=null;for(const reset of this.resetSticks)reset()}
 controller(){
 try{return navigator.getGamepads?.().find(p=>p?.connected)}catch{return null}
 }
 poll(g:Game):Pad{
 const out=idle(),press=(s:string)=>this.pressed.has(s),has=(s:string)=>+(this.held.has(s)||press(s))
 // A touch can begin and end between samples. Consume the last deliberate
 // vector once, even if the browser already released pointer capture.
 const left=this.touchMove||this.left,right=this.touchAim||this.right
 this.touchMove=this.touchAim=null
 let x=has('KeyD')-has('KeyA')+left.x,y=has('KeyS')-has('KeyW')+left.y
 let rx=has('ArrowRight')-has('ArrowLeft')+right.x,ry=has('ArrowDown')-has('ArrowUp')+right.y
 const pad=this.controller()
 if(pad){
 const move=stick(pad.axes[0],pad.axes[1]),look=stick(pad.axes[2],pad.axes[3],.15)
 const mx=move.x,my=move.y,ax=look.x,ay=look.y
 if(mx||my||ax||ay||pad.buttons.some(b=>b.pressed)){method('pad');this.pointer=false}
 x+=mx+Number(!!pad.buttons[15]?.pressed)-Number(!!pad.buttons[14]?.pressed)
 y+=my+Number(!!pad.buttons[13]?.pressed)-Number(!!pad.buttons[12]?.pressed)
 rx+=ax;ry+=ay
 for(let [k,b] of [[0,'Space'],[1,'KeyF'],[2,'KeyE'],[3,'KeyQ'],[4,'KeyR'],[5,'Space'],[8,'KeyI'],[9,'Escape'],[12,'ArrowUp'],[13,'ArrowDown'],[14,'ArrowLeft'],[15,'ArrowRight']] as const){
 if(pad.buttons[k]?.pressed||k===12&&my<-.62||k===13&&my>.62){if(!this.pressedPad.has(k)){this.pressedPad.add(k);if(!this.callback(b)&&k<12)this.pressed.add(b)}}
 else this.pressedPad.delete(k)
 }
 }
 let twin=Math.hypot(rx,ry)>(padActive()?.09:.2)
 if(twin)this.pointer=false
 const cursor=g.lesson&&this.cursor?vec((this.cursor.x-chalk.x)/chalk.scale,(this.cursor.y-chalk.y)/chalk.scale):this.cursor
 out.aim=twin?plus(g.p,vec(rx*115,ry*115)):this.pointer?cursor:null
 out.shoot=twin||this.stickFire||this.down||press('Fire')||!!has('KeyJ')||!!pad?.buttons[7]?.pressed
 if(has('KeyJ')||pad?.buttons[7]?.pressed&&!twin)out.aim=null
 out.x=x;out.y=y;out.dodge=press('Space')||press('ShiftLeft')||press('KeyK')
 out.use=press('KeyE')||press('Enter');out.reload=press('KeyR')
 out.pin=press('KeyF');out.swap=press('KeyQ')
 this.pressed.clear()
 return out
 }
}
