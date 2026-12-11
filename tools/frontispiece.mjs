import {Ink,mix,brighten,rgba,scratch} from './ink.mjs'
import {spring,fall,deep,leaves,canopy,moss,tree,flower,tuft} from './garden.mjs'
import {cord,lantern,fence,arch,pipe,windowBox,shingle,terra,plum,stone,pine,slate} from './town.mjs'
const k='251d31',d='563644',lo='855142',b='a56239',h='d28941',l='ffb956',y='ffe594',w='fff8c6'
function sky(a){
 const cols=['3e97c3','5fc4d6','9ae1dc','fff0ad','ffd782','ea9867']
 for(let j=0;j<270;j++){
 let v=Math.min(4.99,Math.floor(j/6)*6/50)
 a.rect(0,j,512,1,mix(cols[Math.floor(v)],cols[Math.floor(v)+1],v%1))}
 a.oval(246,90,38,38,'fff6be')
 for(let i=0;i<45;i++){
 let x=a.n(-20,513),z=a.n(45,159)
 if(x>205&&x<277&&z<106)continue
 let base=mix('fff8d2','ffc89e',a.rand()*.56)
 a.rect(x-24,z,58,2,base);a.rect(x-8,z+4,51,1,base)
 for(let j=0;j<4;j++){
 let xx=x+a.n(-17,21),size=a.n(3,10)
 a.oval(xx,z-size+1,size*1.45,size,base)
 a.oval(xx-1,z-size-1,size+1,size,'fff7d4')}
 }
 const c=['87b9b1','639c9d','407d88','26566c']
 for(let j=0;j<4;j++){
 let p=c[j]
 for(let x=-32;x<548;x+=a.n(28,61)){
 let z=a.n(93,151)+j*34
 let pts=[]
 for(let [xx,yy] of [[-50,94],[-39,73],[-33,57],[-24,43],[-16,21],[-9,17],[-6,4],[2,0],[9,9],[23,40],[36,46],[55,89]])
 pts.push(x+xx,z+yy+a.n(-5,5))
 a.poly(pts,p);a.poly([x+3,z+9,x+16,z+31,x+25,z+48,x+24,z+54,x+10,z+41,x+11,z+30,x+6,z+27],brighten(p,.13))
 let cliff=z+48
 a.rect(x-44,cliff,83,200,p)
 for(let i=0;i<18;i++){
 let xx=x+a.n(-38,37),yy=cliff-a.n(1,13)
 a.oval(xx,yy,8,6,p)
 if(i%5===0){a.rect(xx,yy-12,6,14,p);a.poly([xx-3,yy-11,xx+3,yy-17,xx+9,yy-11],p)
 a.rect(xx+1,yy-9,1,2,'ffe9af')}}
 if(j===1||j===2){
 a.rect(x+18,cliff,3,88,'8cbab2');a.rect(x+19,cliff,1,88,'c0dbbe')}
 }
 }
}
function branch(a,points,s,seed=0){
 const pal=['182434','332538','523445','743f3d','97543d','c27240','de944c','f4b45d']
 for(const [u,v]of [[1.1,0],[1,1],[.81,2],[.55,3],[.23,4]]){
 let offset=Math.round(s*.61*(1-u))
 a.stroke(points.map((n,i)=>n+(i%2?offset*.48:offset)),pal[v],Math.ceil(u*s))}
 for(let i=0;i<s/3;i++){
 let x0=a.n(1,s-2),off=a.n(-5,6)
 let row=points.map((v,j)=>v+(j%2?off:x0+Math.round(Math.sin(i+j/3)*s*.09)))
 let st=a.n(0,Math.max(0,row.length/2-3))*2
 a.stroke(row.slice(st,st+a.n(2,5)*2),pal[a.n(1,x0<s*.55?5:3)],a.n(1,3))}
}
function treeCity(a){
 // tapered boughs carry the shelves, with deep occlusion behind the lower storeys
 const base=['212236','362637','533443','733c3e','91463c','a95e41','ce7d44','ef994c']
 branch(a,[347,277,343,238,364,212,359,164,379,116,375,72,364,-15],88)
 branch(a,[367,212,318,158,309,124,285,123,263,111],23)
 branch(a,[383,177,429,141,468,136,506,92],25)
 branch(a,[355,137,332,100,330,61,292,39,267,7],26)
 branch(a,[403,92,432,69,457,46,501,36,513,8],30)
 branch(a,[353,110,303,78,269,74,256,52,230,42],11)
 for(let i=0;i<47;i++){
 let y=a.n(-3,38),x=a.n(240,536)
 canopy(a,x,y,a.n(8,16),a.pick([spring[0],spring[1]]),a.n(-2,0))
 }
 for(let j=0;j<13;j++){
 let x=244+j*23
 canopy(a,x,a.n(-8,14),17,a.pick([spring[2],spring[0],spring[1]]),1,j%4===0)}
 for(let x of [244,276,293,339,448,474]){
 let len=a.n(21,56)
 a.line(x,15,x,len,'264a3e')
 for(let j=15;j<len;j+=4)a.stamp(x-2,j,a.pick(['.gg. ..dg ..d.','.ggg ggd. d...']),{g:'57983e',d:'296043'})
 }
}
function cottage(a,x,z,width,p,shade=0,style=0){
 const wall=[['985442','c8824d','ffce80','ffe2a0'],['7c493f','ab6744','e7954d','efbd73'],['392736','56343a','855141','bb7245']][shade]
 let bot=z,top=z-a.n(17,24),left=x-Math.floor(width/2),right=x+Math.floor(width/2)
 a.rect(left-1,top,width+2,z-top,k)
 a.rect(left,top,width,z-top-1,wall[1])
 a.rect(left+1,top+3,width-4,z-top-5,wall[2])
 a.rect(left,top,width,5,wall[0])
 for(let u of [left,x+5,right-2]){a.rect(u,top,2,z-top,d);a.rect(u,top,1,z-top-2,wall[0])}
 a.rect(left,z-2,width,1,wall[0]);a.rect(left,z-1,width,1,d)
 a.rect(x-4,z-10,8,10,d);a.oval(x,z-10,4,2,d)
 a.rect(x-3,z-9,6,9,p[2]);a.rect(x-2,z-9,2,9,p[3]);a.p(x+1,z-5,y)
 for(let u of [x-12,x+8]){
 a.rect(u-1,z-13,7,10,k);a.rect(u,z-12,5,7,shade>0?'e47732':'355263')
 a.rect(u+1,z-11,3,5,shade>0?'ffdf65':'7bb4a8')
 a.rect(u+2,z-12,1,7,d);a.rect(u,z-9,5,1,d)
 a.rect(u-2,z-5,9,1,h)}
 a.rect(right-6,top-16,5,14,d);a.rect(right-5,top-14,2,12,wall[1]);a.rect(right-7,top-17,7,3,k)
 for(let i=0;i<4;i++){
 let xx=left+5-i*3
 shingle(a,xx,top-15+4*i,(x-xx)*2,p,4-i%2)}
 a.rect(left+4,top-16,width-8,3,p[1]);a.rect(left+4,top-16,width-8,1,p[5])
 if(style!==2){
 let ht=style===1?19:12
 a.poly([x-12,top+3,x,top-ht,x+13,top+3],wall[3])
 for(let i of [-1,1]){
 a.line(x-1,top-ht,x-1+i*12,top+2,p[0],3)
 a.line(x-1,top-ht-1,x-1+i*13,top+2,p[4],2)
 a.line(x,top-ht,x+i*13,top+2,p[5])}
 a.oval(x,top-3,3,4,d);a.oval(x,top-3,2,3,shade?l:p[4]);a.p(x-1,top-4,w);a.rect(x,top-5,1,6,d)}
 if(style===1){let ht=19;a.rect(x+1,top-ht-12,1,13,k);a.stamp(x-10,top-ht-11,'...hhhrrrgg .hhhhrrrrgg hhhh..rrrgg .....rrrogg ....hhhrrrg',{h:'d03d29',r:'ec6325',g:y,o:l})}
 if(style===2)for(let i=0;i<5;i++){
 const xx=left+4+i*6
 a.rect(xx,z-13,6,5,i%2===0?wall[3]:p[5]);a.rect(xx+1,z-8,4,1,i%2===0?wall[2]:p[4])}
}
function shelf(a,x,y0,half,age){
 const pal=[spring,fall,deep][age]
 let pts=[x-half-8,y0+3,x-half+20,y0+13,x-25,y0+18,x-6,y0+20,x+39,y0+19,x+half-13,y0+11,x+half+9,y0+1]
 a.poly(pts,'251f32')
 for(let i=0;i<3;i++){
 a.stroke([x-half+9,y0+7+i*3,x-31,y0+11+i*2,x-16+i*4,y0+16+i*2,x-1+i*4,y0+21,x+16+i*2,y0+22],i===1?'643839':'442937',3)
 a.stroke([x+half-4,y0+5+i*3,x+61,y0+11+i*2,x+38,y0+16+i*3],i===1?'6d4037':'462935',3)}
 for(let i=-half+3;i<half;i+=12){
 a.rect(x+i,y0+2,12,5,d);a.rect(x+i,y0+2,12,2,age===2?b:h)
 a.rect(x+i,y0+5,3,4,d)
 if(i%4!==0)moss(a,x+i,y0+5,a.n(4,10),a.pick(pal))}
 for(let i=0;i<4;i++){
 let xx=x+a.n(-half+4,half-5)
 if(Math.abs(xx-x)<41)continue
 leaves(a,xx,y0+3,a.pick(pal),a.n(1,4),i)
 }
 a.rect(x-half,y0,half*2,3,age===2?'714640':'c68642')
 a.rect(x-half,y0,half*2,1,age===2?'ad6842':l)
 for(let j=-half;j<half;j+=7){a.rect(x+j,y0+1,1,3,k)}
}
function road(a,x,y,x2,y2,depth=7){
 let n=x2-x
 for(let i=0;i<=n;i++){
 let t=i/n,h0=y+(y2-y)*t+4*depth*t*(1-t),z=x+i
 a.rect(z,h0,1,5,k);a.rect(z,h0,1,2,b)
 if(i%5===0){a.rect(z,h0-7,2,13,d);a.rect(z,h0-7,1,8,l)}
 a.p(z,h0-5,d);a.p(z,h0-6,h);a.p(z,h0+1,hi)
 }
}
const hi='fec876'
export function cover(){
 const a=new Ink(512,288,{},335)
 sky(a);treeCity(a)
 shelf(a,387,243,126,2)
 for(let i=0;i<5;i++)cottage(a,295+i*45,243,37,i===3?plum:slate,2,i%3)
 shelf(a,384,188,116,1)
 for(let i=0;i<5;i++)cottage(a,292+i*46,188,39,i===1?terra:plum,1,i%3)
 for(let [x,y0] of [[269,186],[360,190],[448,185],[497,188]])tree(a,x,y0,16,fall[0],0,true)
 cord(a,271,166,382,159,12);cord(a,374,159,481,172,9,true)
 shelf(a,375,126,97,0)
 for(let i=0;i<4;i++)cottage(a,301+i*46,126,41,[terra,pine,terra,pine][i],0,(i+2)%3)
 for(let [x,y0]of [[282,124],[323,126],[412,122],[464,126]])tree(a,x,y0,18,spring[0],0,true)
 cord(a,294,96,392,112,10,true);cord(a,391,110,462,101,8)
 cottage(a,385,82,39,terra,0,1)
 shelf(a,389,79,32,0)
 lantern(a,339,140);lantern(a,426,139)
 // Common pump line ties the sunny new landing to its sinking copies.
 pipe(a,429,102,164)
 for(let y0 of [117,178,233]){a.oval(429,y0,7,7,k);a.oval(429,y0,6,6,h);a.oval(429,y0,4,4,d);a.line(425,y0,433,y0,l);a.line(429,y0-4,429,y0+4,l);a.rect(428,y0-1,3,3,hi)}
 road(a,190,214,278,185,12);road(a,461,126,517,103)
 for(let x of [270,277,284]){
 a.rect(x,117,2,74,d);a.rect(x,120,1,64,h)}
 for(let i=0;i<12;i++)a.rect(267,124+i*5,13,2,b)
 // Ground haze. Keep architecture structural and silhouette the foreground.
 for(let j=193;j<288;j++)for(let x=0;x<512;x++)
 a.p(x,j,mix(a.at(x,j),'20243c',Math.max(0,Math.floor((j-193)/8)*.062)))
 a.poly([-1,211,43,215,56,227,121,223,151,213,209,209,241,226,278,254,364,276,481,235,520,227,519,290,-1,290],k)
 for(let i=0;i<36;i++)canopy(a,a.n(0,530),a.n(256,304),a.n(10,21),a.pick(deep),-1)
 for(let i=0;i<12;i++)canopy(a,a.pick([a.n(0,61),a.n(473,525)]),a.n(201,251),a.n(9,22),a.pick(spring),-1)
 for(let j=0;j<8;j++)shingle(a,-11,205+j*5,201+j*6,pine,3)
 for(let x=0;x<188;x+=12){a.rect(x,203,12,6,k);a.rect(x,203,11,3,pine[4]);a.rect(x,203,3,3,pine[5])}
 for(let i=0;i<10;i++)canopy(a,a.n(4,174),a.n(237,267),a.n(6,14),a.pick(spring),-1)
 for(let i=0;i<24;i++)canopy(a,a.n(0,530),a.n(282,304),a.n(11,22),a.pick(deep),-2)
 for(let x=0;x<107;x+=26)canopy(a,x,a.n(-20,0),a.n(12,24),a.pick(spring),-1)
 return a
}
if(process.argv[1].endsWith('frontispiece.mjs')){
 const a=cover(),b=new Ink(1024,576);b.put(a,0,0,2);b.save(scratch+'/cover.png')
}
