import {forecast,pairs} from '../game/tandem'
import {tools} from '../game/items'
import {keepsakes,parcel} from '../game/fortune'
import type {Game} from '../game/game'
import type {Prefs} from '../game/history'
import type {Pixel} from '../view/pixel'
import data from '../assets/index.json'
const index=data.index as Record<string,number[]>
export function illustration(key:string,css:string,pix:Pixel){
 const node=document.createElement('canvas')
 const tool=/^tool\d+$/.test(key)
 let [x,y,w,h]=index[tool?key+'-2':key]
 if(tool){x+=25;y+=18;w=23;h=18}
 node.width=w;node.height=h;node.className=css
 node.setAttribute('aria-hidden','true')
 node.getContext('2d')!.drawImage(pix.atlas,x,y,w,h,0,0,w,h)
 return node
}
function subject(g:Game){
 const id=g.dialog?.id
 const current='nell'+g.p.coat
 if(g.done)return (g.stage==='lost'?'lost':'nell')+g.p.coat
 if(id==='tenant'||id==='inherit')return 'older'+(g.room.old?.coat??0)
 if(id==='post')return 'cuckoo'
 if(id==='duet'||id==='summer')return 'ida'
 if(id==='market')return 'crab'
 if(id==='cache')return 'cache'
 if(id==='tool')return 'rack'
 if(id==='end')return 'well'
 if(id==='twins'||id==='rescue')return g.dialog?.title.includes('Fen')?'fen':g.dialog?.title.includes('Pip')?'pip':'roan'
 if(id==='letter')return g.dialog?.by.includes('Vale')?'vale':g.dialog?.by.includes('9')?'door':'well'
 if(id==='notes'&&g.dialog?.title==='One tap per address')return 'well'
 return current
}
export function drawLetter(panel:HTMLElement,pix:Pixel,g:Game,pause:boolean,prefs:Prefs){
 const stamp=subject(g)
 panel.dataset.size=String(panel.querySelectorAll('.pick').length)
 panel.dataset.type=pause?'pause':g.done?g.stage:g.dialog?.id
 panel.dataset.motion=String(prefs.motion)
 const parcel=panel.dataset.type==='cache'
 panel.prepend(illustration(parcel?'parcel':'paper','paper',pix))
 if(!parcel)panel.append(illustration('seal','seal',pix),illustration('print-'+stamp,'print',pix))
 panel.querySelectorAll('.pick').forEach((b,i)=>{
 b.prepend(illustration('wash','wash',pix),illustration('quill','quill',pix))
 const icon=!pause&&g.dialog?.choices[i]?.icon
 if(icon)b.append(illustration(icon,'option-art',pix))
 if(parcel){
 b.querySelector('b')?.prepend(illustration('waxdot','dot',pix))
 if(icon==='redirect')b.classList.add('redirect')
 }

 })
}

// Opening a parcel never draws from the deck again. The illustration, the
// exchange receipt, and the synergy always refer to the same selected option.
export function unpack(panel:HTMLElement,pix:Pixel,g:Game,index:number){
 const choice=g.dialog?.choices[index]
 if(!choice||panel.dataset.opened===String(index))return
 const change=panel.dataset.opened!==undefined
 panel.dataset.opened=String(index)
 const icon=choice.icon||'stamp',tool=/^tool[1-6]$/.test(icon)
 const link=forecast(g,icon)
 const both=tool&&g.express&&g.room.index===3
 const plus=both?parcel(g).charm:-1
 const p=g.p
 const art=document.createElement('div')
 art.className='unwrapped'
 art.append(illustration(tool?'display'+icon.slice(4):'embossed','product',pix))
 if(!tool)art.append(illustration(icon,'medal',pix))
 const tag=document.createElement('div');tag.className='tag'
 const text=document.createElement('span'),line=document.createElement('div')
 const bonus=icon==='lunch'?'Lunch':icon==='redirect'?'New mail':icon.startsWith('perk')?'Upgrade':'Keepsake'
 text.textContent=link?.name||(both?'Both gifts':tool?'Replaces':bonus)
 if(link){
 const slot=pairs.findIndex(l=>l.name===link.name)
 const relic=keepsakes.findIndex(k=>pairs[slot].id===k.id)
 line.append(illustration('tool'+slot,'',pix),'+',illustration('relic'+relic,'',pix))
 }else if(both){
 line.append(illustration(icon,'',pix),'+',illustration('relic'+plus,'',pix))
 }else if(tool){
 line.append(illustration('tool'+p.item,'',pix),tools[p.item].short)
 }else if(icon==='lunch'){
 const heal=Math.min(2,p.max-p.hp)
 for(let i=0;i<heal;i++)line.append(illustration('heart','',pix))
 }else if(icon==='redirect'){
 line.append(illustration('stamp','',pix),String(g.cash))
 }else line.append(illustration(icon,'',pix))
 tag.append(illustration('string','twine',pix),text,line)
 art.append(tag)
 panel.querySelector('.unwrapped')?.remove()
 panel.append(art)
 const note=panel.querySelector('p')
 if(note){
 note.textContent=both?'Get '+keepsakes[plus].name+' too. Replaces '+tools[p.item].short+'.':tool?'Replaces '+tools[p.item].name+' in hand.':icon==='lunch'?p.max-p.hp===1?'One heart missing. The other will go to waste.':'Eat now to recover two hearts.':icon==='redirect'?'One more parcel. This one goes back.':link?'You already have its matching tool.':icon.startsWith('perk')?'Lasts until next spring.':'Keep your tools. Add this keepsake.'
 }
 if(change)g.fx('paper',p)
}
