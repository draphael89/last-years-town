export const tools=[
 {name:'Pneumatic Nailer',short:'Nailer',effect:'Steady fire. Eight per strip. Reload on the move.',cap:8,gap:10,reload:40,power:10,speed:6.9},
 {name:'Carbon Copy',short:'Carbon',effect:'Each shot repeats from the same spot a second later.',cap:6,gap:14,reload:41,power:8,speed:6},
 {name:'Cider Press',short:'Cider',effect:'Burst on impact. Dash through a fallen apple to pop it early.',cap:4,gap:24,reload:47,power:22,speed:3.5},
 {name:'Tin Roof',short:'Tin Roof',effect:'Five shingles in a fan. Close in to land all five.',cap:3,gap:23,reload:50,power:7,speed:5.8},
 {name:'Seal Press',short:'Seal',effect:'Pin a tenant in place. Your stamp goes through a crowd.',cap:5,gap:18,reload:40,power:17,speed:7.3}
] as const
export const benefits=[
 {name:'Waxed runners',text:'Dodge again sooner. The safe window stays the same.'},
 {name:'Spare strip',text:'Every tool holds two more shots.'},
 {name:'Hot tea',text:'Gain a heart container and mend two hearts.'},
 {name:'Carbon paper',text:'Boost stolen shots to double power.'},
 {name:'Dry powder',text:'Reload a third faster.'},
 {name:'Postage paid',text:'The first shot after reloading skips off walls.'}
]
export type Material='band'|'dough'|'ink'|'feather'
export const stampName={band:'Snap · bounce',dough:'Yeast · burst',ink:'Ink · pin',feather:'Quill · fan'}
