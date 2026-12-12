import {choice,danger} from './pilot'
import {doorAt} from '../src/game/summer'
import {aim,dist,along,plus,vec} from '../src/game/math'
import {notch,magazine} from '../src/game/player'
import {idle} from '../src/game/types'
import type {Game} from '../src/game/game'

export function turns(g:Game,skill=2){
 const n=g.night!,p=g.p
 if(!skill||!n)return choice(g,skill)
 const incoming=choice(g,skill)
 incoming.reload=notch(p)
 if(n.open)return incoming
 if(n.sleep)return idle()
 const pad=idle()
 pad.reload=p.reload?notch(p):p.load[p.item]<magazine(p)
 if(n.hand||p.dash)return pad
 const pair=doorAt(n)
 let from=dist(pair[1],p)<dist(pair[0],p)?1:0
 const at=pair[from]
 if(!n.pause&&dist(at,p)<13&&!p.dashCD){
 Object.assign(pad,along(aim(at,pair[1-from])))
 pad.dodge=true
 return pad
 }
 // Move by stick to the closer of the two marks while staying out of volleys.
 const dir=aim(p,at)
 let least=Infinity
 for(let i of [0,1,-1,2,-2,3,-3,4,-4,5,-5,6]){
 const v=along(dir+i*Math.PI/6,Math.min(dist(p,at)/13,1))
 let loss=0
 for(let j=4;j<=20;j+=4){
 const q=plus(p,vec(v.x*1.87*j,v.y*1.87*j))
 if(!p.inv)loss+=danger(g,q,j)
 if(j===12)loss+=dist(q,at)
 }
 if(loss<least){least=loss;pad.x=v.x;pad.y=v.y}
 }
 if(least>90&&danger(g,p,6)>64&&incoming.dodge)return {...incoming,shoot:false}
 return pad
}
