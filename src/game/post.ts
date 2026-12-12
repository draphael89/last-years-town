import type {Game} from './game'
import {spawn} from './enemies'
import {bolt,damage} from './shots'
import {award,bag,keepsakes} from './fortune'
import {vec,dist,TAU,aim,type Point} from './math'
import type {Enemy,Room} from './types'
import {canStand,type Barrier} from '../world/geometry'
import {SAFE} from './player'

export type Outside={
 room:Room,blocks:Barrier[],marks:Point[],cache:boolean,tea:boolean,redrawn:boolean,time:number
}
export type Nest=Point&{real:boolean,count:number,latched:boolean}
export function doorstep(g:Game){
 g.show({id:'post',title:'No fixed address',by:'Dead Letter Office  /  Through No. 9',
 body:g.book.guest?'“You gave me a number. It’s my first spring getting mail instead of opening other people’s.” The cuckoo has a new sack for you.':'An envelope catches on a nail. “Every spring I lay my egg in another bird’s nest. I put down their address. The Tree grows another one of them.”',
 choices:[
 {name:'Open the sorting room',description:'Optional fight. Cross the egg with the mint ribbon to send the clutch back. Win a keepsake.',action:()=>enterPost(g)},
 {name:'Leave the letter',description:'Return to the cleared street.',action:()=>{}}
 ],cancel:true})
}
export function enterPost(g:Game){
 if(g.outside||g.visited||g.stage!=='clear'||g.room.index!==1)return
 g.outside={room:g.room,blocks:g.blocks,marks:g.marks,cache:g.cache,tea:g.tea,redrawn:g.redrawn,time:g.time}
 g.visited=true
 g.room={index:1,place:'post',wet:false,boarded:false,old:null,name:'Dead Letter Office',seed:(g.year.plan.seed^0x6f54ae85)>>>0}
 g.stage='boss';g.clearRoom();g.blocks=[]
 g.fx('drop',g.p)
 spawn(g,'cuckoo',vec(256,100),47,36,g.p.item)
 g.say('Dodge across the mint ribbon',202)
 g.record('post',g.year.number)
}
export function prepare(g:Game,e:Enemy){
 const i=Math.floor(e.cycle/3)
 const positions=[
 [[140,164],[282,127],[377,208]],
 [[432,138],[107,191],[244,147]],
 [[201,101],[298,206],[385,123]],
 [[116,118],[210,204],[404,162]]
 ]
 const roll=bag(4,g.room.seed^Math.imul(17,i+1))
 const witness=bag(3,g.room.seed^Math.imul(21542919,i+1))[0]
 g.nests=positions[roll[0]].map(([x,y],index)=>({x,y,count:0,latched:false,real:index===witness}))
}
export function lay(g:Game){
 for(const nest of g.nests){nest.latched=true;nest.count=150;g.fx('paper',nest)}
}
export function brood(g:Game){
 const c=g.enemies.find(e=>e.kind==='cuckoo')
 if(!c||!g.nests.length||!g.nests[0].latched)return
 const proper=g.nests.find(n=>n.real)!
 if(g.p.dash>=SAFE&&dist(g.p,proper)<=19){
 damage(g,c,168,aim(proper,c),'ink');g.fx('steal',proper);g.fx('heart',c)
 g.record('return egg',c.id);g.say('Returned to sender',60)
 g.nests=[]
 return
 }
 for(const nest of g.nests){
 if(--nest.count<=0){
 for(let j=0;j<12;j++)bolt(g,nest,j*TAU/12,1.26,'cuckoo','feather')
 g.fx('puff',nest);g.record('hatch')
 }
 }
 g.nests=g.nests.filter(n=>n.count>0)
}
function leave(g:Game,id:number){
 const back=g.outside!
 g.outside=null;g.room=back.room;g.stage='clear';g.clearRoom()
 g.blocks=back.blocks;g.marks=back.marks;g.cache=back.cache;g.tea=back.tea;g.redrawn=back.redrawn;g.time=back.time
 const entrance=[vec(103,83),vec(133,86),vec(90,116),vec(256,204)]
 Object.assign(g.p,entrance.find(q=>canStand(q,g.blocks,6))||vec(256,204))
 g.fx('spring',g.p)
 if(!g.book.guest){g.book.guest=g.year.number;g.save(g.book)}
 award(g,id)
 g.record('post complete',id)
}
export function postComplete(g:Game){
 g.shots=[];g.delays=[];g.nests=[]
 const prior=g.outside?.room.old?.charms||[]
 const available=bag(keepsakes.length,g.room.seed^0x75ea2be1).filter(x=>!g.charms.includes(x))
 const lost=prior.filter(i=>available.includes(i)).at(-1)
 if(lost!==undefined)available.unshift(...available.splice(available.indexOf(lost),1))
 g.show({id:'post',title:'Care of Nell',by:'Edie Cuckoo  /  Box 9½',
 body:g.book.guest?'“The post finally found me. I’m missing the days when it couldn’t. These two were addressed to you.”':'She writes 9½ on a drawer. “It’s a small address. I can fit my name in it.” A new neighbor will take the upstairs post.',
 choices:available.slice(0,2).map(i=>({
 name:keepsakes[i].name+(i===lost?'  ·  Last spring’s':''),
 description:keepsakes[i].effect,icon:'relic'+i,action:()=>leave(g,i)
 }))})
}
