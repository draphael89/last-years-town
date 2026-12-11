import {Ink,rgba,mix,scratch} from './ink.mjs'
import {ink} from './tones.mjs'
export const p={...ink,Y:'ffe8a1',E:'f1af5e',e:'d4793a',q:'89412c',R:'f97f46',M:'da3c37',x:'af2836',X:'70273c',Z:'181628',N:'302232',B:'52303b',C:'f9ceb0',A:'ffefd3',O:'fff7c4'}
const bronze=['21172b','59303b','8e4435','b86434','e4933d','ffbd52','fff8b7']
const nearEar=`
.KKKK
KkkkKK
KKKKkkK
.KkkkkKK
.KsKKkkK
.KccKKkK
..KwccKKK
..KwwwwcK
..KWwppwcK
...KWwpawcK
...KwwppwcK
....KwwpawK
....KwwppwcK
.....KwwpwwK
.....KcwppwcK
......KcwpwwK
......KbggGGK
.......KgbbbK
.......KwwccK
........KwcK`
const farEar=`
......KKK
.....KkkkK
....KkkKKK
...KkkKKkK
...KkkKKsK
..KkKKsccK
..KccwwwcK
..KwWWwwcK
.KwWWppwcK
.KWWppawcK
.KWwppacK
.KWwpawK
KwWwpwcK
KwWppwcK
KwwpwcK
KwwwwcK
KwwwcK
KcwcK
.KcK`
const cheek=`
.........kkk......k
.......kkwWWkk..kkwk
......kwWWWWWWkkWWWwk
.....kwWWWWWWWWWWWwwck
....kwWWWWWWWWWWWWWwwck
...kwWWWWWWWWWWWWWWwwwck
..kwwWWWWWWWWWWWWWWwwwwk
..kwwWWWWWWWWWWWWWWwwwwck
.kwwWWWWWWWWWWWWWWWWwwwwk
.kwwWWWWWWWWWWWWWWWWwwwwk
.kkwWWWWWWWWWWWWWWWWwwwwk
.kwWWWWWWWWWWWWWWWWWWwwwk
kwWWWWWWWWWWWWWWWWWWWWWwwkk
kwwwWWWWWWWWWWWWWWWWWWWWwwwk
.kcwwWWWWWWWWWWWWWWWWWWWwkkk
.kcwwwwwWWWWWWWWWWWWWWWWWwk
.kccwwwwwwwWWWWWWWWWWWWWwck
kcccccwwwwwwwwwwwwwwwwwcck
kkkccccccwwwwwwwwwwwwcckk
...kssccccccccccccccckk
....kkssssccccccccckk
......kkkksssssskkk
..........kkkkkk`
const neck=`
..........KKKKKKKKKK
.......KKKrrrrggggggKK
.....KKggggggggGGYggggKK
...KKgggGGYYYgggggggggggK
..KgYYYggggggggggoooooggK
.KgooggggggggoooobbbboooK
KoobboooooooooobbgggggggK
KoggobbbbbbbbggggggggooK
.KbgggggggggggggoooobbKK
..KboogggggggoobbbKKLuuK
...KbbbbbbbbbbKLLLLllUUK
..KUUuULLLLLLLLLLulUULLLK
.KUTTUUlLLLulLLLggolLLLlK
KUTTUUUUlLLLlggooolLLLgULK
KUuuUUlLlllgoobLLLlllllLLK
KUUUUllLLgoobLLllllLLLlllK`
export function portrait(coat=0,face=0){
 const a=new Ink(52,54,{...p,...[{}, {g:p.u,G:p.T,o:p.U,b:p.l,r:p.L,Y:p.W},{g:'74b5f4',G:'9fe9ff',o:'4273bd',b:'32458b',Y:'cfecff'},{g:'eb84a8',o:'bb4d7f',b:'883767',G:'ffbfd1',Y:'ffc8e7'}][coat]})
 // The tips and the loose end of the scarf cross the outside of the portrait mount.
 const blink=face===1,hurt=face===2,tired=face===3
 let x=10,y=15+(hurt?2:blink?1:0)
 a.stamp(x+14,y-15,farEar)
 a.stamp(8,34,neck)
 a.stamp(4,39,'......KKKK ...KKKggggK .KKgoobgggK KggggoobggK KooggobbgoK .KbobbogooK ...KogobbK ..KgoobK .KgggbK KbobK KbK')
 a.stamp(x+2,y-14,nearEar)
 a.stamp(x,y,cheek)
 if(blink||hurt){
 a.stamp(x+9,y+10,hurt?'kk... .kkk. ...KK .KKk. kk...':'Kkk.. .KKKK ..kkk')
 a.stamp(x+22,y+10,'..kk .KKK ..kk')
 }else{
 const eye=`..KKKK
.KKkkKK
.KWKKKK
.KKKKKK
.KKLLLK
.KlUUlK
..KKKK`
 a.stamp(x+10,y+8,eye)
 a.stamp(x+21,y+8,'KKK. kkkK KWKK KKKK KLLK KUuK .KK.')
 a.stamp(x+9,y+6,tired?'..kkk .kk..':'kk.... .kkk..')
 if(tired){a.stamp(x+10,y+8,'wwwwww wwwwww kkkkkk');a.stamp(x+22,y+8,'ww. ww. kk.')}
 }
 a.stamp(x+18,y+14,'..kkk .kkk. ..k.. k.k.k .k.k.')
 a.stamp(x+7,y+14,'CpppC .ppC.')
 a.stamp(x+23,y+14,'Cpp.')
 a.stamp(x-1,y+13,'.s...s. ..s.s.. .....ss .ss....')
 a.stamp(x+2,y+1,'.kceggok .kgggobk ..bboobk')
 if(hurt)a.stamp(x+7,y+5,'...BqB ..BYYq .BYYB BYYB .BB')
 return a
}
export function medallion(coat=0,face=0){
 const a=new Ink(54,56,p),x=24,y=29
 for(const [r,i,j] of [[22,0,2],[22,0,0],[21,2,0],[20,5,-1],[19,3,0],[18,0,0]])a.oval(x,y+j,r,r,bronze[i])
 a.oval(x,y,17,17,'225460')
 a.oval(x-2,y-1,15,15,'289a92')
 for(let j=0;j<18;j++){const t=j*Math.PI/9
 a.oval(x+Math.cos(t)*20,y+Math.sin(t)*20,1,1,j<8?p.q:p.Y)}
 const n=portrait(coat,face)
 a.put(n,0,0,1,(c,u,v)=>v<22||Math.hypot(u-x,v-y)<18.85||v>37&&u<13?c:0)
 a.stamp(29,46,'............KK....K ......KK...KUuK..KjK ....KKyuK.KUuK.KjyjK ...KJyyjK.KuK.KjyjK ..KgKjjJKuuKKJjjJK .KgGgKJKuuJjjJKK KgGggoKJJK.KK .KogoK ..KbK ...K')
 a.stamp(3,25,'.KK .KgK KgGgK .KgK .KK')
 return a
}
const fruit=`
...KKK..KKK
..KRRRKKRRRK
.KROORRRRRRMK
.KROGRRRRRMMK
.KRRRRRRRMMxK
.KMRRRRRMMMxK
..KMRRRMMMxK
...KMMMMMxK
....KMMMxK
.....KMxK
......KK`
function heart(empty=false){
 const a=new Ink(14,13,empty?{...p,R:p.d,M:p.B,x:p.N,O:p.v,G:p.v}:p)
 a.stamp(0,1,fruit)
 return a
}
function wing(){
 const a=new Ink(23,16,p)
 a.stamp(0,0,`...............KKKKKKK
..........KKKKKggYYYgK
........KKggggggoooKK
.....KKKggggobbbKKK
...KKggggbbbggggggK
..KgggbbbgggooooKK
.KgbbbgggbbbKKKK
.KbgggbbbgggggK
.KgbbbgggggoKK
.KbbggggobKK
KggoobbbKK
KbbobKK
.KKK`)
 return a
}
function stamp(){
 const a=new Ink(16,16,p)
 a.stamp(0,0,`...KKK.KKK.KKK
..KYYgggggggggK
..KYggggYoooogK
.KgggbbbggggogK
.KggbgggbbgogK
.KggbbgggbgogK
.KggggbbbbgogK
KggggbgggggogK
KgggggbggggogK
KgggggbgggoogK
.KgggggggoooK
.KooggoooggK
..KKK.KKKKK`)
 return a
}
export function needle(){
 let a=new Ink(25,15,p)
 a.stamp(0,1,`..................KKKK
.................KggggK
.................KgGGgK
................KgoobK
...............KgoobK
.............KKgbbbK
.........KKKKYYgooK
.....KKKKYYYggoobK
.KKKKYYYggoobbKKK
KggggggbbbKKKK
.KbbbKKKKK
..KKK`)
 return a
}
function sprig(){
 const a=new Ink(22,22,p)
 a.stamp(0,0,`................KKKK
...............KjyyK
..............KjyjJK
......KKKK...KjyjJK
......KyyjK.KjyjJK
.......KjyjKjJKKK
........KjyyJK
........KjyjJK
...KKKKKJyKmgK
...KyyjjJKKgK
....KyyjjJKgK
.....KjjJKgK
......KKKgK
.......KgK
......KgK
.....KKK`)
 return a
}
function seal(){
 const a=new Ink(31,31,p)
 a.stamp(0,0,`.........KKKK....KKKKK
......KKKMxMMKKKKMMMxKK
.....KMMxxMMMMMMMMxxxMMK
....KMMMRRRRRRRRMMMMxxMMK
..KKMMRRMMMMMMMMMRRRMxxMxKK
.KxMMRRMMMxxxxMMMMMRRMxxMMK
.KMMRRMMxxMMMMxxMMMxxRMxxMxK
.KMMRMMxMMMRRMMMxMMMxxMxMMxK
KxMRRMxMRMMgggMMxxxMMxMxxMMK
KMMRMxMRRMoYYYggMMxMMxMMMxMK
KMMRMxMRMMoYYgbgYMMxMxMMMxMK
KMMRMxMRMMoYgbgbgMMxMxMMMxMK
KMMRMxMRMMobgbbgYMMxMxMMMxMK
KMMRMxMRRMMqgggYgMMxMxMMMxK
KMMRMxMRRMMMqqqggMMxMxMMMxK
KMMRMxMMRRMMoYgMMMxMMxMMMxK
KxMRMMxMMMMMgbgMMMMMxxMMxxK
KxMMRMMxMMMMgbgMMMMxxMMxxK
.KxMMRMMxxMMgbgMMxxxMMxxMK
.KxxMRMMMMxxxxxxMMxxMxxMMK
..KxMMRRMMMMMMMMMMxxxxMMK
...KxxMMRRxMMMMMxxxMMxMK
....KKxxMMRRRRRRRRxxKKK
......KKxxMMMMMMxxxKK
........KKKKxxxKKKKK
............KKK`)
 return a
}
function feather(){
 const a=new Ink(25,18,p)
 a.stamp(0,0,`............KKKKKKKK
..........KKUUuTTuK
........KKUUuuTTuK
.......KUUuTTTuuK
......KUUuTTuUUK
.....KUUuTTuUKK
....KluTTuUKK
.....KTTuK
....KTTuKK
...KggoK
..KgoK
.KgoK
KogK
KK`)
 return a
}
export function copperTab(pause=true){
 let a=new Ink(27,28,p)
 a.stamp(1,0,`........KKKKKKKK
.....KKKgYYYYYYgKKK
...KKgYYgggggggggggKK
..KgYYggobbbbbbooggogK
.KgYggobbbKKKKKbbbooogK
.KYggobKKKKKKKKKKKboogK
KgYgobKKkddddddkKKKboogK
KYggbKkdddddddddkKKKbogK
KYggbKkddddddddddkKKbogK
KYggbKkddddddddkKKKKbogK
KYggbKkdddddddkKKKKKbogK
KYggbKkddddddkKKKKKKbogK
KYggbKkdddddkKKKKKKKbogK
KYggbKkddddkKKKKKKKKbogK
KYggbKkdddKKKKKKKKKKbogK
KgYgbKkddKKKKKKKKKKKbogK
KgggbKkdKKKKKKKKKKKKbogK
.KgggbKkKKKKKKKKKKKbogK
.KogggbKKKKKKKKKKKbogK
..KbogggbKKKKKKKKboggK
...KbogggbbbbbbbboggK
....KboggggggggggogK
.....KKboggggggobKK
.......KKKbbbbbKK
..........KKKK`)
 if(pause){for(let x of [9,15]){a.rect(x-1,7,5,11,p.K);a.rect(x,7,3,9,p.Y);a.rect(x,7,3,2,p.O)}}
 return a
}
export function ornaments(add){
 for(let c=0;c<4;c++)for(let f=0;f<4;f++){add('cameo'+c+f,medallion(c,f));add('portrait'+c+f,portrait(c,f))}
 add('heart',heart());add('hollow',heart(true));add('stamp',stamp());add('wing',wing());add('sprig',sprig());add('seal',seal());add('quill',feather());add('nail',needle());add('pause',copperTab());add('sound',copperTab(false))
}
if(process.argv[1].endsWith('filigree.mjs')){
 let out=new Ink(1160,490)
 out.rect(0,0,1160,490,'927054')
 for(let i=0;i<4;i++){out.put(medallion(i,i),i*288,0,5);out.put(medallion(i,i),i*288,327,1)}
 let k=0
 ornaments((name,s)=>{if(!name.startsWith('cameo')&&!name.startsWith('portrait')){out.put(s,k,389,3);k+=s.w*3+15}})
 out.save(scratch+'/trims.png')
}
