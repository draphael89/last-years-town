import type {Game} from './game'
import type {Enemy} from './types'
import type {Year} from './history'
import {dist,vec,aim,pos,type Point} from './math'
import {bag} from './fortune'
import {spawn} from './enemies'
import {bolt} from './shots'
import {tools} from './items'

// The pressure branch trades the Collector's clock for a shared address.
// Each key works in either direction and lies wholly inside a single jink.
// The keyring has five teeth. A short burst leaves the weakened seal as it is.
export const NIGHT_KEYS=5
export const SEALS=3
export const EXPOSURE=230
export const grip=19
export const landing=19
export const nightDoor=vec(56,155)
export const husk=vec(399,137)
export const handles=[
 [vec(222,204),vec(286,204)],
 [vec(129,145),vec(129,209)],
 [vec(381,145),vec(381,209)],
 [vec(175,197),vec(220,152)],
 [vec(293,152),vec(338,197)],
 [vec(151,121),vec(214,121)],
 [vec(301,121),vec(364,121)],
 [vec(211,216),vec(166,171)],
 [vec(299,216),vec(344,171)]
] as const
export type Night={
 other:Year,order:number[],spent:number,bills:number,open:number,pause:number,lock:number,
 hand:Point|null,to:Point|null,rest:number,tap:number,sleep:number,settled:boolean
}
export function doorAt(n:Night){return handles[n.order[Math.min(n.spent,NIGHT_KEYS-1)]]}
export function onGrip(n:Night,p:Point){
 if(n.pause||n.open||n.hand||n.spent>=NIGHT_KEYS)return -1
 return doorAt(n).findIndex(k=>dist(k,p)<=grip)
}
export const directions=(n:Night)=>n.open?'Shoot while the wings are open':n.pause?'':n.hand?'Reach the far key':'Dodge from either key to the other'
export function invite(g:Game){
 const year=g.partner?.number
 if(!year)return
 g.show({id:'summer',by:'Root staircase  /  Key from Spring '+year,title:'Seventeen summers',
 body:'“Ida slept under the roots for seventeen years. They’ve charged her for seventeen kitchens. I kept your key. I can turn the other lock.”',
 choices:[
 {name:'Take the root stairs together',description:'Dodge between the keys, then shoot. One seal per opening. Five keys to break three seals.',action:()=>g.enter(4,'summer')},
 {name:'Stay on the street',description:'The well still leads to the Rate Collector.',action:()=>{}}
 ],cancel:true})
}
export function beginSummer(g:Game){
 if(!g.partner)throw Error('The second key needs a tenant')
 g.stage='boss';g.blocks=[]
 const order=[0,...bag(handles.length-1,g.room.seed^0x19ada31b).map(i=>i+1).slice(0,NIGHT_KEYS-1)]
 g.night={other:g.partner,order,spent:0,bills:0,open:0,pause:0,lock:0,hand:null,to:null,rest:0,tap:0,sleep:0,settled:false}
 const e=spawn(g,'cicada',vec(256,109),0,18)
 e.dir=-1
 g.announce('Seventeenth Summer',85)
 g.say('Five keys · break three seals',110)
 g.record('duet',g.partner.number)
}
function help(g:Game,n:Night,e:Enemy){
 if(!n.hand)return
 // A small, capped answer in the old tool's own shape. A long shot from
 // the far handle is allowed to miss. The partner cannot beat a seal alone.
 const tool=n.other.tool
 const a=aim(n.hand,e)
 const fan=tool===3?5:tool===6?3:1
 const tone=tools[tool]
 g.fx('fire',n.hand,a,String(tool),0)
 for(let k=0;k<fan;k++){
 const s=bolt(g,n.hand,a+(k-(fan-1)/2)*.089,Math.max(5,tone.speed),'nell',null,24/fan)
 s.tool=tool;s.chain=true;s.partner=true
 if(tool===6){s.bee=true;s.homing=.123}
 if(tool===1)s.echo=true
 }
}
export function unseal(g:Game,n:Night,e:Enemy){
 n.open=EXPOSURE
 n.spent++
 n.tap=12;n.rest=0;n.to=null
 // Never erase a telegraph a player has committed to crossing.
 if(!e.wind)e.cd=Math.min(17,e.cd)
 g.fx('snap',g.p);g.fx('bank',e)
 g.record('turn keys',n.spent)
 g.say('Wings open · fire together',69)
}
function close(g:Game,n:Night,e:Enemy,broken:boolean){
 n.open=0;n.hand=null;n.to=null;n.pause=36;n.tap=0;n.lock=0
 if(broken){
 n.bills++;n.pause=138
 g.record('break seal',n.bills);g.fx('stomp',e,0,'seal')
 if(n.bills<SEALS)g.cancelVolley(e,'break')
 g.freeze=Math.max(g.freeze,3)
 if(n.bills===SEALS){n.settled=true;return}
 if(!e.wind){e.cd=8;e.stun=5}
 }
 // Excess damage never crosses into the next seal. End a lost case
 // when the remaining keys cannot possibly cover the unpaid bills.
 if(SEALS-n.bills>NIGHT_KEYS-n.spent){
 n.sleep=35;g.shots.forEach(s=>s.life=0)
 e.wind=0;e.attack=null;e.stun=60
 g.say(n.spent===NIGHT_KEYS?'The fifth key snaps':'More seals than keys',35)
 }else g.say(broken?'Seal broken · '+(NIGHT_KEYS-n.spent)+' keys left':'The crack stays · '+(NIGHT_KEYS-n.spent)+' keys left',68)
}
// Damage goes through the same hit path as the other rooms, including
// ricochets, saved tools, echoes, wasps and explosions. No hit can skip a seal.
export function openDamage(g:Game,e:Enemy,amount:number){
 const n=g.night
 if(!n||!n.open){
 if(n&&!n.lock){n.lock=19;g.fx('crack',e,0,'stone')}
 return 0
 }
 const floor=e.max*(SEALS-n.bills-1)/SEALS
 const remaining=e.hp-floor
 if(amount+1e-6<remaining)return amount
 close(g,n,e,true)
 return remaining
}
export function summerStep(g:Game,before:Point){
 const n=g.night,p=g.p
 if(!n||g.stage!=='boss')return
 const e=g.enemies.find(e=>e.kind==='cicada')
 if(!e||n.settled)return
 if(n.lock)n.lock--
 if(n.sleep){
 if(!--n.sleep){g.lastHit='summer';g.finish(false)}
 return
 }
 if(n.open){
 if(n.tap&&!--n.tap)help(g,n,e)
 if(!--n.open)close(g,n,e,false)
 return
 }
 if(n.pause){n.pause--;return}
 const pair=doorAt(n)
 if(p.dash===24){
 const from=onGrip(n,before)
 if(from!==-1){
 n.hand=pos(pair[from]);n.to=pos(pair[1-from]);n.rest=28
 g.fx('nail',n.hand)
 }else if(pair.some(v=>dist(v,p)<78))g.say('Start on one key. Dodge onto the other.',74)
 }
 if(n.hand&&n.to){
 if(dist(n.to,p)<=landing)unseal(g,n,e)
 else if(--n.rest<=0){
 n.hand=n.to=null
 g.say('Try again · you kept the key',72)
 }
 }
}
export function verdict17(g:Game){
 g.show({id:'duet',by:'Reading no. 17  /  Signed by both Nells',title:'One cup of water',
 body:'Ida studies the water meter. “That one cup there. That was the last thing I drank before I fell asleep.” Nell puts all seventeen bills side by side. The same little scratch on every glass.',
 choices:[{name:'File one reading',description:'Both taps stay open. Give Ida a place upstairs.',action:()=>{
 g.book.ward='share'
 g.book.ida??=g.year.number
 g.ending='At six, two kettles boil. Someone on the landing asks for a third cup.'
 g.finish(true)
 }}]})
}

