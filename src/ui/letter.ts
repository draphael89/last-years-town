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
 panel.prepend(illustration('paper','paper',pix))
 panel.append(illustration('seal','seal',pix),illustration('print-'+stamp,'print',pix))
 panel.querySelectorAll('.pick').forEach((b,i)=>{
 b.prepend(illustration('wash','wash',pix),illustration('quill','quill',pix))
 const icon=!pause&&g.dialog?.choices[i]?.icon
 if(icon)b.append(illustration(icon,'option-art',pix))
 })
}

