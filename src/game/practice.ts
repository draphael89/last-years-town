import {impact} from './impact'
import type {Game} from './game'
import type {Enemy} from './types'
import {canStand,START} from '../world/geometry'
import {dist,vec,type Point} from './math'
import {gap} from './patterns'
import {reserve} from './fortune'
import {spawn} from './enemies'

// A municipal pressure gauge. It samples seven seconds from the first impact,
// against the real tank and opponent for this spring. No currency or combat credit.
export const SAMPLE=7*60
export const practice=()=>({left:0,rest:0,score:0,gold:0})
export function meterSpot(g:Game){
 // A first strip from the well must reach even with the shortest-range tool.
 // Prefer the sides. Reject lines that a solid box or the well would intercept.
 const options=[vec(144,205),vec(376,196),vec(358,226),vec(154,228),vec(155,178),vec(347,182),vec(171,198),vec(330,209),vec(184,226),vec(320,228),vec(199,199),vec(313,181)]
 for(let r=110;r>=56;r-=12)for(let j=0;j<32;j++)options.push(vec(Math.round(START.x+r*Math.cos(j*Math.PI/16)),Math.round(START.y+r*Math.sin(j*Math.PI/16))))
 const clear=options.filter(p=>p.y<=232&&canStand(p,g.blocks,17)&&[vec(148,148),vec(403,91),vec(369,162),vec(91,213),vec(420,202)].every(q=>dist(q,p)>32))
 return clear.find(p=>g.blocks.every(b=>gap(b,p,START)>b.r+3))||clear[0]||options[0]
}
export function missedStrip(g:Game){
 if(g.stage!=='home'||g.practice.left||g.practice.rest)return
 const duck=g.enemies.find(e=>e.meter)
 if(!duck)return
 if(!canSee(g,duck))g.say('Step past the crate to test your aim',90)
 else if([2,3,5].includes(g.p.item)&&dist(duck,g.p)>136)g.say('Step closer to the brass duck',92)
}
const canSee=(g:Game,p:Point)=>g.blocks.every(b=>gap(b,p,g.p)>b.r+2)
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
 if(g.lesson)return
 if(m.rest)return
 if(!m.left){
 m.left=SAMPLE;m.score=m.gold=0;e.strikes=1
 g.toastT=0
 g.record('practice',g.p.item)
 }
 m.score+=damage
 impact(g,e,e,angle,damage,'ink')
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
