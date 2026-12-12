import {Ink,mix,rgba} from './ink.mjs'

const pal={
 K:'211528',k:'492136',b:'763538',e:'ad5431',o:'e58432',g:'ffb639',Y:'ffdf76',w:'fff2bf',
 r:'c32b34',R:'852330',m:'ec5350',c:'e4a767',p:'f7c584',q:'a35e44',G:'ffdfa2',W:'fff4d4',
 a:'18323b',d:'153e42',f:'185254',s:'296563',t:'43917a',l:'78b478',h:'c0e895',
 V:'356942',L:'88af39',u:'bfd14f',A:'f8a796',P:'f66661'
}
const blossom=`
....kkk....kkk.
...kwwAk..kWWWk.
...kWwAAkkWGWWk.
...kWWwwAWwGGWk.
....kWwAwWwAWk..
.kkk.wWAAAWWkkk.
kWwwkWwPgrAWwWWk
kWWwwAPgrggWwwWk
kWAAWWArgrAWwwAk
.kAAwAWWPAAAWAk
..kkkkAWWAAkkk.
....kAWwWwWk
...kAAwGGWWk
...kAwwWWWk
....kkkkkk`
const twig=`
......aaVVVVVa
....aaLlLuVVa
...aLLulVVVa
..aLulVVVVa
.aLlluVVa
aLVVVVaa
aa`
const wood=(a,x,y,dx,dy,b)=>{
 const left=Math.min(x,dx),h=Math.abs(dx-x)
 for(let i=5;i>=0;i--){
 const n=[1,2,2,3,3,4][i]
 a.line(x-n,y-i,dx-n,dy-i,[pal.c,pal.e,pal.b,pal.k,pal.K,pal.K][i],n*2)
 }
 for(let j=1;j<h;j++)if((j+b)%7<2)a.p(left+j,y+(dy-y)*(dx>=x?j/h:1-j/h)-2,pal.g)
}
function bough(a){
 for(const path of [
 [-4,8,24,20,45,12,64,16,89,9],
 [3,15,17,41,39,48,55,56,80,55],
 [14,39,13,57,3,78],[26,18,49,32,67,32,75,34],
 [32,45,41,39,50,41],[65,56,85,44],[43,14,53,0]
 ]) for(let j=2;j<path.length;j+=2)wood(a,path[j-2],path[j-1],path[j],path[j+1],j)
 for(const [x,y,f] of [[7,4,0],[50,9,0],[77,9,1],[68,34,1],[4,30,1],[39,23,0],[37,40,0],[28,50,1],[48,52,0],[50,60,1],[12,56,1],[77,46,0],[71,4,0]]){
 a.stamp(x,y,twig,pal,!!f)
 a.stamp(x-4,y+5,twig,pal,!f)
 }
 for(const [i,[x,y]]of [[11,11],[38,12],[43,16],[64,26],[20,41],[45,40],[59,57],[63,5],[9,67],[13,24]].entries()){
 a.stamp(x-7,y-7,blossom,i%3?pal:{...pal,A:pal.P,W:pal.A})
 for(let k=0;k<3;k++)a.p(x+1-k,y+2-k,pal.Y)
 }
 for(let [x,y] of [[39,68],[90,56],[92,23],[30,27],[9,85],[53,72],[88,34]])a.stamp(x,y,'...AA .AWWP AWPP. AP...')
}
function ribbon(a){
 for(const i of [-1,1])for(let j=0;j<41;j++){
 const x=256+i*(111+j),y=28+Math.round(2*Math.sin(j/7+.5))
 const d=Math.max(0,j-32)
 for(let v=-8;v<10;v++)if(Math.abs(v)>d)a.p(x,y+v,v===9?pal.K:v<0?pal.G:v===8||j<7?pal.q:pal.c)
 }
 for(let i=-114;i<=114;i++){
 const x=256+i,y=21+Math.round(2.5*Math.sin(i/22))
 const fold=Math.max(0,Math.abs(i)-98)
 a.rect(x,y-17,1,40,'1e121dab')
 for(let j=-17;j<=17;j++){
 const rim=Math.abs(j)
 let c=rim===17?j>0?pal.e:pal.w:rim===16?pal.p:pal.G
 if(rim===14&&Math.abs(i%8)<5)c=pal.r
 if(rim<14)c=mix(pal.G,pal.W,.56+(a.rand()-.5)*.22)
 if(fold>0){
 if(j>14-fold||j<-14+fold*.57)c=mix(c,pal.q,.55)
 if(j===14-fold)c=pal.p
 if(i===-110||i===112)c=pal.c
 }
 a.p(x,y+j,c)
 }
 }
 for(let i of [-1,1]){
 const x=256+i*116
 a.line(x-1,12,x-3*i,34,pal.K,4);a.line(x,12,x-3*i+1,35,pal.g)
 a.line(x,15,x+2*i,36,pal.K,5);a.line(x+1,15,x+3*i,36,pal.R,3)
 for(let j=0;j<5;j++)a.line(x+3*i-3,15+j*4,x+3*i+5,12+j*4,pal.r,2)
 for(let j=0;j<5;j++)a.line(x+2*i+1,31,x+2*i+(j-2)*2,41-j%3,pal.r,2)
 stud(a,x+2,10)
 }
}
function stud(a,x,y){
 a.oval(x,y,5,5,pal.K);a.oval(x,y,4,4,pal.e);a.oval(x-1,y-1,3,3,pal.g)
 a.rect(x-2,y-3,4,2,pal.Y);a.rect(x-2,y-3,2,2,pal.W)
}
function brass(a,x,y){
 for(const [i,b] of [pal.K,pal.b,pal.g,pal.Y].entries()){
 a.rect(x+i,y+i,13-2*i,54-2*i,b)
 }
 a.rect(x+5,y+11,4,32,pal.e);a.rect(x+5,y+11,3,31,pal.K);a.rect(x+5,y+11,2,30,pal.b)
 for(let i of [6,48]){
 a.oval(x+6,y+i,4,4,pal.K);a.oval(x+6,y+i,3,3,pal.o);a.line(x+4,y+i+1,x+8,y+i-1,pal.k)
 }
}
function bobbin(a,y){
 for(let i=0;i<17;i++)a.line(27,y+i,486,y+i,['211628','d69851','efd181','508675','397468','2e6d61','266659','215b53','194744','194341','15383f','132e34','132635','10242e','101d2c','13182a','191120'][i])
 for(let k=31;k<480;k++){
 if(a.rand()<.47)a.rect(k,y+1,1,a.n(1,5),a.pick([pal.s,pal.t,pal.c]))
 if(a.rand()<.36)a.rect(k,y+6,1,a.n(2,9),a.pick([pal.d,pal.a]))
 }
 for(let s of [-1,1]){
 const x=s<0?11:471
 for(let i=0;i<30;i++){
 const d=Math.min(i,29-i)
 for(let j=0;j<22;j++){
 const row=j<2||j>19?'K':j<4?'Y':j<7?'g':j<12?'o':j<15?'e':'b'
 a.p(x+i,y+j-2,pal[[0,10,20,28].includes(i)?'k':row])
 }
 }
 for(let j=0;j<6;j++)a.line(x+j*4+1,y-1,x+j*4-1,y+18,pal.k,2)
 a.stamp(x+13,y-2,'KRRRKK KRrmRK KrrmRK KrmrrK KrrmrK KrrrmK KrrrrK KrrrmK KrmrrK KrrrRK KRRRRK KRRRkK KRRRkK KRRkKK KRRkkK KRRRkK KRRRkK KRRRRK KRRRRK KRRRRK KkRRkK KKKKKK')
 }
}
function curl(a){
 // A roll of rotary-press stamps coming off the spindle.
 const stamp=new Ink(31,32,pal)
 stamp.rect(0,0,31,32,pal.q);stamp.rect(1,0,29,31,pal.G)
 stamp.rect(1,1,28,3,pal.W);stamp.rect(4,4,22,23,pal.c)
 stamp.rect(5,5,20,21,pal.q);stamp.rect(6,6,18,19,pal.p)
 for(let j=0;j<31;j+=4){stamp.rect(j,0,2,2,pal.q);stamp.rect(j,30,2,2,pal.q)}
 stamp.stamp(7,7,`
 .......kk....
 ....kRrkKrr.....
 ..krrrRrrrrRk
 .kRrRRRRRrrRRkk
 kRRRrRrrRrRrRrRk
 kRrrRRRrrrRrRrRk
 kRkkGkrrkGkrGGk
 .GkRGkRRkGkrk..
 ...kGkRrkGk....
 ....kkrrkk....
 ......RRk.....
 ......Rrkk....
 ......Rrkk....
 .....kkrrk....
 ...kkkrRrrkk..
 .kkkkkkkkkkkkk`)
 for(let n=0;n<3;n++){
 const ox=456-3*n,oy=68+n*35
 for(let x=0;x<39;x++){
 const u=x/38
 const y=oy+22+Math.sin(u*2.75)*8
 a.rect(ox+x,y,1,19,pal.k)
 a.rect(ox+x,y+2,1,17,u<.22?pal.e:pal.b)
 a.rect(ox+x,y+17,1,2,pal.q)
 }
 for(let y=0;y<32;y++)for(let x=0;x<31;x++){
 const u=x/30
 const sx=ox+x+3*Math.sin(y/9)
 const sy=oy+y+Math.round((1-u)**2*12)-Math.round(u*4)
 const col=mix(stamp.at(x,y),pal.k,Math.max(0,.45-u*1.4)+n*.055)
 a.p(sx,sy,col);a.p(sx+1,sy,col)
 }
 }
 a.line(455,187,482,179,pal.q,3)
}
function pen(a){
 a.poly([430,210,435,195,448,187,448,178,472,178,472,188,485,199,488,223,436,234],pal.K)
 a.poly([434,208,451,190,470,190,482,200,484,218,436,229],pal.k)
 a.poly([436,205,451,196,475,200,479,207,480,217,440,225],pal.a)
 a.poly([436,205,451,196,456,198,449,205,446,223,441,225],pal.s)
 a.stroke([442,221,440,207,451,201,456,200],pal.t,2)
 a.line(439,208,441,216,pal.W);a.line(442,205,447,202,pal.c)
 for(let i=0;i<5;i++)a.oval(460,192-i*3,15,6,[pal.b,pal.g,pal.e,pal.Y,pal.o][i])
 a.oval(460,179,14,6,pal.Y);a.oval(460,179,12,5,pal.K)
 a.oval(460,180,9,3,pal.a)
 a.line(464,178,468,179,pal.t)
 a.line(444,181,449,183,pal.W,2)
 const nib=new Ink(108,19,pal)
 for(let x=22;x<108;x++){
 const r=6-Math.max(0,4-Math.floor((107-x)/2))
 nib.rect(x,9-r,1,2*r,pal.K)
 if(r>2)nib.rect(x,10-r,1,r*2-3,pal.b)
 nib.rect(x,10-r,1,2,pal.e)
 if(r>4)nib.rect(x,9,1,2,pal.R)
 }
 nib.stamp(0,4,`
 ................KKKKKKK
 ...........KKKKKYYYYYYgK
 .......KKKKwwwwYYYYgggoK
 ...KKKKwwwwYYgKKgggooobK
 KKKYYYYYYggggKgggoooobbK
 ..KkbbKkkkkkkKKKgooobbbK
 .....KbeegggggggoobbbbkK
 ........KKbboooobbbbbbkK
 ............KKbbbbbbkkK
 ................KKKKKKK`)
 for(const x of [21,25,29,99]){
 nib.rect(x,2,4,14,pal.K);nib.rect(x+1,3,2,11,pal.g);nib.rect(x+1,4,2,3,pal.W)
 }
 for(let x=0;x<108;x++)for(let y=0;y<19;y++){
 const c=nib.at(x,y)
 if(c)a.p(398+x,245+y-Math.round(x*.245),c)
 }
}
function felt(){
 const a=new Ink(512,288,pal,7421)
 for(let y=17;y<=270;y++){
 const edge=15+Math.round(11*Math.exp(-((y-24)**2)/620)+3*Math.sin(y/52))
 const right=501-edge*.44
 a.rect(edge-4,y,right-edge+10,5,'1e1727ee')
 for(let x=edge;x<=right;x++){
 const d=Math.min(x-edge,right-x,y-17,270-y),rnd=a.rand()
 let c=d<1?pal.K:d<3?pal.b:d<5?pal.k:d<7?pal.t:d<8?pal.s:d<11?pal.a:pal.d
 if(d>=10)c=mix('113c40','185554',.3*rnd+(.12+.11*Math.sin(x/7+y/11))*rnd+(d<26?.14:0))
 if(d>7&&d<20&&rnd<.035)c=a.pick([pal.s,pal.t,pal.c])
 if((Math.ceil(d)===10||Math.ceil(d)===11)&&(x+y)%8<4)c=pal.c
 if(x-edge+270-y<55||right-x+y-17<42)c=d<3?pal.k:a.pick([pal.b,pal.k,pal.R])
 a.p(x,y,c)
 }
 }
 for(let x=46;x<=457;x++){
 const n=(x-46)%8===0?((x-46)%40===0?7:4):0
 for(const j of [49,250])a.line(x,j,x,j+(j===49?n:-n),'ba8a52')
 }
 for(let y=49;y<250;y++)for(let x of [46,457])a.line(x,y,x+(y%8?0:x===46?4:-4),y,'b58a51')
 for(const x of [76,410]){
 const c='527969'
 for(let j=0;j<4;j++)for(let i=0;i<38;i++)a.p(x+i-19,154+j*5+Math.floor(Math.sin(i/2)),c)
 }
 a.oval(409,123,17,17,'53785f');a.oval(409,123,15,15,pal.d)
 for(let j=0;j<10;j++)a.line(409,123,409+Math.cos(j*.628)*17,123+Math.sin(j*.628)*17,'53785f')
 a.oval(409,123,4,4,'628360')
 a.stroke([395,149,409,122,423,149],'53785f',3);a.line(389,149,426,149,'53785f',2)
 a.rect(64,122,24,29,'53785f');a.oval(75,143,6,9,pal.d);a.rect(69,143,13,10,pal.d)
 a.rect(62,120,28,5,'668366');a.line(63,129,89,129,pal.d)
 for(let x=65;x<88;x+=6)a.rect(x,121,2,3,pal.d)
 a.stroke([75,142,85,143,92,150,92,156],'53785f',3)
 for(let x of [61,449])for(let y of [61,239])stud(a,x,y)
 bobbin(a,258);brass(a,17,115);ribbon(a);bough(a);curl(a);pen(a)
 return a
}
export function slip(add){add('practice-slip',felt())}
