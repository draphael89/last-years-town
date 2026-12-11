import {millRoom,fountain,trunks} from './works.mjs'
import {Ink,mix,rgba,brighten,scratch} from './ink.mjs'
import {spring,fall,deep,leaves,canopy,moss,tree,flower,tuft,stain,grass} from './garden.mjs'
const k='2d2332',d='522d31',b='814133',h='b16a3a',l='da9652',hi='ffc97d',white='ffe9ad'
const terra=['512635','803435','a13f2b','c95128','eb702b','ff9b3c','ffd570']
const pine=['202439','2c3750','365065','326777','4b8e8d','72b1a2','c1d69c']
const plum=['302339','523042','733746','97443c','b95c3c','d88348','eca15a']
const stone=['292734','453541','695059','907466','b3926b','d7b57d','f6d497']
const slate=['171d31','232c42','343b57','465570','64788a','8f9b94','bdc4a8']
function cord(a,x,y,x2,y2,sag,laundry=false){
 const fy=t=>Math.round(y+(y2-y)*t+4*sag*t*(1-t))
 for(let i=x;i<=x2;i++)a.p(i,fy((i-x)/(x2-x)),d)
 const twill=[['eedfbc','d8be9c'],['de6937','ad4223'],['f6c453','c8772b'],['5ab3ad','337476']]
 for(let i=x+4;i<x2-5;i+=laundry?14:9){
 let v=fy((i-x)/(x2-x)),[c,f]=a.pick(twill)
 if(laundry){
 a.stamp(i,v,a.pick(['.k....k.. fcccccccf fccwcccfc fccwcccfc fccccccfc fccccccfc fccccccfc fwwwwwwwf .fffffff.', '.k...k.. cccccccc .cccfcc. .cccfcc. .ccffcc. .cc.fcc. .ff.ffc.','..k...k.. .cccffccc ccccccccf cfccccfcc ..ccccf.. ..ccccf.. ..fffff..']),{c,f,k,w:white})
 }else{a.stamp(i,v,'kkkkk ccccf .ccff .ccf. ..f..',{k:d,c,f})}
 }
}
function distant(a,phase){
 const sky=phase?['f7b45e','ffdda0','fff0b9']:['56c8dd','9de3dd','fff9bd']
 for(let y=0;y<67;y++)a.rect(0,y,512,1,mix(sky[0],sky[1],Math.min(1,Math.floor(y/4)/11)))
 for(let i=0;i<24;i++){
 const x=a.n(0,512),y=a.n(1,29)
 a.rect(x-10,y,27,2,sky[2]);a.oval(x,y-1,9,2,sky[2]);a.oval(x+6,y-1,6,5,sky[2])}
 const layers=phase?['dc986b','b07455','805241']:['78b8b0','549a90','346e68']
 for(let j=0;j<3;j++){
 let c=layers[j]
 for(let i=0;i<33;i++){
 let x=a.n(-10,540),y=a.n(11,30)+13*j
 a.poly([x-29,65,x-23,y+22,x-15,y+13,x-10,y+6,x-3,y,x+8,y,x+17,y+10,x+30,65],c)
 for(let t=0;t<5;t++)a.oval(x+a.n(-11,12),y+a.n(0,6),4,4,c)
 if(i%4===0){a.rect(x-4,y-12,9,19,c);a.poly([x-7,y-9,x,y-19,x+8,y-9],c);a.rect(x-2,y-9,2,3,sky[2])}
 }}
}
function fence(a,x,y,end,high=0){
 for(const dy of [-10-high,-4]){
 a.rect(x,y+dy,end-x,4,k);a.rect(x,y+dy,end-x,2,b);a.rect(x,y+dy,end-x,1,l)}
 for(let i=x;i<end;i+=14){
 const z=y+a.n(-2,1)-high
 a.stamp(i,z-15,'.hhh. hlllh dlhhd dlhbd dhbbd dlhbd dhbbd dkbbd dlhbd dhbbd dhbbd dlhbd dhbbd dbbbd ddddd',{d:k,l:hi,h,b,k:d})
 if(high)a.rect(i,z,5,high,d)}
}
function shingle(a,x,y,n,p,start=3){
 let v=x
 while(v<x+n){
 const w=Math.min(a.n(5,9),x+n-v),t=y+a.n(0,1)
 let col=Math.min(5,start+a.pick([0,0,0,1,-1]))
 a.rect(v,t,w,6,p[1]);a.rect(v+1,t+6,w-2,1,p[0])
 a.rect(v+1,t,w-1,5,p[col]);a.rect(v+1,t+5,w-2,1,p[col-1])
 a.rect(v+1,t,w>5?2:1,4,p[col+1])
 if(w>4)a.rect(v+2,t+4,w-4,1,p[col+1]);v+=w
 }
}
function windowBox(a,x,y,p,lit=false){
 a.rect(x-2,y-2,16,19,d);a.rect(x-1,y-1,14,16,l)
 a.rect(x,y,12,14,k);a.rect(x+1,y+1,10,12,lit?'f8ae41':'406877')
 a.poly([x+1,y+1,x+10,y+1,x+1,y+10],lit?'ffdc75':'82adb0')
 a.rect(x+5,y,2,14,d);a.rect(x,y+6,12,2,d)
 for(const sx of [x-6,x+13]){
 a.rect(sx,y,5,14,p[0]);a.rect(sx+1,y+1,3,12,p[3]);a.rect(sx+1,y+1,1,12,p[5])
 for(const sy of [y+3,y+10])a.rect(sx,sy,5,1,p[1])}
 a.rect(x-3,y+14,18,3,k);a.rect(x-3,y+14,18,1,hi)
 a.rect(x-2,y+17,16,3,b);a.rect(x-2,y+17,16,1,h)
 for(let i=0;i<5;i++)flower(a,x-3+i*3,y+a.n(9,12),spring[1],a.pick(['ffbe48','fff5c0','f88646']))
}
export function facade(a,x,y,w,p,age=0,shed=false){
 const left=x-w/2,right=x+w/2,top=y-(shed?29:36),leaf=age?fall:spring
 a.rect(left-2,top,w+4,y-top,k)
 a.rect(left,top,w,y-top-1,age?'c18148':'edbc78')
 a.rect(left+2,top+5,w-10,y-top-11,age?'d9975a':'ffe098')
 a.rect(left+1,top,w-2,12,age?'a06039':'c1834c')
 a.rect(left,top,w,8,'7c4633')
 if(shed)for(let i=left+1;i<right-1;i+=6){a.rect(i,top+7,1,y-top-8,'a05c3d');a.rect(i+1,top+8,1,12,'ffcb7d')}
 for(const px of [left,left+4,right-3,x-12,x+9]){
 a.rect(px,top,4,y-top,d);a.rect(px+1,top+5,2,y-top-7,h);a.rect(px,top+5,1,y-top-7,l)}
 a.rect(left, y-5,w,4,d);a.rect(left,y-5,w,1,l)
 for(let i=left;i<right-6;i+=7){a.rect(i,y-2,6,2,stone[a.n(2,4)])}
 if(!shed){windowBox(a,x-33,y-24,p,age);windowBox(a,x+22,y-24,p,true)}
 else for(const sx of [x-24,x+15])a.stamp(sx,y-19,'kkk.kkk kck.kck kck.kck kck.kck kkk.kkk',{c:age?l:'4f8381',k:d})
 a.rect(x-9,y-20,18,20,k);a.oval(x,y-20,9,4,k)
 a.oval(x,y-19,7,3,p[3])
 for(let i=-7;i<8;i+=3){
 a.rect(x+i,y-19,3,18,p[2]);a.rect(x+i,y-19,1,18,p[4])}
 a.rect(x-7,y-18,15,2,p[1]);a.rect(x-7,y-6,15,2,p[1])
 a.rect(x+4,y-12,3,3,k);a.rect(x+4,y-12,2,2,'ffca38')
 a.rect(x-11,y-1,22,3,stone[2]);a.rect(x-10,y-2,20,2,stone[5])
 // Chimney, coping, uneven ridge, kicked eaves
 const ch=right-16
 a.rect(ch,top-28,10,27,d);a.rect(ch+1,top-26,6,20,h)
 for(let i=0;i<4;i++)a.rect(ch+i%2,top-22+i*4,6,1,l)
 a.rect(ch-2,top-30,14,5,d);a.rect(ch-2,top-30,14,2,l)
 for(let j=0;j<6;j++){
 let xx=left+7-j*3
 shingle(a,xx,top-23+j*5,(x-xx)*2,p,j<2?4:3)
 }
 a.rect(left+8,top-25,w-16,4,p[0]);a.rect(left+8,top-25,w-16,2,p[5])
 for(let i=left+7;i<right-8;i+=9){
 a.rect(i,top-26,3,5,p[2]);a.rect(i,top-26,2,2,p[6])}
 for(const side of [-1,1]){
 let xx=side===-1?left:right
 a.line(xx-side*8,top-25,xx+side*7,top+6,k,3)
 a.line(xx-side*7,top-24,xx+side*8,top+4,p[5],2)
 a.rect(xx+side*8-2,top+3,7,5,d)
 a.rect(xx+side*8-2,top+3,7,1,l)}
 // steep dormer with round attic eye
 const py=top-16
 a.poly([x-17,py+22,x,py,x+18,py+22],d)
 a.poly([x-14,py+21,x,py+4,x+15,py+21],age?l:hi)
 for(const side of [-1,1]){
 a.line(x-1,py-1,x+side*16-1,py+18,p[0],4)
 a.line(x-1,py-2,x+side*17-1,py+17,p[4],3)
 a.line(x,py-2,x+side*17,py+17,p[6],1)}
 a.oval(x,py+13,5,5,d);a.oval(x,py+13,4,4,'304657');a.oval(x-1,py+12,2,2,'77aeab')
 a.rect(x,py+9,1,8,d);a.rect(x-4,py+13,9,1,d)
 if(age){moss(a,left-4,top+6,19,leaf[3]);moss(a,right-15,top+6,17,leaf[3])}
 else moss(a,right-8,top+6,13,leaf[0])
 if(shed){a.rect(x-6,y-28,13,8,d);a.rect(x-5,y-27,11,6,hi)
 a.stamp(x-3,y-27,'.111. 1..11 .1111 ...11 .111.',{1:d})}
}
export function awning(a,x,y,w,p){
 for(const xx of [x-w/2,x+w/2-3]){
 a.rect(xx,y-27,4,28,d);a.rect(xx,y-29,2,28,l);a.rect(xx-1,y-30,6,3,d);a.rect(xx,y-31,4,2,hi)}
 a.rect(x-w/2,y-11,w,12,d)
 for(let j=0;j<w;j+=6){a.rect(x-w/2+j+1,y-9,5,8,b);a.rect(x-w/2+j+1,y-9,2,6,h)}
 for(let i=-w/2+3;i<w/2-2;i+=4){
 a.stamp(x+i,y-a.n(12,17),a.pick(['..l .j. oggm ggom .mb.','..j. .jj. .ww. wvvw .vv.']),{l:'b5cd4d',j:'4c8a4e',o:'ef792b',g:'ffc33b',m:'ae4c29',b:d,w:'fff0c1',v:'995484'})}
 a.rect(x-w/2-1,y-10,w+3,2,hi)
 for(let i=0;i<w+6;i+=7){let xx=x-w/2-3+i
 let q=i%2===0?p:stone
 a.rect(xx,y-28,7,11,q[1]);a.rect(xx+1,y-17,5,1,q[1]);a.rect(xx,y-28,7,7,q[6])
 a.rect(xx,y-21,7,4,q[4]);a.rect(xx,y-21,1,4,q[3]);a.rect(xx+1,y-19,5,2,q[5])}
}
export function well(a,x,y,age=0){
 const p=age===2?slate:stone
 a.oval(x,y,20,11,p[0])
 a.oval(x,y-4,19,13,p[1])
 for(let i=0;i<6;i++){
 let t=i*.52+.27
 let xx=Math.round(x-Math.cos(t)*17),yy=Math.round(y+Math.sin(t)*9)
 a.rect(xx-3,yy-9,6,10,p[i<3?3:2]);a.rect(xx-3,yy-4,6,1,p[i<3?4:3])}
 a.oval(x,y-10,21,12,p[1]);a.oval(x,y-12,21,11,p[5]);a.oval(x,y-13,20,10,p[6])
 for(let i=0;i<14;i++){let t=i*Math.PI/7;a.line(x+Math.cos(t)*13,y-12+Math.sin(t)*7,x+Math.cos(t)*20,y-12+Math.sin(t)*10,p[3])}
 a.oval(x,y-12,15,8,p[2]);a.oval(x,y-11,14,7,'17263c')
 a.oval(x,y-9,12,5,'104056');a.oval(x,y-8,10,3,'1b7983')
 a.rect(x-6,y-8,4,1,'73e4cc');a.rect(x+3,y-6,3,1,'73e4cc')
 for(let xx of [x-18,x+15]){
 a.rect(xx-1,y-33,6,23,k);a.rect(xx,y-32,4,21,b);a.rect(xx,y-31,1,20,hi)
 a.rect(xx,y-19,4,2,d);a.rect(xx,y-15,4,2,l)}
 a.rect(x-20,y-30,43,5,d);a.rect(x-19,y-30,42,2,l)
 for(let j=-4;j<=4;j+=2){a.rect(x+j,y-31,2,7,h);a.rect(x+j,y-31,1,6,hi)}
 a.rect(x+1,y-26,1,15,l);a.rect(x+23,y-29,2,8,d);a.rect(x+21,y-22,6,2,l)
 a.stamp(x-21,y-4,'...hhh.. .hl.l.lh. .k.....k. kkkkkkkkk hblblblbk kkkkkkkkk .blblblk. .blblblk. .kkkkkkk.',{b,l,k,h:hi})
}
export function box(a,x,y,age=0){
 const p=age===2?slate:stone
 a.rect(x-10,y-14,21,19,k);a.rect(x-9,y-13,19,16,b)
 for(let i=-8;i<9;i+=4){
 a.rect(x+i,y-12,3,15,h);a.rect(x+i,y-12,1,13,l)}
 a.rect(x-9,y-13,19,4,l);a.rect(x-9,y-13,19,1,hi)
 a.rect(x-9,y-10,19,2,d);a.rect(x-9,y+1,19,2,d)
 for(let i=-8;i<9;i+=16){a.rect(x+i-1,y-10,3,13,l);a.p(x+i,y-9,k);a.p(x+i,y+1,k)}
 a.line(x-7,y+1,x+6,y-8,b,3);a.line(x-7,y,x+6,y-9,hi,2)
 a.stamp(x-3,y-6,'kkkkkk kWWWWk kWWkWk kWkWWk kWkkWk .kkkk.',{W:p[6],k:d})
}
export function sluice(a,x,y,on=false){
 a.rect(x-7,y-8,15,13,k);a.rect(x-6,y-7,13,10,pine[3]);a.rect(x-6,y-8,13,2,pine[5])
 a.oval(x,y-4,6,5,k);a.oval(x,y-5,5,4,l)
 a.line(x,y-5,x+(on?6:-6),y-16,k,3);a.line(x+1,y-5,x+1+(on?6:-6),y-16,hi)
 a.oval(x+(on?6:-6)+1,y-16,5,4,d);a.oval(x+(on?6:-6)+1,y-17,4,3,on?'44eed2':'ff8834');a.rect(x+(on?6:-6),y-19,3,1,white)
}
export function street(a,age){
 const road=age===0?['8d804f','af9459','c4a566','d6b873','dfc27d','e5cc86','f6d793']:age===1?['765041','996241','a56c45','ba8557','c38f5a','cf9961','daa567']:['20213a','2b2b47','353956','404461','484d68','545572','655f78']
 const p=grass(a,age)
 // scuffed earth, islands of rubble, seams broken up by cart tracks
 const roadAt=(x,y)=>Math.min(Math.hypot(x-256,(y-153)*1.35)-82,Math.abs(y-159+15*Math.sin(x/66))-26,Math.abs(x-254-(y-144)*.095)-29,Math.hypot((x-101)*1.25,(y-72)*.82)-55,Math.hypot(x-411,y-77)-43)
 for(let y=54;y<283;y+=3)for(let x=18;x<498;x+=4){
 let dist=roadAt(x,y)+4*Math.sin(.16*x+y*.13)+5*Math.cos(.07*x-.17*y)
 if(dist<0){a.oval(x,y,a.n(5,11),a.n(3,5),road[a.n(3,4)])}
 else if(dist<13&&a.rand()<.45){a.oval(x,y,a.n(1,5),a.n(1,2),road[a.n(1,3)])}}
 for(let y=55;y<275;y+=7)for(let x=16+a.n(0,9);x<506;){
 let w=a.n(7,18),t=y+a.n(-1,1),dist=roadAt(x+w/2,y)
 if(dist<a.n(-12,4)&&a.rand()>.18){
 let c=road[a.n(3,5)],hh=a.n(4,6)
 a.rect(x+1,t+1,w-2,hh,road[2]);a.rect(x,t+1,w,hh-2,c);a.rect(x+1,t,w-2,hh-1,c)
 if(a.rand()<.68)a.rect(x+1,t,w-3,1,road[6])
 if(a.rand()<.22)a.stamp(x+1,t,'..x .x. x..',{x:road[2]})
 }
 x+=w+1}
 // Survey stones around the common well
 for(let j=0;j<34;j++){
 const z=j*Math.PI/17,xx=Math.round(256+Math.cos(z)*54),yy=Math.round(155+Math.sin(z)*38)
 let w=6+Math.round(Math.abs(Math.sin(z))*3)
 a.oval(xx,yy+1,w/2,3,road[1]);a.oval(xx,yy,w/2,3,road[a.n(3,5)])
 a.rect(xx-w/2+1,yy-2,w-3,1,road[6])}
 for(let i=0;i<1280;i++){
 let xx=a.n(12,500),yy=a.n(62,274)
 if(Math.abs(roadAt(xx,yy))<7&&a.rand()<.4)tuft(a,xx,yy,p,2)
 if(roadAt(xx,yy)<4)a.rect(xx,yy,a.n(1,3),1,road[a.n(2,5)])}
}
export function ditch(a,age,wet){
 const p=age===2?slate:stone
 const cx=339
 a.rect(cx-17,55,34,236,p[0]);a.rect(cx-15,56,30,236,wet?'217581':p[2]);if(!wet) for(let y=58;y<288;y+=9)for(let i=-12;i<=5;i+=8){a.rect(cx+i,y,7,8,p[3]);a.rect(cx+i,y,7,1,p[4])}
 for(let i=0;i<110;i++){
 let xx=cx+a.n(-13,9),yy=a.n(58,277)
 a.rect(xx,yy,a.n(2,5),1,wet?a.pick(['349e9a','54b4a2','409992','1d5e73']):p[a.n(2,3)])}
 for(const xx of [cx-18,cx+12]){
 for(let y=54;y<286;y+=11){
 a.rect(xx,y,6,10,p[2]);a.rect(xx,y,5,9,p[4]);a.rect(xx,y,4,1,p[5]);a.rect(xx,y+1,1,8,p[5])}}
 for(const y of [94,211]){
 for(let i=0;i<4;i++){
 let x=cx-22+a.n(-1,1),yy=y+i*5
 a.rect(x,yy,44,6,d);a.rect(x,yy,44,4,h);a.rect(x,yy,44,1,l)
 a.rect(x+5,yy+1,2,2,b);a.rect(x+37,yy+1,2,2,b)}
 }
}
function fringe(a,age,pals){
 for(let i=0;i<88;i++){
 let x=a.n(0,512),y=a.n(53,288)
 if(i<35){y=a.n(60,79)}
 else if(i<65)x=a.pick([a.n(0,23),a.n(488,511)])
 else y=a.n(271,291)
 if(y>84||x<48||x>471||x>138&&x<158||x>200&&x<218||x>355&&x<377) leaves(a,x,y,a.pick(pals.slice(0,3)),a.n(2,4),i)}
 for(let j=0;j<146;j++){
 const x=a.n(15,495),y=a.n(61,280)
 if(!(y<90||y>249||x<53||x>451||((y>194||y<128)&&Math.sin(x/40)>.75)))continue
 if(x>315&&x<359||y<96&&x>59&&x<454)continue
 const pal=a.pick(pals),petal=a.pick(age===1?['f59241','eca94c','ed8b52']:['fff7bf','ffc534','fff2c5','f38767','bb8ba5'])
 tuft(a,x,y,pal,1)
 for(let i=0;i<3;i++)flower(a,x+a.n(-5,6),y+a.n(-2,3),pal,petal)}
}
export function makeTown(age=0,wet=false){
 let a=new Ink(512,288,{},1642)
 const pals=[spring,fall,deep][age]
 street(a,age)
 ditch(a,age,wet)
 if(age<2)distant(a,age)
 fence(a,0,70,512,5)
 for(let i=0;i<14;i++)leaves(a,a.n(4,506),60,a.pick(pals),a.n(2,4),i)
 for(let [x,y,r]of [[45,67,34],[165,62,29],[310,65,30],[375,61,36],[487,76,37],[13,107,33],[503,138,37],[29,193,29],[492,230,29]])tree(a,x,y,r,a.pick(pals.slice(0,3)),0,true)
 for(let [x,y,r]of [[100,71,49],[256,66,41],[419,70,46]])stain(a,x+9,y,r,11,'371f3e',.39)
 facade(a,101,70,84,age?plum:terra,age)
 facade(a,256,65,60,age?plum:pine,age,true)
 facade(a,419,70,82,age?terra:pine,age)
 cord(a,134,41,225,43,10,true);cord(a,287,32,379,44,13)
 awning(a,404,80,42,terra)
 awning(a,74,82,35,pine)
 fence(a,4,277,225,1);fence(a,282,276,512,1)
 fringe(a,age,pals)
 civic(a,age);shadeStreet(a,age);side(a,10,153,1,pals,age);side(a,494,180,-1,pals,age)
 for(let [x,y,r]of [[13,267,32],[504,264,35],[42,295,36],[474,309,46],[150,310,30],[368,315,34]])canopy(a,x,y,Math.floor(r*r/43),a.pick(pals.slice(0,3)),-1)
 return a
}
if(process.argv[1].endsWith('town.mjs')){
 for(let phase=0;phase<2;phase++){
 let a=makeTown(phase,phase===1)
 well(a,256,155,phase);sluice(a,310,97,true);box(a,145,196);box(a,390,138)
 let b1=new Ink(1024,576);b1.put(a,0,0,2)
 b1.save(scratch+'/town'+phase+'.png');a.save(scratch+'/small'+phase+'.png')
 }}
