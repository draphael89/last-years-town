// Controller-driven branch matrix. Capture from one consistent playing surface.
// Every input here feeds a normal action, then the page reloads the real ledger.
import assert from 'node:assert/strict'
import fs from 'node:fs'
process.env.BB_URL=process.env.BB_URL||'http://127.0.0.1:5284/?lab&intro'
const {browser,dir}=await import('./browser.mjs')
for(const branch of [1,3,0,2]){
 await browser(async(p,snap)=>{
 const take=await p.evaluate(async code=>{
 const pilot=await import('/tools/take.mjs')
 pilot.start(true,code%2,code>1)
 return lab.finish()
 },branch)
 assert.equal(take.year,3)
 assert.deepEqual(take.chronicle.map(s=>s.s),['won','lost'])
 if(branch>1){
 assert.equal(take.ida,2)
 assert.equal(take.chronicle[0].night.bills,3)
 assert.equal(take.chronicle[0].night.friend,1)
 }else{
 assert(take.log.events.some(x=>x.replies>0))
 assert.equal(take.ida,undefined)
 }
 fs.writeFileSync(dir+'/rehearse'+branch+'.json',JSON.stringify(take,null,2))
 await p.reload()
 await p.waitForFunction(()=>window.lab?.g)
 const next=await p.evaluate(()=>{
 const {g}=lab
 return {year:g.year.number,ida:g.book.ida,tools:g.book.history.map(h=>h.tool),neighbors:g.book.saved,ending:g.book.ward,keys:g.book.history[0]?.night?.keys}
 })
 assert.equal(next.year,3)
 assert.equal(next.ida,take.ida)
 assert.deepEqual(next.tools,take.chronicle.map(h=>h.tool))
 assert.equal(next.keys,take.chronicle[0].night?.keys)
 console.log(branch,take.frame,next)
 },{viewport:{width:1536,height:864}})
 if(!process.env.BB_STILLS||!(branch%2))continue
 const record=JSON.parse(fs.readFileSync(dir+'/rehearse'+branch+'.json'))
 const part=record.log.parts
 const a=(key,at)=>at<0?part[key].end+at:part[key].start+at
 const replies=record.log.events.filter((x,i)=>x.replies>record.log.events[i-1]?.replies)
 const poses=branch===3?[
 ['same',a('tenant',132)],['keys',a('invitation17',146)],['curtain',a('idaBoss',84)],
 ...[215,280,335,394,466,520,644,730,802].map(i=>['wing-'+i,a('idaBoss',i)]),
 ['both',a('duet',75)],['two',a('charterSigned',145)],['new-town',a('thirdSpring',130)]]:[
 ['title',64],['town',a('home',44)],['water',a('water',78)],['first',a('first',100)],
 ['laundry',a('firstBoss',116)],['loss',a('lost',93)],['second',a('return',60)],['courier',a('street',91)],
 ['barnaby',a('streetBoss',275)],['letter',a('tenant',83)],
 ['duel',a('duel',150)],['duel2',a('duel',290)],['claim',a('inherit',81)],['market',a('market',54)],
 ['parcel',a('loot-first',68)],['unwrapped',a('loot-first',25)],
 ['cuckoo',a('clerk',163)],['clerk',a('clerk',254)],
 ...[75,128,174,222,344,491,549].map(i=>['mill-'+i,a('routeFight',i)]),
 ['rain',a('rain',136)],['rain2',a('rain',480)],['bag',a('pocket',106)],
 ...[58,145,307,498,689,780,850].map(i=>['pump-'+i,a('pumpBoss',i)]),
 ['receipt',a('charterSigned',145)],['third',a('thirdSpring',101)],
 ...replies.flatMap((e,i)=>[0,3,7,14].map(q=>['return-'+i+'-'+q,e.frame+q]))]
 await browser(async(p,snap)=>{
 await p.evaluate(async code=>(await import('/tools/take.mjs')).start(true,code%2,code>1),branch)
 let last=-1
 for(const [name,frame] of poses.sort((a,b)=>a[1]-b[1])){
 if(frame!==last)assert.equal(await p.evaluate(j=>lab.goTo(j),frame),frame+1)
 last=frame
 await snap('play-'+name)
 }
 },{viewport:{width:1536,height:864}})
}
