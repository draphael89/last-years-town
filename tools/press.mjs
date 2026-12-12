import { Ink } from './ink.mjs'
import {ink as P} from './tones.mjs'
const metal=[
`....KKKKK
..KKGggggKK...KKK
.KhhAAAAggoKKKgggK
KhhbggggobbbbboooK
KmmbooooobKdKKbbkK
KwwKKKKKKKK...KKK
KcwK.KmkK
.KK..KKK`,
`............KK
...........KgGK
..........KoggK
......KKKKdgobK
.....KGggKdobK
....KGhgggdKK
...KhAgookK
..KmmgobKK
.KwwbbKK
.KcwKK
..KK`,
`.KKKKK
.KgAgK
.KogbK
..KdK
..KdK
.KGghK
KggggoK
KooobbK
KmmnnbK
KcwwkKK
.KKK`,
`..KKK
.KwwhKK
..KcgggKK
...KbgAAhK
....KboggK
.....KKobdK
.......KKkdK
.........KdgKK
..........KoogK
...........KobK
............KK`,
`..KKK
.KcwwK
KhhggoK
KggggoK
KoooooK
.KdddK
..KdK
.KgggK
.KgAgK
.KbmbK
..KKK`
]
export const types=['Nailer','Carbon Copy','Cider Press','Tin Roof','Seal Press','Widow’s Shuttle','Wasps’ Nest']
export function press(type,view){
 let a=new Ink(48,48,P),v=view>4?8-view:view
 const tone=[P,{...P,g:P.u,o:P.U,G:P.T,h:P.u,b:P.l,m:P.z,A:P.T},{...P,g:P.j,G:P.y,o:P.J,b:P.z,A:P.y,h:P.g},{...P,g:P.c,G:P.W,o:P.s,h:P.t,b:P.d,A:P.W},{...P,g:P.i,G:P.w,o:P.V,b:P.P,h:P.a},{...P,g:P.p,G:P.W,o:P.r,b:P.B,h:P.c,m:P.r},{...P,g:P.g,G:P.G,o:P.m,b:P.k,h:P.h,m:P.n}][type]
 const x=[21,26,28,25,26][v],y=[30,28,26,18,12][v]
 a.stamp(x,y,metal[[4,3,0,1,2][v]],tone)
 if(type===1)a.stamp(x+[5,5,5,7,5][v],y+[4,5,-2,3,4][v],'.TT TYU .Ul'.replace('Y','u'),tone)
 if(type===2)a.stamp(x+[0,4,4,5,0][v],y+[0,1,-2,1,4][v],'....jj ..kJ. .kgggk kgGggok kgggook .kooobk ..kkk',tone)
 if(type===3)a.stamp(x+[4,5,8,5,4][v],y+[2,3,0,4,2][v],'.KKKKK KWcWccK KsdsdsK KdddddK .KKKKK',tone)
 if(type===4)a.stamp(x+[1,5,4,4,0][v],y+[3,4,-2,4,5][v],'.ggg. gGogg .obo. .okk.',P)
 if(type===5)a.stamp(x+[2,3,6,4,2][v],y+[5,4,-1,4,1][v],'.KKGGK KGgggK .KrrK .KpprK KrrrpK KggggK .KKKK',tone)
 if(type===6)a.stamp(x+[1,3,7,3,1][v],y+[3,4,-1,3,0][v],'..KKKK. .KgGggK KgKKKKgK KgKggKgK KggKKggK .KoggoK ..KKKK',tone)
 return view>4?a.flip():a
}
