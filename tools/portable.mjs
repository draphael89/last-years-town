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
chunk=chunk.replace('</body>',()=>body.join('\n')+'</body>')
if(!body.length||chunk.includes('src="./assets/')||chunk.includes('url(./assets/'))throw Error('Non-portable build')
fs.writeFileSync(dir+'Last Year’s Town.html',chunk)
console.log('Portable HTML',Math.round(chunk.length/1024)+' KiB')
