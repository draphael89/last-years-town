import {Ink} from './ink.mjs'

// Nell's four cancellation dies. The silhouette matters more than the tint.
const dies={
 band:`
...aaaaaa..
..aWWWWWWa.
.WWoooooWWa
aWo.....oWo
WW.......WW
WW.aaaaa.WW
aWW.....WWa
.oWWWWWWWo.
..ooooooo..`,
 dough:`
..aa...aa..
.aWWaaaWWa.
WWWWWWWWWWW
aWoWWWWWoWa
.W.oWooW.W.
.WWWWWWWWW.
.WWoooWWWW.
.aWWWWWWWa.
..ooooooo..`,
 ink:`
.....W.....
....aWa....
...aWWWa...
..aWWWWWa..
.aWWoWWWWa.
.WW..WWWWW.
.aW..WWWWa.
..aWWWWWa..
...ooooo...
.....W.....`,
 feather:`
........aWa
......aWWWa
....aWWWWWo
...aW.WWWo.
..aWW.WWoo.
..WWWWW..a.
.WWW..WWo..
.aWWWWoo...
..W.ao.....
.Wo........
Wo.........`
}
const stamp={a:'b7ffdf',W:'fffbd4',o:'116675'}
function ticket(die){
 const a=new Ink(24,24)
 const paper=new Ink(21,21,stamp)
 for(let y=0;y<21;y++)for(let x=0;x<21;x++){
 const d=Math.min(x,y,20-x,20-y)
 if(d===0&&(x%4===2||y%4===2))continue
 paper.p(x,y,d<2?x+y>20?'efc882':'fffae3':d===2?'4bbeb4':d===3?'143747':x+y<17?'127f8a':x+y<26?'105569':'153d52')
 }
 paper.stamp(5,5,dies[die])
 for(let j=0;j<21;j++)for(let i=0;i<21;i++){
 const x=i+1+Math.floor((j+1)/10),y=j+2-Math.floor((i+1)/10)
 if(paper.at(i,j))a.rect(x-1,y-1,3,4,'241a31')
 }
 for(let j=0;j<21;j++)for(let i=0;i<21;i++)if(paper.at(i,j))a.p(i+1+Math.floor((j+1)/10),j+2-Math.floor((i+1)/10),paper.at(i,j))
 return a
}
const wings=[
`.ssss...........
.sWWWas.........
..sWWWWas.......
..sWWWWWWas.....
...aWWWWWWaas...
..saawaWWWWWWs..
...sWWaaWWWWWas.
....saWWaaaWWWss
......saaWWaWWsa
.....saWsaaaWWsa
.......saaWWaasa
.........saaaaas
...........ssss.`,
`................
................
sssssss.........
saWWWWWaaass....
.sWWWWWWWWWas...
..saWWWWWWWWaas.
...saaaaaaaWWWss
.saaWWWWaaWWWWsa
...saaaaaaaaWWsa
.....saWWWWaawsa
......saaaaaassa
.........ssss...
................`,
`................
................
................
................
..........ssss..
.....ssaaaWWaas.
..ssaWWWWWWWWWas
saWWWWWWWWWWWWas
.sWWWWaawwaaWWas
..saaaaaWWaaaaas
.sWWWWaaaaaassa.
..saaaWWaass....
.....ssss.......`]
const flaps={s:'105065',W:'fffdce',a:'85fdd4',w:'34e7c7'}
const letter=[
`..kkkkkkkkkkk..
.kwwwwwwwwwwwk.
.kaowwwwwwwowk.
k.wwaooWoowww.k
.kaaaaaWaaaaak.
.kwwowwwwwowwk.
.kwoaaaaaaaowk.
..kkkkkkkkkkk..`,
`...k...........
..kwkk.........
..kwwakk.......
.k.wwwwakk.....
.ko.wwwwwakk...
..kowwwwwwwakk.
..kaowwwwwwwk..
.kwwaowwwwkk...
.kwaawookk.....
.kwaakkk.......
..kkk..........`
]
function ribbon(dir,stage){
 const a=new Ink(74,74)
 const angle=dir*Math.PI/4
 const c=Math.cos(angle),s=Math.sin(angle)
 // The curve starts behind the heel, sweeps under it, then hooks past the nose.
 const positions=[[0,.59,.86],[0,.91,1],[.07,1,.94],[.24,1,.62],[.56,.99,.35]]
 const [lo,hi,thick]=positions[stage]
 const plot=(x,y,col)=>a.p(37+x*c-y*s,37+x*s+y*c,col)
 for(let i=Math.round(lo*220);i<=hi*220;i++){
 const u=i/220,t=1-u
 const x=-33*t*t*t+3*(-6)*t*t*u+3*27*t*u*u+11*u*u*u
 const y=5*t*t*t+3*17*t*t*u+3*4*t*u*u-10*u*u*u
 const d=(.5+5*Math.sin(Math.PI*((u-lo)/(hi-lo)))**.8*(u+.22))*thick
 for(let j=0;j<d;j+=.36){
 const q=j/d
 plot(x+j*(.1+u),y+j*(1.35-u),q<.28?'fffecc':q<.66?'a5ffe3':q<.86?'3debc6':'18868e')
 }
 if(u>.11&&u<.49&&stage<3)plot(x-3,y-2,'fcdda5')
 if(u>.42&&u<.65&&stage<3)plot(x-4,y-3,'fff6c5')
 if(u>.28&&u<.8&&stage<3)plot(x+3,y+6,'49dfc9')
 }
 return a
}
export function signets(add){
 for(const key in dies)add('mail-'+key,ticket(key))
 for(let j=0;j<3;j++){
 const wing=new Ink(16,13,flaps)
 wing.stamp(0,0,wings[j])
 add('flap'+j,wing)
 }
 for(let dir=0;dir<8;dir++)for(let i=0;i<5;i++)add('harvest'+dir+'-'+i,ribbon(dir,i))
 for(let i=0;i<2;i++){
 const envelope=new Ink(15,12,{...stamp,w:'fff1b7',k:'251a31'})
 envelope.stamp(0,i?0:2,letter[i])
 add('envelope'+i,envelope)
 }
}

