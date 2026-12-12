import type {Fx} from '../game/types'
export type Strike=(from:number,to:number,level?:number,duration?:number,wave?:OscillatorType|'hiss',after?:number)=>void
export const rings={band:1175,ink:784,dough:659,feather:1568} as const

// Close sounds share a dry downbeat. Each tool has a different body and release.
// The partner still identifies what she carried last year, further back in the field.
export function strike(f:Fx,note:Strike){
 const id=Number(f.tone)
 const scale=f.amount===0?.46:f.amount>1?1.12:1
 const tune=.963+Math.random()*.079
 const play:Strike=(a,b,v=.1,d=.1,w='triangle',t=0)=>note(a*tune,b*tune,v*scale,d,w,t)
 if(id===0){
 // A dry knock followed by a much smaller metal return.
 play(275,73,.26,.103)
 play(4600,920,.24,.069,'hiss')
 play(1360,720,.082,.031,'triangle',.003)
 play(142,71,.16,.144,'sine',.01)
 play(2700,1200,.119,.041,'hiss',.046)
 play(527,376,.052,.062,'sine',.044)
 }else if(id===1){
 // Two typebars, followed a second later by the copy.
 play(820,550,.139,.054,'square')
 play(178,90,.19,.113,'sine')
 play(3400,900,.167,.066,'hiss')
 play(387,290,.15,.08,'triangle',.031)
 play(1477,1190,.072,.141,'sine',.033)
 }else if(id===2){
 // Air under the cork and a rising empty bottle.
 play(480,134,.17,.09)
 play(162,60,.27,.18,'sine')
 play(2760,250,.25,.158,'hiss')
 play(331,572,.157,.18,'sine',.034)
 play(650,1070,.07,.127,'sine',.076)
 }else if(id===3){
 // The five sheets don't quite leave together.
 play(210,53,.37,.173)
 play(127,43,.24,.242,'sine',.007)
 play(4000,420,.39,.146,'hiss')
 for(let k=0;k<4;k++){
 play(1460-k*87,621-k*63,.148-k*.02,.088,'hiss',.012*(k+1))
 play(730-k*55,630-k*62,.048-k*.006,.142,'sine',.013*(k+1))
 }
 }else if(id===4){
 // A waxy rush then the stamp hitting the table.
 play(1960,360,.275,.164,'hiss')
 play(173,51,.312,.177)
 play(113,76,.202,.215,'sine',.006)
 play(278,147,.136,.091,'triangle',.034)
 play(3480,2360,.101,.046,'hiss',.031)
 }else if(id===5){
 // Thread singing off a bobbin.
 play(514,93,.21,.088)
 play(2700,830,.178,.097,'hiss')
 play(170,84,.148,.142,'sine',.011)
 play(1210,583,.093,.214,'sine',.015)
 play(1608,702,.061,.238,'sine',.05)
 }else{
 play(127,70,.17,.176,'sine')
 play(377,95,.17,.073,'triangle')
 play(4410,1505,.148,.093,'hiss')
 play(470,219,.054,.208,'sawtooth')
 play(562,251,.059,.19,'sawtooth',.018)
 play(728,243,.036,.167,'triangle',.046)
 }
 if(f.material){
 const voice=rings[f.material]
 note(voice,voice*.88,.115,.109,'sine',.016)
 note(voice*1.49,voice*1.4,.075,.164,'triangle',.046)
 }else if(f.amount>1)play(1870,1434,.063,.117,'sine',.018)
}

