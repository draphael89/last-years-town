import {Ink} from './ink.mjs'
// A shot from a tenant, a stolen property, and a discharge all use the
// same block print. Hold value and weight steady across all four shapes.
const motifs={
 band:`
......k......
...kkkkkkk...
..krrrrrrrk..
.krraaaaarrk.
.ksaawwwaask.
.kaawssswask.
krawskkkswark
.krswssswark.
.krsawwwasrk.
.krrssaaarrk.
..krrrrrrrk..
...kkkkkkk...
......k......`,
 dough:`
.............
..kkk...kkk..
.krrrkkkrrrk.
.krsaaaaaark.
.kaawwaswaak.
..kaaasawark.
..kasaaaasrk.
..kawwwaasrk.
.krawwasssrk.
.krrsaaasrrk.
.krrrkkkrrrk.
..kkk...kkk..
.............`,
 ink:`
......k......
.....krk.....
....krwrk....
...krawwrk...
..krawawark..
.kraawawarrk.
.krasswsasrk.
.krawakwasrk.
.kraawwwarrk.
..krsaasrrk..
...krrrrrk...
....kkrkk....
......k......`,
 feather:`
.............
......k......
...kkkrkkk...
..krrrwrrrk..
.krawawawark.
krrawwwwwarrk
kraaswwwsaark
krsaaswsaasrk
.krraswasrrk.
..kkrrwrrkk..
....krrrk....
.....kkk.....
.............`
}
export function motifsArt(add){
 const hostile={k:'260e2c',r:'b4093f',s:'f52253',a:'ff4460',w:'fffdf0'}
 const stolen={k:'191830',r:'115463',s:'30b6b5',a:'59f3d7',w:'ffffdd'}
 for(const [kind,design]of Object.entries(motifs)){
 for(const [prefix,pal] of [['threat',hostile],['charge',stolen]]){
 const a=new Ink(13,13,pal)
 a.stamp(0,0,design)
 add(prefix+'-'+kind,a)
 }
 }
}
