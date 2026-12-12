import {letterbox} from './express'
import type {Game} from './game'
import type {Kind,Place} from './types'
import {prng,vec} from './math'

// A page is a set of alternative formations. Each row is staged by hand in reading order.
// The player can tell the difference between ambushes without learning procedural rules.
type Group=[Kind,number,number][]
type Page=Group[]
const opening:Page=[
 [['squirrel',96,108],['baker',420,179]],
 [['squirrel',433,188],['baker',136,89]],
 [['baker',119,117],['squirrel',365,93]],
 [['squirrel',445,99],['baker',90,201]],
]
const street:Page=[
 [['squirrel',225,82],['squirrel',282,82],['baker',252,94]],
 [['crow',263,92],['squirrel',226,86],['baker',288,87]],
 [['baker',255,94],['squirrel',289,88],['crow',220,87]],
 [['squirrel',234,94],['fisher',276,88],['squirrel',250,82]]
]
const orchard:Page[]=[
 [
 [['fisher',93,110],['crow',421,180],['squirrel',399,90]],
 [['baker',110,111],['squirrel',383,83],['baker',402,216]],
 [['squirrel',90,184],['fisher',417,148],['crow',172,91]]
 ],[
 [['baker',109,204],['fisher',392,117],['squirrel',169,102]],
 [['crow',235,83],['crow',269,83],['baker',246,95]],
 [['fisher',107,128],['squirrel',414,156],['fisher',89,211]]
 ],[
 [['squirrel',289,90],['baker',94,171],['baker',368,184]],
 [['baker',99,115],['squirrel',421,118],['crow',449,200],['squirrel',66,200]],
 [['fisher',147,96],['crow',256,87],['fisher',374,97]]
 ]
]
const mill:Page[]=[
 [
 [['baker',115,205],['fisher',429,106],['squirrel',137,93]],
 [['crow',93,122],['fisher',364,92],['crow',443,137]],
 [['squirrel',411,212],['crow',289,81],['baker',121,128]]
 ],[
 [['crow',105,93],['baker',422,211],['squirrel',190,93]],
 [['fisher',402,169],['squirrel',81,158],['crow',460,132]],
 [['crow',108,205],['crow',445,89],['baker',79,151]]
 ],[
 [['crow',448,98],['squirrel',116,107],['crow',386,221],['squirrel',70,226]],
 [['fisher',249,87],['crow',54,113],['crow',427,97]],
 [['baker',108,140],['fisher',416,217],['crow',430,89]]
 ]
]
const rain:Page[]=[
 [
 [['crow',95,116],['baker',441,121],['fisher',203,88]],
 [['baker',78,89],['squirrel',451,104],['crow',384,216],['crow',125,213]],
 [['fisher',430,91],['baker',96,152],['squirrel',210,98]]
 ],[
 [['fisher',70,204],['squirrel',450,111],['crow',242,98],['baker',413,190]],
 [['crow',381,118],['fisher',109,120],['squirrel',214,97],['baker',62,188]],
 [['squirrel',450,108],['fisher',82,99],['fisher',99,183],['crow',433,155]]
 ],[
 [['baker',249,84],['squirrel',432,134],['baker',389,218],['crow',70,222]],
 [['crow',103,155],['squirrel',446,161],['crow',101,89],['fisher',272,99]],
 [['fisher',69,167],['crow',417,192],['baker',415,104],['fisher',129,125]]
 ]
]
const works:Page=[
 [['crow',89,155],['fisher',389,103],['squirrel',175,88]],
 [['fisher',121,94],['crow',112,219],['crow',411,213]],
 [['squirrel',66,173],['fisher',437,117],['baker',105,117]],
 [['baker',213,89],['crow',89,99],['fisher',393,217]]
]
const pages:Record<Place,Page[]>={summer:[],spring:[],post:[],autumn:[opening,street],mill,orchard,rain,works:[works]}
export function count(g:Game){return pages[g.room.place].length}
export function formation(g:Game,wave:number){
 const page=pages[g.room.place][wave]
 // The lot belongs to the historical town, the year's post determines who answers.
 const rnd=prng((g.year.plan.seed^Math.imul(g.room.index*4+wave+11,0x514e69bf))>>>0)
 const group=page[Math.floor(rnd()*page.length)]
 const flip=rnd()<.5
 const lineup=group.map(([kind,x,y])=>({kind,point:vec(flip?512-x:x,y)}))
 // A missed delivery. One parcel for the previous Nell always finds
 // its way to her successor. The other visitor remembers the premises.
 const old=g.room.old
 if(!wave&&g.room.place==='autumn'&&old){
 lineup[0].kind='squirrel'
 lineup[1].kind=old.boarded&&old.wet?(rnd()<.5?'crow':'fisher'):
 old.boarded?'crow':old.wet?'fisher':rnd()<.5?'baker':'squirrel'
 }
 // The resident opens the contest over a piece of terrain. A different
 // neighbor covers them each spring. One pursues the party into the rain.
 const site=g.room.place
 if(site==='rain'&&wave===0){
 const others=lineup.slice(1).map(x=>x.point)
 lineup[0]={kind:'pangolin',point:letterbox(g,flip?1:-1,others)}
 }
 if((site==='orchard'||site==='mill')&&(wave===0||wave===2&&rnd()<.66)||site==='rain'&&wave===1){
 const right=site==='mill'||site==='rain'&&g.branch===1
 const place=right?vec(421,flip?191:126):vec(flip?171:350,108)
 const specialist:Kind=right?'beaver':'dormouse'
 if(!wave)lineup.unshift({kind:specialist,point:place})
 else lineup.splice(1,1,{kind:specialist,point:place})
 }
 return lineup
}
export function shouldRing(g:Game){
 if(!g.enemies.length)return true
 const first=g.room.index===1
 const dt=g.time-g.waveAt
 return dt>=(first?126:164)&&g.enemies.length<=(first?2:1)||dt>=(first?190:295)
}
