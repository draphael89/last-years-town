import {Ink,scratch} from './ink.mjs'
import {ink as P} from './tones.mjs'
// 48 by 48, ground centred at 24,40. Imagine a line through her nose for the aim axis.
const cheek=[
`....kkkkkk
..kkWWWWWWkk
.kWWWWWWWWWwk
.kWWWWWWWWwwk
kWWWWWWWWwwwck
kWWKKWWWWKKwck
kWWKKWWWWKKwck
kWwKKWWWWKKwck
kwppwWkkWwppck
.kkwwWWWWwwck
..kccwwwwcck
....kkkkkk`,
`.....kkkkkk
...kkWWWWWWkk
..kWWWWWWWWWwk
.kWWWWWWWWWWwk
.kWWWWWWWWWwwck
kWWWWKKWWWwKKck
kwwWWKKWWWwKKck
kwcwwKKWWWwKKck
.kcwwppWWkkWwck
kccwwwWWWWWWck
.kkcccwwwwwck
...kkkccckkk`,
`....kkkkkk
..kkWWWWWWkk
.kWWWWWWWWWwk
kWWWWWWWWWWWwk
kWWWWWWWwWWwwk
kWWWWWWWWKKwwk
kwWWWWWWWKKwwkk
kcwwwwWWWKKWWWK
.kccwwwWWppWWwk
kcccwwwwWWWWck
.kkccccwwccck
...kkkkkkkkk`,
`....kkkkkkk
..kkWWWWWWWkk
.kWWWWWWWWWWwk
kWWWWWWWWWWWwk
kWWWWWWWWWWWwck
kWWWWWWWWWWwwck
kwWWWWWWWWwKKck
kwwwWWWWwwwKKck
.kcwwwwwwwwwwk
kccccwwwwwcck
.kkccccccckk
...kkkkkkk`,
`....kkkkkk
..kkWWWWWWkk
.kWWWWWWWWWWk
.kWWWWWWWWWwk
kWWWWWWWWWWwwk
kWWWWWWWWWWwwk
kwWWWWWWWWWwck
kwwwwWWWWwwwck
.kcwwwwwwwwck
kcccccwwccccck
.kkcccccccckk
...kkkkkkkk`]
const upright=`..kk
.kKKk
.kKKk
kWppk
kWppk
kWppk
kWprk
kWprk
kWwwk
.kwwk
.kwwk`
const skew=`kk
kKKk
kKKKk
.kWppk
.kWppk
..kWppk
..kWprk
...kWpwk
...kWWWk
....kwwk`
const swept=`kkk
kKKKk
.kKWWkk
..kWpppkk
...kkWprrkk
.....kkWwwk
.......kkwwk`
const backEar=`..kk
.kKKk
.kKKk
kWWwk
kWWwk
kWWwk
kWWwk
kWWwk
kwwwk
kwwwk
.kwwk
.kwwk
.kwwk
.kwwk`
const coat=[
`...KKKKKKKKKK
..KggggggggggK
..KoooggggoooK
.KUUlloggoUllK
KUlullGollUlLK
KllLllglllLllK
KWcLlLLLllLwcK
.KKLGgggggLKK
..KLlLLKLLLK
...KKKK.KKK`,
`...KKKKKKKKK
..KgggggggggK
.KoooogggggooK
.KUUlLooggolLK
KUUlllLlogllLK
KllLillllglLk
.KwcLLlllglLK
.KKKgggggogbK
..KLllllKLLK
...KKKKK.KK`.replace('i','l'),
`..KKKKKKKKK
.KgggggggggK
.KoogggooooK
.KlllUUllogK
KlllUUlLLlgK
KllLlllLllK
.KLlwccLllK
.KbgKKgggoK
.KLLlllLLLK
..KKKKKKKK`,
`...KKKKKKKK
..KggggggggK
.KoggggooooK
.KlooogUUlLK
KggglUUUlLLK
KlllLllLlLLK
KlwwcLwcLllK
KcWWWcKKgggK
.KccckllllLK
..KKKKKKKKK`,
`...KKKKKKKK
..KggggggggK
.KoggggggoooK
.KlloooooUllK
KUlUUUlllLllLK
KllUllllLLLllK
KwcLlwwccLLwcK
.KKLcWWWwkLKK
..KLkccckLLK
...KKKKKKKK`]
const boot=`.KddK
.KddKK
KkmmbbK
KKKKKKK`
const scarf=[
`.........bb
....bbbooogg
..booggggggob
.bgggooobbb
bogobb
bb`,
`....bbbb
.bbbggggbbbog
bgggoooggggoo
bobb...boobb
b`,
`bbbbb......bb
bogggbb...bog
.bbooggbbgggo
...bbbooooob
......bbbb`]
const spin=[
`.....kkkkkkkk
...kkWWWWWWwwkk
..kWWWwwwwwwwcck
.kWWcwwwkkkwWWck
.kWWwwkkWWwkwWwck
kwwwwkWppwwkWWwwk
kccckWppwwkWWWwck
kcwkWppwwkWWWKwwk
kcwkKKwwkWWWWKwwk
kccckKKkwWWWWppck
.koggkkwwwWwwwck
.kUuogggwwccckk
..klloooggggk
..KLlgggobbK
...KKKKKKKK`,
`.....kkkkkkk
...kkUlllglLkk
..kggoooooogggk
.kcwwwwwwccooogk
.kwwwwwwwwwccogk
kwwwwwwwWWWWwcogk
kcwwwwwwwwWWWWcok
kccwppppwwWWWWwok
kwwwwppppwWWWWwwk
kwwwkkwwwwwwWWwwk
.kwwkkkkwwwWWWwk
.kcwwwwwwwWWwwck
..kccwwwWWwwcck
....kkccwwcckk
......kkkkkk`,
`.....KKKKKKK
...KKbmbLbmmbK
..KUlKKLLLKKLlK
.KUllLgggggLlLK
kcllllglllllllLK
kwwklloggggggoook
kWwwkloggoooooogk
kWwwwkggwwwccoogk
kWWwwwkwWWWWwccok
kcwwWWWWWWWWwwwck
kccwwwWWWWWWwwwck
.kcwwwwWWWWWWWwk
..kccwwwwWWWWwk
...kkcccwwwwkk
.....kkkkkkk`,
`.....KKKKKK
...KKlllooLKK
..KlllblggoobK
.KllbKKggogWWck
KllKKLlogcWWWwwk
KlllLLlogWWWWwwk
KwwLllogWWWwwwwck
kWWklggcWKKwppwwk
kcckgocWWKKwppwwk
.kkggoWWwwWwwwwwk
.kggcWWWWWWWWwck
..kkwwWWWwwwcck
...kccwwwcckkk
.....kkkkkk`
]
export const clocks={idle:[260,110,150,90,70,240,200,380],run:[60,50,50,60,60,50,50,60],roll:[33,50,50,50,50,50,50,67],hurt:[50,100,120]}
export function layers(view=0,clip='idle',f=0,legs=view){
 const rear=new Ink(48,48,P),jacket=new Ink(48,48,P),head=new Ink(48,48,P),silk=new Ink(48,48,P)
 const v=view>4?8-view:view
 const run=clip==='run',roll=clip==='roll',hurt=clip==='hurt',idle=clip==='idle'
 const flip=view>4
 const finish=a=>flip?a.map(s=>s.flip()):a
 if(roll && f>0 && f<6) {
 const i=f-1
 silk.stamp(4,[26,25,24,25,26][i],scarf[[1,2,0,0,1][i]])
 jacket.stamp(16,[21,19,18,19,22][i],spin[[0,1,2,3,0][i]])
 if(i<4)rear.stamp(2,29,'.GGGGGGgggggg Gggggooo.... ..go.')
 return finish([rear,silk,jacket,head])
 }
 const dip=run?[0,1,0,-2,0,1,0,-2][f]:idle?[0,1,1,1,0,0,0,0][f]:hurt?[1,2,0][f]:f===7?0:3
 const lag=run?[0,1,1,-1,0,1,1,-1][f]:idle?[0,0,1,1,1,0,0,0][f]:hurt?[0,1,1][f]:f===7?1:4
 const bx=24+(run&&legs>0&&legs!==4?(legs>4?-1:1)*(flip?-1:1):hurt?-2:0),by=40+dip
 const hx=bx+[0,1,1,0,0][v]+(hurt&&f===0?-2:0),hy=19+lag
 const ear=[[-8,1,1,-1],[-10,0,1,-1],[-11,1,-2,-1],[-7,0,0,-2],[-6,1,1,-1]][v]
 const flat=roll||hurt||run&&[0,1,4,5].includes(f)
 const far=v>=3?backEar:run&&v>0?skew:upright
 head.stamp(hx+ear[2]-(run&&v>0&&v<3?3:0),hy-9+ear[3]+(flat?2:run&&v>0?2:0),far)
 if(flat){head.stamp(hx-14,hy-5,swept);head.stamp(hx-9,hy-3,'Ggg .bo')}
 else{
 let x=ear[0],y=ear[1]
 if(idle&&f===6&&v<3){head.stamp(hx-13,hy-6,swept);head.stamp(hx-9,hy-4,'Ggg .bo')}
 else{head.stamp(hx+x,hy-9+y,v>=3?backEar:skew)
 if(v<3)head.stamp(hx+x+2,hy-5+y,'.ggg Ggbo .bb.')}}
 const face=cheek[v].split(/\s+/)
 if(v<=2&&(idle&&f===4||hurt||roll)){
 for(const i of [5,6])face[i]=face[i].replaceAll('KK','WW')
 }
 head.stamp(hx-7,hy,face)
 const trail=run?[1,2,2,1,0,0,1,1][f]:idle?[0,0,0,1,1,1,0,0][f]:2
 silk.stamp(bx-(run?17:16),28+(v>=3?1:0)+(run?[0,1,2,0,0,1,1,0][f]:lag),scarf[trail])
 let bottom=40
 if(run){
 const side=legs!==0&&legs!==4
 const dir=((legs>4)!==flip)?-1:1
 const a=[5,0,-4,-6,-5,-3,0,4],z=[0,0,0,3,3,5,5,3]
 for(const i of [0,1]){
 const phase=(f+i*4)%8
 const shift=side?a[phase]*dir*(legs===2||legs===6?1:.7):(i?4:-4)
 const sy=bottom-4-z[phase]-(i===0&&side?1:0)
 rear.stamp(21+Math.round(shift),sy,boot,i?P:{...P,m:P.k,b:P.k},dir<0)
 }
 }else{
 rear.stamp(17,bottom-4,boot)
 rear.stamp(25,bottom-4-(v>0&&v<4?1:0),boot,P,v===0)}
 jacket.stamp(bx-[7,7,6,6,7][v],by-12,coat[v])
 if(v===2)rear.stamp(bx-10,by-8,'.kkk kWWwk kWWck .kck')
 // tuck the scarf knot under the chin, expose it on the way out
 if(v>=3){jacket.stamp(bx-8,by-11,'boggboog bgggoog .boobo')}
 return finish([rear,silk,jacket,head])
}
export function nell(view,clip,f,legs){const dst=new Ink(48,48);layers(view,clip,f,legs).forEach(l=>dst.put(l,0,0));return dst}
export function check(name,sprites){
 const dst=new Ink(sprites.length*42*4,166+40*4)
 const grey=c=>{const a=Math.round((c&255)*.25+(c>>8&255)*.6+(c>>16&255)*.15);return a*65793+0xff000000}
 const floors=['82984d','2f4852','d5ac68','b6b5aa','bcbbba']
 dst.rect(0,0,dst.w,dst.h,'66794b')
 for(let j=0;j<5;j++)dst.rect(0,166+j*40,dst.w,40,floors[j])
 sprites.forEach((s,i)=>{
 const a=s.crop(3,3,42,40)
 dst.put(a,i*42*4,0,4)
 for(let j=0;j<5;j++){for(let k=0;k<4;k++)dst.put(a,(sprites.length*k+i)*42,166+j*40,1,j===3?grey:j===4?()=>0xff201713:null)}
 })
 dst.save(scratch+'/'+name+'.png')
}
if(process.argv[1].endsWith('nell.mjs'))check('nell',Array.from({length:8},(_,i)=>nell(i)))

if(process.argv[1].endsWith('nell.mjs'))for(const clip of Object.keys(clocks))check(clip,clocks[clip].map((_,i)=>nell(2,clip,i)))
import {press} from './press.mjs'
if(process.argv[1].endsWith('nell.mjs'))check('equipped',Array.from({length:8},(_,i)=>{
 const a=nell(i);const b=press(0,i);if(i>=3&&i<=5){b.put(a,0,0);return b};a.put(b,0,0);return a
}))
