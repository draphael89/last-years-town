import Phaser from 'phaser'
import './style.css'
import './trim.css'
import './letter.css'
import './parcel.css'
import {Game} from './game/game'
import {STEP,WIDTH,HEIGHT} from './game/math'
import {storage} from './game/history'
import {World} from './view/world'
import {Pixel,assets} from './view/pixel'
import {Input} from './ui/input'
import {Hud} from './ui/hud'
import {Score} from './audio/score'
import {Title} from './ui/title'
import {idle} from './game/types'

async function boot(){
 const [atlas,places]=await assets()
 const user=storage(import.meta.env.DEV&&new URLSearchParams(location.search).has('lab')?82453:undefined),g=new Game(user.book,user.save),score=new Score(user.prefs)
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)user.prefs.motion=false
 class Street extends Phaser.Scene{
 world!:World
 title!:Title
 hud!:Hud
 inputMap!:Input
 elapsed=0
 worldTime=0
 steps=0
 manual=false
 frameId=0
 lastInputs:number[]=[]
 create(){
 const surface=this.textures.createCanvas('street',WIDTH,HEIGHT)!
 surface.setFilter(Phaser.Textures.FilterMode.NEAREST)
 this.add.image(0,0,'street').setOrigin(0)
 const pix=new Pixel(surface.context,atlas,places)
 const view=this.world=new World(pix,user.prefs)
 const hud=this.hud=new Hud(g,pix,user.prefs,user.settings,user.works)
 const title=this.title=new Title(pix,g,hud,user.prefs,user.settings,()=>{if(navigator.userActivation?.hasBeenActive!==false)score.unlock();input.clear();g.fx('paper',g.p)})
 const input=this.inputMap=new Input(this.game.canvas,k=>title.open?title.key(k):hud.key(k),()=>score.unlock())
 this.game.canvas.addEventListener('pointerdown',()=>{if(title.open&&!title.notes)title.go()})
 document.getElementById('hud')!.hidden=true
 hud.unstick=()=>input.clear()
 hud.changed=()=>{if(!user.prefs.sfx&&!user.prefs.music)score.ctx?.suspend();else if(score.ctx)score.unlock()}
 const blur=()=>{input.clear();if(!hud.blocked&&g.room.index!==0)hud.pause();void score.ctx?.suspend()}
 window.addEventListener('blur',blur)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)blur()})
 window.addEventListener('pointerdown',()=>score.unlock(),{passive:true})
 document.getElementById('loading')!.hidden=true
 if(import.meta.env.DEV&&new URLSearchParams(location.search).has('lab')){
 g.track=true
 if(!new URLSearchParams(location.search).has('intro'))title.go()
 Object.assign(window,{lab:{g,view,hud,input,score,scene:this,idle,step:(n=1,pad={})=>{
 this.manual=true
 for(let i=0;i<n;i++)this.simulate({...idle(),...pad},true)
 this.draw()
 }}})
 }
 }
 simulate(input:ReturnType<typeof idle>,force=false){
 const {world,hud}=this
 if(hud.blocked&&!force&&!g.outro&&!g.reveal)return
 if(world.entered!==g.entered){world.fx.clear();world.entered=g.entered}
 this.worldTime++;world.fx.step()
 g.step(input)
 if(user.prefs.motion&&g.p.dash&&!g.freeze&&!g.dialog&&!g.lesson?.paused&&!g.lesson?.result)world.fx.strokes.trace(g.p)
 this.flush();this.steps++
 }
 flush(){
 for(const f of g.fxQueue){score.event(f);this.world.fx.trigger(f,!user.prefs.motion,g)}
 g.fxQueue.length=0
 }
 draw(){
 const {world,hud,inputMap:input}=this
 this.flush()
 world.draw(g,this.worldTime,input.cursor,input.pointer)
 hud.draw();score.update(g,hud.paused||!!g.dialog)
 this.frameId++
 }
 update(_:number,delta:number){
 if(!this.world||this.manual)return
 if(this.title.open){
 this.inputMap.poll(g)
 if(!this.title.open)return
 this.title.time+=delta/STEP;this.title.draw();score.update(g,this.title.notes)
 return
 }
 this.elapsed+=Math.min(85,delta)
 while(this.elapsed+1e-5>=STEP){
 this.elapsed-=STEP
 const pad=this.inputMap.poll(g)
 this.simulate(pad)
 }
 this.draw()
 }
 }
 new Phaser.Game({type:Phaser.CANVAS,width:WIDTH,height:HEIGHT,parent:'play',
 backgroundColor:'#151321',scene:Street,render:{pixelArt:true,roundPixels:true,antialias:false},
 input:{mouse:false,touch:false,keyboard:false,gamepad:false},banner:false,audio:{noAudio:true},
 fps:{target:60,smoothStep:false},scale:{mode:Phaser.Scale.NONE,autoCenter:Phaser.Scale.NO_CENTER}})
}
boot().catch(e=>{console.error(e);document.getElementById('loading')!.textContent='The town could not load. Refresh to retry.'})
