import {Ink} from './ink.mjs'
import {p} from './filigree.mjs'

const linen={...p,K:'1b1a32',b:'352839',n:'57547c',v:'717aa2',d:'384969',a:'9cabc0',c:'c6d6d7',w:'ffeacc',W:'fff9de',L:'243051',l:'245671',U:'267789',u:'40a698',T:'94e9cc',m:'b35a29'}
const crown=`
..................KKKKKKKK
...............KKKbbbggGGggKK
......KKKKKKKKKbbbgggGggggggK
...KKKnvvncwwwWWWWWWWWwwwwcKK
..KKnvacwwWWWWWWWWWwwwwwwwwaK
KKvvaKKKKKKaaaaacwwWwwwwwwwwaKK
KKKKK....KaaacKKacccaaaKKKKccaK
........KaccwnnKKKKKKKKKyGKKcaKK
........KaccnnnnnnnnnnKKggKKKKggKK
........KacwwwwwnnnaaawKKKKgGGGGggKgKK
........KawwwWWWWWWWWWwwKgggggggggggggKKK
........KnaccwwwwwWWwwaKKboooooommbbbbbbbKK
.........KvaaacccccaaKK..KKKKmbbbbbbbbbKK
.........KnnaaaaaaKKK........KKKKKKKKKK
..........KnvacwwwwK
..........KKnvaccwwKK
...........KKnvaacwwK
.............KnnvaawcK
..............KnnvaawK
...............KKnvacK
.................KnnKK`

