import {Ink,mix,rgba} from './ink.mjs'
import {p} from './filigree.mjs'
const fruit='...KKjK. ...KKyJk ..Kxmk. .bmMRMb. xMRghRMB xRgyRRMB xMRRRxxB .xMxxxB. ..BxBB..'
function arbor(side){
 const a=new Ink(60,55,p)
 // Trained apple stock. Forked trunk, woven willow ties, split fan.
 a.stamp(13,22,[
 '...DDDD..................DD',
 '....DmD.......DD......DDmD',
 '....DnhD......DmD....DnnD',
 '.....DnhD....DmD...DDnmD',
 '......DmD....DmhDDDnmmD',
 '......DnmmDD.DhmnmnnmD',
 '.......DnnnmDDhmmnmDD',
 '........DDnnmDhmnD',
 '..........DnmmhmD',
 '...........DmhmmD....DD',
 '............DhmmDDDDhD',
 '..........DDhhmnnmmmD',
 '.........DnmhhmnDDDD',
 '..........DhhmmnD',
 '........DDDDDDDDDD',
 '........DgghhhmmnD',
 '........DnhhhmmmmD',
 '........DDDDDDDDDD',
 '..........DhmnnD',
 '.........DhmnhnnD',
 '.........DmmnmmnDD',
 '.......DDmmnmDmmnnDD',
 '.....DDhhmnDD.DnmnmnDD',
 '....DmmnDDD....DDnnDD',
 '....DDD..........DD'])
 const band=['183746','1c524c','2b7545','47934c','74b841','aac84d','f1e574']
 const group=[[12,22,10,6,1],[26,22,10,7,2],[41,23,11,6,2],[45,18,8,6,3],[14,16,9,7,3],[22,12,10,7,4],[32,11,9,8,5],[37,18,9,6,4],[24,19,8,5,3]]
 for(const [x,y,r,h,n]of group){
 a.oval(x,y,r+1,h+1,band[0])
 a.oval(x,y-1,r,h,band[n-1])
 a.oval(x-1,y-2,r-2,h-2,band[n])
 for(let j=0;j<18;j++){
 const u=a.n(x-r+2,x+r-3),v=a.n(y-h+1,y+h-3)
 if(((u-x)/r)**2+((v-y)/h)**2>1)continue
 const color=band[Math.max(0,Math.min(6,n+a.pick([-1,0,1,1,2])-(v>=y+1?2:0)))]
 a.line(u,v,u+1,v-1,color);a.p(u+2,v-1,color)
 }}
 for(const [x,y] of [[10,15],[31,5],[39,17],[23,19]])a.stamp(x,y,fruit)
 for(const [x,y] of [[13,41],[28,43],[33,42],[21,35]])a.stamp(x,y,'...y. jyjjy .JjJ. ..J..')
 a.rect(21,36,11,1,'5c3537');a.rect(21,37,11,1,'d38747')
 return side?a.flip():a
}
function barrel(){
 const a=new Ink(36,36,p)
 a.oval(18,25,12,5,p.K)
 a.rect(6,9,25,16,p.K)
 a.rect(7,11,23,13,p.n);a.oval(18,24,11,5,p.D)
 for(const x of [8,12,16,20,24,28]){
 const h=x===8||x===28?12:15
 a.rect(x,11,3,h,p[x<19?'m':'n']);a.rect(x,13,1,h-2,p[x<19?'h':'m'])
 }
 for(const y of [14,22]){
 a.oval(18,y,13,4,p.K);a.oval(18,y-1,12,4,p.L);a.oval(18,y-2,12,4,p.s);a.oval(18,y-3,12,4,p.k)
 for(const i of [-1,0,1])a.p(18+i*9,y+(i?1:2),p.Y)
 if(y===14)a.rect(8,12,21,2,p.m)
 }
 a.oval(18,9,12,5,p.K);a.oval(18,8,11,5,p.h);a.oval(18,8,10,4,p.n)
 a.oval(18,9,9,3,p.m);a.line(10,9,26,9,p.n)
 a.oval(20,7,2,1,p.D)
 a.stamp(15,11,'.KKKKK. KTTTTuK KTuUulK .KuuUK. ..KUK.. ...K...')
 a.line(12,7,13,5,p.A)
 return a
}
function station(which,old){
 const a=new Ink(64,56,p)
 if(which==='pip'){
 // Letter box with two mouths under a copper flashing.
 a.stamp(12,8,[
 '.....KKKKKKKKKKKKKKKKKKKKKKKKKKK',
 '....KgggggggggggggggggggggggggggK',
 '...KggggghhhhhhhhhhooooooooooooooK',
 '..KggggooooooooooooooooooooooobbbbK',
 '.KbbKKKKKKKKKKKKKKKKKKKKKKKKKKKKbbbK',
 '.KKKMRRRRRRRRRRRRRRRRRRRRRRRRRRMKKK',
 '...KMRMMggMMMMMMMMMxMMggMMMMMMMMK',
 '...KMRMggggoMMMMMMMxMggggoMMMMMMK',
 '...KMRMMMMMMMMMMMMMxMMMMMMMMMMMMK',
 '...KMRKKKKKKKKKKKMMxMKKKKKKKKKKMK',
 '...KMRKDDDDDDDDDKMMxMKDDDDDDDDKMK',
 '...KMRKKKKKKKKKKKMMxMKKKKKKKKKKMK',
 '...KMRMMMMMRMMMMMMMxMMMWWWWWWMMMK',
 '...KMRMMMMMRMMMMMMMxMMMWtWWtWMMMK',
 '...KMRMMMMMMMMMMMMMxMMMWwwwwWMMMK',
 '...KMxxxxxxxxxxxxxxxxxxxxxxxxxxxK',
 '...KKKKKKKKKKKKKKKKKKKKKKKKKKKKKK',
 '......DhnD.................DhnD',
 '......DhnD.................DhnD',
 '......DnnD.................DnnD',
 '......DnnD.................DnnD'])
 a.stamp(16,1,'.K...K KKK.KK KggKggK KKgggK ..KgK ...K')
 }
 if(which==='fen'){
 a.oval(32,22,20,7,p.K);a.oval(32,21,19,6,p.e);a.oval(32,21,18,5,p.b)
 a.oval(32,22,16,4,p.l);a.oval(32,22,15,3,p.U)
 for(const x of [24,39]){
 a.rect(x-3,5,7,18,p.K);a.rect(x-2,5,5,17,p.b)
 a.rect(x-2,6,3,14,p.o);a.rect(x-1,8,1,6,p.g)
 a.stamp(x-6,1,'..KK.....KK .KgYK...KggK KggogKKKgggoK .KooogggoooK ..KKggGgoKK ....KoooK ....KKKKK')
 a.stamp(x-4,12,'..KKKKK.. .KggggoK. KgooobbK. KgbKKkbK. KbbKuuKK. .KKKuuK.. ....uT... ....uT... ...uTu... ....uu...')
 }}
 if(which==='roan'){
 a.rect(11,12,42,15,p.D);a.rect(12,13,40,10,p.m)
 for(let i=0;i<5;i++){
 let x=13+8*i
 a.stamp(x,5+i%2*2,'.jy.jy. .JjjJjj ..JJJJ. .BcwwwB BcWWAwB BwwpprB .BprrB. ..BrB.. ..B....')
 }
 for(let y of [15,21]){a.rect(9,y,46,5,p.D);a.rect(10,y,44,4,p.n);a.rect(10,y,43,3,p.m);a.rect(11,y,41,1,p.h)}
 for(let x of [12,34,49]){a.rect(x,12,3,16,p.n);a.rect(x,12,2,15,p.h);a.p(x,16,p.D)}
 a.stamp(38,1,'KKKKKKKKKKK KwwwAwwwwwK KwDDwDDwDwK KwDwwDwwDwK KwwDwDDwDwK KwwwwwwwwwK KKKKKKKKKKK .....D.... .....D....')
 }
 if(old){
 let q=new Ink(64,56,p)
 q.put(a,0,0,1,c=>mix(c,'423251',.41))
 q.stamp(21,12,'..Kn..KKK ..KnnKohK ...KnhoK ...KhmK. ..KhhnK. .KhhnnnK KhoKKnnnK KKK..KKKK')
 return q
 }
 return a
}
export function trades(add){
 add('apple-tree0',arbor(0));add('apple-tree1',arbor(1));add('drum',barrel())
 const pear=new Ink(12,12,p);pear.stamp(2,1,fruit);add('windfall',pear)
 for(const id of ['pip','fen','roan'])for(const old of [false,true])add(id+'-place'+Number(old),station(id,old))
}
