import { Ink, mix, rgba } from './ink.mjs'
const bark=['201729','372036','593039','793d2f','8b462f','a8552b','c16f3d','dd8c42','f4ae58','ffd17a','fff0a7']
const kraft=['201729','422232','673837','8e4d38','aa5830','ca783f','e39552','f2b865','fbd583','ffe5ab','fff8dc']
const tissue=['261a30','482933','70403b','8e5444','b87659','cc9570','dfac7d','f6c996','feddad','ffedc6','fffbe0']
const herb=['191d2c','103040','17434b','1a5955','267664','359568','53ac68','9ac35f','d8e171','fdf59c']
const brass=['1c1930','412339','843c2c','b45727','dc7626','f5a12e','ffbe43','ffdd6a','ffef90','fff7cb']
const K=bark[0],q=tissue[10]
function cut(a,points,fill,border=K,top=0){
 if(border)a.stroke([...points,points[0],points[1]],border,2)
 a.poly(points,fill)
 if(top)a.stroke(points.slice(0,6),top)
}
function leaf(a,x,y,b,c,wide,colors=herb){
 const theta=Math.atan2(c-y,b-x),lx=Math.sin(theta),ly=-Math.cos(theta)
 const curve=(u,v)=>[x+u*(b-x)+lx*v,y+u*(c-y)+ly*v]
 const path=[...curve(0,0),...curve(.38,wide*.88),...curve(.65,wide),b,c,...curve(.78,-wide*.51),...curve(.5,-wide*.82),...curve(.18,-wide*.49)]
 cut(a,path,colors[2])
 a.poly([...curve(0,0),...curve(.35,wide*.8),...curve(.7,wide),b,c],colors[5])
 a.poly([...curve(.29,0),...curve(.54,-wide*.64),...curve(.68,-wide*.69),...curve(.85,0)],colors[3])
 a.line(...curve(.42,wide*.86),...curve(.78,wide*.58),colors[7])
 a.line(...curve(.46,.1),...curve(.95,.03),colors[4])
 a.line(x,y,...curve(.75,.3),colors[1])
 a.line(...curve(.16,.1),...curve(.57,1.23),colors[6])
 for(let u of [.24,.49,.64]){
 a.line(...curve(u,0),...curve(u+.15,wide*.64),colors[4])
 a.line(...curve(u,-1),...curve(u+.21,-wide*.59),colors[2])
 }
}
function cord(a,pts){
 const dots=[]
 let j=0
 for(let k=0;k<pts.length-2;k+=2){
 const [x,y,b,c]=pts.slice(k,k+4),d=Math.ceil(Math.hypot(b-x,c-y))
 for(let i=0;i<d;i++){
 const u=i/d
 dots.push([Math.round(x+(b-x)*u),Math.round(y+(c-y)*u),j++])
 }
 }
 for(let [x,y]of dots)a.oval(x+1,y+2,3,4,kraft[2])
 for(let [x,y]of dots)a.oval(x,y,3,3,kraft[0])
 for(let [x,y,i] of dots){
 const k=i%6
 a.oval(x,y,2,2,k===0?kraft[3]:kraft[5])
 a.oval(x,y-1,2,1,k===0?kraft[4]:k===1?kraft[6]:kraft[9])
 if(k>2)a.p(x,y-2,q)
 if(k===0)a.line(x,y-2,x-1,y,kraft[5])
 }
}
function blades(a){
 const steel=['1a1a31','303047','69657a','95b4b3','deddb6',q]
 const eye=(x,y,r)=>{
 for(let k=0;k<4;k++)a.oval(x,y-k*.45,r-k,r-2-k,brass[[0,3,6,8][k]])
 a.oval(x,y-1,r-4,r-6,bark[1]);a.oval(x,y-1,r-5,r-7,bark[3])
 a.line(x-1,y-r+1,x+3,y-r+1,q)
 }
 eye(201,217,12);eye(210,236,11)
 cut(a,[123,240,172,226,189,216,194,221,172,232],steel[3],steel[0],steel[5])
 cut(a,[121,217,171,223,199,234,194,238,171,230],steel[2],steel[0],steel[4])
 a.stroke([125,218,170,225,194,234],steel[5])
 for(const [r,i]of [[5,0],[4,3],[3,7],[1,9]])a.oval(173,226,r,r,brass[i])
}
function wrapping(){
 const a=new Ink(480,250,{},6192)
 cut(a,[24,35,70,19,105,11,226,16,446,10,475,61,465,108,473,161,443,223,237,232,166,225,54,242,12,217,17,158,3,92],bark[2])
 cut(a,[23,31,61,16,97,8,126,14,147,13,219,17,242,116,78,113,24,94,15,62],kraft[6],bark[1],kraft[9])
 cut(a,[7,54,39,70,84,33,166,20,232,32,211,207,47,215,24,143],bark[3],bark[1],kraft[8])
 cut(a,[89,70,145,23,199,41,224,92,193,142,83,121],bark[2])
 cut(a,[7,54,55,66,33,190,23,226,6,217,14,179,5,127,12,109],bark[5],bark[2],kraft[7])
 for(let [pts,i]of [
 [[8,55,48,75,28,101],7],[[30,99,10,58,19,101],6],[[17,116,7,147,24,163],4],
 [[8,146,18,189,34,179],3],[[14,108,31,150,18,161],6],
 [[28,181,8,207,10,218,39,228,54,216,96,233,164,223,212,224,207,185,133,167],5],
 [[36,170,47,203,12,213],7],[[13,215,38,214,55,231],4],[[46,206,101,197,137,205,104,231,81,226],6],
 [[100,228,126,207,145,207,128,224],8],[[149,195,176,195,182,214,147,223,136,219],4]
 ])cut(a,pts,kraft[i],null,kraft[i+1])
 for(let j=0;j<800;j++){
 const x=a.n(2,205),y=a.n(6,232)
 const c=a.at(x,y)
 if(c&&c!==rgba(K))a.rect(x,y,a.n(1,3),1,mix(c,a.pick([q,K]),a.rand()*.17))
 }
 // Crumpled sheets are cut along a fan of short facets, each with its own fold.
 cut(a,[24,105,74,48,133,34,194,53,215,106,187,193,82,204,32,177],tissue[3])
 const outline=[[42,76],[55,57],[79,48],[100,43],[124,33],[134,26],[152,34],[157,42],[174,38],[180,55],[201,60],[196,83],[204,107],[210,135],[203,155],[208,176],[187,187],[175,203],[149,200],[119,214],[108,204],[93,209],[68,189],[51,191],[35,178],[36,157],[17,148],[28,134],[23,119],[31,101],[24,90],[32,80]]
 for(const [j,A]of outline.entries()){
 const Z=outline[(j+1)%outline.length],x=A[0],y=A[1],x1=Z[0],y1=Z[1],rx=(x1+x)/2+a.n(-4,4),ry=(y+y1)/2+a.n(-4,4)
 const X=x*.65+39+a.n(-9,8),Y=y*.65+41+a.n(-9,8)
 const v=a.pick([5,6,7]),light=(j%2===1?9:8)
 a.poly([x,y,x1,y1,118,123],tissue[v-2])
 a.poly([x,y,x1,y1,X,Y],tissue[v])
 a.poly([x,y,rx,ry,X,Y],tissue[light])
 a.poly([x1,y1,rx,ry,X,Y],tissue[v+1])
 a.line(x,y,X,Y,tissue[light]);a.line(x1,y1,rx,ry,q)
 a.line(x,y,rx,ry,q)
 }
 // Fold some dark tissue back under the central item.
 a.oval(118,121,57,58,tissue[3])
 a.oval(118,118,55,57,tissue[4])
 a.oval(117,118,50,54,tissue[3])
 leaf(a,145,21,153,1,6);leaf(a,144,20,179,6,8)
 cord(a,[28,65,40,34,50,25,83,23,135,27,156,23,174,25,187,23,204,24])
 cord(a,[49,27,31,24,17,25,10,32,8,40,14,45,25,44,41,35,51,28,64,24,75,13,78,7,73,4,66,6,59,13,51,27])
 cord(a,[46,36,50,24,54,20,58,24,52,33,49,34])
 cord(a,[19,177,11,201,10,221,19,231,46,230])
 leaf(a,43,194,24,172,7);leaf(a,44,194,36,165,6);leaf(a,45,194,72,187,7)
 leaf(a,43,194,76,207,10);leaf(a,43,194,23,201,6)
 for(let i=0;i<5;i++){
 const t=i*Math.PI*.4
 a.oval(43+Math.cos(t)*5,193+Math.sin(t)*5,4,3,tissue[6])
 a.oval(43+Math.cos(t)*5,192+Math.sin(t)*5,4,3,q)
 }
 a.oval(43,192,4,4,bark[4]);a.oval(43,192,3,3,brass[6]);a.p(43,191,q)
 return a
}

