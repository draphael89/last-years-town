import {Ink,mix,scratch} from './ink.mjs'
import {deep,leaves} from './garden.mjs'

const bark=['13162e','1d1b34','30213b','422942','623547','91454c','c7634f','ef9761']
const trim=['19182d','40213d','6f3642','a74c37','d77530','ffa83d','ffde7d','fff9ba']
const bronze=['17152a','3c2938','703846','9a4737','c46d37','dd963c','ffce64','fff5bf']
const sky=['121734','192351','223b67','265681','3c8caa','6bd3cf','cdffcb','fffceb']
const wood=['17172e','211d36','29223c','312843','372d49','3c344d','413b54','4b425a']
const age=['1e1d38','2b243f','322944','362d47','3b304a','41354e','483c54','5a4155']
const blue=['151b32','202747','22445d','276078','3a7f92','62acc2','a6e2dd','d5fff2']
const cherry=['231936','38223d','522544','7d3049','b54554','e66951','ffad67']
const moss=['171831','19253a','1a4050','205569','287771','4f9b78','94ca87']

function lit(a,x,y,r,tone,level=.22){
 for(let k=0;k<4;k++){
 const radius=Math.max(1,Math.floor(r*(4-k)/4))
 for(let j=-radius;j<=radius;j++){
 const d=Math.floor(Math.sqrt(radius*radius-j*j))
 for(let i=-d;i<=d;i++){
 let px=Math.round(x+i),py=Math.round(y+j)
 if(px<0||py<0||px>=a.w||py>=a.h)continue
 const old=a.at(px,py)
 if(old)a.p(px,py,mix(old,tone,level))
 }
 }
 }
}
function cottage(a,x,y,i){
 // One narrow kitchen for every notice. The seventeenth has a roof garden.
 const w=[8,10,8,9,10,11][i%6],h=[10,13,9,11,14][i%5]
 const c=i%3!==1?trim:sky,d=i%4<2?blue:bark
 const top=y-h,peak=top-w+1
 const fire=i%5!==0||i===0
 a.rect(x-w-2,y,w*2+5,4,bark[0]);a.rect(x-w-1,y,w*2+3,1,bark[5])
 a.rect(x-w,top,w*2+1,h,bark[0]);a.rect(x-w+1,top+1,w*2-1,h-2,d[2])
 a.rect(x-w+2,top+2,3,h-2,d[3])
 a.rect(x-w+2,peak+1,3,7,d[1]);a.rect(x-w+1,peak,5,2,d[4])
 a.poly([x-w-3,top+2,x,peak-2,x+4,peak,x+w+2,top+2],bark[0])
 a.poly([x-w-1,top,x,peak,x+3,peak+1,x+w,top],d[3])
 a.stroke([x-w,top-1,x,peak,x+w,top],c[4])
 a.stroke([x-w-2,top-1,x,peak-2,x+w+2,top-1],d[5])
 a.rect(x-w-2,top,w*2+5,2,bark[1]);a.rect(x-w-1,top,w*2,1,d[4])
 a.rect(x-4,y-9,9,9,trim[0])
 if(fire){
 a.rect(x-3,y-8,7,8,trim[4])
 a.rect(x-2,y-7,5,7,trim[6]);a.rect(x-2,y-6,4,3,trim[7])
 a.rect(x,y-8,1,8,trim[3]);a.rect(x-3,y-4,7,1,trim[3])
 lit(a,x,y-4,12,'ff891c',.092)
 }else{
 a.rect(x-3,y-8,7,8,sky[2]);a.rect(x-3,y-8,1,8,sky[5])
 }
 a.rect(x-w+2,y-3,3,2,trim[3])
 if(i%3===2)for(let j=0;j<4;j++)a.rect(x-w+j*3,top-1-a.n(0,1),3,2,moss[4])
}
function tendril(a,start,x,y,seed=0){
 const pts=[]
 let sx=start,sy=-6
 for(let j=0;j<15;j++){
 const t=j/14,px=start+(x-start)*t+Math.sin(t*8+seed)*4,py=-6+(y+6)*t
 const w=14-Math.round(t*12)
 a.line(sx,sy,px,py,bark[0],w+2)
 a.line(sx+1,sy,px+1,py,bark[2],w)
 a.line(sx+1,sy,px+1,py,bark[3],Math.ceil(w/3))
 if(j%4<2)a.line(sx+1,sy,px+1,py,blue[3])
 sx=px;sy=py
 }
}
function sign(a,x,y){
 const b=bronze
 a.oval(x,y,19,19,bark[0]);a.oval(x,y,17,17,b[3]);a.oval(x,y,15,16,b[6])
 a.oval(x,y,14,14,b[2]);a.oval(x,y,13,13,blue[1]);a.oval(x,y+1,11,11,blue[2])
 for(let i=0;i<12;i++){
 const dx=Math.cos(i*Math.PI/6)*16,dy=Math.sin(i*Math.PI/6)*16
 a.oval(x+dx,y+dy,1,1,b[2]);a.p(x+dx,y+dy-1,b[7])
 }
 const num=`
 ..TTT...TTTTTTT
 .TTTT...TTTTTTT
 TT.TT........TT
 ...TT.......TT.
 ...TT......TT..
 ...TT.....TT...
 ...TT.....TT...
 ...TT.....TT...
 TTTTTTT...TT...
 TTTTTTT...TT...`
 a.stamp(x-7,y-3,num,{T:b[0]})
 a.stamp(x-7,y-5,num,{T:b[6]})
 a.rect(x-5,y-5,3,1,b[7]);a.rect(x+1,y-5,6,1,b[7])
}
function rung(a,x,y){
 a.rect(x,y,14,4,bark[0]);a.rect(x+1,y,12,2,bark[4])
 a.rect(x+1,y,10,1,trim[4]);a.p(x+2,y+1,bark[0]);a.p(x+11,y+1,bark[0])
}
function glass(a,x,y,tint){
 const f=tint?sky:trim
 const b=bronze
 a.rect(x,y-22,1,20,b[0]);a.rect(x+1,y-22,1,20,b[4])
 a.oval(x,y-5,5,7,b[1]);a.oval(x,y-5,4,6,f[4]);a.oval(x,y-5,3,5,f[5]);a.oval(x-1,y-6,2,3,f[7])
 a.rect(x-5,y-10,11,2,b[2]);a.rect(x-4,y-10,8,1,b[5])
 a.rect(x-4,y,9,2,b[1]);a.rect(x-3,y,6,1,b[4])
 a.rect(x,y+2,1,4,b[4]);a.p(x-1,y+6,b[6]);a.p(x+1,y+6,b[5])
 lit(a,x,y-4,15,f[5],.074)
}
function root(a,x,y,s){
 const trunk=[0,0,9,17,6,49,16,78,8,98,15,130,1,153]
 for(const [z,w,tone]of [[-21,48,0],[-18,43,2],[-8,30,3],[-4,22,2],[1,9,3],[10,4,4]]){
 let pts=trunk.map((q,j)=>j%2?y+q:x+(q+z)*s-(s<0?w:0))
 a.stroke(pts,bark[tone],w)
 }
 for(let j=0;j<10;j++){
 const oy=a.n(0,135),ox=a.n(1,13)
 a.stroke([x+ox*s,y+oy,x+(ox+4)*s,y+oy+8,x+(ox+3)*s,y+oy+19],bark[a.pick([1,2,4])],a.n(1,3))
 }
}
function rings(a){
 // Eccentric grain split around a knot on a section of the Tree.
 const phase=1.3
 for(let y=69;y<=267;y++)for(let x=16;x<496;x++){
 const u=x-261,v=(y-159)*1.86
 const r=Math.hypot(u,v)
 const t=Math.atan2(v,u)
 const d=r+Math.cos(t*5+.22)*Math.min(4,r/46)+Math.sin(t*2+1)*6+Math.sin(t*9+r/56)*1.4
 const q=d+Math.sin(d/34)*9
 const lane=Math.floor(q/14),f=q%14
 const shade=Math.max(0,Math.min(7,Math.round(4.6+Math.sin(lane*.85)*.47-Math.max(0,(r-169)/43)+Math.cos(t+phase)*.38)))
 a.p(x,y,age[f<1?Math.max(shade-2,0):f<2.8&&Math.sin(t*6+r*.11)>.18?Math.min(shade+1,7):shade])
 }
 for(let j=0;j<265;j++){
 const x=a.n(27,490),y=a.n(72,266),r=a.n(2,11)
 if(Math.abs(x-249)<44&&Math.abs(y-156)<18)continue
 a.rect(x,y,r,1,mix(a.at(x,y),a.rand()<.45?wood[7]:wood[0],.25))
 }
 for(let pair of [[26,151,66,154,86,149,118,153],[393,121,410,120,443,105,473,104,502,90],[129,65,135,77,173,82,192,96],[259,264,255,231,266,220,269,214],[408,267,399,246,368,240,349,227]]){
 a.stroke(pair.map((v,j)=>v+(j%2?1:0)),wood[6]);a.stroke(pair,wood[1])
 }
 for(let i=0;i<3;i++)a.oval(256,158,17-i*5,9-i*3,age[3+i%2])
}
function sprout(a,x,y,tone=blue){
 a.stroke([x,y,x+1,y-6,x-2,y-11],moss[4],1)
 for(let k of [-1,1])a.poly([x,y-3,x+3*k,y-9,x+6*k,y-8,x+3*k,y-5],moss[k===-1?5:3])
 a.oval(x-2,y-11,4,2,tone[2]);a.oval(x-2,y-12,3,2,tone[5]);a.rect(x-4,y-13,3,2,tone[6]);a.p(x-3,y-13,tone[7])
}
export function under(){
 const a=new Ink(512,288,{},17072)
 for(let y=0;y<288;y++)a.rect(0,y,512,1,sky[Math.min(4,Math.floor(y/18))+1])
 for(let i=0;i<77;i++)a.p(a.n(8,504),a.n(0,54),sky[a.n(4,6)])
 a.oval(168,21,21,21,'73c5cf');a.oval(168,21,19,19,'fee6a1')
 a.oval(170,19,17,17,'fff5c9');a.oval(163,26,5,2,'f8dea4');a.oval(176,12,2,3,'fbe6ae')
 lit(a,168,19,34,'fff6d0',.082)
 for(let i=0;i<26;i++){
 const x=a.n(-20,530),y=a.n(19,68)
 a.rect(x,y,a.n(12,68),1,sky[a.n(3,5)])
 }
 for(let z=0;z<3;z++){
 for(let x=-10;x<540;x+=a.n(8,17)){
 const y=a.n(13,30)+z*10
 let w=a.n(9,19),h=a.n(4,14)
 if(z===0&&Math.abs(x-166)<35)continue
 a.poly([x-w,y+16,x-w*.7,y+6,x-w*.3,y,x+4,y,x+w,y+16,x+w,84,x-w,84],sky[3-z])
 a.oval(x-w*.29,y+1,7,h*.65,sky[3-z])
 }
 }
 for(let i of [97,143,305,368,431]){
 a.stroke([i,69,i-10,43,i,27,i-3,5,i+8,-16],sky[1],4)
 for(let j=0;j<9;j++)leaves(a,i+a.n(-14,15),a.n(0,20),deep[2],2,j)
 }
 for(const [x,u,d,k]of [[70,15,76,1],[77,122,55,3],[81,169,77,2],[238,212,70,2],[270,302,76,6],[403,363,49,0],[438,312,59,2],[464,477,60,2]])tendril(a,x,u,d,k)
 rings(a)
 for(const side of [0,1])root(a,side?513:-1,105,side?-1:1)
 for(let j=0;j<8;j++){
 const y=65+j
 a.rect(1,y,510,1,bark[[0,4,5,2,0,1,1,2][j]])
 }
 for(let k=0;k<4;k++){
 const x=[110,214,305,391][k]
 for(let j=0;j<4;j++)rung(a,x,54+j*5)
 }
 for(let j=0;j<17;j++){
 const x=48+j*26,y=59+Math.round(Math.sin(j*.87)*3)
 a.line(x-10,y+2,x-16,y+9,bark[0],2);a.line(x+8,y+3,x+14,y+8,bark[1],2)
 cottage(a,x,y,j)
 }
 tendril(a,261,253,71,0)
 sign(a,256,45)
 for(let k=0;k<2;k++){
 const d=k? -1:1,x=k?510:1
 for(let y=60;y<=270;y+=6){
 a.oval(x,y,23+a.n(-2,3),9,bark[1])
 a.oval(x-1,y-1,21+a.n(-2,2),9,bark[3])
 a.oval(x-4*d,y-2,21,8,bark[2])
 }
 for(let y=38;y<=275;y+=5){
 const u=y<76||y>254
 leaves(a,x+a.n(0,u?37:15)*d,y,a.pick([deep[2],moss,moss,deep[1]]),u?a.n(2,4):a.n(2,3),y)
 }
 for(let r of [94,156,224]){
 const u=x+d*26
 a.stroke([x,r-22,u,r-26,u,r-23],bark[0],3)
 a.line(x,r-22,u,r-26,bronze[4]);glass(a,u,r,r===156)
 sprout(a,u-8*d,r+20,k?blue:bronze)
 }
 for(let i=0;i<36;i++){
 const x0=x+d*a.n(-6,88),y=a.n(-3,27)
 leaves(a,x0,y,i%4===1?cherry:moss,a.n(2,4),i)
 }
 glass(a,x+71*d,50,false)
 }
 a.rect(0,260,512,29,bark[1])
 for(let x=0;x<512;x+=a.n(5,16)){
 const h=a.n(0,4)
 a.rect(x,260+h,12,23,bark[2]);a.rect(x+2,261+h,8,9,bark[3])
 a.rect(x+1,260+h,10,2,bark[5])
 a.line(x,262+h,x+5,274+h,bark[1])
 }
 for(let i=0;i<150;i++){
 let x=a.n(-10,525),y=a.n(263,284)
 leaves(a,x,y,a.pick([deep[2],moss,cherry]),a.n(2,4),i)
 if(i%4===0)sprout(a,x,y,bronze)
 }
 return a
}

