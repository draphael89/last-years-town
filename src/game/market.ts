import type {Game} from './game'
import {soup} from './fortune'
import {vec} from './math'
import type {Option} from './types'
export const stall=vec(402,93)
export const shells=[
 {name:'Whelk',cost:7,detail:'The last shot in a strip bursts into three.'},
 {name:'Limpet',cost:10,detail:'A plank holds six hits. Stealing a shot repairs it.'},
 {name:'Conch',cost:15,detail:'A stolen shot repeats after half a second.'},
 {name:'Cockle',cost:12,detail:'Settling a claim during a dodge mends half a heart.'},
 {name:'Moon snail',cost:16,detail:'When you reload, emit a short pulse that clears nearby shots.'}
]
export function browse(g:Game){
 const choices:Option[]=[]
 const read=(i:number)=>shells[i%5]
 for(const num of g.stock.slice(0,2)){
 const item=read(num)
 choices.push({icon:'shell'+num,name:item.name+'  ·  '+item.cost+' stamps',description:item.detail,action:()=>{
 if(g.cash<item.cost){g.say('Short by '+(item.cost-g.cash)+' stamps');return}
 const old=g.shell
 g.cash-=item.cost;g.stock=g.stock.filter(id=>id!==num);if(old>=0)g.stock.push(old)
 g.shell=num;g.fx('choose',g.p);g.say(item.name+' fitted')
 }})
 }
 choices.push({icon:'perk2',name:'Hot broth  ·  6 stamps',description:(soup(g)>1?'Mend two hearts.':'Mend a heart.')+' Once per stop.',action:()=>{
 if(g.tea||g.p.hp===g.p.max||g.cash<6){g.say(g.tea?'Sold out':g.cash<6?'Short by '+(6-g.cash)+' stamps':'Already healthy');return}
 g.cash-=6;g.tea=true;g.p.hp=Math.min(g.p.max,g.p.hp+soup(g));g.fx('heart',g.p);g.say('Hot broth · mended')
 }})
 choices.push({name:'Leave',description:'',action:()=>{}})
 g.show({id:'market',by:'The shell queue  /  '+g.cash+' stamps',title:'One size up',body:g.shell<0?'“Pick a shell. The next crab in line gets your old one.”':'Wearing '+shells[g.shell].name+'. A swap returns your shell to the back of the line.',choices,cancel:true})
}
