import {Ink} from './ink.mjs'
import {ink as p} from './tones.mjs'
// Each boot has different contact, swing, toe-off and tucked drawings.
// The back foot carries much less light. The hips follow 1 frame before the ears.
const plant=`
.KLLK
.KldKK
.KmmmbK
KbnmhhmK
KKKKKKKK`
const toe=`
..KKK
.KdLK
KhmkK
KmmnbK
.KknbK
..KKK`
const high=`
..KKKK
.KLLldK
KkLLdK
KmbKK
KhmK
.KK`
const long=`
.KKKK
KmdLLKK
KmnbdKKK
KbhmnnmmK
.KKKKKKKK`
const front=`
.KLLK
.KLdK
KbmmnK
KmhhmK
KKKKKK`
const bootForms=[long,plant,plant,toe,high,high,toe,plant]
export function legs(rear,v,f){
 const dim={...p,h:p.b,m:p.n,b:p.k,n:p.k,d:p.L,l:p.d}
 const east=[0,.74,1,.74,0][v]
 const south=[1,.64,0,-.64,-1][v]
 const reach=[6,2,-3,-7,-7,-4,0,5]
 const pull=[1,0,0,1,3,5,5,3]
 // Place each foot from a single cycle, four frames apart.
 const poses=[]
 for(let i of [0,1]){
 const k=(f+i*4)%8
 const x=24+Math.round(reach[k]*east+(i?4:-4)*Math.abs(south))
 const depth=reach[k]*south*.44
 const base=40+Math.round(depth)-pull[k]
 const off=(v===0||v===4?3:4)
 const shape=east===0?front:bootForms[k]
 poses.push({base,x,off,shape,k,i})
 }
 poses.sort((a,b)=>a.base-b.base)
 for(const {base,x,off,shape,k,i}of poses){
 const hip=23+(i?2:-2)
 const ty=34+[0,1,0,-2,0,1,0,-2][f]
 rear.line(hip-1,ty-2,x-2,base-4,p.K,4)
 rear.line(hip,ty-2,x-1,base-4,p.L,2)
 rear.stamp(x-off,base-(k===4||k===5?6:5),shape,i?p:dim)
 }
}
const launch=`
...............kkkkkk
.............kkWWWWWWkk
...kkkk.....kWWWWWWWWWwk
.kkppppkkkkkWWWWWWWWWWWwk
kKKwwwwwwwwwWWWWWWWWWWwwk
.kkkkkkkcccwwWWWWWWWWKKwkk
........kkccwwwwWWWWWKKwwk
..........kccwwwwWWWWppWwk
....kkkkk.kcccccwwwwWWWWk
..kkWwwkllUgggcccccccccK
..kwwclllUUlgggggggggKK
...kkllllLLllLgoobK
.KKddLLlLLKKlllLlluKKKKK
KmmmkKKKK...KKKlUwwWWwwck
KmbbK..........KKKwwwwwck
.KKK..............KKKKK`
const crouch=`
.......kk.........kkk
.....kkppk......kkppkk
....kKwwcckkkkkkcwpwKk
.....kcccwwWWWWwwcckk
...kkwwWWWWWWWWWWwwkk
..kwwWWWWWWWWWWWWWwwk
..kwwwWWWWWWWWWWWWWwk
.kcwwwWWKKWWWWWKKWWwk
.kccwwwwKKWWWWWKKWwwck
.kccwwwppwwkkwwwppwwck
..kkccwwwwwwwwwwwwcck
....kkccwwwwwwwwcckk
....KlggoogggoooggllK
...KUUlllogggggoLllLLK
...KLLLcKlllLLLKKccwLK
...KcwwwcKLLLLLKcwwwwK
....KKKKK..KKK..KKKKK`
const away=`
.......kk.........kkk
.....kkcck......kkcckk
....kKwwcckkkkkkcwwwKk
.....kcccwwWWWWwwcckk
...kkwwWWWWWWWWWWwwkk
..kwwWWWWWWWWWWWWWwwk
..kwwwWWWWWWWWWWWWWwk
.kcwwwWWWWWWWWWWWWwwk
.kccwwwwWWWWWWWWWWwwck
..kccwwwwwwwwwwwwwwck
...kkccwwwwwwwwwwcck
....kkcccccccccccckk
...KLllggggggggggllLK
..KLLLlLllKwwwKllLlLLK
.KmmmdLLLKWWWWwKLLddmK
.KbnbKKKKKwwwwcKKKKnmbK
..KKK.....KKKK.....KKK`
const tumbleA=`
....kkkkkkk
..kkWWWWWWWkk
.kWWWWWWWWWWwk
kWWWWWWWWWWWwk
kwwWWKKWWWKKWk
kwwwWKKWWWKKwk
kcwwppwwkkwppk
.kcwwwwwwwwwck
.kggccccccccgk
KlloogggoogoLLK
KcwwKlllLlKwwcK
.KKKLllLllLKKK
..KmnnK..KnnmK
..KKKK....KKK`
const tumbleB=`
....KKKKKKK
..KKllKWWWcKK
.KlllLKWWwcLlK
KlllLLLKKKLlllK
KllbgggggggbllK
KogggoooooggggK
KcccwwwwwwwwccK
KwwWWWWWWWWwwwK
KwwWWWKKWWWWWwK
.KwWWWWWWWWWwK
.KcwwWWWwwwwcK
..KKccccccckK
....KpwwpK
....KKKKKK`
const tumbleC=`
....KKKKKKK
..KKnnmKnmnKK
.KLKKKKLKKKKLK
KllLllLLLlLllLK
KlllldlggldlLLK
KgggggggggggggK
KooogoooggooooK
KccwwwwwwwwwccK
KwwwWWWWWWWwwcK
KwwWWWWWWWWWwwK
.KwWWWWWWWWWwK
.KccwwWWwwwccK
..KKcccccccKK
....KKKKKKK`
const tumbleD=`
......kkkkk
....kkWWWWWkk
...kWWWWWWWWWk
..kWWWWWWWWWWwk
..kwwWWWWWWWWwk
..kccwwwwwwwwck
..KggccccccccgK
.KuuuggggggggUlK
.KllllLLWWWKlllK
KmbKllKWWWWwKlmK
KbbKKKKcwwwcKKbK
KKK....KKKKK..KK`
export function tumble(layers,dir,f,spin,scarf){
 const [rear,silk,jacket,head]=layers
 const vertical=dir===0||dir===4
 const back=dir===4
 if(f===1||f===6){
 if(vertical){
 head.stamp(12,f===1?21:24,back?away:crouch)
 silk.stamp(4,29,scarf[2])
 }else{
 head.stamp(11,f===1?21:24,launch)
 silk.stamp(6,29,scarf[2])
 rear.stamp(3,30,'.ggggggggg ggggoooooo bb...bbbb')
 }
 }else if(vertical){
 const i=back?5-f:f-2
 const pose=[tumbleA,tumbleB,tumbleC,tumbleD][i]
 jacket.stamp(16,[20,17,17,21][f-2],pose)
 silk.stamp(8,26,scarf[f%3])
 if(back)rear.stamp(17,[0,0,30,29,28,30][f],'..ggggggggg ..go..g.oo.. ..o...o')
 else rear.stamp(19,[0,0,18,15,15,19][f],'.g......g .g.g..g.g .googgogg gooooggggg')
 }else{
 const i=f-2
 silk.stamp(4,[26,24,24,26][i],scarf[[1,2,0,1][i]])
 jacket.stamp(16,[21,18,17,21][i],spin[i])
 rear.stamp(3,29,'.GGGGGGgggggg Gggggooo.... ..go.')
 }
}

