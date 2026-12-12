import {pairFor,forecast} from '../game/tandem'
import {padActive} from './input'
import {keepsakes,seasonNames,season,reserve,weather,routes} from '../game/fortune'
import {shells} from '../game/market'
import type {Game} from '../game/game'
import {tools,benefits} from '../game/items'
import {illustration} from './letter'
import type {Pixel} from '../view/pixel'
import type {Prefs} from '../game/history'

export function showPocket(g:Game,pix:Pixel,prefs:Prefs,close:()=>void){
 const touch=matchMedia('(pointer:coarse)').matches
 const panel=document.createElement('section')
 panel.setAttribute('role','dialog')
 panel.setAttribute('aria-label','Nell’s satchel')
 panel.className='panel pocket'
 panel.dataset.motion=String(prefs.motion)
 panel.append(illustration('paper','paper',pix),illustration('seal','seal',pix))
 const label=(tag:string,text:string,host:HTMLElement=panel,classes='')=>{
 const el=document.createElement(tag);el.textContent=text;el.className=classes;host.append(el);return el
 }
 label('div','Spring '+g.year.number+'   /   '+seasonNames[season(g)],panel,'tiny')
 label('h1','Nell’s satchel')
 const reload=touch?'Load':padActive()?'LB':'R'
 const about=label('p',weather[season(g)]+' '+reserve(g)/60+'s to beat the Collector. The first 3 crossings add 1s each. Tap '+reload+' on gold to load fast and hit ×1.5.')
 if(g.night)about.textContent='Dodge from one key to the other. Nell holds the first. Fire while Ida’s wings are open. Five keys, three seals. Partial damage carries over.'
 else if(g.partner&&g.room.index===3)about.textContent='Nell kept the key. Take the root stairs on the left to settle Ida’s bill together, or descend the well to face the Collector in '+reserve(g)/60+' seconds.'
 const firstText=about.textContent
 const list=label('div','',panel,'inventory')
 const pair=(name:string,detail:string,icon:string)=>{
 const li=label('section','',list)
 li.append(illustration(icon,'',pix))
 const text=label('div','',li)
 label('strong',name,text)
 label('span',detail,text)
 }
 const p=g.p
 for(const i of [p.item,...p.pocket.filter(id=>id!==p.item)]){
 const link=pairFor(g,i)
 const label=p.item===i?'  ·  In hand':touch?'  ·  Swap':padActive()?'  ·  Y':'  ·  Q'
 pair(tools[i].name+label,tools[i].effect+(link?'  '+link.name+' · '+link.rule:''),'tool'+i)
 }
 if(g.room.index===1&&g.stage==='clear'){
 for(const [i,route]of routes(g).entries())pair((i?'Millrace · ':'Cider Walk · ')+route.name,route.brief+' or '+tools[route.tool].name+'.','relic'+route.charm)
 }
 const roll=touch?'Dodge':padActive()?'A':'Space'
 pair('Return to sender','Cross a shot. Turn and tap '+roll+' again midair. Your reply cuts one shot and you keep the stamp.','mail-feather')
 for(const i of g.charms){
 const pairName=forecast(g,'relic'+i)?.name
 pair(keepsakes[i].name+(pairName?' · '+pairName:''),keepsakes[i].effect,'relic'+i)
 }
 if(g.shell>=0)pair(shells[g.shell].name,shells[g.shell].detail,'shell'+g.shell)
 for(const i of p.perks)pair(benefits[i].name,benefits[i].text,'perk'+i)
 const entries=Array.from(list.children) as HTMLElement[]
 const pages=Math.ceil(entries.length/8)
 if(pages>1){
 let page=0
 const size=Math.ceil(entries.length/(2*pages))*2
 const nav=label('div','',panel,'pages')
 nav.setAttribute('aria-label','Inventory pages')
 const prev=label('button',touch?'‹ Back':padActive()?'‹ D-pad':'‹ Left',nav,'button prevPage')
 const count=label('span','',nav);count.setAttribute('aria-live','polite')
 const next=label('button',touch?'More ›':padActive()?'D-pad ›':'Right ›',nav,'button nextPage')
 const turn=(dir:number)=>{
 page=(page+dir+pages)%pages
 entries.forEach((node,i)=>node.hidden=Math.floor(i/size)!==page)
 count.textContent=(page+1)+' / '+pages
 about.textContent=page?'The queue takes back your old shell when you trade. Your keepsakes work on both tools.':firstText
 if(dir)g.fx('paper',g.p)
 }
 prev.onclick=()=>turn(-1);next.onclick=()=>turn(1)
 turn(0)
 panel.dataset.pages=String(pages)
 }
 panel.dataset.full=String(entries.length>6)
 const btn=label('button',touch?'Close satchel':padActive()?'Close satchel  ·  View':'Close satchel  ·  I',panel,'button pick active')
 btn.prepend(illustration('wash','wash',pix),illustration('quill','quill',pix))
 btn.onclick=close
 return panel
}
