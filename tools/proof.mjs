import fs from 'node:fs'
import png from 'pngjs'
import {Ink,scratch} from './ink.mjs'
const names=process.argv.slice(2)
const result=new Ink(1024,288*Math.ceil(names.length/2))
names.forEach((name,i)=>{
 const source=png.PNG.sync.read(fs.readFileSync(scratch+'/'+name+'.png'))
 const arr=new Uint32Array(source.data.buffer,source.data.byteOffset,source.width*source.height)
 for(let j=0;j<288;j++)for(let x=0;x<512;x++)result.p(i%2*512+x,Math.floor(i/2)*288+j,arr[Math.floor((j+.5)*source.height/288)*source.width+Math.floor((x+.5)*source.width/512)])
})
result.save(scratch+'/proof.png')
