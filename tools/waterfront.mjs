import {Ink} from './ink.mjs'
import {p} from './filigree.mjs'

const bronze={...p,q:'7c4140',D:'402438',b:'b95c30',o:'e8812e',g:'ffbd47',l:'21556a',i:'9a493f'}
// Two brass wheels, a rotating clock key and a calibrated glass face.
function meter(pose=0){
 const a=new Ink(45,44,{K:'261a2b',D:'69303a',b:'ac4b2a',o:'ed792a',g:'ffb12f',G:'ffce49',Y:'ffe393',w:'fff4cc',r:'ea3b30',B:'492b3a',e:'87453d',H:'f4a550',t:'226d6c',a:'534040'})
 const P=a.pal
 a.stamp(2,19,'..KKKKKKKKK .KYYYYYYYggKK .KoooooooogbK ..KKbKbbbbKKK ...KKKKKK')
 const key=['.KKKK. KggggK KwKKgK KGKKgK KgYYgK KgoobK KwYYgK KGKKgK KGKKgK KooooK .KKKK.','..KKK. .KYggK KGKKgK KggogK .KggK. KYYggK KoKKbK .KoggK ..KKK.','..KK... .KwYK. KGggggK KoooobK .KKKKK.']
 a.stamp(0,[15,16,18,16][pose],key[[0,1,2,1][pose]])
 a.stamp(6,13,`
 .KKK..............KKKKKKKKKK.
 KgYgKK..KKKKKKKKKKYYGGGgggggKK
 .KYgggKKYYwwwwwYYGGGGGggggggoK
 .KGGgogGGGGGGGGGGGgggoooogoogK
 ..KgggooooogggoooogggKbbgggggKK
 .KggggooobboooggggggoKgggggggYK
 .KYggbbbbbbboooogggoooKgggGGgYK
 .KgggggbbbKbbbboggggoooKggGGYgK
 .KgggoooKoooobbbKooooooKggggggK
 ..KggoobKbboooobbbKKbbbKooooogK
 ..KoobbboKbbbbooooobbKKooogggoK
 ...KobbboooKbbbboooooooboooggoK
 ...KbbbboooKKbbbbbbbbbbbbboooK
 ....KbbbbbboooooooooobbbooboK
 .....KDDbbbbbbbbbbbbbbbbbDDK
 ......KDDDDbbbbbbbbbbbbDDDK
 .......KKKKDDDDDDDDDDDDDKK
 ..........KKKKKKKKKKKKKK`)
 a.stamp(18,0,`
 .....KKKKKK...
 ...KKYYYYYgKK...
 ..KYwwwYGGGggK
 .KGwwYGGGgggggK
 .KYwYGGgggggggK
 KGYGGGGgggKKggK..
 KYGGGGgggKwKKggKKKKKK
 KYGGGGgggKKKKgKYYgggoK
 KGGggggggKKKggKoooorbK
 .KggggggooggggKbbbKKK
 .KggggggooggggKKKK
 ..KggogggggoobbK
 ...KoggggggoobK
 ....KooogoooobK
 .....KbooooooK
 ......KDDDDDDK`)
 a.stamp(16,13,'.KKKKKKKKKKKKK KYYgggggggggoK KgooooobbbbbK KbDDDDDDDDDK .KKKKKKKKKK')
 a.rect(10,27,25,5,P.K)
 a.rect(11,28,23,2,P.o)
 for(let x of [14,31]){
 a.oval(x,32,5,5,P.K);a.oval(x,32,4,4,P.b);a.oval(x,31,3,3,P.g)
 a.oval(x,32,2,2,P.D);a.p(x,31,P.w);a.p(x,32,P.o)
 a.rect(x-2,28,4,1,P.Y)
 }
 a.oval(22,22,11,11,P.K);a.oval(22,22,10,10,P.b)
 a.oval(22,21,10,9,P.g);a.oval(22,22,9,9,P.D)
 a.oval(22,22,8,8,P.G);a.oval(22,22,8,7,P.Y);a.oval(22,21,7,6,P.w)
 for(let k=0;k<9;k++){
 const t=-2.96+k*.336
 a.line(22+Math.cos(t)*6,22+Math.sin(t)*6,22+Math.cos(t)*7,22+Math.sin(t)*7,k>5?P.r:P.D)
 }
 a.stamp(17,26,'BBBBBBBBBBB BttYwwYtttB .BBBBBBBBB')
 a.rect(12,18,1,4,P.w);a.rect(13,16,2,3,P.w);a.rect(15,14,2,1,P.w)
 return a
}
export function waterfront(add){
 add('meter',meter());for(let f=1;f<=3;f++)add('meter'+f,meter(f))
 for(const i of [0,1,2])add('bed'+i,bed(i))
 add('bank',bed(3,false));add('lock',hydraulic())
 for(let i=0;i<8;i++){
 add('axle'+i,millstone(i,false))
 add('capstan'+i,millstone(i,true))
 }
}