function stationery(a){
 const x0=188,w=284
 const edges=[]
 for(let j=0;j<w;j++){
 const x=x0+j
 const y=12+Math.max(0,21-j,j-w+24)+Math.round(2*Math.sin(j/16))+a.n(-1,1)
 const y2=233-Math.max(0,14-j,j-w+29)+a.n(-1,1)-Math.round(2*Math.cos(j/11))
 edges.push([x,y,y2])
 a.rect(x-2,y+1,4,y2-y+9,'402132')
 a.rect(x-2,y-1,4,y2-y+5,'874335')
 }
 for(const [x,y,y2]of edges){
 const left=x-x0,right=w-left
 a.rect(x,y,1,y2-y+3,'cb864e')
 a.rect(x,y,1,y2-y+1,'f4b971')
 a.rect(x,y,1,y2-y-1,'ffe3ad')
 a.rect(x,y+3,1,y2-y-8,'ffedc6')
 a.rect(x,y,1,a.n(1,3),q)
 a.p(x,y2-3,'fff9cf')
 for(const [border,u]of [[y,1],[y2,-1]])for(let k=0;k<6;k++)a.p(x,border+u*a.n(3,11),a.pick(['ffe0a6','ffe6b5','fadcab','ffefc2']))
 if(left<8||right<8){
 const less=Math.min(left,right)
 for(let Y=y+5;Y<y2-6;Y++)a.p(x,Y,mix('f0b26e','ffeac0',Math.max(0,(less+a.n(-2,2))/9)))
 }
 }
 cut(a,[189,30,193,24,205,14,216,11,190,40],tissue[7],tissue[5],q)
 cut(a,[446,234,458,225,471,206,470,194,440,231],kraft[6],bark[3],tissue[8])
 cut(a,[439,231,441,209,468,197,461,206],kraft[8],kraft[5],q)
 for(let i=0;i<400;i++){
 const x=a.n(197,456),y=a.n(22,223)
 a.rect(x,y,a.pick([1,1,2,3]),1,a.pick(['ffdfaf','ffe7ae','fff3cd']))
 }
 a.line(222,52,308,52,'c1794e');a.line(342,52,431,52,'c1794e')
 a.stamp(319,48,'KKKKKKKKKKKK Kk........kK K.kk....kk.K K...kkkk...K K...k..k...K K..k....k..K K.k......k.K KKKKKKKKKKKK',{K:bark[3],k:bark[6]})
 for(let i of [313,336]){
 a.oval(i,52,2,2,bark[5]);a.oval(i,52,1,1,h)
 }
 cut(a,[439,33,440,57,447,51,454,58,455,35],herb[3],herb[0])
 a.line(441,36,441,54,herb[6]);a.line(451,33,453,53,herb[5])
 a.oval(447,30,21,21,'9b5445');a.oval(447,29,21,20,'62223a')
 for(let [x,y,r,col]of [[447,28,20,'b52d32'],[446,26,18,'ef4d32'],[447,28,16,'ff8440'],[447,28,15,'88203c'],[447,29,14,'c32d33']])a.oval(x,y,r,r,col)
 a.line(431,20,437,14,q);a.line(434,15,440,12,brass[7]);a.line(454,44,460,41,brass[7])
 a.rect(438,23,19,11,brass[7]);a.rect(439,24,17,9,'ae2432')
 a.stroke([438,23,447,29,456,23],brass[8])
 a.line(438,32,443,27,brass[8]);a.line(456,32,451,27,brass[8])
 blades(a)
 leaf(a,429,235,463,207,9);leaf(a,439,230,477,222,8);leaf(a,421,245,433,213,6);leaf(a,430,241,449,229,6)
}
const h='ffe28a'
function luck(){
 const a=new Ink(87,69,{},876)
 cord(a,[56,16,56,10,60,6,68,5,76,8,79,4])
 cut(a,[7,23,36,12,57,12,76,26,68,65,3,58],herb[1],K,brass[7])
 cut(a,[9,23,36,13,56,13,74,26,66,62,5,56],herb[3],null,herb[6])
 a.poly([10,25,37,15,55,14,72,26,45,36,8,50],herb[4])
 a.stroke([6,44,5,55,65,61,68,41],brass[7])
 a.line(13,40,64,40,brass[8])
 for(let i=0;i<16;i++)a.p(a.n(10,17),a.n(48,54),herb[6])
 a.oval(47,16,6,6,herb[0]);a.oval(47,15,6,6,brass[4]);a.oval(46,15,5,5,brass[8])
 a.oval(47,15,4,4,brass[1])
 a.stroke([47,12,48,8,51,4,56,3,61,4,64,7],bark[1],4)
 a.stroke([48,12,49,8,52,5,57,4,62,5],brass[8],2)
 return a
}
function dot(){
 const a=new Ink(18,18)
 for(const [y,r,c]of [[10,8,'502034'],[9,8,'a6302e'],[8,8,'e44732'],[8,7,'ff9861'],[9,6,'951e34'],[10,5,'bd2531']])a.oval(9,y,r,r,c)
 a.line(4,4,7,2,h)
 return a
}
export function parcelArt(add){
 const a=wrapping()
 stationery(a)
 add('parcel',a)
 add('embossed',embossed())
 add('display2',cider());add('display4',seal());add('display1',copy());add('display3',tin());add('display5',spool());add('display6',wasps())
 add('string',luck());add('waxdot',dot())
}

