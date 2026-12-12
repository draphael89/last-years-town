import {Ink,mix} from './ink.mjs'
import {p} from './filigree.mjs'
import {canopy,leaves,spring} from './garden.mjs'
const note=[
 ['.KKKKKKKKKKK','KwwwwAAAAwwwK','KwbbwwwwwbbwK','KwwwbbwbwwwcK','KwAAAbbAAAAtK','KAwAwMbMwAwtK','KAAwwwrwwwAtK','.KKKKKKKKKKK'],
 ['.KKKKKKK','KwAwAAwwKKK','KAAbAAAwAwwK','KwAAAbwAbwwK','KwwwwMwbwwctK','.KKKkwMwwwAtK','....KKKKKKKK'],
 ['KKKKK','.KKwwKKK','..KAAwAwwKK','.KKKKKbbbbK','......KKKKKK'],
 ['..KKKKKKKKK','.KDAAwwwwwK','KwwtAAAwAAK','.KKKKKKKKK']]
export function passArt(add){
 const shade=new Ink(196,138,p,0x9902)
 for(let j=0;j<26;j++)canopy(shade,shade.n(-8,181),shade.n(0,97),shade.n(6,24),spring[0])
 const dim=new Ink(196,138,p,639)
 dim.put(shade,0,0,1,(color,x,y)=>{
 const v=1-Math.min(1,(Math.hypot(x-22,(y-5)*1.4)-40)/142)
 const opac=Math.round(Math.max(0,Math.min(.21,v*.17))*(.5+dim.n(0,1)*.1)*255)
 return opac>1?'201938'+opac.toString(16).padStart(2,'0'):0
 })
 for(let x=0;x<38;x++)dim.oval(dim.n(0,142),dim.n(3,126),dim.n(3,9),dim.n(1,4),0)
 add('treeshadow',dim)
 for(let n=0;n<note.length;n++){
 const a=new Ink(14,11,p);a.stamp(1,1,note[n]);add('bill'+n,a)
 }
 for(let i=0;i<3;i++){
 const wing=[
 ['KK......KK','KjK....KjK','KyyK..KyyK','.KyyKKyyK.','..KjkkjK..','.KjgkkgjK.','..KK..KK..'],
 ['..KK..KK..','..KyKKyK..','..KygGyK..','...KgKK...','...KykK...','..KKk.KK..'],
 ['....KK....','...KygK...','...KggK...','....Kk....','....kk....','.....k....']][i]
 const m=new Ink(12,11,p);m.stamp(1,2,wing);add('wingtip'+i,m)
 }
 // Tiny animal mail carriers are drawn at the scale of the skyline cottages.
 for(let i=0;i<4;i++){
 let a=new Ink(14,15,p)
 const dy=[0,0,-1,0][i]
 a.stamp(0,2+dy,[
 '..K....KKK.',
 '.KgK..KTTTK.',
 'KogK.KgggggK',
 'KoobKboooKwwK',
 '.KbbKgoowKwwK',
 '..KKKgoowwwK.',
 '....KLLLuKAAK',
 '....KlllLKbbK',
 '....KLLLK....'])
 a.stamp(3,11+dy,i%2?'.KhKKgK. .KK..KK.':i===0?'KnK.KhKK KKK..KKK':'..KnKhK. ..KKKKK.')
 add('courier'+i,a)
 }
 for(let f=0;f<3;f++){
 const a=new Ink(11,11,p)
 if(f===1)a.stamp(1,0,'....K ...KyK ..KjyK. .KjJKK. KJKK..K .KK...K ..KK.K. ...KK.K ....KKK')
 else a.stamp(1,1,['.....KB.','..KKyyK.','.KgyyjK.','KgyjjJk.','.kjJJk..','..KKK...'])
 add('slip'+f,f===2?a.flip():a)
 }
}
