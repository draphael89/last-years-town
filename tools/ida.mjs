import {Ink,scratch} from './ink.mjs'
import {p} from './filigree.mjs'
const c={...p,K:'17152c',k:'302037',D:'56263c',d:'88373a',b:'bc5438',o:'ed7838',g:'ffb345',G:'ffe58a',W:'fffbd1',h:'cc8758',C:'ffe7bd',l:'263656',v:'37466a',V:'556485',F:'79929e',Y:'b1e7d1',a:'3d8c8a',U:'207172',u:'33af9e',T:'78ebbc',L:'244461',m:'ae6545'}
const face=`
...........KKKKKKKKKKKKK
........KKkgGGggoggggGGgkKK
......KKgGKklKlllllllKlkKgGgKK
....KKgGKVVvUluTTTTTulUvvVkKogbK
...KooKKVvVuUulYaTaluuUaUlvKvKbbK
.KKogGKvvluUlKKllUUlKKlUulvllKggoKK
KogGgoklllKKKggoooooggKKKllllkogGgoK
KgGggboKllKdoGWgogoGWWgoKlllKdbggGgK
KggKdgKlvvKKgbKkkgkkkKgoklvvKKgdKggK
KgdWodKavvKooooKgGgKdoooKavvKdgoWdgK
KbDKbdKgvvKoKWKbdgdbKWKokvvgbdbDKDbK
KobddKKGvvlKkkKblglbKkkKlvvGKKddboK
.KobbKkKlllvKKKbdgbbKKKvlllkKKbboK
..KKKkUgGgggGGbbgGgbbGGggggGUkkKK
.....KlluUUlkgogKKKggogklUUullK
......KKlUUllvVvvoovvVvlllUllK
........KKklKklvlkkllklKklKK
..........KKKkKblglbKKKKK`
const bib=`
......KKK....KKK......
....KKTTTK..KTTTKK....
..KKuuTuUuKKuuTuUuKK..
.KuUuUuUUUGGuuuUUUUlK.
KlUluuUUUGWgUUUUUllllK
KluUllUliGgbiUllUllLK
.KllUUvkkogkdklUUllK..
..KKkkVgkkkkogVkkKK...
...KggolVllLloggKK....
...KgbkkvUUvlkkbK.....
...KKvlggkkgglvKK.....
....KlKkKggKkKlK......
.....KllugguvlK.......
......KllgblvK........
.......KKvgKK.........
.........KK...........`
const key=`
.....KKKKK.....
...KKgGGGgKK...
..KgGGggooobK..
.KgGgKKKKKbobK.
.KGoKK...KKogK.
.KGoK.....KogK.
.KggKK...KKobK.
.KgooKKKKKgbbK.
..KKgggoooobK..
....KKGggKKK...
.....KGgK......
.....KGgKKKK...
.....KGggGGgK..
.....KGgoookK..
.....KGgKKKK...
.....KGgoobbK..
.....KGggggbK..
......KKKKKK...`
function pinion(tint,pose){
 const a=new Ink(44,44,c)
 const glass=pose>1
 const fan=pose===3||pose===4
 const high=pose===4
 const boundary=fan?[2,31,6,24,17,14,27,8,36,7,40,9,41,13,40,18,35,23,24,28,8,33,2,31]:[2,2,6,1,12,3,19,10,21,19,20,26,16,32,12,36,7,36,4,33,3,28,2,2]
 const skin=fan?[5,30,9,24,20,13,29,9,36,9,39,10,39,16,35,20,24,26,7,32]:[4,4,7,3,11,5,17,11,19,19,18,26,13,32,8,34,6,33,4,26]
 const map=pts=>pts.map((k,i)=>i%2?high?k-Math.floor(pts[i-1]/6):pose===3?k+Math.floor(pts[i-1]/9):k:k)
 const mark=(v,q,w=1)=>a.stroke(map(v),c[q],w)
 a.poly(map(boundary),c.K)
 a.poly(map(skin),c[glass?'U':'l'])
 if(fan){
 a.poly(map([9,29,15,20,27,13,36,11,38,16,28,22]),c.a)
 a.poly(map([17,23,27,14,37,11,37,16,29,19]),c.u)
 mark([3,29,11,21,22,12,30,9,37,9],tint?'g':'o',2)
 mark([10,22,17,16,26,11,32,9],'G')
 mark([6,30,20,20,29,16,37,11],'Y')
 for(let [x,y,b,d]of [[13,26,27,26],[19,21,21,14],[24,18,34,20],[28,16,26,11],[31,15,39,16],[35,13,33,9]]){
 mark([x,y,b,d],'l');mark([x,y-1,b,d-1],'T')
 }
 mark([8,31,23,24,29,22,37,19],'T')
 mark([20,19,22,19],'W')
 if(high){mark([28,11,32,10],'W');mark([7,29,16,21],'W')}
 }else{
 a.poly([6,6,9,6,16,13,18,21,15,28,10,32,6,28],c[glass?'a':'v'])
 mark([6,4,9,4,17,12,19,20,18,25,14,31],glass?'g':'b',2)
 mark([8,4,10,5,13,8],'G')
 mark([5,6,11,16,13,23,10,33],glass?'Y':'h')
 mark([6,9,10,25,8,32],'U')
 for(let [x,y,b,d]of [[11,15,16,11],[12,19,17,16],[13,22,18,21],[12,27,17,26],[11,30,14,30],[11,19,7,25]]){
 mark([x,y,b,d],glass?'T':'F')
 }
 }
 return a
}
export function ida(frame=0,open=false){
 const a=new Ink(112,76,c)
 const x=55,high=frame===3||frame===5
 const y=high?12:frame===4?18:[14,13,15][frame]
 const pose=open?high||frame===1?4:3:high?2:0
 for(let s of [-1,1]){
 for(let i=0;i<2;i++){
 let px=x+s*(i?7:6),py=y+22+i*4,tx=x+s*(i?15:21),ty=y+33+(i?7:-2)+(frame===1?s*2:0)
 const pts=[px,py,tx,y+24+i*8,tx+s*2,ty,tx+s*4,ty-2]
 a.stroke(pts,c.K,3)
 a.stroke(pts.map(v=>v+1),c[i?'g':'h'])
 a.line(tx+s*4,ty-3,tx+s*4,ty-5,c.K,2)
 }
 }
 a.oval(x,y+25,11,17,c.K);a.oval(x,y+24,9,16,c.l)
 for(let i=0;i<5;i++){
 const w=8-Math.max(0,2*i-4)
 a.oval(x,y+23+i*4,w,3,c.v);a.oval(x,y+24+i*4,w,2,c.k)
 a.rect(x-w+1,y+21+i*4,4,1,c.b)
 }
 for(let s of [-1,1]){
 if(open){
 const k=new Ink(40,30,c)
 k.poly([1,2,12,3,23,6,31,14,34,21,31,24,26,24,18,21,5,12],c.K)
 k.poly([5,4,12,4,23,8,30,15,32,20,30,22,25,22,18,19,5,11],c.U)
 k.stroke([7,6,24,14,30,21],c.T)
 k.stroke([18,11,20,7,25,10],c.u)
 k.stroke([24,14,19,18,12,12],c.o)
 k.stroke([24,14,29,14],c.G)
 a.put(s>0?k:k.flip(),x+(s>0?6:-45),y+16+(pose===4?-4:0))
 }
 let wing=pinion(s===-1,pose)
 const off=open?9:high?10:7
 a.put(s>0?wing:wing.flip(),x+(s>0?off:-off-43),open?y-10:y+8)
 }
 a.stamp(x-11,y+14,bib)
 for(const s of [-1,1]){
 const knee=x+s*12,v=y+(high?14:19),end=x+s*(high?25:17),h=y+(high?3:24)
 a.stroke([x+s*6,y+17,knee,v+4,end,h,end+s*3,h+2],c.K,3)
 a.stroke([x+s*6+1,y+18,knee+1,v+5,end+1,h+1],c.g)
 a.rect(end-1,h+(high?-2:-1),5,5,c.K);a.rect(end,h,3,3,c.o);a.rect(end,h,2,1,c.G)
 const tip=high?y-10:y-6
 a.stroke([x+s*5,y+5,x+s*5,y-2,x+s*10,tip,x+s*12,tip+1],c.K,2)
 a.line(x+s*6,y-1,x+s*10,tip+1,c.g)
 a.p(x+s*11,tip,c.G)
 }
 a.stamp(x-17,y,face)
 if(frame===2&&!open)for(let dx of [-5,5])a.rect(x+dx-1,y+9,4,2,c.K)
 if(!open){
 const seal=high?c.o:c.b
 a.oval(x,y+26,9,9,c.K);a.oval(x,y+26,8,8,c.g)
 a.oval(x,y+26,7,7,c.D);a.oval(x,y+25,6,6,seal)
 a.oval(x,y+24,2,2,c.K);a.rect(x-1,y+25,3,5,c.K)
 a.rect(x-2,y+19,4,1,c.G)
 }else{
 a.oval(x,y+28,6,7,c.K);a.oval(x,y+27,5,6,c.o);a.oval(x,y+26,4,4,c.g)
 a.oval(x-1,y+25,2,2,c.W)
 }
 return a
}
const mini=`
.......KK...KK.......
.....KkKKKKKKkK......
...KKggggggggggKK....
..KogKVluTuuVKggbK...
.KgoKlllllllvlKbgoK..
.KgdKWKggogoKWKbdgK..
.KboKKggKkKggKKgobK..
..KKbbbggbgggbbKK....
..KlvKluuUuulKvvK....
.KlvFvlUuGuUlvFvlK...
.KvUUvKGlGlAKvUUvK...
.KuuvvKBogobKvuulK...
.KuUuVKllUllKVvvUK...
..KUUuKKollKKuuUK....
..KluUKgKglKKluUK....
...KKK.KlglK.KKK.....
.....KKKKKKKK........`
export function stamps17(add){
 const k=new Ink(17,20,c);k.stamp(1,1,key)
 add('skeleton',k)
 const i=new Ink(22,22,c);i.stamp(1,3,mini)
 add('singer',i)
 for(let f=0;f<6;f++)for(let posed of [false,true])add((posed?'sings':'cicada')+f,ida(f,posed))
}
if(process.argv[1]?.endsWith('/ida.mjs')){
 const out=new Ink(1344,453);out.rect(0,0,out.w,out.h,'362c44')
 for(let j=0;j<2;j++)for(let f=0;f<4;f++)out.put(ida(f,!!j),336*f,j*225,3)
 out.save(scratch+'/ida.png')
}

