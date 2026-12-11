import {Ink, mix, scratch} from './ink.mjs'
import {p,ornaments,medallion} from './filigree.mjs'
import {cover} from './frontispiece.mjs'
import {title,lookout} from './letterhead.mjs'
const post=['1a192d','412237','673136','853932','ae5432','db7539','fcae49','ffe598','fff8bf']
const white=['231b30','4a2334','96452b','c27333','db9037','f9b845','ffcf60','ffe496','fffbc9']
const coal=['19152b','241b2c','392538','543042','714038','925039','ca7344','ffb453','ffe790']
const tip=`
...........KKK..
........KKKjjyKK
......KKJJjyyjK
....KKjjJjyyjJK
.KKKjyyjyyjJJK
.KyyyjjyjJJKK
..KjJyyJJKKKI
...KJJJKK
....KKK`.replace('I','.')
function board(w,ht,off,light){
 const a=new Ink(w+6,ht+10,p,off)
 const c=light?white:coal
 for(let x=0;x<w;x++){
 const h=Math.min(Math.round(ht/2),w-x)
 const cut=Math.round(ht/2)-h
 const drift=x<9?Math.max(0,3-x):x<49?0:x<62?1:x<96?0:0
 const y=2+cut+drift
 const t=ht-2*cut-(x<3?2:0)
 if(t<2)continue
 const notch=off===7&&x>25&&x<31?2:0
 a.rect(x+1,y+1,1,t+3,c[0]);a.rect(x+1,y+1,1,t+1,c[2])
 a.rect(x+1,y,1,t,c[0]);a.rect(x+1,y+1,1,t-2,c[3])
 if(x>1&&t>4){
 a.rect(x+1,y+1+notch,1,1,c[7])
 a.rect(x+1,y+2+notch,1,1,c[6])
 a.rect(x+1,y+3+notch,1,t-6-notch,c[5])
 a.rect(x+1,y+t-3,1,1,c[4])
 if(x>3&&t>9)a.rect(x+1,y+4,1,2,c[6])
 }
 }
 for(let j=0;j<18;j++){
 let x=a.n(4,w-18),y=a.pick([a.n(5,7),a.n(ht-5,ht-2)])
 a.rect(x,y,a.n(2,7),1,a.pick([c[5],c[4],c[6]]))}
 for(const x of [7,w-15]){
 const y=1+Math.floor(ht/2)
 a.stamp(x,y-1,'.bbb. bggbb bbbkk .kkk.',{b:c[2],k:c[1],g:c[8]})}
 a.stamp(0,4,'kk kko kko kk kkk kkkobb kkb kk kk kk ko ko k', {k:c[0],o:c[4],b:c[3]})
 return a
}
export function postbox(which=0){
 const a=new Ink(152,92,p,7913)
 // Rooted into the bluff of the title picture. Two pointing boards sit on a single post.
 a.oval(68,87,25,3,'232134')
 a.rect(62,6,12,82,p.K);a.rect(64,7,8,81,post[4]);a.rect(64,7,2,81,p.h)
 for(let i=0;i<12;i++)a.rect(a.n(65,70),a.n(8,75),1,a.n(2,12),post[a.n(2,4)])
 for(const y of [3,73,80]){
 a.rect(60,y,16,6,p.K);a.rect(61,y+1,14,3,p.b);a.rect(61,y+1,14,1,p.g)
 a.rect(62,y+1,3,3,p.A);a.rect(72,y+1,2,3,p.g)}
 a.stamp(56,1,tip)
 a.stamp(68,0,tip,p,true)
 a.put(board(113,27,7,which===0),19+(which===0?2:0),12)
 a.put(board(104,24,9,which===1).flip(),9-(which===1?1:0),44)
 a.stamp(14,36,tip,p,true);a.stamp(20,33,tip)
 for(let [x,y] of [[55,81],[71,83],[53,85],[58,79]])a.stamp(x,y,tip,p,x===55)
 a.stamp(23,35,'..K..K. .KGKGK .KYgYK .KgGgK ..KKK')
 return a
}
export function trimming(add){
 ornaments(add)
 add('post0',postbox(0));add('post1',postbox(1))
}
if(process.argv[1].endsWith('gilding.mjs')){
 let a=cover()
 a.put(title(),0,19);a.put(postbox(),7,119);a.put(lookout(0),141,133)
 let s=new Ink(3*a.w,3*a.h);s.put(a,0,0,3);s.save(scratch+'/post.png')
}

