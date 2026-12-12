import fs from 'node:fs'
const dir='dist/'
let chunk=fs.readFileSync(dir+'index.html','utf8')
const body=[]
chunk=chunk.replace(/<script[^>]*?src="([^"]+)"[^>]*><\/script>/g,(_,file)=>{
 const js=fs.readFileSync(dir+file,'utf8').replaceAll(/<\/script/gi,'<\\/script')
 body.push('<script>'+js+'</script>');return ''
}).replace(/<link rel="stylesheet"[^>]*?href="([^"]+)"[^>]*>/g,(_,file)=>{
 let css=fs.readFileSync(dir+file,'utf8')
 return '<style>'+css+'</style>'
})
if(!body.length||chunk.includes('src="./assets/')||chunk.includes('url(./assets/'))throw Error('Non-portable build')
// The single-file edition carries the same third-party notices when it travels offline.
const licenses=['phaser/LICENSE.md','@fontsource/jersey-10/LICENSE','@fontsource/silkscreen/LICENSE']
const credits=licenses.map(path=>path+'\n'+fs.readFileSync('node_modules/'+path,'utf8')).join('\n\n')
const notice='<script id="licenses" type="text/plain">'+credits.replaceAll(/<\/script/gi,'<\\/script')+'</script>'
const end=chunk.lastIndexOf('</body>')
if(end<0)throw Error('The HTML has no closing body')
chunk=chunk.slice(0,end)+body.join('\n')+'\n'+notice+chunk.slice(end)
fs.writeFileSync(dir+'Last Year’s Town.html',chunk)
console.log('Portable HTML',Math.round(chunk.length/1024)+' KiB')
