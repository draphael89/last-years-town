import {Ink,scratch} from './ink.mjs'
import {ink as p} from './tones.mjs'
const tail=`
.....DDDDDD
...DDhhAhhhDD
..DhhAAAAAhhmD
.DhhAAhhhhhhmmD
.DhAAhhmmmmhhmD
DhhAhmmnnnnmhmmD
DhhhmnnDDDDnhmmD
DhhmmnD...DnhmmD
DhhmmnD..DnhhmmD
DmhmmnD.DnhhhmnD
DmhhmmnD.DnnnnD
DmhhmmmD..DDDD
.DmhhmmmDD
.DnmhhmmmnDD
..DnmmhhmmnnD
..DDnnmmmmnmD
....DDnnnDnnnD
......DDDDDDDD`
const pipFace=`...DD.....D
..DhAD..DhhD
..DhhnDDmhnD
..DhhAAhhhmnD
.DhAAAAhhhmnD
.DhhAhhhhhhmD
.DhhhhhKhhKhD
DmhwwwKKhKKmD
DmwhwwppwwwwKK
DnmwwwwwwwKKD
.DnnwwwwwwwD
..DDnnwwwwD`
const hat=`....KKKKKKK
..KKUuUUUUUKK
.KUuUUUGgUUUlK
.KUUlllogllLKK
.KLLLKKKKKKKKKK
..KkkkLlllllllkK
.......KKKKKKKK`
const mail=`...KKKKKKKK
.KKUUghUllLK
.KuuUlhhUllK
KUUlLlLhhLgLK
KllLLllLhhLLK
KLLLlUUulhhLK
.KmhllglllhhK
.KmhhLLLLmmmk
.KKnmbbbmmmnK
..KKKKKKKKKK`
const letter=`kkkkkkkkkk
kwccccccwk
kcwwccwwck
kwwccccwwk
kwwwrrwwwk
kwwwwwwwwk
kkkkkkkkkk`
const leg=`.KKK.
.KbbK
KmbbnK
KKKKKK`
const satchel=`..DDDDDD
.DmmmmhmD
DmhAAhhmD
DmnngnnmD
DmmngnmnD
.DmmmmmD
..DDDDD`
const band=`...kg
..kggk
..kgok
..komk
..kmok
..kogk
..kgok
..komk
..kggk
...kk`
function squirrel(a,f,sweeper=false){
 let w=f===3,q=f===4,z=f===1?1:f===2?-1:w?2:q?-2:0
 a.stamp(w?8:10,37+[0,1,-2,4,-2][f],tail)
 a.stamp(25,52,'.KKKK..KKKK .KLLK..KLLK KLLLK..KLLLK KLLLK..KLLLK KLLLK..KLLLK')
 a.stamp(25-(f===2?2:0),56-(f===1?2:0),leg)
 a.stamp(33+(f===2?2:0),56-(f===2?2:0),leg)
 a.stamp(25,48+z,mail)
 a.stamp(25+(w?-2:q?2:0),38+z,pipFace)
 if(!sweeper)a.stamp(23+(w?-2:q?2:0),34+z,hat)
 a.stamp(21,48+z,satchel)
 if(!w&&!q&&!sweeper){a.stamp(34,47+z,letter);a.stamp(30,50+z,'..DDDD .DhhhD DmmmnD .DDDD')}
 if(sweeper){
 a.stamp(25,36+z,'.WWwwwwwwww. cwwcccccccww wwcccwwwwwwc')
 const x=[40,42,46,43,40][f]
 a.line(35,43+z,x,58,'613538',2);a.line(36,43+z,x+1,58,'df924e')
 a.stamp(31,48+z,'..kkk .khhhk kmmnnk .kkkk')
 a.stamp(x-3,55,'.kkkkk .kgggk .kmomk khghghk khahhggk kkkhkkk')
 }else if(w){
 a.stamp(22,46,'...Dggggggggggggggggggg .DDgb..................b DhmmD...................b DhnmD...................g .DDog.................bb ....ogggggggggggggggggg')
 a.stamp(42,44,band);a.stamp(35,51,'DmmmmhhmD .DnnmmhnD ..DDDDDD')
 a.stamp(22,47,'..FFF .FHHHF fHHHHHf .fHHHf ..fff')
 }else if(q){a.stamp(41,43,band);a.stamp(35,50,'DDhhhhhmmD .DmmmmmnnD ..DDDDDDD')}
}
const spines=`........DD.....D
.....DDDhhD..DDhD
.DDDDhmhhmhDDhhmD
.DhhhhmhhmmmmhhmD
..DhmnmmnmmnmhmnD
..DmnmnmnmmmnnnmDD
DDhnnmnmnmnnmmnnhhD
DhmnmnnmnmnmnmmmhmD
.DmnnmnmnmnnnnmmnD
..DnmnmmnnnnmmmnD
.DhnmnmnmmnnmmmnDD
DhhmmnnnmmnmnmmnmhD
.DnmmnmmnmmnnnmmmnD
..DnnnmmnmmnnnmnDD
..DnnnmmnnnnnnnnD
...DDnnnnnnnnnDD
.....DDDDDDDDD`
const baker=`....DDDDDD
...DhhhAAAAD
..DhhhAAAAhhD
.DhhAhhhAAhhD
DhhmAAKKAAmKD
DhmAAAkkAAmKK
DhmhAAAwwwwwDKK
DhmhrppwwwcwKKD
.DnAwwwwwwwwD
..DnnnwwwccD
....DDDDDDD`
const apron=`..KKKKKKK
.KrrooowowK
KrrbroowwowK
Kbbwwwwwwwck
Kbrwcccccwck
Krbwccrccwck
.Kbwccccwwck
.KwcwwwwwccK
.KccwwwwcccK
..KKKKKKKKK`
const crock=`..kkkkkkkkkkkk
.kwwwwWwwwwwwwk
kwWffffHHffHHwwk
kuuuuuuuuuuuuuuK
KUUuUUuUUuUUuUUK
.KllUUlUUlUllLK
.KlllUulllULLLK
..KLLLLLLLLLLK
....KKKKKKKK`
function hedgehog(a,f,grocer=false){
 let w=f===3,q=f===4,z=[0,1,-1,-3,2][f]
 a.stamp(25,51,'.KKKK..KKKK .KLLK..KLLK .KLLK..KLLK KLLLK..KLLLK KLLLK..KLLLK KLLLK..KLLLK KLLLK..KLLLK')
 a.stamp(24-(f===2?2:0),56-(f===1?2:0),leg)
 a.stamp(32+(f===2?2:0),56-(f===2?2:0),leg)
 a.stamp(18,37+z,spines);a.stamp(25,47+z,apron);a.stamp(26,40+z,baker)
 a.stamp(25,35+z,'..kkkk..kkk .kWWWwkkWWWk kWWWWWWWWWWwk kwwwwWWWWwwck .kwwwwwwwwck ..kccwwwwwk ...kkkkkkk')
 if(!grocer){
 if(w){
 a.stamp(26,24,crock)
 a.stamp(24,30,'.DD. DhhhD DmmD .DmmD .DrbD .DrrD DrroD DrboD DrbbD .DbbD .DbbD .DbbD ..DrD ...DD')
 a.stamp(40,30,'DDD DhmD DmnD DbnD DbD DrD kD')
 }else{
 a.stamp(q?36:32,47+z,crock,{...p,f:p.w,H:p.W})
 a.stamp(q?31:28,50+z,'.DDDDDD. DbbbrhhD DbrbnmmD .DDDDDD')}
 }else a.stamp(33,47+z,turnips)
}
const turnips=`...jj...yJ.jj.
..jJjj.jJ.jJj.
...JwwwwJ.wwJw.
.wwWwwcwwWwwcw
wWwcciiwWwwiiik
kwwiiiVkiiiVVk
.kViVVk.kVVVk
..kkk....kkk`
const beaver=`..kkk.....kkk
.khhmkkkkkhhmk
.khnmAAAhhmnnk
.kmhhhhhhhhmmk
kmhhhhhhhhhhmmk
khhmKKhhhKKhhmk
khhmKKhhhKKhhmk
kmhhaawkkkwahmk
kmhwwwwKKwwwwmk
knmmwwwccwwmmnk
.kmmmnWWWWnmmk
..knnmWWWWmnk
...DnnDDDDnD`
function fen(a,f){
 let z=[0,-1,0,1,0][f]
 a.stamp(12,50,'..KKKKK .KdbdbdK KdbdbdbdK KbdbdbdbdK KdbdbdbdbdK .KdbdbdbdbdK ..KKKdbdbdbK .....KKKKKK')
 a.stamp(23,55,leg);a.stamp(33,55,leg);a.stamp(23,47+z,apron,{...p,w:p.u,c:p.U})
 a.stamp(22,36+z,beaver)
 a.stamp(22,32+z,'....kkk .kkkUUUkk .kuuuuuuUk klUUlUUlUlk klllllllllkkkk kLLLggLLLLllllk')
 a.stamp(34,47+z,'...g..g ..kg..gk ..kggggk ...kggk ....kg ....kg ...kg .kkg khhmk knmnk .kkk')
}
const birdHead=`....KKKKKK
.KKKuuuuUUKK
.KuUTTuuuUUlK
..KUUUUUlllLLK
.KulLLLLLLLLLK
KULllLKWWKKLLK
KLLllLKWWKKLKKKKKKK
.KLoooLLLLLKhhhhhggKKKKK
.KgoooWWWWKKKKKKKKK
..KgogWWwwcK
..KKgoowwcK`
const wing=`KK
KUKK
KuuUKK
.KuUUUKK
.KuuUUllK
..KTuUUllKK
.KTuulllLLLK
..KULLLlLLLK
...KluuLLLLK
..KUlulLLLKK
..KKLLLKKK
....KKK`
const birdBody=`....KKKKKK
...KLUUUggoK
..KLUUgggggoK
.KLUUgggggooK
.KLLlogggooK
KLLLllooobK
KLLllKKKKK
KKKKK`
function bird(a,f,kind){
 const big=kind==='shrike'
 const crow=kind==='crow'
 const b=new Ink(64,64,big?{...p,u:p.W,U:p.s,T:p.W,o:p.r,g:p.w,l:p.d,L:p.k,h:p.b}:crow?{...p,u:p.v,T:p.s,U:p.V,g:p.s,o:p.d,l:p.d,L:p.k,h:p.v}:p)
 const w=f===3,q=f===4,z=[0,2,-1,-3,2][f]
 if(!q)b.stamp(31,30+z,wing,b.pal,true)
 b.stamp(23,43+z,birdBody);b.stamp(q?32:28,36+z,birdHead)
 if(w){
 b.stamp(21,39+z,'...KKKKK .KKuuUUUK KuUULLLLK .KLLLllLK ..KKKKKK')
 b.stamp(25,45+z,'..F.. .FHF. fHHHf .fHf. ..f..')
 }else if(q)b.stamp(13,41+z,'KKKKKKKKKKKKKKK KTTuuuuuuuUULLL .KKuuUUUULLLLLLK ...KKKLLuLLllLK ......KllLLLKK ........KKKK')
 else b.stamp(16,f===1?43+z:32+z,wing)
 if(!q)b.stamp(28,50+z,'.og..og gog.gog')
 if(big){
 b.stamp(25,31+z,'.K....K....K .Kg..KGK..gK .KgKggggKggK .KgggooogggK .KKKKKKKKKKK')
 b.stamp(17,48+z,'...KK...........KK ..KmmKlllllllllKmmK .KGgggGgggggggGgggGK KKKbKKKKKKKKKKKKbKKK ...h............h ...h............h ...k............k')}
 a.put(b,0,0)
}
const badger=`....KKKK............KKKK
...KcwwcK..KKKKKK..KcwwcK
...KwkkwKKKwwwwwwKKKwkkwK
...KckkkkwwWWWWWWwwkkkkcK
...KKkwWWWWWwwwwWWWWWWkkK
..KcwwWwwccwwWWwwccwwWwwcK
..KwwWwckkkcwWWwckkkcwWwwK
.KwwwckkLLLkwWWwkLLLkkcwwwK
.KwwckLLLLLkwWWwkLLLLLkcwwK
KwwckLLLKKLkwWWwkLKKLLLkcwwK
KwwcLLKKggKkwWWwkKggKKLLcwwK
KcckLLKgggKcwWWwcKgggKLLkccK
KcckLLLKKKcwWWWWwcKKKLLLkccK
.KskLLLLkcwWWWWWWwckLLLLksK
KccckkkcwWwKKKKKKwWwckkkccck
.KsccwwwWwKddkkkkKwWwwwccsK
..KssccwwwKKKKKKKKwwwccssK
....KKsccwwwckkcwwwccsKK
......KsscwwwwwwwwcsK
........KKKccccccKKK`
const bib=`....KKKKKKKKKKKKK
..KKggghhgghhhgggKK
.KgbgcnnnnnnnnncbggK
KoggnwnnnmmnnmnwnggoK
KoggnwcccnnmnccwnggoK
KoooowwwwwwwwwwwgoooK
KooonwcccwwwwwccnoooK
KbooowccwwwwwwcwnoobK
KmmnwccmwwwwwwwwwKmnK
KkknwccmmwwwwwwwwnkkK
.KknwcccccccttccwnkK
..KnwcmmmmmmmhccwnK
..KnwccmmmmmmmccwnK
..KnwcccmnnnncccwnK
..KccwwwwwwwwwwcccK
..KsscccccccccccssK
...KKKKKKKKKKKKKKK`
const load=`kkkkkkkkkkkkkkkkkkkk
kllhhhhhhhhhhhhhhllk
kghbbmbbmhmbbhbbhgk
kbmmbmmbmbmmbmmmbbk
kgggggggggggggggggk
kmmhbbbbbbbbbbbhmmk
kllhhhhhhhhhhhhlllk
kkkkkkkkkkkkkkkkkkk`.replaceAll('l','h')
function barnaby(a,f,attack='cart'){
 const w=f===3,q=f===4,z=[0,1,-1,attack==='cart'?4:-3,2][f]
 for(let x of [19,34]){a.stamp(x,53,'.KKKKKK .KLLLLK .KLLddK KkdddddkK KkkkkkkkK KKKKKKKKK')}
 a.stamp(20,37+z,bib);a.stamp(16,20+z,badger)
 if(attack==='stamp'&&w){
 a.stamp(38,4,'.....kkkkkkk ....kgGgggggk ....kobbbboook .....kkokkkk ......kgk ......kgk ......kgk ......kgk .kkkkkkkkkkkkk khhhhhhhhhhhhhk kkkkkkkkkkkkkkk kFFFFFFFFFFFFFk .fffffffffffff')
 a.stamp(44,15,'KdddK KKKkK KoobK KogbK KogbK KogbK KogbK KogbK KogbK KogbK KogbK KogbK KoobK KobbK KKbbK')
 }else{
 const up=w&&attack==='fan'
 const x=up?20:q?37:28,y=up?13:w?50:47+z
 a.stamp(x+3,y-6,turnips);a.stamp(x,y,load)
 if(!up)for(let u of [x+1,x+13])a.stamp(u,y+5,'.KKKK. KlddlK KdgodK KdogdK KlddlK .KKKK.',{...p,g:w?p.F:p.g,o:w?p.H:p.o})
 if(up)a.stamp(17,17,'KKKKK KkkkK KkkkK KoooK KogoK KoobK KogbK KogbK KogbK KogbK KogbK KoobK KobbK KbbK')
 if(w)a.stamp(x+7,y+1,'..ff. .fHHf fHHHHf .fHHf ..ff.')
 }
}
export function animal(kind,f=0,move){
 const a=new Ink(64,64,p)
 if(kind==='squirrel'||kind==='vale'||kind==='pip')squirrel(a,f,kind==='vale')
 if(kind==='baker'||kind==='roan')hedgehog(a,f,kind==='roan')
 if(kind==='fen')fen(a,f)
 if(kind==='barnaby')barnaby(a,f,move)
 if(kind==='shrike')return warden(f)
 if(kind==='fisher'||kind==='crow')bird(a,f,kind)
 return a
}
export const cast=['squirrel','baker','fisher','crow','barnaby','shrike','vale','fen','pip','roan']
const mantle=`....................K
KK................KKcK
KcKK............KKcwcK
.KWWKK........KKcWWck
..KWWWKK....KKcWWWckK
...KWWWWKKKKccWWWckkK
KK..KWWWWcccWWWWckkkK
KcKKKcWWWccWWWWckLLK
.KcwwccWWWwWWWckllLK
..KcWWWccwwwwcklllLK
...KcWWWWwwcckLLLkK
.KKKccccccckLLllkK
.KsccwcckkkllulkK
..KKscckllUUllkK
....KKkklllllkK
..KKLllllllLkK
.KLLllllLLKkK
..KKLLLKKKkK
....KKKLLkK
...KLLLkkK
....KKKKK`
const face=`......kkkkkkkkk
....kkWWWWWWWWWkk
..kkWWWWWWWWWWWwck
.kcWWWWWWWWWWWwwcck
kcwwwwWWWWWWwwwwwck
kccccccwwwwwwcckkkK
KKKKKKKKccccKKKKKKK
KLLLKKKKKKKKKKKKLLK
KLLLLKgGKKKKGgKLLLK
.KLLLKKKKKKKKKKLLK
..KLLLKKKgggbKKLLK
..KcLLLKKoggbKLLcK
...KccccKkobKcccK
....KwwwckbkwwwK
.....KcwwwkwwcK
......KKccccKK`
function warden(f){
 const a=new Ink(64,64,p)
 let z=[0,2,-2,-4,0][f],w=f===3,q=f===4
 a.stamp(20,36+z,'..KKKKKKKKKKKKKKKKKK .KLLLLLLLLLLLLLLLLLLK KLLggoLLLLLLLLLLgoLLLK KLggggggggggggggggoLLK KbbooogggggggggggbbboK .KboogoggggggggobbbbK ..KLLogggggggggbLLLK ...KLLLboogggobLLLK ....KLLLbboobbLLLK .....KLLLLLbbLLLK ......KLLLKKLLLK .....KLkKK..KLkLK ....KLkK.....KLkLK ....KKK.......KKKK')
 for(let flip of [false,true]){
 a.stamp(flip?38:2,24+z+(q?10:f===1?6:0),mantle,p,flip)
 a.stamp(flip?38:19,46+z,'..gK..gK .ggK.ggK KgKkKgKk KgK.KgK. kK..kK',p,flip)}
 a.stamp(21,20+z,face)
 a.stamp(22,11+z,'.........K K.......KgK.......K Kk.....KgGgK.....kK Kgg...KgGoogK...ggK .Kgg.KgGoobogK.ggK. .KgoggggbbbggggogK. ..KgoggGGgGGggogK ..KgGgogggggogGgK ..KooobbGGGbboooK ..KggggoGGGoggggK ...KKKKKKKKKKKKK')
 if(w)for(const x of [3,48])a.stamp(x,38+z,'.....F ....FHF ...FHHHF fFFHHHHHFFf ..fFHHHFf ....FHF .....F')
 return a
}

if(process.argv[1].endsWith('locals.mjs')){
 let out=new Ink(10*120,3*164);out.rect(0,0,out.w,out.h,'af915a')
 cast.forEach((k,i)=>[0,3,4].forEach((f,j)=>out.put(animal(k,f).crop(7,0,54,64),i*120,j*164,2)))
 out.save(scratch+'/people.png')
}
