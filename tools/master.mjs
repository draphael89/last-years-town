import fs from 'node:fs'
import path from 'node:path'
import {execFileSync} from 'node:child_process'
import png from 'pngjs'
import assert from 'node:assert/strict'
import {scratch} from './ink.mjs'
import {layers,nell,clocks} from './nell.mjs'
// This script never replaces an artist's work in the repository. Generate into scratch,
// reopen it in Aseprite, then prove each visible pixel agrees with the animation source.
const dir=path.resolve(scratch,'master')
fs.mkdirSync(dir,{recursive:true})
const exe=process.env.ASEPRITE || '/Applications/Aseprite.app/Contents/MacOS/aseprite'
const names=['S','SE','E','NE','N','NW','W','SW']
const titles=['Feet, tail & trails','Scarf','Coat & tumble','Ears & face']
const frames=[],tags=[]
for(const [clip,sequence] of Object.entries(clocks))for(let v=0;v<8;v++){
 const from=frames.length
 for(let f=0;f<sequence.length;f++){
 const slots=[]
 for(const [i,ink] of layers(v,clip,f).entries()){
 if(!ink.buf.some(Boolean))continue
 const file=path.join(dir,'cel-'+frames.length+'-'+i+'.png')
 ink.save(file)
 slots.push({index:i+1,file})
 }
 frames.push({v,clip,f,slots,duration:sequence[f]})
 }
 tags.push({name:clip+'.'+names[v],from,to:frames.length-1})
}
const quote=JSON.stringify
const sprite=dir+'/Nell.aseprite'
const lua=['local spr=Sprite(48,48,ColorMode.RGB)','local layers={spr.layers[1]}','if #spr.cels > 0 then spr:deleteCel(spr.cels[1]) end']
for(const [i,title] of titles.entries()){
 if(i>0)lua.push('layers['+(i+1)+']=spr:newLayer()')
 lua.push('layers['+(i+1)+'].name='+quote(title))
}
lua.push('app.transaction(function()')
for(let i=0;i<frames.length;i++){
 const ix=i+1
 if(i)lua.push('spr:newEmptyFrame()')
 lua.push('spr.frames['+ix+'].duration='+frames[i].duration/1000)
 for(const {index,file} of frames[i].slots)lua.push('spr:newCel(layers['+index+'],spr.frames['+ix+'],Image{fromFile='+quote(file)+'},Point(0,0))')
}
for(const tag of tags){
 lua.push('spr:newTag(spr.frames['+(tag.from+1)+'],spr.frames['+(tag.to+1)+']).name='+quote(tag.name))
}
lua.push('end)','spr:saveAs('+quote(sprite)+')','spr:close()')
fs.writeFileSync(dir+'/master.lua',lua.join('\n'))
const render=(args)=>execFileSync(exe,['-b',...args],{stdio:'inherit'})
render(['--script',dir+'/master.lua'])
const reopen=process.argv.includes('--checked-in')?'art-source/Nell.aseprite':sprite
render([reopen,'--sheet-columns','12','--sheet-type','rows','--sheet',dir+'/roundtrip.png','--data',dir+'/out.json','--format','json-array','--list-tags','--list-layers'])
const data=JSON.parse(fs.readFileSync(dir+'/out.json','utf8'))
const raster=png.PNG.sync.read(fs.readFileSync(dir+'/roundtrip.png'))
assert.equal(data.frames.length,frames.length)
assert.deepEqual(data.meta.layers.map(l=>l.name),titles)
assert.deepEqual(data.meta.frameTags.map(({name,from,to})=>({name,from,to})),tags)
let opaque=0
for(const [i,info] of frames.entries()){
 const {v,clip,f,duration}=info,{frame}=data.frames[i]
 assert.equal(data.frames[i].duration,duration)
 assert.deepEqual([frame.w,frame.h],[48,48])
 const source=nell(v,clip,f).buf
 for(let y=0;y<frame.h;y++)for(let x=0;x<frame.w;x++){
 const got=raster.data.readUInt32LE(((frame.y+y)*raster.width+frame.x+x)*4)
 const want=source[y*48+x]
 if(want)opaque++
 if(got!==want&&(want||got>>>24))throw Error(JSON.stringify({clip,f,v,x,y,got,want}))
 }
}
console.log({sprite:reopen,layers:titles.length,tags:tags.length,frames:frames.length,opaque,identical:true})