// A raised bed and the terraces share a cut sandstone course. The blooms,
// fruiting tips and dark lower silhouettes change with the buried street.
const gardenPal=[
 ['203039','204b40','33653b','528a37','78a93e','add347','dfdf62','fdf4a1'],
 ['332236','4c2b36','813c31','a54427','d46523','ee8f31','ffbe3a','ffe279'],
 ['142038','1a3143','264451','355767','417270','608e76','85a579','b6d59a'],
 ['24223a','352f38','534330','726531','8e8531','aca03e','cebb45','e7d877']
]
const sprig=`
...743..5...
..67654564..
.4645567554.
.4543555346.
..33545345..
...232341...
....1112....`
function bed(phase=0,plot=true){
 const a=new Ink(54,55,p,92711+phase*256+(plot?2:0))
 const pal=gardenPal[phase],g=Object.fromEntries(pal.map((c,i)=>[i,c]))
 const brick=['231c2b','432c35','6c413a','91533b','a4784b','c99659','f8cc7f']
 // Curved stone retaining wall with alternating keystones, inset oak slats and brass corners.
 a.oval(27,36,22,12,brick[0])
 for(let j=0;j<2;j++){
 const y=35-j*7
 a.oval(27,y,22,11,brick[1])
 a.oval(27,y-1,21,11,brick[3])
 for(let i=0;i<8;i++){
 const t=(i+.45*j)/7.5*Math.PI
 const x=Math.round(27+21*Math.cos(t)),q=Math.round(y+10*Math.sin(t))
 a.line(x,q,x,q-7,brick[1]);a.line(x+1,q-2,x+1,q-6,brick[4])
 }
 a.oval(27,y-5,21,10,brick[0])
 }
 a.oval(27,24,22,11,brick[5])
 a.oval(27,24,19,9,brick[1])
 if(plot)for(const x of [11,35]){
 a.stamp(x,32,'KKKKK KgmBK KghmK KgbmK KhnbK KqnBK KKKKK')
 }
 const clusters=plot?[[15,21],[35,20],[25,21],[22,26],[12,26],[39,27],[30,27]]:[[10,22],[24,16],[19,28],[15,14],[32,14],[38,22],[23,20],[29,28],[11,25],[37,29]]
 for(const [i,[x,y]] of clusters.entries()){
 const size=plot?6:9
 a.oval(x,y+2,size+1,size-2,pal[1])
 a.oval(x,y,size,size-1,pal[2])
 a.oval(x-1,y-2,size-1,size-3,pal[3+i%2])
 for(let q=0;q<3;q++)a.stamp(x-7+a.n(-2,4),y-8+a.n(-3,3),sprig,g,i%2)
 for(let j=0;j<9;j++){
 const u=x+a.n(-size+2,size-3),v=y+a.n(-3,3)
 a.line(u,v,u+1,v-1,pal[a.n(2,6)])
 }
 }
 for(const [x,y]of [[11,23],[32,12],[15,13],[33,28],[20,25],[41,21]]){
 if(plot){
 a.stamp(x-3,y-3,'..ff.. .fgwf. fwGwwf .wwff. ..f..',{w:phase===0?'fff4bb':phase===1?'ffd873':'abc9c3',g:'ffb04b',G:'fff5c4',f:phase===0?'de7953':phase===1?'d2692c':'547e8d'})
 }else{
 a.stamp(x-2,y-2,'..JJ. .jJR. .bRRo .bboo ..B..',{...p,J:'6a842b',R:'fcbf29',o:'d56c18'})
 }
 }
 for(const x of [17,42]){
 const y=x===17?31:29
 a.stamp(x,y,'..j. .jjJ jJy. Jj.. .J.. Jjj. .yy.',{j:pal[3],y:pal[5],J:pal[1]})
 }
 return a
}

