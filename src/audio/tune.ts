import type {Game} from '../game/game'
import type {Ensemble} from './ensemble'
import type {Score} from './score'
const tunes=[
 [69,71,74,78,76],[73,69,64,64,66],[66,69,71,74,73],[71,69,67,66,64],
 [62,66,69,73,74],[76,73,69,71,69],[67,71,74,73,71],[69,64,66,61,62],
 [66,69,74,76,78],[76,73,69,68,69],[71,73,74,78,81],[79,74,76,74,71],
 [73,76,78,81,78],[74,73,69,66,64],[66,67,71,69,64],[62,69,66,64,62]
]
const streets=[50,45,47,43,50,45,43,45,50,45,47,43,42,47,40,45]
const deep=[47,43,50,45,47,43,40,42,47,45,43,40,43,45,47,42]
const melody=[0,3,6,10,14]
// 16 pulses to the bar. The descending streets answer the village's original call.
export function arrangement(g:Game,score:Score,band:Ensemble,time:number,pulse:number,beat:number){
 const step=beat%16,bar=Math.floor(beat/16)%16
 const home=g.stage==='home',hot=g.stage==='boss'||g.stage==='duel'
 const orchard=g.room.place==='orchard'
 const mill=g.room.place==='mill'
 const clerk=g.room.place==='post'
 const rain=g.room.place==='rain'
 const calm=g.stage==='clear'||g.stage==='tenant'
 const root=(home||orchard?streets:deep)[bar]
 const third=([47,40,42].includes(root)?3:4)
 const arpeggio=[0,7,12,12+third,19,14,12,7]
 const now=score.ctx!.currentTime
 const swing=(home||orchard||clerk)&&step%2?pulse*.16:0
 const note=(voice:Parameters<Ensemble['note']>[0],key:number,len:number,amp:number,pan=0,lag=0)=>
 band.note(voice,key,time+lag*pulse+swing,len*pulse,amp,pan)
 const hit=(a:number,b:number,v:number,len:number,w:OscillatorType|'hiss',d=0)=>score.voice(a,b,v,len,w,Math.max(0,time-now+d),true)
 if(g.night){
 // Seventeen short pulses. The two players' phrases drift across the
 // four-beat ostinato and meet again in the open-wing passage.
 const wing=beat%17
 const voice=[62,69,71,73,74,78,76,73]
 if(wing%2===0&&wing<16)note('mallet',voice[wing>>1]-(g.night.open?0:12),3.4,.13,wing%4?-.45:.45)
 if(wing===0||wing===8)note('reed',wing?45:50,9,.089,.22)
 if(wing===4||wing===12)note('lute',wing===4?69:66,4,.122,-.32)
 if(step%4===0){note('bass',step===8?45:38,5,.22);hit(153,56,.21,.19,'sine')}
 if(g.night.open&&step%4===2)hit(5400,1310,.074,.127,'hiss')
 if(wing===16){hit(2750,1350,.085,.25,'hiss');note('lute',78,5,.134)}
 return
 }
 if(step===0||step===8){
 note('bass',root-12+(step===8?7:0),8,hot?.29:.225,-.05)
 if(home||calm||rain)note('reed',root,9,.052,.37)
 }
 if(step%2===0&&(!rain||step%4===0)){
 const key=root+arpeggio[step/2]
 note(mill||clerk?'mallet':'lute',key,home?7:4,home?.139:.118,step%4===2?.31:-.31)
 }
 const idx=melody.indexOf(step)
 if(home||orchard||calm){
 if(idx>=0){
 const pitch=tunes[bar][idx]
 if(!(bar%4===3&&idx>2)){
 note('whistle',pitch,idx===2?5:3.6,.138,-.15)
 if(g.book.saved.includes('fen'))note('reed',pitch-12,4,.085,.35,.64)
 if(g.book.saved.includes('pip')&&idx%2===0)note('mallet',pitch+7,3,.115,-.36,.83)
 }
 }
 if(g.book.saved.includes('roan')&&step%4===2)note('lute',root+12,3,.107,.42,.37)
 if(g.book.ida&&home&&step===5)note('mallet',tunes[bar][1]+7,5,.094,.4)
 if(g.book.guest&&bar%4===3&&[11,14].includes(step))note('whistle',root+(step===11?24:21),2.7,.124,.46)
 }
 if(!home&&!orchard&&!calm&&bar%4!==3&&idx>=0){
 const key=tunes[bar][idx]-12
 note('reed',key,hot?3.9:5,.094,-.27)
 if(idx<=2)note('lute',key+12,3,hot?.065:.09,.29,4)
 }
 if(!home&&!calm){
 if([0,6,8,11].includes(step)||(hot&&step===14)){
 hit(142,46,.254,.178,'sine')
 hit(2300,360,.09,.036,'hiss')
 }
 if(step%8===4){
 hit(1760,710,.17,.125,'hiss');hit(173,147,.091,.132,'triangle')
 if(hot)hit(2630,570,.085,.113,'hiss',.024)
 }
 if(step%4===2||hot&&step%2===1)hit(8100,5700,.049,.072,'hiss')
 if(step===3||step===7||step===10||step===14){
 note('bass',root+(step===7?7:0),1.8,hot?.16:.104)
 if(hot)note('lute',root+(step===10?24:19),2.8,.116,.31)
 }
 if(g.enemies.some(e=>e.kind==='shrike'&&e.alt)&&step%2)note('mallet',root+arpeggio[7-(step>>1)]+12,2,.083,-.27)
 }
 // Small environmental sounds play between phrases and leave warnings in front.
 if(home&&bar%3===0&&step===12){
 hit(1760,2280,.023,.14,'sine')
 hit(2400,1990,.018,.145,'sine',.17)
 hit(1880,2250,.021,.11,'sine',.32)
 }
 if(rain&&step%8===0){hit(4700,4150,.082,1.24,'hiss');hit(650,870,.073,1.28,'hiss',.07)}
 if(mill&&[0,7,11].includes(step)){hit(270,84,.148,.114,'hiss');hit(87,57,.122,.21,'triangle')}
 if(g.room.wet&&step%4===1){hit(650,1290,.036,.255,'hiss');hit(440+bar*31,628+bar*31,.018,.09,'sine',.095)}
}
