import {Ink,mix} from './ink.mjs'
import {p} from './filigree.mjs'

// The seam, the pegs, the small objects in the corners. Keep these pixel
// resolutions fixed. Names, counts and key bindings stay live in the client.
const K='24182b',B='57243a',bay='9c5033',o='de742b',g='ffb939',h='ffeb98',q='fff9d9'
const twills=[
 ['6e2432','bd4223','ec7026','ffac36','ffed96'],
 ['142944','145063','208e99','25d6c0','c0ffe1'],
 ['282145','344574','4770c7','77c3fa','d0ffed'],
 ['3b1d41','78285a','b74879','f289ab','ffe9c6']
]
function scarf(n,coat,f){
 const w=13*n+34,a=new Ink(w,35)
 const [k,b,m,l,c]=twills[coat]
 for(let x=1;x<w-3;x++){
 const u=x/(w-3),tail=Math.max(0,(u-.72)/.28)
 const wave=Math.round((.45+tail*1.9)*Math.sin(f*1.05+u*6))
 const y=20+wave+Math.round(Math.sin(u*2.5)*3-12*tail**2)
 const d=Math.max(1,Math.round((1-tail*.93)*5))
 a.rect(x-1,y-1,3,d+3,K)
 if(tail>.48&&tail<.89)a.rect(x-2,y+3,2,2,b)
 }
 for(let x=1;x<w-3;x++){
 const u=x/(w-3),tail=Math.max(0,(u-.72)/.28)
 const wave=Math.round((.45+tail*1.9)*Math.sin(f*1.05+u*6))
 const y=20+wave+Math.round(Math.sin(u*2.5)*3-12*tail**2)
 const d=Math.max(1,Math.round((1-tail*.93)*5))
 a.rect(x,y,1,d+1,k)
 a.rect(x,y,1,d,x<14?b:m)
 a.p(x,y+d-1,b)
 a.p(x,y,x<8?b:l)
 if(x>21&&x<34||x>w-23&&x<w-15)a.p(x,y,c)
 if(x%10===6&&d===5)a.line(x,y+2,x+2,y+2,l)
 }
 a.stroke([0,20,9,16,15,15,24,15,45,18],K,5)
 a.stroke([0,21,10,17,14,16,24,16,45,19],m,3)
 a.stroke([2,20,10,17,14,16,24,16],l)
 const tx=w-12,yy=4+Math.round(Math.sin(f*1.05)*2)
 a.stamp(tx-2,yy,`
 ...KKKKK
 .KKccmmK
 KccclmmK
 .KKllbbK
 ...KKKK`,{K,c,l,m,b})
 return a
}
function wax(){
 const a=new Ink(34,34,p)
 a.oval(17,19,15,14,'24182b80')
 // Slight bulges along the rim and a pressed double border.
 for(const [x,y,w,r]of [[17,16,14,14],[24,9,6,6],[10,22,7,7],[8,10,5,5],[20,25,6,6],[7,17,6,5],[26,18,6,6]]){
 a.oval(x,y,w+1,r+1,K)
 }
 const spots=[[17,16,14,14],[24,9,6,6],[10,22,7,7],[8,10,5,5],[20,25,6,6],[7,17,6,5],[26,18,6,6]]
 for(let [d,col] of [[0,'711b32'],[1,'b52332'],[2,'ec4538']])for(const [x,y,w,r]of spots)a.oval(x,y-d,w-d,r-d,col)
 a.oval(17,16,12,12,'ff9160');a.oval(17,15,11,11,'6d1c33')
 a.oval(17,16,10,10,'ac2535');a.oval(16,15,9,9,'ce3032')
 a.stroke([5,11,7,8,11,6,11,5,15,4],h);a.line(11,3,14,2,'ff9655')
 a.p(4,14,q);a.rect(21,6,2,1,h);a.p(23,6,h);a.p(5,17,'ff8951')
 for(let x of [12,19]){
 a.rect(x-1,10,6,13,'841938')
 a.rect(x,11,4,10,'ffbf60')
 a.rect(x,10,4,10,q)
 a.p(x,10,'ffe88d');a.p(x+3,10,'ffe88d')
 }
 return a
}
function tag(width){
 const a=new Ink(width+8,37,p,771)
 for(let x=1;x<=width;x++){
 const fold=Math.max(0,10-x)
 const y=4+fold+(x<8?1:x>width*.73?0:1)
 const d=28-fold*2
 a.rect(x-1,y-1,3,d+4,K)
 }
 for(let x=1;x<=width;x++){
 const fold=Math.max(0,10-x)
 const y=4+fold+(x<8?1:x>width*.73?0:1)
 const d=28-fold*2
 a.rect(x,y,1,d+2,'9b583b')
 a.rect(x,y,1,d,'f6d698')
 a.rect(x,y+1,1,d-3,x<17?'ffdf9e':'fff0c1')
 a.p(x,y,q)
 if(x%5<3){a.p(x,y+2,'dfa372');a.p(x,y+d-4,'e3a16a')}
 if(x%7===4)a.p(x,y+d,a.pick(['b26742','e49c4e']))
 }
 a.oval(11,19,5,5,h);a.oval(11,18,5,5,'c67739');a.oval(11,19,4,4,'ffd36b')
 a.oval(11,18,3,3,'914338');a.oval(11,19,2,2,K)
 a.line(10,16,12,16,o)
 a.line(10,18,7,15,B,2);a.stroke([10,18,6,13,5,8,4,3],K,3)
 a.stroke([10,18,7,13,6,8,5,3],g)
 a.p(8,16,q);a.p(6,10,q)
 return a
}
function peg(a,x,y,flip){
 a.stamp(x,y,`
 ..KKKK
 .KhogK
 .KhogK
 .KgobK
 .KKmKK
 .KhgoK
 KogbgK
 KogKK
 .KK`,{K,h,g,o,b:B,m:bay},flip)
}
const tones=[
 ['246477','339eab','86d8ce','fff5cf'],
 ['984123','cf602d','ffae41','ffe997'],
 ['413352','8e365e','e3718f','fff3aa'],
 ['273156','4e68a6','8bbbd1','ffeeca'],
 ['44405e','348483','69ddc7','fff9c5'],
 ['592a3d','a13836','ed5d3f','ffe294']
]
function linen(which){
 const a=new Ink(224,35,p)
 const [dark,base,tint,light]=tones[which]
 for(let x=0;x<224;x++){
 const t=(x-112)/112,y=Math.round(9-13*t*t)
 a.rect(x,y-1,1,5,K)
 a.rect(x,y,1,3,bay)
 a.p(x,y,x%4===0?o:x%4===1?h:g)
 if((x&3)===3)a.p(x,y+1,h)
 }
 // Waxed canvas, loose hems. Two lower corners sit outside the title.
 for(let x=0;x<134;x++){
 const u=(x-67)/68,y=Math.round(9-u*u*3)
 const d=16+Math.round(1.8*u*u)
 const X=x+45
 a.rect(X-1,y-1,3,d+3,'2d192f')
 a.rect(X,y,1,d+1,bay)
 a.rect(X,y+1,1,d-1,x>2&&x<131?'ffedc2':'efbd79')
 a.p(X,y,q)
 if(x>5&&x<127&&x%6<3)a.p(X,y+d-2,'ebbc82')
 if(x%4===2&&x>10&&x<124)a.p(X,y+d,'db8a57')
 }
 // Fill rightward because the outline is built on both sides of the cut.
 for(let X=45;X<=178;X++){
 const u=(X-112)/68,y=Math.round(9-u*u*3),d=16+Math.round(1.8*u*u)
 a.rect(X,y,1,d,'ffefc6')
 a.p(X,y,q);a.p(X,y+d-1,'f4d59e')
 if((X%6)<3)a.p(X,y+d-2,'ecbd83')
 }
 for(let i=0;i<2;i++){
 const cx=i?174:49,s=i?-1:1
 const x=i?186:19
 a.line(cx,14,cx,20,tint);a.line(cx,20,cx+s*4,20,tint)
 a.line(cx+s*2,18,cx+s*2,17,base);a.p(cx+s*3,18,base)
 peg(a,cx-3,2,!i)
 // Removable flanking flags pick up the resident's work.
 for(let X=1;X<=18;X++){
 const y=4+Math.floor((i?18-X:X)*.19)
 const H=18+Math.round(Math.sin(X*.4)*.78)
 const sx=x+X
 a.rect(sx-1,y-1,3,H+3,K)
 }
 for(let X=1;X<=18;X++){
 const y=4+Math.floor((i?18-X:X)*.19)
 const H=18+Math.round(Math.sin(X*.4)*.78)
 const sx=x+X
 a.rect(sx,y,1,H+1,dark)
 for(let j=0;j<H;j++){
 const check=(Math.floor((X-1)/4)%2+Math.floor((j-2)/4)%2)
 const color=i?j===H-3?base:j===H-2?tint:light:check===0?light:check===1?tint:base
 a.p(sx,y+j,color)
 }
 a.p(sx,y+H-1,dark)
 }
 peg(a,x+1,1,i);peg(a,x+11,0,!i)
 if(i){
 const symbol=[
 '...x... ..xhx.. ..xhx.. xxoooxx ohogohx .xooox. .ox.xo.',
 '....xx. ...x... .xxxxx. xxxxxxx xhxxxxx xxxxxxx .xx.xx.',
 'x.....x xx...xx xxxxxxx xhxhxhx .xxxxx. ..xxx.. ...x...',
 '.x...x. .x...x. .xx.xx. ..xxx.. .xxxxx. .x.xxx. ..xxx..',
 'x..x..x xx.x.xx xxxhxxx .xxoxx. xx.h.xx x..x..x ...x...',
 'xx.xxx. xxxxxxx x.hxh.x xxxxxxx .xxxxx. ..xxx.. ...x...'
 ][which]
 a.stamp(x+6,11,symbol,{x:which===0?'d54b30':base,h:dark,o:'ed7533',g})
 }
 }
 return a
}


