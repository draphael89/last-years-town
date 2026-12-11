import {Ink,scratch,mix} from './ink.mjs'
import {ink as p} from './tones.mjs'
import {cover} from './frontispiece.mjs'
const glyphs={
 L:'11111.... .111..... .111..... .111..... .111..... .111..... .111..... .111....1 .111...11 111111111',
 A:'....11.... ...1111... ...1111... ..11.111.. ..11.111.. ..1...11.. .11111111. .11...111. .11...111. 1111.11111',
 S:'.1111111 111...11 111....1 1111.... .111111. ...11111 .....111 1....111 11...111 1111111.',
 T:'1111111111 11.1111.11 1..1111..1 ...1111... ...1111... ...1111... ...1111... ...1111... ...1111... ..111111..',
 Y:'11111.1111 .111...11. .111...11. ..111.11.. ...1111... ...1111... ...111.... ...111.... ...111.... ..11111...',
 E:'11111111 .111..11 .111...1 .111.1.. .11111.. .111.1.. .111.... .111...1 .111..11 11111111',
 R:'11111111.. .111..111. .111..111. .111..111. .111.111.. .111111... .111.111.. .111..111. .111..111. 11111..111',
 "'":'11 11 .1 1.',
 t:'11111111111111 11111111111111 111..1111..111 11...1111...11 1....1111....1 .....1111..... .....1111..... .....1111..... .....1111..... .....1111..... .....1111..... .....1111..... .....1111..... ....111111.... ...11111111...',
 o:'....111111.... ..1111111111.. .11111..11111. .1111....1111. 1111......1111 1111......1111 1111......1111 1111......1111 1111......1111 1111......1111 1111......1111 .1111....1111. .11111..11111. ..1111111111.. ....111111....',
 w:'111111..111111..1111 .1111....1111....11. .1111....1111....11. .1111....1111....11. ..1111..111111..11.. ..1111..111111..11.. ..1111..111111..11.. ...1111.11.1111.11.. ...1111.11.1111.11.. ...111111..111111... ....11111...11111... ....11111...11111... ....1111....1111.... .....111.....111.... .....111.....111....',
 n:'11111....111111 .11111....111.. .111111....11.. .111111....11.. .11.1111...11.. .11.11111..11.. .11..1111..11.. .11...1111.11.. .11...1111.11.. .11....111111.. .11....111111.. .11.....11111.. .11......1111.. .111.....1111.. 111111....111..'
}
function word(a,txt,cx,y,scale,front){
 const gap=scale===3?3:2
 let list=[...txt].map(ch=>ch===' '?['....']:glyphs[ch].split(' '))
 const width=list.reduce((s,rows)=>s+rows[0].length*scale+gap,0)-gap
 let x=Math.round(cx-width/2)
 let mask=new Ink(width,scale===3?45:20),dx=0
 for(let row of list){
 row.forEach((s,j)=>[...s].forEach((ch,i)=>{if(ch==='1')mask.rect(dx+i*scale,j*scale,scale,scale,'ffffff')}))
 dx+=row[0].length*scale+gap
 }
 const outline=(u,v,r,col)=>{
 for(let j=0;j<mask.h;j++)for(let i=0;i<width;i++)if(mask.at(i,j)){
 a.rect(x+i+u-r,y+j+v-r,2*r+1,2*r+1,col)}
 }
 for(const offset of [6,3,0])outline(0,offset,3,'241d32')
 outline(0,5,1,'65313a')
 outline(0,3,1,'ae512e')
 outline(0,0,1,'341d32')
 for(let j=0;j<mask.h;j++)for(let i=0;i<width;i++)if(mask.at(i,j)){
 let v=j/mask.h
 let c=v>.78?front[3]:v>.56?front[2]:v>.25?front[1]:front[0]
 if(!mask.at(i+1,j)||!mask.at(i,j+1))c=front[4]
 else if(!mask.at(i-1,j)||!mask.at(i,j-1))c='ffface'
 a.p(x+i,y+j,c)}
}
export function title(){
 let a=new Ink(247,112)
 const cream=['fffcdc','fff4be','ffe6a0','ffcd71','d3853a']
 word(a,"LAST YEAR'S",122,13,2,cream)
 word(a,'town',122,43,3,cream)
 for(let flip of [false,true]){
 let xx=flip?210:10
 a.stamp(xx,7,`........jjj
.......jyyjj
.....jjyjjJj
....jyjjJJj
....jjJJJj
...jJjjjj
...Jj...
...j..jjjj
.jjjjyyyyyj
jyjjjjjjjjj
jjJJJJJJjj
.jjjjjjj
..j
.J`,p,!flip)
 }
 a.stamp(111,96,'...........g. ..........ggg. ..gggggggGgggGgggggggg .........ggggg ..........ggg ...........g',p)
 a.rect(61,98,49,1,'ffbf51');a.rect(136,98,48,1,'ffbf51')
 return a
}
// Nell, viewed from a little below the roofline. Both hands hold a folded summons.
export function lookout(frame){
 const a=new Ink(74,84,p)
 let z=frame===1?1:0
 const ears=`.....KKK
....Kkkkk
...KkkKKk
...KkKKKk
..Kkkkkkk
..KWWWwck
..KWWWwck
.KWWWWwck
.KWWwwcck
.KWWwwck
.kWwwwck
.kwwwcck
.kwwccsk
.kwwccsk
.kwccsk
.kwccsk
.kccck
..kcck
..kcck
..kcck`
 a.stamp(48,3+z,ears)
 a.stamp(32,5+z,`kkk
kKKkk
kKKKKk
.kKKKKk
.kKKKKk
..kWWWwk
..kWWwpwk
...kWwppwk
...kWwpppwk
....kWwppwk
....kWwppwk
.....kWwwwwk
.....kWWwwwk
.....kWWwwcck
......kwwccck
......kgoggok
......kGggobk
......kGgobkk
.......kkkkkk`)
 a.stamp(35,64,`..KKKKKKKKKKKKKKK
.KLLLlLLLKKLLlldK
.KLLLLLLLK.LLLLdK
.KkkLLkkK..KkkkkK
.KbbbmmnK..KmbbbK
.KmmmmbbK..KmmmbDK
.KnnnnnbK..KnnnnmDK
.KnnnmmmnD.KnnnmmmnDK
.KkkkbbbbK.KkkkkkbbbK
.KKKKKKKKKKKKKKKKKKKK`)
 a.stamp(32,47+z,`.....KKKKKKKKKKK
....KUlUuuuUUUllK
...KUUUUUUUlllLLlK
..KUuUULLllllLLLlLK
..KUulLLllllllLLlLLK
.KUUllllllLllllLLllK
.KUllllllLgllllLLllK
.KlllllllhhllllLLLlK
KlllllllhhllllLLllLK
KllllllhhllllLLllllK
KllLllhhLlllLLLUuuUK
KLllLhhLllLLLLUulllK
KLLLhhLLlLLLllgllLLK
KLLhhLLLlllLlLgLLLLK
KnnmmnnnnnnnmmmbbbbK
KbgoggbbbbbbbogggobK
KoonmmnnnnnnnnnmmmnK
KLLllllLLLLLLLlllllK
KLLLlllLLLLLLLLllLLK
KLLLLLLLLLLKLLLLLLLK
KkkkLLLLLKK.KKLLLLKK
.KKKKKKKK....KKKKKK`)
 a.stamp(28,57+z,'.kkkkkk ..kWWWWwwk kWWWWWwwck kWWWwwwcck kwwwwwccck kwwccccssk .kcccsssk ..kkkssk .....kk')
 a.stamp(52,50+z,'........kkk .....kkkAAk ..kkkAAAAAk .kAAAAAhhAk kAAhAhAAhAk kAAhAAAAAkk kAAAAAhhAk. kAAhAhAAAk. kkAAAAAk.. .kkkkkk')
 a.stamp(49,56+z,'...kkkk ..kWWWwk .kWWwwck kkwwccck Ukccssk Llkkk LLLk')
 if(frame===2)a.stamp(3,37,`kkk.................kkk.
.bobkkk..........kkkgggkk
..boooobkk....kkggggggggkkkkkk
....boogggbkkkgggggoggggooooggkk
.....bbooggggggggoooobbooooooogkk
.......kboooooggoobbb..bbbbooooggk
......kbooobboooob.........bbboobk
....kbbbbb..bbbbb............bbbb`)
 else a.stamp(2,42+z,`.............kkkkkk...........kkkkk
........kkkggggggggoook..kkkgggggggkk
.....kkggggggggggooooggkggoooogggggook
..kkggggooooooooobbbooggggbooooooooobk
.kogggggoobbbbbbb...bbooogobbbboooobbk
kboggooooob..........bboobbk..bbbbbb
.kbooobb................bbb
...bbbooob
......bbbb`)
 a.stamp(32,40+z,'.kkkkkkkkkkkkkkkkkkk kgggggggggggggggggggok kGggggggggogggggoooook koooogggoggggggooooobk kboooggogggggoooobbkk .kbbooooooooobbbbbk ...kkbbbbbbbbkk')
 a.stamp(33,22+z,`.......kkkkkkkkkkkkk
.....kkWWWWWWWWWWWWwkk
....kWWWWWWWWWWWWWWWWwk
...kWWWWWWWWWWWWWWWWWwwk
..kWWWWWWWWWWWWWWWWWwwwk
.kWWWWWWWWWWWWWWWWWwwwwk
.kWWWWWWWWWWWWWWWWWwwwwk
kWWWWWWWWWWWWWWWWWWWwwwk
kWWWWWWWWWWWWWWWWWwwwwwk
kWWWWWWWWWWWWWWWWWwwwkkwk
kwWWWWWWWWWWWWWWwwwwwKKwk
kwWWWWWWWWWWWWwwwwwwwKKwwk
kwwwwWWWWWWWWwwwwwwwwKKwwwkk
kwwwwwwwwwwwwwwwwwwwwwwwwwwK
.kwwwwwwwwwwwwwwwwwwpppwwwck
.kcccwwwwwwwwwwwwwwwwwwwwck
kccccccwwwwwwwwwwwwwwwwwcck
kccscccccccwwwwwwwwwwccccck
...kkssccccccccccccccccckk
.....kkkssccccccccccccck
........kkkkkkkkkkkkkk`)
 return a
}
if(process.argv[1].endsWith('letterhead.mjs')){
 let a=cover(),b=new Ink(1024,576)
 a.put(title(),0,19);a.put(lookout(0),141,133)
 b.put(a,0,0,2);b.save(scratch+'/title.png')
}
