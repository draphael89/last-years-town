import {Ink,scratch} from './ink.mjs'
import {ink} from './tones.mjs'

const p={...ink,D:'3b2337',n:'723335',m:'bb5931',h:'ec8d3c',A:'ffd57a',S:'b26a62',t:'dc9271',i:'7e4758',J:'123648',b:'a13936'}
const mane=`
......DDDDDD
....DDAAWhhhDD
...DAWhAhhhhhmD
..DmhAmhmntttthD
..DmmnmmmttwwwttD
.DhmhnnmhtwWKKwtD
.DmhnrrnhtwKKKwtwDD
.DnnnprnmtwwKwwwwwwDDK
..DmhtthttcwwwwwAtwppKK
..DnmnttttttwwwKSSDDDK
...DDnittwwwwwwtDD
.....DDiinnttSDD
.......DDDDDDD`
const cap=`
....KKKKKKK
..KKuUuUUUUUK
.KuUUUUGgUUUlK
.KUUllllgllllK
.KLolggghhhhgKK
.KKLLLKKKKKKKKKK
...KKKlllllllLlK
......KKKKKKKKK`
const scales=`
.........DDDDD
......DDDAWhAhDD
....DDAAhhGmhhhmD
...DAhhhmnmhAmnmD
..DAhhmnnmAhhmnD
.DhhmnnmhAhhmnD
.DmnnmAghhmnnmD
DmhAAhhhmnnmhhD
DhAhhmmnnmhhmnD
DhhmnnnmAhhmnnD
DmnmmhhhhhmnnD
DnmmhhmmnnnmD
.DmhmnnnmmnD
.DnnnmhhhmmD
..DmhmmnnnD
..DnnnnnDD
...DDDDD`
const tail=`
.............DDDDD
..........DDDAghmmD
........DDhAhhmmmnD
.....DDDhhmmnnnmhnD
...DDmhmnnnmhAmmnD
.DDmmnnmhhhhhmmnD
DnhnnmhhhmmnnnnD
DhnhhmmnnnnmDDD
.DmnnnnmmDDD
..DDDDDDD`
const parcel=`
.DDDDDDDDDDD
DWwwwwwWWwwD
DwstwwwwwscD
DwwsswwsswwD
DwwccffccwwD
DwccfFpfcctD
DtsttXXttstD
DccccccctttD
.DDDDDDDDDD`
const paw=`..DDD .DtthD .DthmDD DhmmnnnD DtnnnWAD .DDDDDDD`
const curl=`
.........DDDDDDDD
......DDDAWWhhAhhDD
....DDAhmAhhhmmmmAhDD
...DAAhmmhmmmnhhmhhhnD
..DAhhmnmhnnnhAhmnnmnD
.DAmmnmhAhmnhhmmnhhhhnD
.DmnhhhhmnmmnnnmhhhmnnD
DhhAhhhmnnnnhAAhhmnnhhnD
DhhmmnnmhAmmhhhhmnnhhmnD
DnnnnhAhhmmmnnmnhhhhmnmD
DmhhhmnnnDDDDnnnmmnnhhmD
DAhmnnnDDttttDDnnhhhhmnD
DhmnnhDnwwtwwtwDmnmnnmmD
DnnmhmDtwwKWwwwtDnnmhmmD
DhmhmnDtwwKKwwwwDmhhmmnD
DhhmnnDttwwwwwwDnmhmnnnD
.DmnnmmDDttttDDnnnmmhhD
.DmmhhmmDDDDDnnmhhmmmmD
..DhmmnnnmmnhhmmnnnnnD
...DnnmhmmmnnnmmhhmmD
....DnhmmmmnnhmmmnnD
.....DDnnnnnnnnnDD
.......DDDDDDDDD`
function pella(i){
 const a=new Ink(64,64,p)
 const dy=[0,-1,0,2,-3,0][i]
 if(i===5){
 a.stamp(20,27,curl)
 a.stamp(26,23,cap)
 a.stamp(33,38,parcel)
 a.stamp(26,43,'..DDDDDDDD ..DAhhmhmD .DhmmnnnnD DnnnnnmhD .DDmmmnD ...DDDD')
 return a
 }
 // Her tail drops to the cobbles as the counterweight goes up.
 const extended=i===4,wind=i===3
 a.stamp(i===3?17:i===4?6:7+(i===2?2:0),[39,36,39,39,40][i],tail)
 const x=wind?19:extended?15:17,y=28+dy
 a.stamp(x+(i===1?10:13),44-(i===2?2:0),paw)
 a.oval(x+14,y+10,10,9,p.D)
 a.oval(x+14,y+10,9,8,p.i)
 a.oval(x+15,y+11,6,6,p.t)
 a.oval(x+15,y+11,5,4,p.w)
 a.stamp(x,y,scales)
 a.stamp(x+4+(i===2?3:0),44-(i===1?2:0),paw)
 a.stamp(x+9,y+6,'...KKKKKKKKKK ..KuuuuUuUUK .KlUullllllK .KLlLlGglLK KgggLllLLK KgLhLLLLK KghKgLLK .KKKKKK')
 const dx=x+(extended?10:wind?7:9)
 a.stamp(dx,y-3+(wind?1:0),mane)
 a.stamp(dx,y-7,cap)
 if(extended){
 a.stamp(x+17,y+10,'.......KKK ....KKKwwK ..KKwwttKD KKwwwwttKK KtttttKK ..KKKK')
 a.stamp(9,37,'....DDDDD ...DhhmmhD ..DAhmmmnD .DhmnDDDD DmnnD .DDD')
 }else{
 a.stamp(x+15,y+(wind?7:9),parcel)
 a.stamp(x+12,y+12,'..DDD .DttwDD DhmtwwD .DhmmD ..DDD')
 }
 return a
}
const mark=`
....DDDDDDDDD
..DDXffffffffDD
.DfffFFFFFFFfffD
DfFWwwwwwwwwwWFfD
DfWwFtwwwwwtFwWfD
DfwttXFFwFFXttwfD
DfwwwtXfffXtwwwfD
DfwwtXfGHgfXtwwfD
DfwFwtXgggXtwFwfD
DfFwwwwXXXwwwwFfD
.DfffFFFFFFFfffD
..DDXffffffffDD
....DDDDDDDDD`
function registered(i){
 const a=new Ink(17,13,p)
 a.stamp(0,0,mark)
 if(i===1){a.line(2,2,8,2,p.W);a.p(1,3,p.F)}
 if(i===2){a.line(10,2,13,2,p.W);a.p(13,3,p.W);a.p(14,4,p.W)}
 if(i===3){a.line(11,10,13,10,p.W);a.p(14,9,p.W)}
 return a
}
export function postmarks(add){
 for(let i=0;i<6;i++)add('pangolin'+i,pella(i))
 for(let i=0;i<4;i++)add('registered'+i,registered(i))
}
if(process.argv[1]?.endsWith('pangolin.mjs')){
 const sheet=new Ink(288,116)
 for(let j=0;j<2;j++){
 sheet.rect(0,j*46,288,46,j?'422841':'80615b')
 for(let i=0;i<6;i++){
 const pose=pella(i)
 sheet.put(j?pose.flip():pose,i*48-8,j*46-12)
 }
 }
 sheet.rect(0,92,288,24,'594351')
 for(let i=0;i<4;i++)sheet.put(registered(i),48*i+13,96)
 const big=new Ink(1440,580)
 big.put(sheet,0,0,5)
 big.save(scratch+'/pella-art.png')
}
