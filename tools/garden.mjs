import {Ink, mix, rgba, brighten} from './ink.mjs'
export const spring=[
 ['133341','174d47','207459','3c9651','74b840','bddf50','ffe583'],
 ['16283e','174149','215e54','248060','42a967','82cb59','d0ec6e'],
 ['1d3040','244649','356252','598a44','82ae3d','d3dc43','fff099'],
 ['423246','733945','b24d30','e47532','fcad34','ffcf50','fff2a0']]
export const fall=[
 ['29273c','563339','913e32','bd5227','e87a22','ffa937','ffde77'],
 ['262439','463747','695542','997732','c9a638','f3ce58','fff6a4'],
 ['2b293d','573248','913740','b54635','da5f25','ff9636','ffdf81'],
 ['162d3b','234843','35644b','5e854a','8e9b50','c6c457','ffe086']]
export const deep=[
 ['19192e','232741','2e3c57','265965','23817b','4abe9c','a0f8ba'],
 ['221930','282340','453053','683e6d','a45f89','d78b9b','ffd7a8'],
 ['161930','202141','273253','295678','457793','6cc2c6','ace4e6'],
 ['2a243c','553546','814a50','a96d51','e19d48','ffd974','fff7b8']]
const leafTips=[
 '..1...22. .21112221 11122111. .111111.. ..11.1...',
 '...1..11 ..112111 122211.. 1111....',
 '..22... .211.12 1111211 11.111. .1..1..',
 '..11...1. .211112.. .11122111 11.1111.. .....1...'
]
const clusters=[
 [[-2,2,9,5],[5,0,5,4],[-5,-1,5,4],[1,-4,5,3]],
 [[0,1,8,6],[-6,1,4,4],[6,-3,4,3],[-3,-4,5,3]],
 [[-5,0,6,5],[6,2,6,4],[2,-2,7,5],[0,-5,5,3]]]
export function leaves(a,x,y,pal,s=2,f=0){
 const shape=clusters[f%3],bottom=Math.max(s-2,0)
 for(const [dx,dy,w,h] of shape)a.oval(x+dx,y+dy+2,w,h,pal[bottom])
 for(const [dx,dy,w,h] of shape)a.oval(x+dx,y+dy,w,h,pal[s-1])
 for(let i=0;i<shape.length;i++){
 const [dx,dy,w,h]=shape[i],c=i===0?s-1:s
 a.oval(x+dx-1,y+dy-1,w-1,h-1,pal[c])
 a.stamp(x+dx-4,y+dy-h-1,a.pick(leafTips),{1:pal[c],2:pal[Math.min(6,c+1)]})
 }
 for(let i=0;i<5;i++){
 let xx=a.n(-8,6), yy=a.n(-5,3)
 a.stamp(x+xx-3,y+yy,a.pick(leafTips),{1:pal[s],2:pal[s+(i%3===0?1:0)]})
 }
 for(let i=0;i<4;i++){
 let dx=a.n(-10,8),dy=a.n(3,7)
 a.stamp(x+dx,y+dy,a.pick(['11. .21 ..1','.12 11.','..1 11. .1.']),{1:pal[s-1],2:pal[s]})}
}
export function canopy(a,x,y,sz,pal,level=0,fruit=false){
 // Each crown has one large shadow mass and several plates of foliage catching the sun.
 let chunks=[]
 for(let i=0;i<sz;i++){let z=i*2.39996,r=Math.sqrt(i)*6.6;chunks.push([Math.round(x+Math.cos(z)*r),Math.round(y+Math.sin(z)*r*.78)])}
 chunks.sort((p,q)=>q[1]-p[1]||q[0]-p[0])
 let max=Math.sqrt(sz)*6.6
 for(const [xx,yy]of chunks)a.oval(xx,yy+3,11,8,pal[0])
 for(const [i,[xx,yy]]of chunks.entries()){
 const s=Math.min(5,Math.max(1,level+Math.round(3+(y-yy)*1.95/max+(x-xx)*.91/max+a.rand()*.81)))
 leaves(a,xx,yy,pal,s,i%3)
 if(fruit&&s>=2&&i%3===0){
 a.stamp(xx+a.n(-6,3),yy+4,'..bjj .brgk rhrrb rrrbb .bbk',{b:'862f36',j:pal[5],r:'eb4023',h:'ffbc49',k:pal[0],g:'ff7929'})}}
}
export function tree(a,x,y,w,pal,level=0,fruit=false){
 const trunk=['281f30','472737','683a35','875139','b17844','d7944b']
 const h=26+w
 a.oval(x+6,y+2,w+6,6,pal[1])
 const paths=[[-2,-h,-5,-22,-5,-12,-8,-3,-17,1],
 [4,-h,3,-25,5,-12,8,-4,19,1],
 [3,-h,-1,-28,-4,-14,-3,-2,-6,6],
 [-3,-h,2,-27,3,-12,4,-4,7,4]]
 for(let i=0;i<4;i++){
 let pts=paths[i].map((n,k)=>n+(k%2?y:x));a.stroke(pts,trunk[0],4)
 a.stroke(pts.map((n,k)=>n+(k%2?-1:0)),trunk[i%2===0?3:1],3)}
 a.stroke([x-2,y-18,x-11,y-22,x-18,y-34],trunk[1],4)
 a.stroke([x+2,y-22,x+10,y-25,x+16,y-30],trunk[1],4)
 a.stroke([x-6,y-19,x-6,y-11,x-10,y-3,x-16,y],trunk[4],2)
 a.stroke([x-1,y-22,x-2,y-14,x,y-9,x-1,y-3],trunk[3],2)
 a.stroke([x+3,y-11,x+6,y-6,x+8,y-3],trunk[2],2)
 a.stamp(x-7,y-17,'...bb. ..bhbb .bhbdb bhbdbb .bhbb. ..bb..',{d:trunk[0],b:trunk[2],h:trunk[4]})
 canopy(a,x,y-h+7,Math.round(w*w/46),pal,level,fruit)
}
export function tuft(a,x,y,p,hue=0){
 a.stamp(x,y,a.pick(['..1.2.. .212..2 111101. .000...','....1 .2.21 0111. .00..','.2..1.. 12.1.1. .1101.. ..00...','..2. ..1. .11. .0..']),{0:p[hue],1:p[hue+1],2:p[hue+2]},a.rand()>.5)}
