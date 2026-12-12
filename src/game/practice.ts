import type {Game} from './game'
import type {Enemy} from './types'
import {canStand,START} from '../world/geometry'
import {dist,vec} from './math'
import {gap} from './patterns'
import {reserve} from './fortune'
import {spawn} from './enemies'

// A municipal pressure gauge. It samples seven seconds from the first impact,
// against the real tank and opponent for this spring. No currency or combat credit.
export const SAMPLE=7*60
export const practice=()=>({left:0,rest:0,score:0,gold:0})
export function meterSpot(g:Game){
 const options=[vec(55,163),vec(454,155),vec(66,121),vec(451,120),vec(62,193),vec(449,189),vec(87,167),vec(396,151),vec(135,234),vec(384,234),vec(315,229),vec(200,229),vec(315,165)]
 const clear=options.filter(p=>canStand(p,g.blocks,17)&&[vec(148,148),vec(403,91),vec(369,162),vec(91,213),vec(420,202)].every(q=>dist(q,p)>32))
 return clear.find(p=>g.blocks.every(b=>gap(b,p,START)>b.r+3))||clear[0]||options[0]
}
export function installMeter(g:Game){
 const spot=meterSpot(g)
 const serial=g.serial
 const e=spawn(g,'shrike',spot,0,0)
 g.serial=serial
 e.id=-1;e.meter=true;e.r=14;g.water=g.waterMax=0
 g.practice=practice()
}
export const pressure=(g:Game,e:Enemy)=>g.practice.score*reserve(g)/(SAMPLE*e.max)
export function testHit(g:Game,e:Enemy,damage:number,angle:number){
 const m=g.practice
 e.flash=4
 if(m.rest)return
 if(!m.left){
 m.left=SAMPLE;m.score=m.gold=0;e.strikes=1
 g.toastT=0
 g.record('practice',g.p.item)
 }
 m.score+=damage
 g.fx('hit',e,angle,'ink')
}
export function tickMeter(g:Game,e:Enemy){
 const m=g.practice
 if(m.rest){m.rest--;return}
 if(!m.left||--m.left)return
 const pct=Math.floor(pressure(g,e)*100)
 const ok=pct>=100
 m.rest=96
 g.fx(ok?'clear':'paper',e)
 g.record('pressure',pct)
 g.say(pct+'% of pace · '+(ok?'enough pressure':m.gold?'try the other tool':'try a gold reload'),132)
}
