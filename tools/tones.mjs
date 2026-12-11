import {Ink,scratch} from './ink.mjs'
export const ink={
 K:'211a31', k:'39283c', d:'594055', v:'866379', a:'b5929c', t:'dbc2b2',
 W:'fff9df', w:'f4e3c4', c:'ccb7b5', s:'92829b', p:'ee9a7a', r:'c76250',
 G:'fff295',g:'ffbd3e',o:'e57527',b:'9c4533',B:'602e39',
 T:'9bfff1',u:'56ddc9',U:'28959c', l:'256073', L:'293957',
 A:'ffdc99',h:'e7a256',m:'b66738',n:'844337',D:'4c2c35',
 H:'fcffbf',F:'ff7d9b',f:'eb275e',X:'8e184f',P:'512559',V:'75417d',i:'ae73a0',
 y:'d5df60',j:'6ab65a',J:'218363',z:'19475a'
}
if(process.argv[1].endsWith('tones.mjs')){
const sheet=new Ink(450,150)
for(const [i,floor]of ['869448','2f4852','d5ac68'].entries()){
 sheet.rect(i*150,0,150,150,floor)
 for(const [j,row]of ['Kkdvat','Kscp wW'.replace(' ',''),'KBbogG','KLlUuT','KDnmhA','KPVifF','KzJjyH'].entries())
 for(let k=0;k<row.length;k++)sheet.rect(i*150+11+k*22,9+j*20,18,15,ink[row[k]])}
sheet.save(scratch+'/tones.png')}