const copper=['1d172a','412339','68263b','91342d','b04323','d45e1f','f48121','ffb234','ffdb61','fff4b7']
const steel=['181425','252235','333049','36415b','43597b','597399','7f9cbe','abbfce','f4e9ce','fffade']
const verdigris=['14162b','20273e','163d51','155363','237379','30938d','55bdac','87dbbf','c1f3d2','f0ffe6']
const iris=['1c152c','312347','463369','6e487d','91498c','cb639e','ea85b9','ffbccc','ffdec7','fff9de']
const umber=['1d192d','422137','632c33','81372c','994321','b35620','cc7028','e08d3a','ffb849','ffdc83']
const apple=['221b31','412134','603036','844324','865124','a57b21','cda931','e9e667','fff692','fffdd3']
function stud(a,x,y,r=3,col=brass){
 a.oval(x,y+1,r+1,r,col[0]);a.oval(x,y,r,r,col[2])
 a.oval(x,y-1,r-1,r-1,col[6]);a.p(x-1,y-2,col[9])
 a.p(x+1,y-1,col[4])
}
function stave(a,x,y,w,h,d,b,c,grain=false){
 const shade=grain?[1,4,6,7,7,6,6,5,5,5,4,4,4,3,3,3,3,2,2,3]:[2,5,7,6,7,8,7,6,5,4,5,5,4,3,2,2,3,2,4,3]
 const r=Math.floor(w/2)
 const curve=(u)=>Math.round(d*Math.sqrt(1-u*u))
 // Vertically rounded shoulders with turned-metal reflections.
 for(let i=-r;i<=r;i++){
 const x0=x+i,u=i/r,y0=y+curve(u),top=b>0?Math.round(b*(1-Math.sqrt(1-u*u))):0
 const span=h-top
 a.rect(x0-1,y0+top-1,3,span+4,c[0])
 }
 for(let i=-r;i<=r;i++){
 const x0=x+i,u=i/r,y0=y+curve(u),top=b>0?Math.round(b*(1-Math.sqrt(1-u*u))):0
 const value=shade[Math.floor((u+1)*9.96)]
 const span=h-top
 for(let j=0;j<span;j++){
 const k=Math.floor(j/span*16)
 const bias=k<2?-1:k<4?0:k<10?1:k<14?0:-1
 a.p(x0,y0+top+j,c[Math.min(9,Math.max(1,value+bias))])
 }
 a.p(x0,y0+top,c[Math.min(9,value+2)])
 a.p(x0,y0+h,c[1])
 if(grain){
 for(let n=0;n<span/5;n++){
 const j=a.n(0,span-2)
 a.rect(x0,y0+top+j,1,a.n(1,Math.min(span-j,5)),c[Math.min(8,Math.max(2,value+a.n(-1,1)))])
 }
 if(i%8===0){a.rect(x0,y0+top,1,span,c[1]);a.rect(x0+1,y0+top,1,span,c[5])}
 }
 }
}
function ring(a,x,y,r,colors=brass){
 for(let i of [0,1,2,3,4]){
 a.oval(x,y+1-i*.5,r-i,r-i,colors[[0,2,6,8,3][i]])
 }
 a.oval(x,y,r-5,r-5,colors[0])
 a.line(x-r+3,y-4,x-4,y-r+3,q,1)
}
function crossbar(a,x,y,w,h,col){
 cut(a,[x+3,y,x+w-3,y,x+w,y+3,x+w,y+h-3,x+w-3,y+h,x+3,y+h,x,y+h-3,x,y+3],col[1])
 for(let i=1;i<h;i++){
 const v=[4,6,8,6,5,4,4,3,2,2]
 a.line(x+2,y+i,x+w-2,y+i,col[v[Math.floor(10*i/h)]])
 }
 a.line(x+4,y+2,x+w*.58,y+2,col[9])
 a.p(x+2,y+3,col[8]);a.p(x+w-1,y+3,col[6])
}
function base(){
 const a=new Ink(150,150,{},941)
 a.oval(80,124,54,14,'542431')
 a.oval(75,122,46,11,'281629')
 return a
}
function glitter(a,x,y){
 a.oval(x,y,3,2,brass[8]);a.line(x,y-5,x,y+5,q);a.line(x-4,y,x+4,y,q)
 a.rect(x-1,y-1,3,3,q)
}
function gauge(a,x,y,r=15,n=.8){
 ring(a,x,y,r)
 a.oval(x,y,r-5,r-5,tissue[10])
 for(let i=0;i<13;i++){
 const angle=-Math.PI*.98+Math.PI*i/12
 a.line(x+Math.cos(angle)*(r-5),y+Math.sin(angle)*(r-5),x+Math.cos(angle)*(r-7),y+Math.sin(angle)*(r-7),i<10?bark[1]:'e45333')
 }
 a.line(x,y,x-Math.cos(Math.PI*n)*(r-8),y-Math.sin(Math.PI*n)*(r-8),K,2)
 stud(a,x,y,2)
}
function cider(){
 const a=base()
 for(let x of [45,92]){
 stave(a,x,117,11,17,1,0,umber,true)
 stave(a,x,128,12,5,1,0,steel)
 stud(a,x,132,2)
 }
 stave(a,70,69,78,49,7,0,umber,true)
 for(let i=0;i<15;i++){
 const x=a.n(34,101),y=a.n(84,102)
 a.line(x,y,x+1,y+4,bark[4])
 }
 for(let y of [78,101,112]){
 stave(a,70,y,83,7,7,0,y===112?copper:steel)
 for(let j=-2;j<=2;j++)stud(a,70+j*18,y+10-Math.round(j*j*1.2),2)
 }
 for(let x of [38,104]){
 stave(a,x,59,7,21,1,0,steel)
 stave(a,x,63,8,7,1,0,brass)
 }
 crossbar(a,28,15,86,11,umber)
 for(let x of [42,92])stave(a,x,13,5,13,1,0,brass)
 stave(a,71,8,16,19,2,0,brass)
 a.oval(71,8,8,2,K);a.oval(71,8,7,1,brass[8])
 stave(a,71,27,10,18,1,0,steel)
 for(let i=0;i<4;i++)a.line(65,30+i*4,76,28+i*4,steel[8])
 stave(a,71,38,29,8,2,0,steel)
 stud(a,72,44,3)
 stave(a,70,46,83,26,4,20,copper)
 stave(a,70,66,91,9,6,0,copper)
 stave(a,69,46,45,5,1,0,copper)
 a.oval(54,55,7,4,'ffdf83')
 a.oval(55,54,4,3,'fff4bb')
 glitter(a,47,61)
 for(let x of [39,62,82,101])stud(a,x,73,2)
 gauge(a,103,58,16)
 // Short pouring lip, hanging drop, and the next apple.
 ring(a,73,107,10)
 stave(a,74,104,11,9,2,0,brass);crossbar(a,71,104,20,8,brass)
 stave(a,90,107,9,10,2,0,brass)
 a.oval(90,118,5,2,K)
 a.poly([90,121,94,129,90,132,86,129],brass[4]);a.oval(90,129,3,3,brass[6]);a.p(89,128,q)
 for(let x of [111,125]){
 a.oval(x,111,12,16,bark[0]);a.oval(x,111,11,15,apple[5])
 a.oval(x-1,108,10,11,apple[6]);a.oval(x-4,104,7,8,apple[7])
 }
 a.line(117,100,124,85,bark[1],3);a.line(118,97,124,85,bark[5])
 leaf(a,120,94,138,86,7)
 a.oval(108,103,3,2,q)
 return a
}
// The little municipal stamp is sized for the whole pile of duplicate forms.
function seal(){
 const a=base()
 stave(a,79,83,88,34,10,10,iris)
 stave(a,79,107,93,10,8,0,brass)
 stave(a,79,113,95,6,9,0,steel)
 stave(a,79,92,94,9,9,0,iris)
 for(let i=0;i<7;i++)stud(a,40+i*13,98+Math.round(Math.sin(i*.536)*7),3,brass)
 stave(a,79,72,46,17,9,0,steel)
 stave(a,79,71,56,9,7,0,brass)
 stave(a,79,35,32,38,5,0,iris)
 for(let [i,col]of [[0,K],[2,iris[1]],[4,iris[4]],[6,iris[5]]])a.oval(79,36,29-i,27-i,col)
 a.oval(69,27,14,10,iris[6]);a.oval(68,24,11,8,iris[7])
 a.oval(68,23,6,4,q);a.oval(59,31,3,3,q)
 a.line(72,15,86,15,iris[8]);a.line(74,16,83,16,iris[9])
 a.oval(94,49,6,4,iris[3]);a.line(95,43,98,41,iris[7])
 glitter(a,66,25)
 stave(a,79,57,46,10,4,0,brass)
 for(let j=0;j<5;j++)a.line(64+8*j,64,67+8*j,68,brass[3],2)
 const x=111,y=109
 const red=['301830','612039','8e1e35','b42b3a','eb4330','ff9265','ffda7d','fff6be']
 a.oval(x+1,y+3,22,21,K)
 for(let i=0;i<12;i++)a.oval(x+Math.sin(i)*13,y+Math.cos(i)*13,9,9,red[2])
 for(let i of [20,18,16,15,14])a.oval(x,y,i,i,red[i===16?1:i===18?5:i===14?3:4])
 a.oval(x-1,y-5,6,6,red[6]);a.oval(x-1,y-5,3,3,red[2])
 a.line(x-2,y,x-2,y+10,red[6],3);a.rect(x,y+5,6,2,red[6]);a.rect(x,y+10,7,2,red[6])
 glitter(a,94,92)
 return a
}
function copy(){
 const a=base()
 cut(a,[47,20,110,12,117,79,50,80],tissue[5])
 cut(a,[55,15,119,20,114,77,47,80],tissue[8],K,q)
 cut(a,[48,14,108,6,113,66,54,70],tissue[9],K,q)
 for(let j=0;j<7;j++){
 const x=57,y=23+j*5
 a.line(x,y,x+44-j%3*9,y-5,bark[4])
 a.line(x,y+1,x+18,y-1,bark[4])
 }
 a.oval(96,38,8,8,copper[2]);a.oval(96,37,7,7,copper[4]);a.oval(94,35,3,2,copper[6])
 crossbar(a,16,60,120,23,verdigris)
 cut(a,[28,80,125,78,138,116,128,128,20,126,12,117],verdigris[4])
 cut(a,[28,80,122,80,132,112,22,112],steel[1])
 crossbar(a,18,115,116,12,verdigris)
 crossbar(a,23,51,106,14,steel)
 for(let x of [23,119]){
 stave(a,x,48,11,19,1,0,brass)
 stud(a,x,76,4)
 }
 crossbar(a,35,56,74,4,tissue)
 for(let k=0;k<4;k++){
 for(let i=0;i<9;i++){
 const x=37+10*i-k*1.5,y=82+8*k
 a.oval(x,y,5,4,steel[3]);a.oval(x,y-1,4,3,tissue[7]);a.oval(x,y-2,4,3,i===6&&k===2?brass[6]:tissue[10])
 a.rect(x-1,y-3,3,2,K)
 }
 }
 crossbar(a,51,111,45,6,brass)
 a.oval(73,71,19,9,steel[1]);a.oval(73,70,18,8,verdigris[7]);a.oval(73,69,16,6,verdigris[2])
 for(let j=-5;j<=5;j++){
 a.line(73,74,73+2.7*j,65+Math.abs(j),brass[6])
 }
 stud(a,74,73,3)
 a.line(25,56,15,31,steel[1],5);a.line(25,56,15,31,steel[7],2)
 crossbar(a,8,24,27,9,brass)
 glitter(a,102,16);glitter(a,124,61)
 return a
}
function tin(){
 const a=base()
 cut(a,[23,81,131,66,138,111,66,131,30,115],steel[2])
 for(let x of [45,92,112]){
 stave(a,x,104,12,24,2,0,umber,true)
 stave(a,x,117,14,8,1,0,brass)
 }
 crossbar(a,20,88,112,21,umber)
 for(let x of [28,74,120])stud(a,x,102,3)
 for(let i=0;i<5;i++){
 const x=33+i*19
 cut(a,[x-9,37,x+6,23,x+19,33,x,91,x-19,93],steel[3])
 cut(a,[x-5,35,x+1,26,x+16,34,x+3,83,x-16,87],steel[5],null,steel[7])
 for(let j=0;j<4;j++){
 const y=37+j*13,xx=x+5-j*3.8
 a.line(xx-5,y,xx+3,y,steel[7],5)
 a.line(xx-6,y,xx-9,y+9,steel[8],3)
 a.line(xx+7,y-1,xx+6,y+13,steel[1],2)
 }
 const n=x-8
 a.oval(n,85,10,8,steel[1]);a.oval(n,84,9,7,steel[7]);a.oval(n,85,8,6,steel[3]);a.oval(n,85,6,4,K)
 a.line(n-3,79,n+4,79,q)
 }
 crossbar(a,26,57,100,13,brass)
 crossbar(a,41,24,89,11,steel)
 for(let i=0;i<5;i++)stud(a,35+i*20,63,3)
 for(let i of [25,55,83,116])stud(a,i,97,3,steel)
 for(let x of [108,122]){
 a.line(x,34,x+4,56,steel[1],6);a.line(x+1,34,x+5,56,steel[6],2)
 }
 cut(a,[101,44,105,13,116,7,137,10,138,33],umber[3],K,brass[8])
 cut(a,[100,13,111,3,138,5,144,13,128,11,123,8,116,13],copper[5])
 a.stroke([102,15,113,12,135,13,136,30],brass[5],2);a.line(105,19,107,38,brass[3],5);a.line(127,18,129,32,brass[4],3);a.rect(114,19,7,11,steel[1]);a.line(114,19,120,19,brass[6]);a.line(116,20,116,27,bark[5])
 glitter(a,32,56);glitter(a,116,8)
 return a
}
function spool(){
 const a=base()
 a.stroke([92,104,88,131,108,136,136,132,139,117,130,111,110,111,108,126,133,126],bark[1],5)
 a.stroke([93,106,89,132,110,137,136,133,140,118,131,112,111,112,109,127,134,127],brass[8],2)
 for(let x of [38,72]){
 stave(a,x,102,19,22,3,0,steel)
 }
 cut(a,[13,52,48,25,102,25,139,65,121,103,48,123,14,92],umber[4])
 cut(a,[19,54,51,31,99,31,128,65,113,93,47,110,22,88],bark[1],null,brass[6])
 cut(a,[13,52,25,54,34,89,62,109,41,120,12,93],umber[6],bark[1],brass[7])
 cut(a,[101,29,111,26,143,61,132,83,120,77,124,62],umber[7],bark[1],brass[9])
 for(let j=0;j<5;j++)stud(a,19+j*3,61+7*j,2)
 stave(a,74,31,56,63,6,0,copper)
 for(let j=0;j<22;j++){
 const y=34+j*3
 a.stroke([45,y-1,56,y+4,74,y+6,92,y+4,103,y-1],copper[3])
 a.stroke([48,y-1,61,y+3,74,y+5,93,y+2,99,y-1],copper[j%2===1?7:8])
 }
 for(let j of [28,86]){
 stave(a,74,j,73,14,7,0,umber)
 a.oval(74,j,36,7,bark[0]);a.oval(74,j-1,35,7,brass[6])
 a.oval(74,j-1,30,6,brass[4]);a.oval(74,j-2,30,5,umber[8])
 if(j===86){
 a.rect(46,j-9,57,7,copper[5])
 a.stroke([46,j-4,59,j,74,j+2,89,j,102,j-4],copper[2])
 }
 for(let x of [50,73,99])stud(a,x,j+12,2)
 }
 stave(a,74,11,21,16,3,0,steel);a.oval(74,11,11,3,steel[8]);a.oval(74,11,6,2,K)
 crossbar(a,112,75,20,12,brass)
 a.line(99,11,132,116,K,4);a.line(100,11,133,116,steel[7],2);a.line(100,11,104,21,q)
 ring(a,100,14,7,steel)
 a.line(76,50,97,9,brass[2],3);a.line(76,50,97,9,brass[8])
 glitter(a,94,9);glitter(a,50,56)
 return a
}
function wasps(){
 const a=base()
 crossbar(a,24,107,111,10,brass)
 for(let x of [34,108]){stave(a,x,111,11,20,3,0,steel);stud(a,x,125)}
 stave(a,77,28,103,84,7,30,brass)
 for(let i=0;i<6;i++){
 const y=30+i*13
 const w=[57,82,95,110,119,116][i]
 stave(a,77,y,w,17,6,9,i%2===1?brass:copper)
 a.line(77-w*.26,y+11,77-w*.17,y+9,brass[8],2)
 }
 ring(a,95,92,18,umber)
 a.oval(95,92,15,14,K)
 a.oval(95,98,12,7,bark[1])
 for(let [x,y] of [[95,88],[86,94],[104,94],[95,100]])a.stamp(x-5,y-4,'..ooo.. .oyyyo. o.....o o.....o .o...o. ..ooo..',{o:bark[5],y:brass[5]})
 a.line(77,26,75,9,K,5);a.line(79,26,77,9,bark[4],2)
 leaf(a,74,22,102,6,11);leaf(a,76,23,39,4,12)
 leaf(a,71,25,113,23,7)
 for(let [x,y,r]of [[116,34,12],[57,72,12],[131,66,8]]){
 a.oval(x+r*.6,y-8,r*.55,r*.93,K)
 a.oval(x+r*.6,y-9,r*.46,r*.83,verdigris[8])
 a.oval(x-2,y-7,r*.51,r*.86,K)
 a.oval(x-2,y-8,r*.4,r*.78,verdigris[7])
 a.oval(x,y,r+1,r*.6,bark[0])
 a.oval(x,y-1,r,r*.5,brass[6])
 a.rect(x-3,y-r*.55,4,r+2,bark[0])
 a.rect(x+4,y-r*.49,3,r,bark[0])
 a.oval(x-r*.68,y-2,3,4,K);a.p(x-r*.72,y-3,q)
 a.line(x-3,y-r*.55,x+4,y-r*.5,h)
 a.line(x+r,y,x+r*1.57,y-3,K,2)
 }
 glitter(a,48,42)
 return a
}
function embossed(){
 const a=base()
 for(let [r,k]of [[58,0],[55,3],[53,6],[51,8],[49,2],[47,1],[45,6],[44,2],[42,4]])a.oval(75,76,r,r,brass[k])
 a.oval(75,76,43,43,verdigris[1])
 a.oval(75,76,41,40,verdigris[2])
 for(let j=0;j<26;j++){
 const angle=j*Math.PI/13
 const x=75+Math.sin(angle)*48,y=75+Math.cos(angle)*48
 a.oval(x,y,2,2,brass[2]);a.oval(x,y-1,1,1,brass[8])
 }
 glitter(a,101,30);glitter(a,124,90)
 return a
}
