import {Ink,scratch} from './ink.mjs'
const butter=['b9432d','fc792f','ffba40','fff88e','fffae0']
const frozen=['215679','159ea4','38dfc6','8affdc','faffdb']
const parchment=['995442','dd7c33','ffc65c','ffeab1','fff9df']
const velvet=['6d3396','a15abd','ed8acd','ffdaa5','fff8ee']
const copper=['80483a','cb7544','ffae67','ffdb8e','fffcd2']
const silver=['625592','8b92ba','badde5','e4eeee','fff9ce']
const colors=[butter,frozen,copper,silver,velvet,parchment,butter]
const stroke=['...A.','...G.','..AHA','..GHG','GHAWG','..GHG','..GH.','...G.','...A.']
const paint=(p)=>({A:p[1],G:p[2],H:p[3],W:p[4]})
// Draw the fan and taper on a local integer grid. Each tool has a different
// profile, and its shrinking tail is a separate cel, including on diagonals.
function spark(id,view,f){
 const a=new Ink(46,46),p=colors[id],theta=Math.PI/2-view*Math.PI/4
 const cs=Math.cos(theta),sn=Math.sin(theta)
 const spot=(x,y)=>[Math.round(22+cs*x-sn*y),Math.round(22+sn*x+cs*y)]
 const pt=(x,y,t,c)=>a.oval(...spot(x,y),t,t,p[c])
 const edge=(x,y,b,d,c,w=1)=>a.line(...spot(x,y),...spot(b,d),p[c],w)
 const ray=(x,y,b,d,w,c)=>{
 const along=Math.atan2(d-y,b-x),nx=Math.sin(along)*w,ny=Math.cos(along)*w
 const q=x*.77+b*.23,s=y*.77+d*.23
 a.poly([...spot(x,y),...spot(q+nx,s-ny),...spot(b,d),...spot(q-nx,s+ny)],p[c])
 edge(x,y,b,d,c)
 }
 if(id===0){
 if(!f){
 ray(-2,0,18,0,4,1);ray(-2,0,14,0,2,3)
 ray(0,0,5,-7,2,2);ray(0,0,4,6,2,2)
 edge(0,0,11,0,4,2);pt(2,0,2,4)
 }else if(f===1){
 ray(1,0,20,0,2.7,2);edge(2,0,12,0,4,2)
 edge(6,-4,9,-7,3);edge(5,5,6,7,3)
 }else{edge(14,0,18,0,3);edge(9,-7,11,-8,2);pt(7,8,0,2)}
 }
 if(id===1){
 const shift=[1,5,10][f]
 for(let i=-1;i<=1;i++){
 const x=shift+(i===0?5:0),y=i*(f*4+3)
 if(f===2){edge(x,y,x+3,y+i,2);continue}
 ray(-1,0,x,y,2,1)
 a.poly([...spot(x-2,y-3),...spot(x+2,y-3+i),...spot(x+2,y+2+i),...spot(x-2,y+2)],p[i?2:4])
 edge(x-1,y-1,x+1,y-1,1)
 }
 if(!f)edge(1,0,13,0,4,2)
 }
 if(id===2){
 const n=f===2?4:7
 for(let j=0;j<n;j++){
 const z=-2+j*4/(n-1),d=3+f*4+(j*13%4)
 const x=d*Math.cos(z)+5,y=d*Math.sin(z)
 const r=f===2?1:j%2+2
 pt(x,y,r,1);pt(x,y-1,r-1,3);pt(x-1,y-1,0,4)
 }
 if(f<2){pt(3,0,5-2*f,3);pt(3,0,3-f,4);ray(1,0,17,1,2,4)}
 }
 if(id===3){
 for(const [i,len]of [12,17,21,18,11].entries()){
 const offset=i-2,x=len-f,y=offset*(5+f)
 ray(f*4,offset*f*2,x,y,[3,2,1][f],f===2?2:1)
 if(f<2)ray(0,offset,x-4,y*.84,2-f,3)
 }
 if(!f)pt(4,0,5,4)
 }
 if(id===4){
 const x=3+f*4
 for(const side of [-1,1]){
 const r=5+3*f
 edge(x,side*r,x+5,side*(r-4),2,2)
 edge(x+5,side*(r-4),x+5,side,3)
 if(f===0)edge(x-3,0,x,side*r,3,2)
 pt(x+2,side*(r+2),1,4)
 }
 if(f<2){ray(0,0,17,0,4-f*2,2);edge(2,0,14,0,4,2)}
 }
 if(id===5){
 for(let side of [-1,1]){
 let start=f*5
 for(let i=start;i<19;i++){
 const v=x=>Math.sin(.39*x+f*.84)*(4-.08*x)*side
 edge(i,v(i),i+1,v(i+1),side>0?4:2,f===0?2:1)
 }
 }
 if(!f)pt(2,0,3,4)
 }
 if(id===6){
 for(let i=-1;i<=1;i++){
 const x=5+f*4+(i===0?1:0),y=i*(4+f*4),r=f===0?4:2
 a.poly([...spot(x-r,y),...spot(x-1,y-r),...spot(x+1,y-r),...spot(x+r,y),...spot(x+1,y+r),...spot(x-1,y+r)],p[2])
 pt(x,y,r-1,4)
 if(f<2)edge(0,i,x,y,3)
 }
 }
 return a
}
function strike(view,f,ink=false){
 const a=new Ink(40,40),p=ink?frozen:butter
 const cx=20,cy=20
 const angle=Math.PI/2-view*Math.PI/4
 const at=(q,d)=>[cx+Math.cos(q+angle)*d,cy+Math.sin(q+angle)*d]
 for(const [j,q]of [-1.58,-.83,-.41,.16,.87,1.69,2.48].entries()){
 const off=[1,4,9,13][f]+(j%2?0:1)
 const length=[10,14,17,18][f]-(j*4%7)
 const w=[.46,.18,.085,.04][f]
 if(off>=length)continue
 a.poly([...at(q,off),...at(q-w,off+2),...at(q,length),...at(q+w,off+2)],p[f===0?2:1])
 a.line(...at(q,off),...at(q,length-1),p[f===3?2:4])
 }
 if(f<2){
 a.oval(cx,cy,5-3*f,4-3*f,p[3])
 a.stamp(cx-3,cy-4,stroke,paint(p))
 a.line(cx-2,cy,cx+2,cy,p[4])
 }
 return a
}
function dust(f){
 const a=new Ink(44,24),p=['9b6448','e89b55','f0bf7f','ffe9a9']
 for(const [j,[dx,y,r]]of [[0,0,3],[5,2,4],[9,-1,3],[11,3,1],[15,-1,2]].entries()){
 for(let s of [-1,1]){
 const x=22+s*Math.round(dx*(.44+f*.28)+f*1.6)
 const yy=13+y-(j%3===0?f*2:f)+Math.sign(s)
 const w=r+1-Math.floor(f*f*.3)
 if(w<1)continue
 a.oval(x,yy,w,w-1,p[0]);a.oval(x,yy-1,w,w-1,p[1]);a.oval(x-s,yy-1,w-1,Math.max(0,w-2),p[2])
 a.rect(x-w+1,yy-w,Math.max(1,w),1,p[3])
 }
 }
 return a
}
function punch(f){
 // A partly dry municipal seal. Two separate sections of the rim miss the inkpad.
 const a=new Ink(38,38),x=19,y=18,r=9+f
 for(let j=0;j<104;j++){
 if(j>10&&j<17||j>57&&j<69||j%21===0)continue
 const t=j*Math.PI/52
 a.rect(x+Math.cos(t)*r,y+Math.sin(t)*r,1,2,parchment[2])
 }
 if(f<4){
 a.stroke([11,18,16,22,27,11],'865634',3)
 a.stroke([11,17,16,21,27,10],f<2?'fff5ba':'ffc063',2)
 }
 return a
}
export function sparks(add){
 for(let k=0;k<5;k++){
 for(let i=0;i<7;i++)for(let f=0;f<3;f++)add('flash'+i+'-'+k+'-'+f,spark(i,k,f))
 for(let f=0;f<4;f++)for(let ink=0;ink<2;ink++)add('strike'+ink+'-'+k+'-'+f,strike(k,f,ink))
 }
 for(let i=0;i<4;i++){add('dust'+i,dust(i));add('claim'+i,punch(i))}
}
if(process.argv[1]?.endsWith('/sparks.mjs')){
 const a=new Ink(1035,760);a.rect(0,0,a.w,a.h,'372844')
 for(let j=0;j<7;j++)for(let f=0;f<3;f++){
 a.put(spark(j,2,f),j*144,f*146,3)
 if(j<5){a.put(strike(j,f),j*140,432+f*97,2)}
 }
 a.save(scratch+'/sparks.png')
}

