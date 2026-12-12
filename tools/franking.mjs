import {Ink} from './ink.mjs'
// A second pass of the plate adds the chipped white lip to the letters.
// Each letter is a separate piece of type, following the same slanted baseline.
const wax={k:'321a30',c:'774035',b:'bb5d30',o:'ed8626',g:'ffc044',a:'ffe784',w:'fffbcd',t:'5bdcba',s:'38877c'}
const type=[
 'aaaaa. aa..aa aa..aa aaaaa. aa.... aa.... aa....',
 '.aaaa. aa..aa aa..aa aaaaaa aa..aa aa..aa aa..aa',
 'aaaa ..aa. ..aa. ..aa. ..aa. ..aa. aaaa',
 'aaaaa. aa..aa aa..aa aa..aa aa..aa aa..aa aaaaa.'
]
const seal=()=>{
 const a=new Ink(86,54,wax)
 const emblem=new Ink(86,50,wax)
 for(let x=-41;x<=41;x++){
 for(let j=-1;j<2;j++){
 const k=Math.max(0,Math.abs(x)-29),s=Math.round(Math.sin(x*.34)*1.2)
 if(k!==0&&Math.abs(x)<41-Math.abs(j)*3){
 emblem.p(42+x,24+s+j*4+1,'ac4c2e')
 emblem.p(42+x,24+s+j*4,wax.g)
 }
 }
 }
 for(const [r,h,c]of [[31,22,'k'],[30,21,'o'],[30,20,'a'],[29,19,'k'],[27,17,'g'],[26,16,'c'],[25,15,'k']]){
 emblem.oval(42,24,r,h,wax[c])
 }
 for(let j=0;j<36;j++){
 const phi=Math.PI*j/18,d=Math.cos(phi),s=Math.sin(phi)
 if(Math.abs(d)<.26)continue
 emblem.p(42+28*d,24+18*s,wax.b)
 if(Math.abs(s)>.5)emblem.p(42+23*d,24+13*s,wax.o)
 }
 const d1='..a.. .awg. awttg asttg .ssg.'
 emblem.stamp(40,10,d1)
 emblem.stamp(40,32,'..g.. .gag. gwawg .gag. ..g..')
 for(let z of [-1,1]){
 emblem.line(42+z*5,13,42+z*11,13,wax.g)
 emblem.line(42+z*5,34,42+z*11,34,wax.g)
 }
 emblem.rect(17,17,51,15,wax.b)
 emblem.rect(16,17,53,14,wax.g)
 emblem.rect(18,18,49,12,wax.k)
 for(const x of [20,62])emblem.stamp(x,22,'.g. gwg .g.')
 for(const [i,row]of type.entries()){
 const x=[27,35,43,50][i]
 const map=i===2?'aaaa .aa. .aa. .aa. .aa. .aa. aaaa':row
 emblem.stamp(x,22,map,{a:wax.b})
 emblem.stamp(x,21,map)
 }
 for(let x=0;x<86;x++)for(let y=0;y<50;y++){
 const val=emblem.at(x,y)
 if(!val)continue
 const ty=y+2+Math.round((42-x)/6)
 if(val!==emblem.at(x,y+1))a.p(x,ty+1,wax.k)
 if(a.rand()>.021||Math.abs(y-24)<4)a.p(x,ty,val)
 }
 return a
}
const letters=[
 `....aaa....
...agwga...
..agwwwga..
.kwwwwwwwk.
kwwwwwwwwwk
kawoowoowak
kaaogoogwak
kgwooogwagk
kgwwwwwwwgk
.kkkkkkkkk.`,
 `...........
.kkkkkkkkk.
kwwwwwwwwwk
kgwwwwwwwgk
kaggwwwggak
kawwgagwwak
kawooboowak
kgwwwwwwwgk
.kkgggggkk.
...kkkkk...`,
 `...........
...........
..kkkkkkk..
.kwaaaagggk
kwaggbbgook
kaaaawwggok
.kgggggokk.
..kkkkkk...`,
 `...........
...........
...........
..kkkkkkk..
.kwaaaaaagk
.kooooggok.
..kkkkkkk..`,
 `...........
...........
..kkkkkk...
.kggggoook.
kwaaaaagobk
kwwwawwwaok
.kggggoogk.
..kkkkkkk..`,
 `...........
..kkkkkkkk.
.kwwwwwwwwk
.kawwwwawak
kawwwawwak.
kgwwwwwwgk.
kowagwaagk.
.kkkkkkkk..`
]
export function franking(add){
 add('paid',seal())
 for(const [i,m]of letters.entries()){
 const a=new Ink(12,12,wax);a.stamp(0,1,m)
 add('postmark'+i,a)
 }
}
