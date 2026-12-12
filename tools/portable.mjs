import fs from 'node:fs'
const dir='dist/'
let chunk=fs.readFileSync(dir+'index.html','utf8')
// Vite keeps favicons separate to give browsers a stable cache key. The
// offline edition must remain independent of that directory.
chunk=chunk.replace(/<link rel="icon" href="([^"]+)"[^>]*>/,(_,file)=>{
 const icon=fs.readFileSync(dir+file).toString('base64')
 return '<link rel="icon" href="data:image/png;base64,'+icon+'">'
})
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
fs.writeFileSync(dir+'third-party-notices.txt',credits)
const notice='<script id="licenses" type="text/plain">'+credits.replaceAll(/<\/script/gi,'<\\/script')+'</script>'
const end=chunk.lastIndexOf('</body>')
if(end<0)throw Error('The HTML has no closing body')
chunk=chunk.slice(0,end)+body.join('\n')+'\n'+notice+chunk.slice(end)
if(/(?:href|src)=["'](?!data:)[^"']+["']/.test(chunk.slice(0,chunk.indexOf('<body>'))))throw Error('Missing embedded asset')
fs.writeFileSync(dir+'Last Year’s Town.html',chunk)
console.log('Portable HTML',Math.round(chunk.length/1024)+' KiB')
