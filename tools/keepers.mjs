import {Ink} from './ink.mjs'
import {p} from './filigree.mjs'

const coat={...p,J:'18483d',j:'40854a',y:'93bd41',Y:'fff17b',D:'321f30',n:'824039',m:'bf6132',h:'f0983a',a:'ffc666'}
const ears=`
..DDDD..........DDD
.DahhhD........DahhD
DahrrrhD.DDDDDDhrrrmD
DhrrpphDDaahhhhDprrmD
DhrpphhhaaahhhhhnnmmD
.DmmhhhahhhhhhhaahmD
..DmhhaaahhmmmmhhamD
..DmmmhmmmhhKwwmhhKK
..DmnKKwnmhmKKKmhhKK
.DmmwKKKhwcwwwwwwhKDK
.DmhwwwwwwwWwwwwwpppD
..DmwccwwwwwwwcwwccD
...DnwccctttccccccD
....DDnnnwwwwtnnDD
.......DDDDDDDD`
const tail=`
......DDDD
....DDmhhmD
..DDmhaahD
.DmahmmmD
DmahmnDD
DhhmnD
DamnnD
DhmnnD
DmhmmnD...DD
.DmhhhmmDDhmD
..DDmmhhhmnnD
....DDnnnnDD
......DDDD`
const sleeping=`
..DDDD.........
.DhhpmD.DDDDDDD
DhpprmDDaaaahahDD
DhrmhmhhhhahhhhhhD
.DmmmhmhmmmmhhhhhmD
..DmhhDmmmmhhhhhmDD
..DhmhhDDhhhwDwDwwDK
..DhmhwwwwwwcwwwwrrD
...DmmmwcctwwwwctcD
....DDnnmmnnttnnDD
......DDDDDDDDDD`
function dormouse(i){
 const a=new Ink(64,64,coat)
 const alert=i===3||i===5,down=i===4
 const dy=[0,-1,0,-2,0,-3][i]
 a.stamp(12,down?38:35+(i===2?2:0),tail)
 if(down){
 a.stamp(22,37,sleeping)
 a.stamp(19,45,'...DDDDDDDDD. ..DhhhmmhmhhD DhhhahhhhnnnD .DDnnnnnnnDD ...DDDDDDD')
 return a
 }
 const left=i===1?2:0,right=i===2?2:0
 a.line(19,44+(i===2?2:0),26,42+dy,p.D,3)
 a.line(19,44+(i===2?2:0),26,42+dy,p.m)
 for(const [x,y]of [[26,left],[34,right]]){
 const travel=y?2:-(left||right?1:0)
 a.line(x,42+dy,x+travel,46-y,p.K,4)
 a.line(x+1,43+dy,x+travel+1,46-y,p.m,2)
 a.stamp(x+travel,46-y,'DnnD DmppD DnpppD DDDDDD')
 }
 a.stamp(24,36+dy,`
 ....DDDDDDD
 ..DmhwwwwthD
 .DmhwwWwwwthD
 DnmhwwwwwwwtnD
 DnmJjJyyyyjjJDD
 DnmJyyjJjyyyJjD
 .DnJyyyyYYyyjJD
 .DnJJjJyyjjjjJD
 ..DDjJjjjJjjJDD
 ...DDnJJJJJnDD
 .....DDDDDDD`)
 a.stamp(22,25+dy,ears)
 a.stamp(25,38+dy,'KJjyyyyyyyyjjK .KJjjjyJjjJJK ..KKJJJJJJKK')
 if(!alert){
 a.stamp(36,37+dy,'...Jmy. ...mjj. .KRRRK KRGRMRK KrRMRMK KmrRMrK .KrrxK ..KKK')
 a.stamp(32,40+dy,'DahhD DcpppD DnppD .DDD')
 }else{
 const y=i===3?27:19
 a.stamp(33,30+dy,'..KK.. .KgwK. ..KK..')
 a.line(35,41+dy,44,y+5,p.K,3)
 a.line(36,41+dy,45,y+6,p.h)
 a.stamp(40,y,'K...K Kh.KhK .KgDhK ..KgK. ..KgK. ...K')
 a.stamp(35,36+dy,'..DDDhD .DcphhD DmpppD .DmmD ..DD')
 a.stamp(19,36+dy,'..DmmD .DcpppD .DnhhD DnnnD .DDD')
 }
 return a
}
const millcoat={...p,D:'2b1d2c',n:'612f32',m:'894037',h:'b55d32',a:'e78942',r:'683233',t:'f6b569'}
const paddle=`
.....DDDDD
...DDmmhmmD
..DmhDmhmDmD
.DmhmmDmmDmD
DmmDmmDmDmmD
DhmmDDmDmmhD
DhDmmDDmmDmD
DmhmDmmDDmnD
.DmDmmDmhmD
.DmmhDmmmD
..DDmmmDmD
....DDmmD
......DD`
function beaver(i){
 const a=new Ink(64,64,millcoat)
 const strike=i===3||i===5,dy=[0,-1,1,-2,1,-3][i]
 const at=i===4?42:strike?(i===5?17:22):36
 const off=strike?12:10
 a.line(25,45,off+6,at+9,p.K,5);a.line(25,45,off+6,at+9,millcoat.m,3)
 a.stamp(off,at,paddle)
 if(strike){
 for(const [x,y]of [[11,at-1],[24,at-3],[16,at-5]])a.stamp(x,y,'..u. .Tu. ul.. l...')
 }
 if(i===4)a.stamp(8,42,'..u.......T ...u..uu.U. ...u.UTuU.. .UuTuUU...U UuUUU...UUU')
 a.stamp(23,45-(i===1?2:0),'DDnnnD DmmhnD DmmhraD DnhhmmD DDDDDDD')
 a.stamp(34,45-(i===2?2:0),'DDnnnD DmmhnD DmmhraD DnhhmmD DDDDDDD')
 a.stamp(21,36+dy,`
 ...DDDDDDDDDDDDDD
 .DhhmmmmmnnmmhhhhD
 DhhmUhhhaaaaatUUhhD
 DhmUUmhhaaatttUUhmD
 DhmlUmhhhhhhaaUUhmD
 DmmuuggUUUUUUUggUmD
 DmmlUuULLllllUuuUlmD
 .DnlUlUlllllullllnD
 .DnlUlUllllULulllnD
 ..DnlUlllllUlullnD
 ...DDLLlllLLlllDD
 .....DDDDDDDDDD`)
 const y=24+dy+(i===4?3:0)
 a.stamp(21,y,`
 ..DDD.......DDDD
 .DahmDDDDDDhaammD
 DhnhhmaaaaaaahmmD
 DhmhahhhhhhhhhhnD
 .DmhhmmhmmmmhhhhmD
 .DmmmKKwhhhhmhhKKwD
 DmmhhKKKhhhmmhhKKKD
 DmhhttmhattKKKKKttmD
 DmhhattattaDKKKDtaaD
 DnmhaataattatattaahD
 .DnnmaDDttttttttmmD
 ..DDnmDnDWWKWWDnDD
 ....DDD.KwwKwwK
 ........KccKccK
 .........KK.KK`)
 a.stamp(21,y-3,`
 .....KKKKKKKKKK
 ....KuTTTuuuuuUK
 ...KuuuuuuUUUUUUK
 ..KUUlUlGGGlUllUK
 ..KLLlllgoglllllKK
 ...KKKLLLLLuuuuuuUKK
 ......KKKKKKKKKKKKKK`)
 a.stamp(20,38+dy,'..DDDD. .DhamhD DhaahhD DmmhmmD .DnmmD ..DDD')
 a.stamp(38,39+dy,'..DDDD .DhamhD DhaahhD DmmhmmD .DnmmD ..DDD')
 return a
}
export function keepers(add){
 for(let i=0;i<6;i++){
 add('dormouse'+i,dormouse(i));add('beaver'+i,beaver(i))
 }
}