function belt(){
 const a=new Ink(155,32)
 // A leather shoulder strap that swells to hold the tool and tapers under the spare.
 for(let i=0;i<=150;i++){
 const y=Math.round(18-10*Math.exp(-((i-25)**2)/320)-4*Math.exp(-((i-63)**2)/650))
 const l=Math.max(0,8-i,10-(150-i))
 const h=26-y
 if(h<l)continue
 const top=y+Math.round(l*.56)
 a.rect(1+i,top-1,1,h+4-l,K)
 a.rect(1+i,top,1,h+1-l,bay)
 a.rect(1+i,top+1,1,h-1-l,'392331')
 if(i%5<3&&!l)a.p(i,24,'995035')
 }
 for(let x of [6,145]){
 a.oval(x,22,3,3,K);a.oval(x,22,2,2,bay);a.oval(x,21,2,2,g);a.p(x-1,20,h)
 }
 return a
}
function planks(action){
 const a=new Ink(31,28)
 for(const s of [1,-1]){
 const end=s===1?13:-13
 for(const [pad,col]of [[5,K],[4,bay],[3,'dd8241']]){
 for(let i=-10;i<11;i++){
 const x=i+15,y=13+Math.round(i*.59*s)
 a.rect(x-1,y-pad,3,2*pad+1,col)
 }
 }
 const x0=s>0?4:6
 a.line(x0,13-end*.46-3,25,13+end*.46-3,'ffcd70')
 a.line(10,13-end*.21,21,13+end*.24,'9a4733')
 a.line(6,14-end*.41,13,14-end*.1,'bb6335')
 a.rect(7,13-end*.32,2,2,bay)
 }
 if(action){
 a.oval(15,13,4,4,K)
 a.oval(15,13,3,3,bay)
 a.oval(15,12,3,2,g)
 a.line(14,11,16,11,q)
 }else{
 a.oval(15,13,3,3,bay)
 a.oval(15,13,2,2,K)
 }
 return a
}
function pin(){
 const a=new Ink(26,18,p)
 a.stamp(0,0,`
 ...................KKKK
 ...............KKKKWWWK
 ............KKKWWWWWWcK
 ..........KKWWWWcWWccK
 ........KKWWWWccWWccK
 .......KWWWWccWWccKK
 ......KcWWWcWWccKK
 .....KcWWWcWccWWKK
 .....KWWcWccWWccK
 ....KcWccWWccKKK
 ...KgcccccKKK
 ..KggKKKKK
 .KgKK
 .KK`)
 return a
}
export function courier(add){
 for(let i=0;i<4;i++)for(let j=0;j<6;j++)for(let k=6;k<=8;k++)add('scarf-'+i+'-'+k+'-'+j,scarf(k,i,j))
 for(let k of [83,97,114,131])add('place'+k,tag(k))
 for(let j=0;j<6;j++)add('hem'+j,linen(j))
 add('ink-pen',pin());add('readyPin',planks(1));add('spentPin',planks(0))
 add('wax',wax());add('leather',belt())
}