function laundry(i,attack){
 const a=new Ink(88,80,linen)
 const cloth=attack==='linen',tracks=attack==='tracks',wring=attack==='rinse'
 const ready=i===5,finish=i===4
 const bob=[0,1,-1,0,3,-2][i]
 const x=43,y=57+bob
 // Leg warmers on long, stilted legs. One toe peels off the pavement
 // on each stride and when she signals the first puddle.
 for(const side of [-1,1]){
 const px=x+side*7
 const foot=side<0&&i===1||side>0&&i===2?3:side>0&&tracks?ready?10:7:0
 const knee=side*3-foot
 a.line(px-1,y-12,px+knee-1,54-foot,linen.K,4)
 a.line(px+knee-1,54-foot,px,60-foot,linen.K,3)
 a.line(px,y-11,px+knee,54-foot,linen.g,2)
 a.line(px+knee,54-foot,px+1,60-foot,linen.o)
 a.stamp(px-2,58-foot,'..KKK.. .KoggbK KoggoggKKK KKKKKmmmbK .....KKKK')
 }
 const flap=wring?(ready?11:6):0
 a.stamp(17,y-28-flap,`
 ...K...........KKKKKKKK
 ..KcK.......KKKnnnnnnnnK
 .KwcKK....KKnnaacccaaaKK
 KcwwcaKKKKnnnaacccccccnnK
 KacwwwwwwnnaaccccaaannnvKK
 .KacwWWWWwaaaacccaaannnvvK
 .KvacwwWWwwcccaaaannnvvvnvK
 ..KnvaaccwwccaaaannvvvnnnK
 ..KKnnvvacccaaannvvvnnnvK
 ....KnnnnnnnaannvvvvnnKK
 .KKKnnnvvaannnnnvvnnnK
 KnaacccaaannnnnnnnnnK
 .KnnavacccccaaaannnK
 ...KKnnnvaaaaaannK
 ......KKKKKKKKKKK`)
 a.stamp(x-14,y-30,`
 ..........KKKKKKKKKKK
 ........KKvvaaacccccwK
 ......KKvanvvacccwwwwwK
 ....KKvnnnnvaacwwWwwwwcK
 ...KvvnvnvacccwwWwwwcccK
 ..KvvvnnnnvacccwwwwwwccaK
 .KnvaavnvvvaccccwwwwwccaK
 .KnavnnnvvaacacccwwwwwavK
 KvavnvnaavvvaacaaccwwwavK
 KavnvvvnnnvnaaccacccwwavK
 KnvvnvavvnnvvvvnnnnacvnnK
 KnnnnavvnnnLLLLuuUulllLKK
 .KnnnvaavvLUUTTTTuUuuUlLK
 ..KnnnnvvLUuTTTTTuuuUUllLK
 ...KnnnvLUuuTTTTuuuUuuUlLK
 ...KKKnnlUuuuuuUUUUUUllLLK
 ......KLLuuUUUUUUulllllLLK
 .......KLLUUuuUUUUllllLLK
 ........KKLLLlllllllLLKK
 ..........KKKKKKKKKKKK`)
 const down=finish?7:tracks?5:wring?1:0
 const hx=x-21+(tracks?3:0)+(finish?3:0)+(i===2?1:0)
 const hy=y-51+down
 a.stamp(hx,hy,crown)
 a.stamp(x-11,y-31,`
 ..KKKKKKKKKKKKKKK
 .KyyyGGGGggggggoKK
 KgmmoooggggoommbbK
 .KbbooobbbbbbgggK
 ..KKKKKKKKKKKgmmoK
 ..............KgoK
 ...............KK`)
 // Washing tub, two copper hoops, dark staves, blue foam.
 const tx=x+5,ty=y-13
 a.oval(tx,ty+6,14,4,linen.K)
 a.rect(tx-14,ty,29,7,linen.b);a.rect(tx-13,ty+1,27,6,linen.m)
 for(let j=-11;j<=11;j+=5){a.rect(tx+j,ty,1,8,linen.b);a.rect(tx+j+1,ty+1,1,6,linen.h)}
 a.rect(tx-13,ty+5,27,2,linen.b);a.rect(tx-13,ty+5,25,1,linen.o)
 a.oval(tx,ty,15,5,linen.K);a.oval(tx,ty-1,14,4,linen.h);a.oval(tx,ty-1,12,3,linen.l)
 for(const [u,v,w]of [[-8,0,4],[7,-1,4],[3,-2,4],[-4,-2,4],[2,0,4],[9,0,3]]){
 a.oval(tx+u,ty+v,w,w-1,linen.u);a.oval(tx+u,ty+v-1,w-1,w-2,linen.T)
 a.rect(tx+u-1,ty+v-3,2,1,linen.W)
 }
 if(cloth){
 const yy=ready?y-42:y-28
 for(const side of [-1,1]){
 const reach=side<0?-20:24
 a.line(x+side*7,y-24,x+reach,yy,linen.K,6)
 a.line(x+side*7+1,y-23,x+reach+1,yy+1,linen.a,4)
 a.oval(x+reach+2,yy,4,4,linen.K);a.oval(x+reach+2,yy,3,3,linen.w)
 }
 for(let u=-16;u<=23;u++){
 const h=yy+Math.floor(3*Math.cos((u-3)*.14))
 const end=h+13+Math.round(Math.sin(u*.44)*2)
 a.rect(x+u,h,1,end-h,linen.K)
 if(u>-16&&u<23){
 a.rect(x+u,h+1,1,end-h-2,(u+16)%8<2?linen.c:linen.w)
 a.p(x+u,h+2,linen.W);a.p(x+u,end-4,linen.U)
 }
 }
 a.stamp(x-1,yy+5,'..uu.. .uTTu. ..uuuu .....u ..ll.. .l..l. .llll. ....l. ..ll..')
 for(const u of [-12,17])a.stamp(x+u,yy-2,'KKK KgK KgK KoK .K.')
 }else{
 a.stamp(x-10,y-26,`
 ...KKKKKK
 ..KcwwwwcK
 .KnawwwwwcK
 KnaacccwwwwKK
 KnnnnaaccccwaK
 .KnnnnnaaacccwK
 ..KKnnnaaaaaaK
 ....KKKnnnnnK
 .......KKKKK`)
 if(wring||tracks){
 const h=ready?y-28:y-24
 a.stamp(x+8,h,`
 ....KKKKK
 ...KccwwWK
 ..KcaacwwK
 .KncwwccKK
 .KnaccKK
 KnaaccK
 KnaaacK
 .KnnncK
 ..KKKK`)
 for(let i=0;i<4;i++)a.stamp(x+11+i*2,h+9+i%2*3,'..u .Tu .U.')
 }
 }
 return a
}
export function linens(add){
 for(let i=0;i<5;i++)add('heron'+i,laundry(i,''))
 for(const kind of ['linen','tracks','rinse'])for(const i of [3,5])add('heron'+kind+i,laundry(i,kind))
}
