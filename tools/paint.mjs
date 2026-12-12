import {portrait} from './filigree.mjs'
import {postmarks} from './pangolin.mjs'
import {slip} from './practice-slip.mjs'
import {franking} from './franking.mjs'
import {parcelArt} from './unwrapped.mjs'
import {courier} from './courier.mjs'
import {signets} from './signet.mjs'
import {sparks} from './sparks.mjs'
import {under} from './summer.mjs'
import {stamps17} from './ida.mjs'
import {linens} from './linen.mjs'
import {keepers} from './keepers.mjs'
import {motifsArt} from './motifs.mjs'
import {waterfront} from './waterfront.mjs'
import {passArt} from './passing.mjs'
import {extras} from './stationers.mjs'
import {postRoom} from './post.mjs'
import {birdArt} from './cuckoo.mjs'
import {trades} from './trades.mjs'
import {stationery} from './paper.mjs'
import {trinkets} from './charms.mjs'
import {trimming} from './gilding.mjs'
import {wheel,trunks} from './works.mjs'
import {Ink,mix,rgba,scratch} from './ink.mjs'
import fs from 'node:fs'
import {nell,clocks,layers} from './nell.mjs'
import {press,types} from './press.mjs'
import {animal,cast,hermit} from './locals.mjs'
import {makeTown,makeOrchard,makeWorks,well,box,sluice} from './town.mjs'
import {ink} from './tones.mjs'
let atlas=new Ink(2048,4096),x=0,y=0,row=0,index={}
export function add(key,a){
 if(x+a.w>atlas.w){y+=row;row=0;x=0}
 if(y+a.h>atlas.h)throw Error('overflow')
 index[key]=[x,y,a.w,a.h];atlas.put(a,x,y);x+=a.w;row=Math.max(row,a.h)
}
const scarf=[['ffbd3e','e57527'],['1bdec5','208c96'],['79b3ff','4c64bb'],['ee8dc0','a64282']]
const convert=coat=>c=>c===rgba(ink.g)?rgba(scarf[coat][0]):c===rgba(ink.o)?rgba(scarf[coat][1]):c
for(let coat=0;coat<4;coat++){
 for(let v=0;v<5;v++)for(let [tag,seq] of Object.entries(clocks)){
 for(let i=0;i<seq.length;i++){
 let a=new Ink(48,48)
 a.put(nell(v,tag,i),0,0,1,convert(coat))
 if(tag==='run'){
 const [feet,silk,body,head]=layers(v,tag,i)
 feet.put(silk,0,0); body.put(head,0,0)
 const base=new Ink(48,48),top=new Ink(48,48)
 base.put(feet,0,0,1,convert(coat));top.put(body,0,0,1,convert(coat))
 add('stride'+coat+'-'+v+'-'+i,base)
 add('nell'+coat+'-'+v+'-'+tag+i,top)
 }else add('nell'+coat+'-'+v+'-'+tag+i,a)
 }}
}
for(let i=0;i<types.length;i++)for(let j=0;j<5;j++)for(let t=0;t<3;t++)add(['tool','kick','load'][t]+i+'-'+j,press(i,j,t))
sparks(add);signets(add);courier(add);parcelArt(add)
for(let f=0;f<3;f++){add('crab'+f,hermit(f));add('tiny'+f,hermit(f,1))}
for(let k of cast)for(let f=0;f<=4;f++){
 add(k+f,animal(k,f))
 if(k==='shrike'&&f===3)for(let atk of ['pin','sweep','wheel','dive','stamp','fan','hedge'])add(k+atk+f,animal(k,f,atk))
 if(k==='barnaby')for(let atk of ['stamp','fan'])add(k+atk+f,animal(k,f,atk))
}
for(let [name,fn] of Object.entries({box,well,sluice,dry:(a,x,y)=>sluice(a,x,y,false),wet:(a,x,y)=>sluice(a,x,y,true)})){
 let pic=new Ink(64,64);fn(pic,32,44);add(name,pic)
}
import {cover} from './frontispiece.mjs'
import {title,lookout} from './letterhead.mjs'
for(let i=0;i<12;i++)add('wheel'+i,wheel(i))
trimming(add);stationery(add);trinkets(add);trades(add);birdArt(add);extras(add);passArt(add);waterfront(add);motifsArt(add);keepers(add);linens(add);stamps17(add)
franking(add);slip(add);postmarks(add)
const badge=new Ink(54,54);badge.put(portrait(),1,0);badge.save('src/assets/badge.png')
add('cover',cover());add('title',title());for(let n=0;n<3;n++)add('lookout'+n,lookout(n))
atlas.crop(0,0,atlas.w,y+row).save('src/assets/atlas.png')
fs.writeFileSync('src/assets/index.json',JSON.stringify({index,clocks}))
console.log(Object.keys(index).length+' cells; '+(y+row)+' px high')
const pages=new Ink(512*2,288*6)
for(let j=0;j<2;j++){
 pages.put(makeTown(0,!!j),j*512,0);pages.put(makeTown(1,!!j),j*512,288)
 let older=makeTown(1,!!j);trunks(older)
 pages.put(older,j*512,576,1,(c,x,y)=>mix(c,y<64?'405883':'26294d',.42))
 pages.put(makeWorks(true),0,864)
 pages.put(makeOrchard(),512,864)
 pages.put(makeWorks(false,!!j),j*512,1152)
}
pages.put(postRoom(),0,1440)
pages.put(under(),512,1440)
pages.save('src/assets/places.png')
if(process.env.BB_SCRATCH)pages.save(scratch+'/places.png')
