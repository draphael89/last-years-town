import type {Game} from './game'
import type {Point} from './math'
import {tools} from './items'
import {keepsakes,has,parcel,type Relic} from './fortune'

// Indexed by the actual tool in use. One special interaction per tool.
// Every keepsake also keeps its ordinary effect on both tools.
type Link={id:Relic,name:string,rule:string,offer:string}
export const pairs:readonly Link[]=[
 {id:'flywheel',name:'Through line',offer:'Run to make every fourth nail pierce and rebound.',rule:'On the run, every fourth nail pierces and rebounds.'},
 {id:'amber',name:'Triplicate',offer:'Each shot echoes twice from the spot you fired.',rule:'Carbon Copy repeats twice from where you fired.'},
 {id:'pea',name:'Windfall',offer:'Fires bursts. Last shot plants fruit. Dodge over it to burst.',rule:'Your last shot plants a fruit. Dodge over it for a burst.'},
 {id:'wattle',name:'In the rafters',offer:'Five shingles. Fire through a plank for three extra wasps.',rule:'Fire through your plank to send out three more wasps.'},
 {id:'shellac',name:'Countersign',offer:'Pierce and pin. Hit a pinned tenant to tag a neighbor.',rule:'Stamp a pinned tenant to send a second seal to a neighbor.'},
 {id:'bobbin',name:'Darning',offer:'Dodge to catch a returning spool and load one.',rule:'Catch a returning spool during a dodge to reload one.'},
 {id:'wax',name:'Paper crown',offer:'On gold, five wasps block shots for 1s, then chase.',rule:'On gold, five wasps block shots for a second, then chase.'}
]
export function pairFor(g:Game,i=g.p.item){
 const info=pairs[i]
 return info&&has(g,info.id)?info:undefined
}
export function forecast(g:Game,icon?:string){
 if(!icon)return
 if(/^tool[0-6]$/.test(icon)){
 const slot=Number(icon.slice(4))
 const newPair=g.express&&g.dialog?.id==='cache'&&pairs[slot]?.id===keepsakes[parcel(g).charm]?.id
 const info=newPair?pairs[slot]:pairFor(g,slot)
 if(info)return {name:info.name,rule:info.rule,offer:info.offer}
 }
 if(/^relic\d+$/.test(icon)){
 const charm=keepsakes[Number(icon.slice(5))]
 const i=pairs.findIndex(link=>link.id===charm.id)
 if(g.p.pocket.includes(i))return {name:pairs[i].name,rule:tools[i].short+' · '+pairs[i].rule,offer:null}
 }
}
export function light(g:Game,id:Relic){
 const i=g.charms.find(i=>keepsakes[i].id===id)
 if(i!==undefined)g.spark[i]=20
}
export function activate(g:Game,tool:number,at:Point){
 const info=pairs[tool]
 light(g,info.id)
 if(!g.flare[tool])g.fx('bank',at,0,String(tool))
 g.flare[tool]=30
 g.record('pair',tool,info.name)
}
