import {Ink,mix} from './ink.mjs'
import {deep,leaves,moss,stain} from './garden.mjs'
import {ink} from './tones.mjs'
const wood=['302230','402937','513341','674041','834e40','a76c49','d89552','ffd593']
const brass=['291d31','4b2932','874637','b56837','d38033','f6ae51','ffe999']
const pool=['151831','152c44','1d5068','197278','318d8a','68c8b5','b4ffde']
const halo=['15162b','232138','2c2943','35334f','454c66','5f6472','74938b']
const cold=['15172d','292a3d','30384b','3f4b64','59677b','819793','b9b490']
function joist(a,x,y,w,p=wood){
 a.rect(x,y,w,8,p[0]);a.rect(x+1,y+1,w-2,6,p[3]);a.rect(x+1,y+1,w-3,2,p[5])
 for(let i=x+5;i<x+w-5;i+=10){
 a.rect(i,y+3,2,3,p[0]);a.rect(i,y+3,2,1,p[6])}
}
function paths(a,x,y,r,n,c,w=1,ratio=1,angle=0,length=1){
 for(let i=0;i<n*length;i++){
 let t=angle+i*Math.PI*2/n
 a.line(x+r*Math.cos(t),y+ratio*r*Math.sin(t),x+r*Math.cos(t+Math.PI*2/n),y+ratio*r*Math.sin(t+Math.PI*2/n),c,w)}
}
export function wheel(f){
 const a=new Ink(96,96,ink),x=47,y=47,r=38,p=wood
 // Eight inlaid paddles and oak spokes. The wheel repeats after one eighth-turn.
 const t=f/12*Math.PI/4
 a.oval(x,y,41,41,p[0]);a.oval(x,y-2,40,40,p[3]);a.oval(x,y-2,36,36,p[1]);a.oval(x,y-2,32,32,'162338')
 for(let j=0;j<8;j++){
 const b=j*Math.PI/4+t,s=Math.sin(b),c=Math.cos(b)
 let ax=x-3,ay=y-3
 a.line(ax,ay,ax+r*c,ay+r*s,p[0],7)
 a.line(ax,ay,ax+r*c,ay+r*s,p[4],5)
 a.line(ax,ay,ax+r*c,ay+r*s,p[6])
 a.line(ax+3,ay+3,ax+r*c+3,ay+r*s+3,p[3])
 a.line(ax+23*c,ay+23*s,ax+30*c,ay+30*s,p[1],5)
 }
 paths(a,x-1,y-1,30,32,p[0],4);paths(a,x-1,y-1,30,32,brass[4],2);paths(a,x-1,y-1,30,32,brass[5])
 for(let j=0;j<8;j++){
 const b=j*Math.PI/4+t,s=Math.sin(b),c=Math.cos(b)
 let ax=x+(r+1)*c,ay=y+(r+1)*s
 const plank=(i,j,w,h,color)=>{
 let u=ax+i*c-j*s,v=ay+i*s+j*c
 a.poly([u,v,u+w*c,v+w*s,u+w*c-h*s,v+w*s+h*c,u-h*s,v+h*c],color)}
 plank(-6,-12,11,25,p[0]);plank(-6,-11,8,22,p[4]);plank(-6,-11,2,22,p[6]);plank(-3,-11,1,22,p[2])
 for(let j of [-8,8]){let ox=ax-2*c-j*s,oy=ay-2*s+j*c;a.oval(ox,oy,2,2,brass[0]);a.oval(ox,oy-1,1,1,brass[6])}
 }
 for(let [r,j]of [[12,0],[10,4],[9,6],[8,2],[5,1],[4,5],[3,4]])a.oval(x,y,r,r,brass[j])
 a.rect(x-2,y-3,3,2,brass[6])
 return a
}
export function millRoom(a){
 const p=wood
 for(let y=62;y<=281;y+=11){
 let i=a.n(-92,-32)
 while(i<512){
 const w=a.n(59,106),s=a.n(2,3)
 a.rect(i,y,w,11,p[1]);a.rect(i+1,y+1,w-1,10,mix(p[s],'495566',.23))
 a.rect(i+1,y+1,w-1,1,mix(p[s+1],'5e7483',.27))
 for(let u=0;u<7;u++){
 let x=i+a.n(1,w-10),v=y+a.n(3,8)
 a.rect(x,v,Math.min(w+i-x-1,a.n(4,22)),1,mix(p[s],p[s+1],a.rand()*.5))}
 for(let k of [3,w-4]){a.rect(i+k,y+4,1,3,p[1]);a.p(i+k,y+4,p[5])}
 if(a.rand()>.4){
 let x=i+a.n(8,w-11)
 a.stamp(x,y+4,'..sss.. .s...s. s.lll.s .ssss..',{l:p[2],s:p[1]})}
 i+=w}
 }
 for(let y of [78,240]){
 joist(a,0,y,512)
 for(let x=7;x<512;x+=32){
 a.rect(x,y+3,27,1,p[4]);a.p(x+1,y+3,p[5])
 }}
 // Weathering kept to both edges of the moving floor.
 for(let j=0;j<104;j++){
 let x=a.pick([a.n(0,45),a.n(460,511),a.n(22,494)]),y=a.pick([a.n(59,92),a.n(231,267)])
 a.oval(x,y,a.n(8,17),a.n(2,4),p[1]);a.oval(x-2,y-1,7,1,p[2])
 }
 for(let i=0;i<a.buf.length;i++)if(Math.floor(i/512)>63)a.buf[i]=mix(a.buf[i],'3c364d',.32)
 for(let x of [153,423]){
 a.oval(x,27,49,46,p[0]);a.oval(x,27,46,43,'172b3b')
 for(let j of [-45,40]){
 a.rect(x+j,0,9,78,p[0]);a.rect(x+j+1,1,6,75,p[4]);a.rect(x+j+1,2,1,74,p[6])
 for(let y of [25,57])joist(a,x+j-2,y,13,brass)}
 joist(a,x-47,69,92,p)
 }
 for(let x of [40,62,85,203,253,295,367,482]){
 let y=a.n(62,74)
 a.stamp(x-9,y-19,`......DDDDD
.....DhhAhhD
......Dhhhd
......DbgbD
.....DhhAAAAD
...DDhAAAwhhhD
..DhAAAhhhhmhmD
.DhAAhhhmmmmnnD
.DhAhmmhhmmnnnnD
DhAAhhmhhmnnnmnD
DhAhmmhhmmmnnmnD
DhAhmhhhmnmnnmmD
DhAhhhmmmnmnnmnD
DhAhhmmmmnnnnmnD
DmhmhhmmnnnnnmnD
DmhhmmmnnnnnmmnD
.DmmmmmnnnmmmnnD
..DnnnnnnnnnnnD
...DDDDDDDDDDD`,ink)
 a.stamp(x-4,y-11,'.L..L.L ..LL.L. .L.L.L. ..LLL.. ...L..L .L.LLL. ..LL... ...L...',{L:p[2]})}
}
function basin(a,x,y,r,n){
 const i=halo
 for(let k of [r,r-14,r-24,r-47,r-53]){
 paths(a,x-1,y,k,96,i[1],2,.64)
 paths(a,x-1,y-1,k,96,i[4],1,.64)}
 for(let j=0;j<48;j++){
 let t=j*Math.PI/24
 const v=(t,d)=>[x+Math.cos(t)*d,y+.64*Math.sin(t)*d]
 a.line(...v(t,r-13),...v(t,r),i[1],2)
 a.line(...v(t,r-13),...v(t,r),i[4])
 a.oval(...v(t+.06,r-7),j%4===0?2:1,1,j%4===0?i[5]:i[1])
 if(j%6===0)for(let u of [-1,1])a.line(...v(t,r-24),...v(t+u*.2,r-46),i[4])
 }
 for(let j=0;j<8;j++){
 let t=Math.PI*j/4,at=(r,s)=>[x+Math.cos(t+s)*r,y+.64*Math.sin(t+s)*r]
 a.poly([...at(14,0),...at(36,-.26),...at(56,0),...at(36,.26)],i[1])
 a.poly([...at(17,0),...at(36,-.18),...at(53,0),...at(36,.18)],i[4])
 a.poly([...at(22,0),...at(36,.15),...at(53,0)],i[3])
 }
}
const mask=`
...............KK
..............KgGK
.............KgGgoK
....K.......KgGgoooK.......K
...KgK.....KgGgoboooK.....KgK
...KgGK...KgGgbffbooK....KgGK
...KogGK.KgGgboFFbooK..KgGgoK
...KbgggKgGgoobffboogKKgGgooK
....KogGgGggoobbbboogGgGgooK
....KooogggooogggoogggoooooK
....KbbbooooggggggggooobbbbK
...KKggggGGGGGGGGGGGGGGggggKK
..KGGggggggggoooogggggggggggoK
.KGggggooooobbbbbbooooggggggooK
.KggooobbbbbggggggbbbbbbooggooK
KGgoobbbbogggGGGGgggoobbbbbooooK
KgoobbbogGGGggggggggGgggbbbboooK
KoobbogGGgggbbbbbbbbgggGggbbbooK
KbbbogGggoobbgggggggbbooggogbbK
.KKKoggoobbboogggooobbbboogoKKK
KKbbKKggobbbbbooooobbbbboggKKbbKK
KbbbooKKgggoobbbbbboooggKKooobbK
KbooobboKKKKggggggggKKKKobboooK
KbogggoooobKKKKKKKKKKboooogggoK
KboKGKbbbbbbbKKKKKKbbbbbbbKGKoK
.KbKKKbbKbbKKggggggKKbbKbbKKKbK
..KbbbbKKKKgGggggggggKKKKbbbbK
...KKKKKKKgGgggooogggooKKKKKK
......KKKggggoobbooogggKKK
.......KKgggobbbbbbogggKK
.......KgggobKKKKKKboggK
.......KgoobKuuuuuuKbooK
........KbbKuuuuuuuuKbbK
.........KKuuuuuuuuuuKK`
export function fountain(a,wet){
 const x=255,y=160
 basin(a,x,y,114)
 // A medallion has been worn almost flat by traffic. Lower contrast than every actor.
 for(let j=85;j<237;j++)for(let i=135;i<375;i++){
 if(Math.hypot(i-x,(j-y)/.64)>116)continue
 a.p(i,j,mix(a.at(i,j),'3b425d',.49))}
 for(let j=0;j<38;j++){
 let u=a.n(19,495),v=a.pick([a.n(68,101),a.n(226,261)])
 stain(a,u,v,a.n(7,16),a.n(2,5),'152236',.24)
 }
 const p=brass
 for(let s of [-1,1]){
 // Cast wing feathers surrounding the public spout.
 for(let i=0;i<6;i++){
 const dx=34+i*7,dy=63-i*8
 const pts=[14,41,22,40,dx-8,dy,dx+5,dy-6,dx+1,dy+1,dx-9,dy+6,22,54,14,52]
 const bend=(y,z)=>pts.map((u,j)=>j%2?u+y:x+s*(u+z))
 a.poly(bend(2,0),p[0]);a.poly(bend(0,0),p[2]);a.poly(bend(-2,-1),p[i%2?3:4])
 a.stroke(bend(-2,-1).slice(0,8),p[5])
 for(let k=0;k<=2;k++)a.p(x+s*(dx-k*2-2),dy+k,p[6])}
 a.rect(x+s*18-3,41,7,18,p[0]);a.rect(x+s*18-2,42,5,15,p[3]);a.rect(x+s*18-1,42,2,16,p[5])
 }
 for(let [r,j] of [[28,0],[27,4],[25,2],[24,1],[21,5],[20,1]])a.oval(x,33,r,r,p[j])
 const ornament=new Ink(34,34)
 ornament.stamp(0,0,mask,{K:p[0],b:p[1],o:p[2],g:p[4],G:p[6],u:wet?pool[2]:p[0],F:pool[6],f:pool[3]})
 a.put(ornament,223,-1,2)
 a.oval(x,67,26,9,cold[0]);a.oval(x,66,25,8,cold[3]);a.oval(x,65,23,7,cold[5]);a.oval(x,65,21,6,pool[1])
 if(wet){
 a.oval(x,66,19,4,pool[3]);a.oval(x,65,12,2,pool[5])
 for(let j=0;j<14;j++)a.rect(x-7+j,60-a.n(0,1),1,a.n(6,9),pool[a.pick([3,4,5])])
 }
}
export function trunks(a){
 const pal=['1a1b31','252439','38283c','553441','774447','9a6054','ce8a53']
 for(const [x,y,s] of [[22,82,1],[492,94,-1],[454,265,-1],[31,252,1]]){
 const coords=[0,-49,2,-33,0,-22,7,-9,14,-7,28,-7,39,-2,42,6,62,9,69,6]
 const sprout=(pts,power=1)=>{
 let from
 for(let j=0;j<pts.length;j+=2){
 let next=[x+s*pts[j],y+pts[j+1]]
 let r=(1-j/pts.length)*power
 if(from)for(let [c,width,dy] of [[0,14,1],[2,11,0],[3,8,-1],[4,4,-1],[5,1,-2]]){
 const w=Math.max(1,Math.round(width*r))
 const shift=z=>z.map((v,k)=>v+(k?dy:0)-w*.5)
 a.line(...shift(from),...shift(next),pal[c],w)}
 from=next}
 }
 sprout(coords,1.6);sprout([10,-16,18,-14,21,-4,24,4,30,9,45,8,57,14],.83);sprout([0,-14,15,-1,15,14,26,18,44,27])
 for(let i of [1,2,3])leaves(a,x+i*8*s,y-25+i*6,deep[0],3,i)
 moss(a,x-6,y-28,19,deep[0])
 }
}

