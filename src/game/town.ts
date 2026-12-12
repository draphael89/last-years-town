import {startLesson,endLesson} from './lesson'
import {nightDoor,invite,verdict17,husk} from './summer'
import {doorstep,postComplete} from './post'
import {hasTrees,windfall} from './terrain'
import {formation,count,shouldRing} from './encounters'
import {award,keepsakes,parcel,routes,season,postage,weather} from './fortune'
import {brace,pry,shove,pinAction} from './carpentry'
import {browse,stall} from './market'
import type {Game} from './game'
import {spawn} from './enemies'
import {benefits,tools} from './items'
import {equip,givePerk,magazine} from './player'
import {vec,type Point} from './math'
import {WELL,LEVER,SHED,NOTICE,LEFT,RIGHT,SOUTH} from '../world/geometry'
import type {Action,Option,Kind} from './types'
import type {Resident} from './history'
export const house=vec(100,78),rack=vec(403,91),oldSpot=vec(260,97),neighbor=vec(148,148),chest=vec(256,110)
export const tenants={
 fen:{name:'Fen',job:'Lock tender',line:'Someone’s using my teeth marks as a signature.',tool:2,place:vec(369,162),address:'Pump house',trade:'Reinforced seal. Stolen shots deal double damage.'},
 pip:{name:'Pip',job:'Postmaster',line:'We’ve sorted it. I take odd numbers. I take the other odd numbers.',tool:3,place:vec(91,213),address:'Post office',trade:'The old route has quicker deliveries. Reload faster.'},
 roan:{name:'Roan',job:'Grocer',line:'He sold me my own potatoes. Twice. Good potatoes, mind.',tool:4,place:vec(420,202),address:'Green stall',trade:'Two grocers will pack a bigger strip for the same price.'}
} as const
const option=(name:string,description:string,action=()=>{},icon?:string):Option=>({name,description,action,icon})
const more=()=>option('Back to the street','')
function letter(g:Game,by:string,title:string,body:string){
 g.show({id:'letter',by,title,body,choices:[more()],cancel:true})
}
function register(g:Game){
 const old=g.book.history[0]
 const statement='Each spring the Tree grows a fresh town. One bucket per address. '+weather[season(g)]+
 (g.isHard?' The upstairs charter cuts the last tank by two seconds.':g.book.ward==='share'?' Twin taps are running at No. 9.':' The last tank runs out in seconds. Find a tool to match your keepsakes.')
 if(!old){letter(g,'Department of Water','Annual instructions',statement);return}
 const names=['Plum Street','the first street','the mill and orchard','the rain courts','the First Tap']
 g.show({id:'letter',by:'Department of Water  /  Spring '+g.year.number,title:'Town register',body:statement,cancel:true,
 choices:[...g.book.history.map(y=>option('Read the receipt · Spring '+y.number,tools[y.tool].name+'  /  '+(y.ending==='won'?'Charter signed':y.dry?'Tap closed':'Keys returned'),()=>{
 const detail=y.night?'Ida’s bill. '+y.night.bills+' seals broken with Nell from Spring '+y.night.friend+'.':y.dry?'Dry with '+(y.race?y.race.remaining+'% left. '+y.race.snaps+' gold reloads, '+y.race.refills+' refills.':'an unpaid bill.'):y.ending==='won'?'Charter signed in duplicate.':'Front key recovered at '+names[y.floor]+'.'
 const line=y.boarded?'Boards fixed to No. 9 from inside.':'Tenant requests that the house be left open.'
 const count=y.settled===undefined?'':y.settled+' claims settled. '+(y.stolen||0)+' shots stolen.'
 letter(g,'9 Plum Street  /  Spring '+y.number,'Rent paid by Nell',detail+' '+line+' '+count+' Still downstairs with one '+tools[y.tool].name+'.')
 },'tool'+y.tool)),more()]})
}
function board(g:Game){
 g.year.boarded=!g.year.boarded
 g.fx(g.year.boarded?'nail':'pry',SHED)
 g.say(g.year.boarded?'No. 9 boarded · north shutter linked for 4s':'Shutters open · keep the brass pin')
 g.record('board',+g.year.boarded)
}
function changeWater(g:Game){
 g.year.wet=!g.year.wet;g.room.wet=g.year.wet
 g.fx('water',LEVER)
 g.say(g.year.wet?'Flooded street · Hattie takes the wash':'Dry street · Barnaby brings his cart')
 g.record('water',+g.year.wet)
}
function kit(g:Game){
 g.show({id:'tool',title:'Borrow a tool',by:'Street works • May 1',body:'Start with two tools. Keep the Nailer and pick a second. Whichever you hold at year’s end goes to the next tenant.',
 choices:[...g.book.unlocks.map(t=>option(tools[t].name,tools[t].effect,()=>{
 g.p.pocket=t===0?[0,g.p.pocket.find(a=>a!==0)??1]:[0,t];equip(g,t);g.say(tools[t].name)
 },'tool'+t)),more()],cancel:true})
}
export function interactions(g:Game):Action[]{
 const a:Action[]=[]
 function add(id:string,p:Point,label:string,act:()=>void,reach=32,key='E'){a.push({...p,id,label,act,reach,key})}
 if(g.lesson){add('endPractice',vec(419,98),'Leave',()=>endLesson(g),600);return a}
 if(g.stage==='home'){
 for(let b of g.blocks)if(b.kind==='box')add('move',b,'Push crate',()=>shove(g,b),30)
 add('well',WELL,'Descend the well',()=>g.enter(1,'autumn'),67)
 add('shed',SHED,g.year.boarded?'Pry open':'Board both shutters',()=>board(g),35)
 add('water',LEVER,g.year.wet?'Drain street · Barnaby':'Flood street · Hattie',()=>changeWater(g),28)
 const meter=g.enemies.find(e=>e.meter)
 if(meter)add('meter',meter,'Practice with the duck',()=>g.show({id:'meter',by:'Water Department  /  Free test',title:'The brass duck',body:'Shoot the duck for seven seconds to check your pace against the Collector. The duck stands still. He won’t. Or let him shoot first.',
 choices:[option('Practice a return','Learn to catch a shot and send it back. No cost, no danger.',()=>startLesson(g)),more()],cancel:true}),31)
 add('tools',rack,'Borrow a tool',()=>kit(g),38)
 add('notice',NOTICE,'Town register',()=>register(g),29)
 if(g.book.ida)add('ida',husk,'Ask Ida for a favor',()=>g.show({id:'duet',by:'The third cup  /  Spring '+g.book.ida,title:'Ida, wide awake',body:'“Turns out I have a lovely singing voice. Mrs. Vale says I had a lovely sleeping one, too.”',cancel:true,
 choices:[...g.gift?[]:[option('Borrow a wing case','Your first shot on every strip skips off walls. Uses your yearly favor.',()=>{g.gift=true;givePerk(g.p,5);g.fx('choose',g.p);g.say('Ida lent you a wing case')},'perk5')],more()]}),28)
 if(g.book.guest)add('clerk',house,'Talk to the cuckoo',()=>g.show({id:'post',by:'9½ Plum Street  /  First let in Spring '+g.book.guest,title:'No forwarding address',body:'“Got my first bill on Tuesday. Sat up half the night reading the envelope.” At her feet, two identical envelopes. One addressed to 9½. One from 9½.',choices:[more()],cancel:true}),30)
 else add('home',house,'9 Plum Street',()=>letter(g,'9 Plum Street • Nell','A second receipt','A rent receipt under my door. Paid yesterday. My handwriting. I make the loop of the nine that way.'),28)
 add('neighbor',neighbor,'Talk to Mrs. Vale',()=>letter(g,'Mrs. Vale  •  sweeping since April','Mind the step',g.book.year===1?'Last spring I left my broom on the landing. It’s gone now. But every morning at six, I hear someone sweeping underneath.':'Have you seen the other you? She’s down there using your '+tools[g.book.history[0]?.tool??0].name+'. I’d ask for it back.'),27)
 for(const id of g.book.saved){
 const t=tenants[id]
 add(id,t.place,t.name+' & '+t.name,()=>g.show({id:'twins',by:t.address+' • Two licenses',title:t.name+' & '+t.name,body:'“'+t.line+'”',cancel:true,
 choices:[option(tools[t.tool].name,tools[t.tool].effect,()=>{g.p.pocket=[0,t.tool];equip(g,t.tool)},'tool'+t.tool),...g.gift?[]:[option('One favor this year',t.trade,()=>{g.gift=true;givePerk(g.p,({fen:3,pip:4,roan:1})[id]);g.fx('choose',g.p);g.say('A favor from '+t.name)})],more()]}),28)
 }
 }else if(pinAction(g)==='board'||pinAction(g)==='pryDoor'){
 add('board',SHED,g.pinned>0?'Pry the shutter':'Seal the flank',()=>pin(g),40)
 }
 if(g.stage==='tenant')add('tenant',g.room.old?.boarded?house:oldSpot,g.room.old?.boarded?'Pry last year’s door':'Speak to Nell',()=>meet(g),45)
 if(g.stage==='clear'){
 if(g.room.index<4)add('shop',stall,'Shell queue · trade stamps',()=>browse(g),39)
 if(g.room.index===1&&!g.visited)add('post',house,'A letter at No. 9',()=>doorstep(g),36)
 else if(g.room.index===1||g.room.index===3)add('house',house,'Read the door',()=>letter(g,'9 Plum Street','The nail heads','Smooth wood on this side. She drove the nails from inside.'),31)
 if(!g.cache)add('reward',chest,'Open the parcel',()=>reward(g),34)
 if(g.room.index===1){
 const [cider,mill]=routes(g)
 add('orchard',LEFT,'Cider Walk · '+cider.name,()=>route(g,0),41)
 add('mill',RIGHT,'Millrace · '+mill.name,()=>route(g,1),41)
 }else if(g.room.index===2)add('down',SOUTH,'Two springs down',()=>g.enter(3,'rain'),41)
 else if(g.room.index===3){
 add('works',WELL,'Enter the waterworks',()=>g.enter(4,'works'),48)
 if(g.partner)add('summer',nightDoor,'Root stairs · No. 17',()=>invite(g),41)
 }
 else if(g.room.index===4)add('charter',chest,g.night?'Read Ida’s bill':'Sign the water charter',()=>g.night?verdict17(g):verdict(g),38)
 }
 return a
}
export function pin(g:Game){
 if(g.stage==='home'){board(g);return}
 const role=pinAction(g)
 if(role==='none')return
 if(role==='pryDoor'){pry(g);return}
 if(role!=='board'){brace(g);return}
 g.pinUsed=true;g.pinned=240;g.fx('nail',SHED);g.say('North door held · F to pry')
}
function route(g:Game,i:number){g.branch=i;g.enter(2,i?'mill':'orchard')}
export function meet(g:Game){
 const old=g.room.old
 if(!old)return
 g.toastT=g.bannerT=0
 g.show({id:'tenant',title:'Nell, tenant',by:'9 Plum Street  /  Spring '+old.number,body:old.boarded?'“Those boards were yours. I kept the nails. A crow saw you do it.” She is holding your '+tools[old.tool].name+'.':'“I paid on Tuesday. I’ve got the receipt. You can have the '+tools[old.tool].name+' when I’ve finished with it.”',
 choices:[option('Contest the claim',(old.boarded?'A crow backs her claim. Win 8 extra stamps. ':'')+((old.charms?.length??0)>0?'Her keepsakes fire back. Win one item.':'Duel for her '+tools[old.tool].name+'.'),()=>{g.stage='duel';if(old.boarded){g.fx('pry',house);spawn(g,'crow',vec(430,167),70,40);g.witness=true};spawn(g,'hare',old.boarded?house:oldSpot,36,26,old.tool,old.coat);g.announce('The other Nell',72)},'tool'+old.tool),
 option('Leave her the key',g.room.index===1?'Mend a heart. She’ll open another way out on the rain street.':'Skip the duel. Mend one heart.',()=>{if(g.room.index===1)g.partner=old;heal(g,1);land(g)})],cancel:true})
}
function heal(g:Game,n:number){g.p.hp=Math.min(g.p.max,g.p.hp+n);g.fx('heart',g.p)}
function verdict(g:Game){
 g.show({id:'end',by:'The water charter • final line',title:'How many live at No. 9?',body:'There’s a blank under your name. The ink’s still wet.',choices:[
 option('Two households','A second tap. Start next spring with a spare heart.',()=>{g.book.ward='share';g.ending='Both kettles boil at six.';g.finish(true)}),
 option('One household','Keep the old rule. A tougher town next spring.',()=>{g.book.ward='upstairs';g.ending='Your tap runs hot. Below, someone knocks.';g.finish(true)})]})
}
function reward(g:Game){
 const j=g.room.index
 let {tool:t,charm,registered}=parcel(g)
 if(g.p.pocket.includes(t))t=[1,2,3,4].filter(n=>!g.p.pocket.includes(n))[(g.room.seed>>>1)%(Math.max(1,5-g.p.pocket.length))]??0
 let list=benefits.map((_,i)=>i).filter(i=>!g.p.perks.includes(i))
 const i=list[(g.room.seed+g.year.number)%list.length]
 const both=j===3&&g.express&&charm!==undefined
 const choices:Option[]=t?[option((both?'Both · ':'')+tools[t].name,tools[t].effect,()=>{
 equip(g,t)
 if(both){award(g,charm);g.record('both',t,keepsakes[charm].id)}
 g.cache=true},'tool'+t)]:[option('Spare stamps','Take 6 stamps.',()=>{g.cash+=6;g.cache=true})]
 if(registered&&charm!==undefined)choices.push(option(keepsakes[charm].name,keepsakes[charm].effect,()=>{award(g,charm);g.cache=true},'relic'+charm))
 if(i!==undefined&&!registered)choices.push(option(benefits[i].name,benefits[i].text,()=>{givePerk(g.p,i);g.cache=true;g.fx('choose',g.p)},'perk'+i))
 if(g.p.hp<g.p.max)choices.push(option('Packed lunch','Mend two hearts.',()=>{heal(g,2);g.cache=true},'lunch'))
 const cost=postage(g)
 if(!g.redrawn&&g.cash>=cost)choices.push(option('Redelivery · '+cost+' stamps','Reopen with a different tool and a guaranteed keepsake.',()=>{g.cash-=cost;g.redrawn=true;reward(g)},'redirect'))
 g.show({id:'cache',title:both?'Signed for':g.redrawn?'Second delivery':registered?'Registered mail':'Unclaimed parcel',by:(both?'Pella’s post  /  ':'Take one  /  ')+g.cash+' stamps',body:'A new tool replaces the one in hand. Keepsakes stack.',choices,cancel:true})
}
function rescue(g:Game,id:Resident){
 const t=tenants[id]
 g.show({id:'rescue',title:'A second '+t.name,by:t.address+'  /  Request for a key',body:({
 fen:'“I cut that sluice by hand. Ask the fellow upstairs how many fingers he lost doing it.” He shows you four perfect fingers.',
 pip:'“I’ve got seven years of mail in my bag. Six of them are for me.”',
 roan:'“The new grocer owes me for the scales. Can I ride up with you?”'
 })[id],choices:[option('Cut a second key','Two tenants at one address. Unlock '+tools[t.tool].name+' upstairs.',()=>{g.rescue(id);g.say(t.name+' has a key · new part in the village tune')},'tool'+t.tool)]})
}
function land(g:Game){
 g.stage='clear';g.screen=null;g.shots=[];g.delays=[];g.stats.rooms++;g.fx('clear',g.p)
 g.cache=g.room.index===4
 const id:Resident= g.room.index===1?'fen':g.room.index===2?g.branch?'roan':'pip':'roan'
 if(g.room.index===2&&g.stock.length>1)g.stock.push(...g.stock.splice(0,2))
 if(g.room.index===3&&g.stock.length>1)g.stock.push(...g.stock.splice(0,2))
 if(g.room.index!==4&&!g.book.saved.includes(id))rescue(g,id)
 else if(g.room.index!==4)g.say(g.express?'Pella left both gifts by the shed':'Street clear · a parcel by the shed')
 if(g.room.index===3&&g.partner)g.say('She kept your key · root stairs on the left',184)
 if(g.room.index===4)g.say(g.night?'Ida left the bills on the desk':'Take the charter from the desk')
}
function resolved(g:Game){
 if(g.room.place==='post'){postComplete(g);return}
 g.shots=[];g.delays=[]
 if(g.room.old&&g.stage!=='duel'){
 g.stage='tenant';g.announce('Someone still lives here')
 }else if(g.stage==='duel'){
 const old=g.room.old!
 const t=old.tool
 if(old.boarded)g.cash+=8
 const inherit=()=>{
 land(g);equip(g,t);if(t===0)givePerk(g.p,5)
 g.say(t?'Inherited '+tools[t].name:'Inherited a Nailer · first shot bounces')
 g.record('inherited tool',t)
 }
 const heirlooms=(old.charms||[]).filter(a=>!g.charms.includes(a)).slice(-2)
 if(!heirlooms.length){inherit();return}
 g.show({id:'inherit',by:'Inventory  /  Spring '+old.number,title:'One thing left behind',
 body:'“One thing. The rest stays in the house. And don’t touch that kettle.”',
 choices:[option(tools[t].name,t?tools[t].effect:'The first shot on each strip bounces.',inherit,'tool'+t),
 ...heirlooms.map(i=>option(keepsakes[i].name,keepsakes[i].effect,()=>{land(g);award(g,i);g.record('inherited charm',i)},'relic'+i))]})
 }else land(g)
}
function send(g:Game,index:number){
 if(hasTrees(g))windfall(g)
 const group=formation(g,index)
 if(index&&g.room.index===1)group.pop()
 for(const [i,{kind,point}] of group.entries()){
 const parcel=g.room.place==='autumn'&&!index&&!i?g.room.old:null
 const rain=!index&&g.room.place==='rain'
 const e=spawn(g,kind,point,(index?20:23)+i*11+(rain&&i?34:0),kind==='pangolin'?1:24+i*14,parcel?.tool,parcel?.coat)
 if(parcel)e.forwarded=true
 }
 if(g.room.index===3&&index===1&&!g.express)g.say(g.branch?'The mill flooded our street · jump the stream to reload':'Your apple seeds took root · dodge for a burst',156)
 g.wave=index+1;g.waveAt=g.time;g.next=0
 g.record('wave',index+1,group.map(x=>x.kind).join('/'))
 if(index&&g.room.index===1){g.fx('burst',SHED,0,'box',15);g.pinned=0;g.pinUsed=false}
}
export function begin(g:Game){
 if(g.room.index===3)g.say('Dodge through Pella’s letter and turn to take both gifts',174)
 if(g.room.index===2)g.say(g.branch?'Jump the stream to reload and stop a wave':'Dodge for the apple before the dormouse takes it',172)
 if(g.room.index===4)g.say(g.room.wet?'Run to the water to wash away ink':'The pump is dry. You sent the water upstairs.',220)
 if(g.room.index===1){
 g.pinned=g.year.boarded?240:0;g.pinUsed=g.year.boarded
 if(g.room.old)g.say('Special delivery · last spring’s '+tools[g.room.old.tool].name,124)
 }
 send(g,0)
}
export function progress(g:Game){
 const j=g.room.index
 if(j===0||g.stage==='clear'||g.stage==='tenant')return
 if(g.stage==='duel'||g.stage==='boss'){
 if(!g.enemies.length){
 // The letter may be opened early. It never accepts a blind choice
 // from the dodge or shot held as the last tenant yielded.
 resolved(g)
 if(g.dialog)g.reveal=21
 }
 return
 }
 if(g.wave<count(g)){
 if(!g.next&&shouldRing(g)){
 g.next=g.time+(j===1?49:22);g.staged=true
 if(j===1){
 // The pin cuts off the head of the procession. Two late deliveries
 // still come in from the sides, even if the upper shutter is fastened.
 const delivery=formation(g,1).at(-1)!
 const east=delivery.point.x>256
 spawn(g,delivery.kind,vec(east?449:63,166),36,23)
 spawn(g,g.year.plan.seed&8?'crow':'squirrel',vec(east?66:446,141),92,26)
 g.record('sides')
 g.say(g.pinned?'Two got round the back':'North door · F to board',68)
 }
 }
 if(g.next&&g.time>=g.next){
 if(j===1&&g.pinned>0){
 if(g.pinned===240)g.record('blocked')
 if(g.pinned%40===0)g.fx('nail',SHED)
 g.pinned--
 return}
 send(g,g.wave)
 }
 return}
 if(g.enemies.length)return
 if(!g.next){
 const last=g.fxQueue.filter(f=>f.name==='defeat').at(-1)
 if(last)g.cancelVolley(last,'fold')
 g.next=g.time+(j===1||j===4?37:19);g.shots=[];g.delays=[]
 if(j===1||j===4)g.say(j===1?g.room.wet?'“One pair of boots. Two sets of muddy prints.”':g.pinned||g.year.boarded||g.room.boarded?'“You boarded my porch. My turnips went bad.”':'“I’ve been boiling the same turnip since May.”':'Beat the clock · cross 3 shots for 1s each',177)
 return}
 if(g.time<g.next)return
 if(j===1||j===4){
 const k=j===1?g.room.wet?'heron':'barnaby':'shrike'
 g.stage='boss';spawn(g,k,vec(256,90),47,28)
 g.record('boss',j,k)
 }else resolved(g)
}
