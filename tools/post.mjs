import {Ink,rgba,scratch,mix,brighten} from './ink.mjs'
import {p} from './filigree.mjs'
import {tree,spring} from './garden.mjs'
const frame=['16182a','2e2537','4b303a','784036','ac5935','d28241','f4b866','ffdf8d']
const patina=['17253a','203245','234152','295465','347177','4b9990','76cbb0','acdec4']
const brass=['271a31','48263a','814039','bb6035','ed9446','ffcf67','ffeaac']
const mail=['a66952','daa161','dea774','f4bf80','91544a','ffcfa1','e6a26f']
function arc(a,x,y,r,k,c,w=1,yr=.68,theta=0,length=Math.PI*2){
 let points=[]
 for(let i=0;i<=k;i++){
 const t=i*length/k+theta
 const dx=Math.cos(t)*r,dy=Math.sin(t)*r*yr
 points.push(Math.round(x+dx),Math.round(y+dy))
 }
 a.stroke(points,c,w)
}
function rack(a,x,y,w,num=7){
 a.rect(x-3,y-4,w+5,77,frame[0])
 a.rect(x-1,y-1,w+1,73,frame[2])
 const size=Math.floor(w/num)
 for(let j=0;j<num;j++){
 const left=x+j*size
 a.rect(left,y,2,72,frame[3]);a.rect(left,y,1,71,frame[5])
 for(let i=0;i<5;i++){
 const y0=y+i*13
 a.rect(left+2,y0,size-2,12,frame[1])
 a.rect(left+3,y0+3,size-4,8,frame[2])
 if(a.rand()>.76){
 a.rect(left+2,y0+2,size-2,10,a.pick([patina[3],frame[3],frame[1]]))
 a.rect(left+3,y0+3,size-5,1,frame[4])
 a.rect(left+5,y0+6,6,3,brass[1]);a.rect(left+5,y0+6,6,1,brass[5])
 a.rect(left+6,y0+7,4,1,brass[3])
 }else{
 const h=a.n(0,9)
 for(let k=0;k<h;k++){
 const v=a.pick(mail)
 a.rect(left+a.n(2,4),y0+10-k,size-a.n(4,7),1,v)
 }
 if(h&&a.rand()<.57){
 const letter=new Ink(11,7,p)
 letter.stamp(0,0,'kkkkkkkkkkk kAAwwwwAAAk kAbbAAAbbAk kAAAbbbAAAk kwAAAoAAAwk kwwAAAAAwwk kkkkkkkkkkk')
 a.put(letter,left+3,y0+6,1,c=>mix(c,a.pick(['dd9956','ab6855']),.45))
 }
 }
 a.rect(left,y0+12,size,1,frame[5])
 }
 a.rect(left,y+66,size,3,frame[3]);a.rect(left,y+65,size,1,frame[5])
 }
 a.rect(x-2,y+69,w+3,4,frame[1]);a.rect(x-2,y+69,w+3,1,frame[4])
 a.rect(x-3,y-2,w+6,3,frame[3]);a.rect(x-3,y+1,w+6,1,frame[5])
}
function pillar(a,x,y,h){
 const b=frame
 a.rect(x-7,y,16,h,b[0]);a.rect(x-5,y,12,h,b[1]);a.rect(x-4,y,8,h-2,b[2]);a.rect(x-4,y,2,h-3,b[4])
 a.rect(x+2,y,2,h-1,b[3])
 for(const dy of [4,11,h-19,h-14,h-5]){
 a.rect(x-7,y+dy,16,4,b[1]);a.rect(x-7,y+dy,16,1,b[4])
 a.rect(x-6,y+dy+1,14,1,b[2]);a.p(x-3,y+dy+1,b[6])
 }
}
function bulb(a,x,y){
 a.stamp(x-6,y-5,[
 '....KooK',
 '...KhghhK',
 '..KhhhhhhK',
 '.KnggggggnK',
 'KKoooooooKKK',
 '.KghhhhhoK',
 '.KgGGGGGoK',
 '.KgGWWGGoK',
 '.KgGWWGGoK',
 '.KgGWWGGoK',
 '.KgGGGGGoK',
 '.KgooooohK',
 'KKhhhhhhhgKK',
 '..KbbbbbK',
 '....KbK..'])
}
function rope(a,x,y,end,sag){
 const h=i=>Math.round(y+Math.sin((i-x)/(end-x)*Math.PI)*sag)
 for(let i=x;i<end;i++){
 a.rect(i,h(i),1,2,frame[1]);a.p(i,h(i),frame[5])
 }
 for(let i=x+18;i<end-11;i+=a.n(21,37)){
 const flag=a.rand()>.85
 const note=flag?'KKKKKKKKK KoRRRRRRK KoooxxooK KRRRRRRRK KRRKKRRRK KRK..KRK':'KKKKKKKKKKKKK KAwAAwwwwwAAK KAAbbAAAbbAAK KwAAAbbbAAwwK KwAwwwbwwAwwK KwwAwwAwwwwAK KtAAtAAAAtAAK KKKKKKKKKKKKK'
 a.stamp(i-5,h(i),note)
 a.rect(i,h(i)-2,2,5,p.n);a.rect(i,h(i)-2,1,4,p.h)
 }
}
export function postRoom(){
 const a=new Ink(512,288,p,322551)
 const b=frame
 a.rect(0,0,512,288,b[0])
 // Staggered dark waxed boards. Herringbone in the center leads to the sorting desk.
 for(let j=0;j<19;j++){
 const y=61+13*j
 for(let x=-a.n(0,58);x<512;){
 const w=a.n(48,116)
 let col=brighten('294a57',a.rand()*.045)
 a.rect(x,y,w,13,col)
 a.rect(x,y,w,1,'203b4e');a.rect(x,y,1,13,'254254')
 a.rect(x+1,y+1,w-1,1,'385c68')
 for(let j=0;j<5;j++)a.rect(x+a.n(3,w-25),a.n(y+3,y+11),a.n(1,20),1,mix(col,a.rand()>.5?'679683':'112434',.27))
 for(let u of [x+3,x+w-3])for(let k of [3,10])a.p(u,y+k,'152e44')
 x+=w
 }}
 const x0=256,y0=163
 for(let y=83;y<244;y++)for(let x=75;x<437;x++){
 const diag=((x-256+(y-163)*.72)/9)
 const h=(Math.abs(x-256)+(y-163)*.63)%16
 const val=h<1?.26:(Math.floor(diag/4)&1)?.44:.4
 a.p(x,y,mix(a.at(x,y),'326a70',val))
 }
 for(let k of [0,3,7,9]){
 const x=72+k,y=80+k
 const c=['1d3446','446567','28505d','46686a'][[0,3,7,9].indexOf(k)]
 a.stroke([x,y,512-x,y,512-x,325-y,x,325-y,x,y],c)
 }
 // A stamped envelope inlay with waves and scalloped brass border.
 for(const r of [102,100,95,89,86])arc(a,x0,y0,r,84,r===102||r===86?'2b505a':r===95?'526f67':'3e6365',r===95?2:1)
 for(let i=0;i<36;i++){
 const t=i*Math.PI/18
 a.oval(x0+Math.cos(t)*95,y0+Math.sin(t)*65,2,1,'31565d')
 }
 const c='466b67'
 a.stroke([213,143,299,143,299,183,213,183,213,143,256,169,299,143],c,2)
 a.stroke([214,182,243,163,256,170,270,162,299,182],c,2)
 a.oval(256,166,9,7,'385f61');arc(a,256,166,9,16,c)
 for(let d of [-1,1])for(let j=-1;j<=1;j++){
 const x=256+d*117
 for(let i=0;i<42;i++)a.p(x+d*i,163+j*7+Math.sin(i/6)*4,c)
 }
 for(let obs of [0,1]){
 let t=obs?471:32
 for(let y=85;y<=242;y+=25){
 a.rect(t,y,9,18,patina[2]);a.rect(t+1,y+1,7,17,patina[1])
 a.rect(t+2,y+1,1,16,patina[4]);a.p(t+4,y+4,brass[3])
 }
 }
 // Four banks of drawers. A transom opens onto the canopy.
 rack(a,7,0,102,6);rack(a,118,0,93,5)
 rack(a,298,0,100,6);rack(a,408,0,98,6)
 const lens=new Ink(97,81,p,19512)
 for(let y=0;y<81;y++)lens.rect(0,y,97,1,mix('214963','e0bc77',Math.floor(y/6)/14))
 lens.oval(44,23,15,15,'e2bd74');lens.oval(44,23,13,13,'fff2b1')
 for(let i=0;i<33;i++)lens.rect(lens.n(0,96),lens.n(2,45),lens.n(2,17),1,lens.pick(['ebc079','b1cdb4']))
 for(let j of [0,1])for(let x=0;x<97;x++){
 let y=47+Math.round(Math.sin(x/11+3*j)*10)+j*9+lens.n(-1,1)
 lens.rect(x,y,1,82-y,j?'2f6060':'648574')
 }
 for(const x of [6,84])tree(lens,x,78,21,spring[2],-1)
 a.put(lens,208,-9,1,(color,x,y)=>Math.hypot(x-48,y-49)<45?color:0)
 const threshold=a.crop(205,74,102,18)
 for(let j=0;j<5;j++)arc(a,256,40,44+j,58,[brass[1],brass[4],brass[0],brass[2],brass[0]][j],1,1)
 for(let angle of [0,.79,1.57,2.36,3.14,3.93,4.71,5.5]){
 const x=256+Math.cos(angle)*44,y=40+Math.sin(angle)*44
 a.line(255,39,x-1,y-1,b[1],3);a.line(256,40,x,y,b[3])
 }
 arc(a,256,40,23,28,brass[1],3,1)
 arc(a,256,40,23,28,brass[4],1,1)
 a.oval(256,40,5,5,b[1]);a.oval(256,39,3,3,brass[5])
 a.put(threshold,205,74)
 a.rect(202,61,107,14,b[1]);a.rect(202,60,107,3,b[3]);a.rect(203,60,105,1,b[5])
 a.rect(209,66,93,4,b[2]);a.rect(219,62,72,1,b[4])
 for(let x of [18,113,206,304,401,494]){
 pillar(a,x,-16,94)
 a.rect(x,8,1,33,brass[2]);bulb(a,x,41)
 }
 for(let lp of [-1,1]){
 const x=256+lp*89
 for(let i=0;i<4;i++){
 const y=52+i*3
 a.oval(x,y,12,2,b[1]);a.rect(x-10,y-2,19,3,mail[i])
 a.line(x-8,y-2,x+5,y-2,mail[3+i]);a.rect(x-3,y-2,2,3,b[2])
 }
 for(let dx of [-26,31]){
 a.rect(x+dx,0,2,37,b[1]);a.rect(x+dx,0,1,35,brass[4])
 a.stamp(x+dx-6,24,'....KgggK.... ...Kooggok.. ..KKggoobKK. .KobHHHHboK. KogHGGGGHooK KoghGGGGhooK .KgoooooboK. ..KbbbbbKK..')
 }
 }
 for(let x of [0,405])rope(a,x,5,x+106,13)
 for(let x of [0,480]){
 for(let m=0;m<3;m++){
 const top=67+m*66
 const q=new Ink(76,74,p)
 rack(q,0,0,70,4)
 a.put(q.crop(0,0,32,66),x,top,1,col=>mix(col,patina[0],.34))
 }
 pillar(a,x?484:26,71,192)
 bulb(a,x?483:28,139)
 }
 // Top of a counter and out-of-focus mail toward the viewer.
 for(let x=-21;x<525;x+=95)rack(a,x,261,96,6)
 a.rect(0,253,512,12,b[0]);a.rect(0,254,512,3,b[3]);a.rect(0,254,512,1,b[5])
 a.rect(0,258,512,1,b[4])
 for(let x of [20,81,172,344,421,489])pillar(a,x,251,87)
 for(let i=0;i<38;i++){
 const x=a.n(31,469)
 const y=a.pick([a.n(69,78),a.n(244,257)])
 a.stamp(x-4,y-3,'..bbbbbbb. .bwwwwwwb. .bwabbwab. bwcwwwwab. baaaaabb.. .bbbbb....',{b:'573e48',w:'c6ad80',a:'9a7860',c:'995132'})
 }
 for(let y=0;y<288;y++)for(let x=0;x<512;x++){
 const pt=a.at(x,y)
 const side=Math.max(0,1-Math.min(x,512-x)/100)
 const post=Math.max(0,Math.min(1,(y-255)/23))
 const beam=x+.82*y-278
 const glow=Math.max(0,1-Math.hypot((x-256)/97,(y-42)/99))
 const ray=beam>=0&&beam<=69?(beam<6?.075:beam<15?.024:beam<38?.052:.02):0
 const shade=side*.33+post*.45+(y<27?.18*(1-y/27):0)
 const tone=mix(mix(pt,'181531',shade),'ffc065',glow**2*.12+ray)
 a.p(x,y,tone)
 }
 return a
}
if(process.argv[1].endsWith('post.mjs'))postRoom().save(scratch+'/dead-letter.png')
