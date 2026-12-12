import {Ink, mix,scratch} from './ink.mjs'
import {p,portrait} from './filigree.mjs'
import {animal,hermit} from './locals.mjs'
import {deep,leaves,canopy,spring,flower,tree} from './garden.mjs'
import {well,box,facade,terra,pine,cord} from './town.mjs'
import {press} from './press.mjs'
const page=['9b542f','b87341','c78a4d','dfa05e','e9b76f','f2ce85','ffdf99','ffe8ad','ffefc0','fff6d3']
function folio(){
 const a=new Ink(356,227,p,39)
 // Indigo envelope, one turned back corner and the accumulated edge of several annual receipts.
 const edge=[16,8,321,7,337,19,338,180,335,207,315,217,27,217,12,207,5,38]
 a.poly([25,4,331,17,350,108,339,207,316,217,283,213,35,225,21,193,6,33],p.Z)
 a.poly([26,7,331,19,348,107,336,203,316,213,283,210,37,221,24,192,9,33],p.l)
 for(let i=1;i<=6;i++){
 let pts=edge.map((z,n)=>z+(n%2?8-i:6-i))
 a.poly(pts,i===1?p.Z:i===3?p.B:page[i-1])
 }
 const x1=11,x2=340,y1=10,y2=213
 for(let j=0;j<4;j++){
 for(let i=x1;i<x2;i++){
 let s=j%2===0?1:-1
 const d=i-x1,rev=x2-i
 const corner=Math.max(0,7-d,j<2?10-rev:19-rev)
 const curl=Math.floor(Math.sin(i*.028)*1.3+Math.cos(i*.036)*.7)
 const tear=i<43||i>318?Math.floor(a.rand()*2):i>72&&i<82?2:i>220&&i<230?1:0
 let y=s===1?y1+corner+curl+tear:y2-corner+curl-tear
 if(j<2){
 if(s===1)a.rect(i,y,1,107,page[7])
 for(let k=0;k<100+(s===1?2:3);k++)a.p(i,y+s*k,page[7])
 }
 for(let k=0;k<6;k++)a.p(i,y+s*k,page[s===1?[3,5,9,8,8,7][k]:[2,4,4,5,6,6][k]])
 if(j>1&&a.rand()<.024)a.rect(i,y+s*a.n(4,6),a.n(3,6),1,page[5])
 }
 }
 a.rect(11,57,329,117,page[7])
 for(let j=0;j<950;j++){
 let x=a.n(13,333),y=a.n(20,203)
 let near=x<26||x>317||y<25||y>194
 a.rect(x,y,near?a.n(1,4):a.n(1,2),1,near?a.pick([page[5],page[6],page[8]]):a.pick(['ffe3a5','ffecb4']))}
 for(let i of [12,337]){
 for(let j=25;j<193;j+=a.n(4,16)){
 const x=i+a.n(-1,1)
 a.rect(x,j,1,a.n(3,12),page[5]);a.rect(x+2,j,1,4,page[8])}}
 for(let j=0;j<12;j++){
 const y=a.pick([a.n(20,36),a.n(188,204)])
 const h=a.n(3,13)
 a.stroke([12,y,12+h,y+1,18,y+2],page[5])}
 for(let y of [19,204]){
 for(let x=30;x<319;x++)if(a.rand()<.95)a.p(x,y,page[3])
 for(let x=34;x<315;x+=7)a.rect(x,y+(y===19?2:-2),4,1,page[5])}
 for(let x of [24,327])for(let y of [18,195]){
 a.stamp(x-3,y,'...b... ..bg... .gbgb.. bgbgbgb ..bgb.. ...b...',{b:page[2],g:page[6]})}
 // The missing lower corner curls over the recipient's copy.
 a.poly([315,211,334,187,343,188,344,211,338,218,316,218],0)
 a.poly([312,212,336,185,339,185,335,201,326,207,316,213],p.n)
 a.poly([315,210,337,187,334,200,325,206],page[2])
 a.poly([312,210,315,191,337,186,329,196,315,209],page[4])
 a.poly([312,209,317,191,337,186,325,194],page[8])
 a.line(315,193,336,186,page[1])
 // Edge stitch in faded blue along the filed side of the letter.
 for(let i of [30,68,110,153,187]){
 a.oval(17,i,3,3,page[8]);a.oval(17,i,2,2,p.B)
 a.line(8,i-2,16,i,p.Z,2);a.line(8,i-3,16,i-1,p.U)}
 a.rect(8,27,2,159,p.L);a.rect(8,27,1,159,p.u)
 return a
}
function brush(){
 const a=new Ink(270,36,p,7355)
 for(let i=0;i<36;i++){
 let x=a.n(1,5)+(i<5||i>31?a.n(2,11):0),u=a.n(260,270)
 let tone=i===0||i===35?p.g:i<=2||i>=33?p.l:a.pick(['1e7074','1e7074','1f7276'])
 if(i===0||i===35){x+=18;u-=26}
 a.rect(x,i,u-x,1,tone);if(i%3===0)a.rect(u-4,i,3,1,p.U)
 if(i%2===0)a.rect(x+1,i,a.n(1,4),1,p.U)}
 return a
}
import {ida} from './ida.mjs'
import {cuckoo} from './cuckoo.mjs'
function philately(who,frame=0){
 const a=new Ink(102,105,p,2225)
 const warm=who==='lost'||who.startsWith('older')||who==='roan'||who==='pip'
 const water=who==='fen'||who==='crab'
 const sky=warm?['e98655','ffd28d','ffe9a0']:water?['315d85','5395a1','93dab6']:['49b3ba','afe0bc','ffe888']
 const rim=warm?p.n:water?p.L:p.z
 a.rect(10,11,78,89,p.K)
 a.rect(11,12,76,87,'fff6d3')
 for(let i=0;i<2;i++){
 for(let x=14;x<86;x+=6){a.oval(x,i?100:10,2,3,0)}
 for(let y=15;y<99;y+=6){a.oval(i?88:10,y,3,2,0)}}
 a.rect(15,16,68,79,rim)
 for(let y=18;y<92;y++){
 let t=(y-18)/74
 a.rect(17,y,64,1,mix(sky[t<.5?0:1],sky[t<.5?1:2],Math.round(t*14)%7/7))}
 a.oval(62,36,11,11,'ffe491');a.oval(62,36,9,9,'fff4ba')
 for(let i=0;i<14;i++)a.rect(a.n(18,70),a.n(20,47),a.n(3,10),a.n(1,2),sky[2])
 for(let i=0;i<2;i++)for(let x=17;x<=80;x++){
 const y=47+i*14+Math.floor(Math.sin(x/8+i)*5+a.rand()*3)
 a.rect(x,y,1,92-y,water?['41768b','225165'][i]:warm?['da8557','84464a'][i]:['539d7d','256d65'][i])}
 const t=new Ink(64,80,p,8237)
 for(let [x,y]of [[4,47],[63,39],[0,54],[63,64]])tree(t,x,y+19,18,warm?deep[3]:spring[1],-1)
 a.put(t.crop(0,0,64,75),17,17)
 const f=new Ink(100,100,p)
 let id=who.replace(/[0-9]/g,''),coat=+who.at(-1)||0
 if(id==='nell'||id==='older'||id==='lost'||id==='won'){
 f.put(portrait(coat,id==='lost'?3:frame),1,-1,2)
 }else if(['vale','pip','roan','fen'].includes(id)){
 let pic=animal(id,frame)
 f.put(pic.crop(id==='fen'?11:8,30,43,33),id==='roan'?4:id==='fen'?11:3,23,2)
 }else if(id==='ida'){
 f.put(ida(0,true).crop(32,5,48,45),1,10,2)
 }else if(id==='cuckoo'){
 f.put(cuckoo(frame).crop(21,9,35,40),14,7,2)
 }else if(id==='crab'){
 f.put(hermit(frame).crop(8,6,27,24),4,16,3)
 }else if(id==='cache'||id==='rack'){
 f.put(animal('pip',0).crop(21,46,25,15),12,53,3)
 if(id==='rack')f.put(press(0,2).crop(27,22,20,14),19,26,3)
 else {
 const pkg=new Ink(64,64)
 box(pkg,32,35);f.put(pkg.crop(18,17,27,24),10,3,3)
 f.rect(45,15,10,55,p.o);f.rect(47,15,5,55,p.g);f.rect(48,15,2,55,p.G)
 f.stamp(39,13,'...KKKK...KKKKKK ..KggogK.KggGggoK ..KgoogKggoobbbK ...KoggggobbbKK ....KggggggK')}}
 else{
 const pic=new Ink(110,79,p)
 if(id==='door')facade(pic,55,67,82,terra,0)
 else well(pic,53,45)
 f.put(pic.crop(12,0,86,70),8,23)
 }
 a.put(f,0,0,1,(c,x,y)=>(x>=16&&x<82&&y<92||y<30&&x>5&&x<96)?c:0)
 for(let x of [16,79]){
 for(let j=0;j<3;j++)leaves(a,x,a.n(78,91),warm?deep[3]:spring[1],3,j)
 for(let i=0;i<4;i++)flower(a,x+a.n(-5,6),a.n(80,90),spring[1],a.pick([p.Y,p.r,p.W]))}
 a.stamp(66,70,'kkkkkkkkkkk kgggggggggk kgkkkkkkkgk kgkgggggkgk kgkgkkkgkgk kgkgkgkgkgk kgkgkkkgkgk kgkgggggkgk kgkkkkkgkgk kgkgggggkgk kgkkkkkkkgk kgggggggggk kkkkkkkkkkk',{k:rim,g:'fff0b2'})
 return a
}
export function stationery(add){
 add('paper',folio());add('wash',brush())
 let list=['fen','pip','roan','vale','crab','rack','door','well','cache','cuckoo','ida']
 for(let coat=0;coat<4;coat++)for(let kind of ['nell','lost','older'])list.push(kind+coat)
 for(let id of list)add('print-'+id,philately(id))
}
if(process.argv[1].endsWith('paper.mjs')){
 const a=new Ink(1240,716,p);a.rect(0,0,a.w,a.h,p.d)
 const sheet=['fen','pip','roan','vale','crab','door','well','cache','older0','lost1','nell2','rack']
 sheet.forEach((v,i)=>a.put(philately(v),i%6*202,Math.floor(i/6)*211,2))
 a.put(folio(),152,443)
 a.put(brush(),185,571)
 a.save(scratch+'/paper.png')
}