const metal=['1f192f','32263c','5a3940','80463a','bf6634','df853a','f5b54e','ffe493']
const stone=['17172f','293046','39465e','4b5a70','6f7a84','9da195','b9b69b','edd9ad']
function millstone(frame,brass){
 const a=new Ink(54,55,p),c=brass?metal:stone
 const x=27
 a.oval(x,35,22,12,c[0]);a.oval(x,32,21,13,c[2])
 for(let i=-20;i<=20;i++){
 const v=Math.sqrt(1-(i/21)**2)
 const dark=i>=6?2:4
 a.rect(x+i,26,1,6+12*v,c[i%7===0?1:dark])
 if(i%7===-1||i%7===6)a.rect(x+i,27,1,5+12*v,c[dark+1])
 }
 a.oval(x,28,21,12,c[1]);a.oval(x,26,22,12,c[0])
 a.oval(x,25,21,12,c[5]);a.oval(x,25,20,11,c[4])
 a.oval(x,25,17,9,c[1]);a.oval(x,24,16,8,c[3])
 for(let j=0;j<8;j++){
 const b=(j+frame/8)*Math.PI/4
 const cx=Math.cos(b),cy=Math.sin(b)
 a.line(x+6*cx,24+3*cy,x+20*cx,24+11*cy,c[1],2)
 a.line(x+6*cx,24+3*cy-1,x+19*cx,24+10*cy-1,c[6],1)
 if(brass){
 const xx=x+22*cx,yy=24+12*cy
 a.oval(xx,yy,4,3,c[0]);a.oval(xx,yy-1,3,2,c[4]);a.line(xx-2,yy-2,xx+1,yy-2,c[6])
 }
 }
 a.oval(x,24,9,6,metal[1]);a.oval(x,23,8,5,metal[5]);a.oval(x,22,7,4,metal[7])
 a.rect(21,13,13,10,metal[0]);a.rect(22,14,11,8,metal[4]);a.rect(22,15,3,7,metal[6]);a.rect(30,14,2,9,metal[2])
 a.oval(x,13,7,4,metal[1]);a.oval(x,12,6,3,metal[6]);a.oval(x,12,4,2,metal[3])
 a.rect(25,11,4,2,metal[1]);a.rect(22,11,2,2,metal[7])
 return a
}
function hydraulic(){
 const a=new Ink(54,55,p),c=stone,b=metal
 a.oval(27,37,23,11,c[0]);a.oval(27,35,22,10,c[3]);a.oval(27,33,22,10,c[5])
 a.oval(27,33,20,9,c[1])
 for(let i=0;i<3;i++){
 const y=16+i*7
 a.rect(9,y,37,9,c[0]);a.rect(10,y+1,35,6,c[3])
 a.rect(13,y+1,31,1,c[4]);a.rect(17+i*8,y,2,7,c[1])
 }
 for(const x of [7,36]){
 a.rect(x,11,10,29,b[0]);a.rect(x+1,13,8,24,b[3])
 a.rect(x+1,14,3,21,b[5]);a.rect(x+5,12,2,23,b[4])
 a.rect(x+2,13,1,12,b[6]);a.rect(x+1,35,7,2,b[2])
 for(const y of [12,27]){
 a.rect(x-1,y,12,5,b[1]);a.rect(x,y,9,3,b[5]);a.rect(x,y,7,1,b[7]);a.rect(x+4,y+1,2,2,b[2])
 }
 }
 a.oval(27,15,20,8,c[0]);a.oval(27,13,20,8,c[4]);a.oval(27,12,17,6,c[6])
 a.oval(27,13,15,5,c[0]);a.oval(27,14,14,4,p.l)
 for(let x=17;x<40;x+=6)a.rect(x,14+x%3,3,1,p.u)
 a.stamp(20,15,`
 .....KKKKK
 ...KKggGggKK
 .KKgGYYYYYggKK
 KgGKKKKKKKKKgoK
 KggKLLLuuLLKogK
 KoKLLLuTTuLLKoK
 KoKLLuTWTTuLKoK
 KbKLLuTTTuuLKbK
 KbKLLUuuuuULKbK
 .KbKLLUUULLKobK
 ..KboKKLLKKobK
 ...KbbogggoqK
 .....KKKKKKK`)
 for(const x of [18,26,34]){
 a.rect(x,31,3,10,'216472');a.rect(x,31,2,9,'39a19e');a.rect(x,31,1,5,'87d3ba')
 }
 return a
}