function civic(a,age){
 // Notched message board, turned water spouts and an enameled address plate
 let x=174,y=77
 for(let i of [x-8,x+6]){
 a.rect(i,y-18,4,20,k);a.rect(i+1,y-18,2,19,b);a.rect(i,y-3,3,1,l)}
 a.rect(x-13,y-24,27,18,k);a.rect(x-12,y-24,25,16,h)
 for(let i=-11;i<11;i+=5){a.rect(x+i,y-24,4,15,b);a.rect(x+i,y-24,1,15,h)}
 a.rect(x-14,y-25,29,4,d);a.rect(x-14,y-25,29,1,hi)
 a.stamp(x-9,y-19,'wwwwwwww wwwwkkww wckkkcww wwwwwwww wckkkwww wwwwcwww wwww.rw. w..rrr..',{w:white,k:h,c:l,r:'ae3a31'})
 a.stamp(x,y-18,'...cccccc ...chhhcc wwwwwcccc whwhwhccc wwwwwwccc whhwwwc.. wwwwww.. .ww..w',{c:l,w:'e7bd7c',h:b})
 a.rect(327,57,25,11,k);a.rect(325,55,29,4,stone[3]);a.rect(326,55,27,1,stone[6])
 for(let j=0;j<5;j++)a.rect(329+j*5,59,2,9,stone[2])
 cord(a,31,67,66,46,7);cord(a,450,52,488,71,8)
 a.stamp(114,51,'kkkkkkk kwwwwwk kwkkkwk kwkwkwk kwkkkwk kwwwkwk kwkkkwk kwwwwwk kkkkkkk',{k:d,w:hi})
}
function shadeStreet(a,age){
 let shade=new Ink(a.w,a.h,{},871)
 const m='383451'
 for(let [x,y,r,b]of [[60,86,41,16],[139,87,26,11],[12,169,36,18],[476,91,37,19],[445,94,24,10],[294,79,28,15],[497,184,41,22],[458,257,62,28],[30,243,56,32],[33,104,46,28],[106,256,23,18],[20,149,31,15],[35,209,52,14]]){
 shade.oval(x,y,r,b,m)
 for(let i=0;i<47;i++){
 let t=shade.rand()*6.28,xx=x+Math.cos(t)*(r+shade.n(-4,8)),yy=y+Math.sin(t)*(b+shade.n(-3,4))
 shade.oval(xx,yy,shade.n(2,9),shade.n(1,4),m)
 if(i%3===2)shade.oval(xx-1,yy+2,shade.n(2,6),2,0)}
 }
 for(let i=0;i<a.buf.length;i++){
 const x=i%512,y=Math.floor(i/512)
 if(y<60)continue
 const edge=Math.min(x,511-x,y+5,292-y)
 if(shade.buf[i])a.buf[i]=mix(a.buf[i],age?'382043':'283455',age?.27:.24)
 if(edge<60)a.buf[i]=mix(a.buf[i],'171730',Math.floor((60-edge)/12)*.047)
 }
}
function side(a,x,y,dir,pals,age){
 // one open hedge arch facing the road
 let c=age?plum:pine
 a.rect(x,y-45,8,67,d);a.rect(x+1,y-43,5,65,h)
 a.rect(x+2,y-37,1,55,l)
 for(let j of [-39,-4,12])a.rect(x,y+j,8,4,k)
 a.rect(x-5,y-48,21,5,k);a.rect(x-5,y-48,21,2,l)
 a.rect(x+dir*9+3,y-46,1,8,d)
 a.stamp(x+dir*9,y-40,'.kkkkk. khhhhhk kgggggk kgWWWgk kgWWWgk kgWWWgk kgggggk khhhhhk .kkkkk. ...k. ...h.',{k,h,g:'ffab30',W:'ffef8d'})
 for(let i=-20;i<21;i+=5){
 let b=x+4+i,t=y+36+Math.floor(Math.abs(i)/4)
 a.rect(b,t,6,10,d);a.rect(b,t,5,7,c[4]);a.rect(b,t,1,7,c[3]);a.rect(b,t,5,2,c[5])}
 moss(a,x-18,y+46,39,pals[0])
}
// The rind high above the valley.
export function makeOrchard(){
 const a=new Ink(512,288,{},470)
 const p=grass(a,0)
 for(let x=0;x<512;x++){
 let top=Math.floor(158+14*Math.cos(x/57))
 for(let i=-22;i<=22;i++)a.rect(x,top+i,2,1,a.pick(['c79c53','c79c53','d0a359']))
 for(let j=0;j<4;j++){let y=top+a.n(-28,28);a.rect(x,y,a.n(1,6),1,a.pick(['cea55b','b3924b','e0bd6b']))}}
 for(let i=0;i<240;i++){
 let t=a.rand()*6.28,r=a.n(1,79)
 a.oval(258+Math.cos(t)*r,151+Math.sin(t)*r*.74,a.n(4,16),a.n(1,6),a.pick(['c79a53','c09551','d0a763']))}
 distant(a,0);fence(a,0,68,514)
 for(let x=-15;x<541;x+=45){tree(a,x,a.n(64,78),a.n(28,39),a.pick([spring[1],spring[2],fall[2]]),0,true)}
 facade(a,414,70,80,terra,1)
 for(const x of [12,500])for(let y=85;y<259;y+=67)tree(a,x,y,33,spring[1],-1,true)
 for(const x of [118,138,362,382]){box(a,x,67);box(a,x+13,76)}
 cord(a,102,32,197,39,18);cord(a,243,36,406,30,16)
 for(let x=3;x<512;x+=20)if(x<215||x>287)canopy(a,x,291,9,spring[(x%3)],0,true)
 fringe(a,0,spring);shadeStreet(a,0)
 for(let i=0;i<50;i++){
 let x=a.n(33,460),y=a.pick([a.n(70,102),a.n(233,268)])
 if(x>198&&x<302)continue
 a.stamp(x,y,'..kjj .rrr. rghrb rrrrb .bbb.',{k,j:p[1],g:hi,h:l,r:'e26427',b})}
 return a
}
function arch(a,x,y,p=slate){
 a.rect(x-30,y-32,60,38,p[0]);a.oval(x,y-32,30,25,p[0])
 for(let j=0;j<=10;j++){
 let z=Math.PI*j/10
 a.oval(x+Math.cos(z)*28,y-32-Math.sin(z)*24,5,6,p[1])
 a.oval(x+Math.cos(z)*28,y-31-Math.sin(z)*24,4,5,p[3])}
 for(let i of [-1,1])for(let j=0;j<4;j++){
 let xx=x+i*28-5,yy=y-30+9*j
 a.rect(xx,yy,11,9,p[0]);a.rect(xx,yy,10,8,p[2]);a.rect(xx,yy,10,1,p[4]);a.rect(xx,yy,3,8,p[3])}
 for(let i=0;i<6;i++){
 let xx=x-18+7*i
 a.rect(xx,y-38,3,40,p[1]);a.rect(xx,y-38,1,39,p[3])}
 a.rect(x-23,y-18,47,4,p[1]);a.rect(x-23,y-18,47,1,p[3])
}
function pipe(a,x,y,h){
 a.rect(x-7,y,16,h,'202139');a.rect(x-5,y,12,h,'834546');a.rect(x-3,y,7,h,'bf6943');a.rect(x-3,y,2,h,'ffa957')
 for(let i=y+2;i<y+h-4;i+=22){
 a.rect(x-8,i,18,6,k);a.rect(x-7,i+1,16,3,b);a.rect(x-6,i+1,12,1,l);a.rect(x-4,i+1,2,3,hi)}
}
function lantern(a,x,y){
 a.rect(x,y-22,1,22,d)
 a.stamp(x-5,y-4,'...kkk.. .kkkkkkk kkkkkkkkk kogggggok kgGWWWGgk kgGWWWGgk kgGWWWGgk kgGWWWGgk kogggggok kkkkkkkkk ..kkokk.. ....g....',{k:'2d2236',o:h,g:'ff9f35',G:'ffe255',W:'fffcb3'})
}
export function makeWorks(mill=false,wet=mill){
 const a=new Ink(512,288,{},mill?221:625)
 street(a,2)
 for(let y=61;y<274;y+=18)for(let x=-20+9*((y-61)%36===0?1:0);x<532;x+=27){
 if(x<52||x>451||y<78||y>238||a.rand()<.29){
 a.rect(x,y,26,17,slate[1]);a.rect(x+1,y,24,16,slate[2]);a.rect(x+2,y,22,1,slate[3]);a.rect(x+5,y+4,8,1,slate[3])
 if(a.rand()<.5)a.stroke([x+4,y,x+7,y+3,x+5,y+5,x+11,y+9],slate[1])
 }}
 const p=slate
 for(let y=-4;y<68;y+=10)for(let x=-10+a.n(0,7);x<512;x+=19){
 a.rect(x,y,19,10,p[0]);a.rect(x+1,y+1,18,9,p[a.n(1,2)]);a.rect(x+2,y+1,14,1,p[3])}
 for(let x=0;x<560;x+=63)arch(a,x+4,61)
 for(let side of [0,498]){a.rect(side-2,0,19,289,p[0]);pipe(a,side+5,-5,290);pipe(a,side?side-14:side+24,-58,351)}
 for(let x of [41,113,173,222,304,369,434,475]){pipe(a,x,-6,74);lantern(a,x,50)}
 if(mill)for(let x of [40,160,407]){
 let y=33
 a.oval(x,y,37,32,k);a.oval(x,y,33,30,b);a.oval(x,y,27,24,p[0])
 for(let j=0;j<10;j++){
 let t=j*Math.PI/5
 a.line(x,y,x+Math.cos(t)*33,y+Math.sin(t)*27,h,3)}
 a.oval(x+1,y,9,8,d);a.oval(x+1,y,6,5,l)}
 else {
 arch(a,254,61,stone)
 for(let i=-2;i<=2;i++)a.rect(252+i*7,31,4,31,'158187')
 }
 if(mill)millRoom(a);else fountain(a,wet)
 ditch(a,2,wet)
 if(!mill)trunks(a)
 for(let x=7;x<510;x+=18){leaves(a,x,a.n(3,9),a.pick(deep),3,x)}
 for(let i=0;i<23;i++){
 const x=a.n(11,504)
 a.line(x,0,x,16+a.n(0,18),deep[0][1],2)
 moss(a,x,11,a.n(4,14),deep[0])}
 for(let x=5;x<507;x+=32)if(!mill||x<222||x>280){
 a.rect(x,270,32,20,p[0]);a.rect(x+1,270,31,6,p[3]);a.rect(x,270,31,1,p[5])
 leaves(a,x,282,a.pick(deep),a.n(1,3))}
 for(let i=0;i<25;i++)leaves(a,a.pick([a.n(0,26),a.n(490,512)]),a.n(38,289),a.pick(deep),a.n(1,4),i)
 for(const x of [37,477]){
 for(const y of [92,216])lantern(a,x,y)
 }
 return a
}
export {cord,lantern,fence,arch,pipe,windowBox,shingle,terra,plum,stone,pine,slate}
