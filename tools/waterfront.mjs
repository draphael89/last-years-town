import {Ink} from './ink.mjs'
import {p} from './filigree.mjs'

const bronze={...p,q:'7c4140',D:'402438',b:'b95c30',o:'e8812e',g:'ffbd47',l:'21556a',i:'9a493f'}
// The high water line runs through the duck's cheek. The handle and swivel
// are separate value clusters. The dial has a live needle in the game.
function meter(){
 const a=new Ink(45,44,bronze)
 a.stamp(5,26,`
 ....KKKKKKKKKKKKKKKKKKKKKKKKKK
 ..KKqnnnmmmnnnnnnnnnmmmnqqqqqqKK
 .KnmmmmmmnnnnnmmnnmmnnnnnqqqqqqK
 KgmmbbmmmbbbbbbbbnnnnnnnnnqqqqqnK
 KYYYYYggghhhhhhhhommmmmmmbnnnnnbK
 KqqgmmnoommnnqmmnmmbmmmmmmnnnnnqK
 .KKqnnnnnnnnnnnnnnmmmmnnnnnqqqKK
 ...KKKKKKKKKKKKKKKKKKKKKKKKKKK`)
 a.stamp(7,1,`
 ...................KKKKK
 ..................KgGgggK
 .................KgggggggKK
 .................KgggKwggoKKKKK
 .................KgggKKgowgggggK
 .................KgggggggooooobK
 .................KogggggooKKKKK
 ................KboggggobK
 ....KKK......KKKboggggooK
 ...KogKKKKKKKggggggggobK
 .KKgggggggggggggggggoobK
 KggggogoooggogggggooobbK
 KoogogobboboboggoobbbqqK
 KboooobbbbbboggoobqqqqK
 .KboobbqqqoggggbqqqqqK
 ..KbqqqboggoobbqqqqqK
 ...KKKqqqqqqqqqqqKKK
 ......KKKKKKKKKKK`)
 a.oval(22,22,13,12,p.K)
 a.oval(22,21,12,11,'923e29')
 a.oval(22,20,11,10,'f7ad41')
 a.oval(22,21,10,9,'ffe3a0')
 a.oval(22,22,9,8,'452237')
 a.oval(22,22,8,7,'1a4454')
 a.oval(22,20,7,5,'276572')
 for(const [x,y] of [[14,21],[16,18],[18,16],[22,15],[26,16],[28,18],[30,21]])a.rect(x,y,1,2,x>24?p.T:p.c)
 a.stamp(17,26,'KKKKKKKKKKK KTuUuluulUK KLLLlllLLLK KKKKKKKKKKK')
 a.rect(11,18,1,4,'ffefbb')
 a.rect(12,15,2,3,'ffefbb')
 a.rect(17,11,5,1,'ffffce')
 a.stamp(36,14,'..T. .uUu .TU. .U..')
 return a
}
export function waterfront(add){add('meter',meter())}