export function flower(a,x,y,p,petal){
 a.stamp(x,y,'.ff.. fghf. .hf.. ..j.j j.jJ. .jj..',{f:petal,h:'fac361',g:'fff4b4',j:p[3],J:p[1]})}
export function moss(a,x,y,n,pal){
 let h=1
 for(let t=0;t<n;t++){
 h=Math.min(7,Math.max(1,h+a.n(-2,2)))
 a.rect(x+t,y,1,h+1,pal[0]);a.rect(x+t,y,1,h,pal[2]);a.rect(x+t,y-1,1,a.n(1,3),pal[4])
 if(a.rand()<.26)a.stamp(x+t,y-3,'..l .ll ldm',{l:pal[5],d:pal[3],m:pal[2]})
 }
}
export function stain(a,x,y,rx,ry,tint,alpha=.3){
 for(let j=-ry;j<=ry;j++){const q=Math.round(Math.sqrt(1-j*j/((ry+.2)**2))*rx)
 for(let i=-q;i<=q;i++)a.p(x+i,y+j,mix(a.at(x+i,y+j),tint,alpha))}
}
export function grass(a,phase){
 let p=[['265953','437749','619748','79ac48','8fbc50','acca55','cbd85e','ecdf78'],['6b483a','855436','966237','ab783b','c39042','d8a44e','edbb50','ffdc74'],['1a2239','222d46','20374c','244455','2f545a','376865','4a826f','78aa78']][phase]
 a.rect(0,0,a.w,a.h,p[3])
 for(let i=0;i<620;i++){
 let x=a.n(0,a.w),y=a.n(0,a.h),d=a.n(2,4)
 for(let j=0;j<6;j++){
 let xx=x+a.n(-15,15),yy=y+a.n(-7,7)
 a.oval(xx,yy,a.n(3,15),a.n(1,6),p[d]);a.stamp(xx-4,yy-3,a.pick(leafTips),{1:p[d],2:p[d]})}}
 for(let i=0;i<4400;i++){
 let x=a.n(0,a.w),y=a.n(0,a.h),d=a.n(2,5)
 if(i%5===0)tuft(a,x,y,p,d-1)
 else a.stamp(x,y,a.pick(['.11 11.','111','..1 11.','.111 11..','..1 .1.']),{1:p[d]})}
 return p
}
