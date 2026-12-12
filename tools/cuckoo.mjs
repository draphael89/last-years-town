import {Ink,scratch} from './ink.mjs'
import {p} from './filigree.mjs'
const plumage={...p,S:'627a95',s:'415677',U:'2a354e',X:'16182e',C:'a5c1c4'}
const head=[
 '.........XXXXXXX',
 '.......XXCCCWWwaXX',
 '.....XXCCSSSSSSCCCX',
 '....XCSSSSSSSSSSSSSX',
 '...XCSoSSSSSSSoogggSX',
 '..XCSSSSUUsssoggggggoX',
 '..XSSSSUUUUUoggKKKgggX',
 '.XCSSSSUUUUoggKWWKKggX',
 '.XSSSSssUUUoggKWKKKggX',
 'XCSSsssSSsUUogKKKKKggX',
 'XSSssssSSssUooggggggoXKK',
 'XSSsssSSSSssUoogggooXYggKK',
 'XsssSSSSSSSssUUoooUXgggggoKK',
 'XsUSSsSCCSSSssUUssUKgooooobK',
 'XUUssssSSCaaSSssUUUKooobKKK',
 'XUsssssSSSSCCCCCCsUUKKKK',
 '.XUUUssssSSSSSCCccSX',
 '..XUUssssssSSSSsssX',
 '...XXXUUUssssUUUXX',
 '......XXXXXXXXXX']
const body=[
 '.........XXXXXXXXXXXXX',
 '......XXXUUssssSSSSssUXX',
 '....XXUssssSSSSSSCSsUCCCX',
 '...XUssSSCCwwwwwWWWwwwcccX',
 '..XUssssSSSSsssssssSSSSSSsX',
 '.XUusSSSSSSSSSSSSSSSSSSSSX',
 '.XUssSSCcccwwwwwwwwwwwwwwcX',
 'XUsssSSSSSSSSSSSSSSSSSSSSSX',
 'XUsssSSSwWWWWWWWWWWWWwwwwcX',
 'XUsssSSSSSSSSSSSSSSSSSSSSsX',
 'XUsssSSSSCCwwwwwwwwwwwwccX',
 'XUsssSSSSSSSSSSSSSSSSSSssX',
 '.XUssssSSCCCwwwwwwwwwccaX',
 '..XUssssSSSSSSSSSSSSSSsX',
 '...XUUssssSSCCCwwwwccaX',
 '....XXUUssssSSSSSSSsXX',
 '......XXXUUUssssUXXX',
 '.........XXXXXXXX']
const wing=[
 '...............XXXXXXXX',
 '............XXXCCCccCSSX',
 '..........XXCCSSSSSSSSsX',
 '.......XXXSSCCCSSSSSSsUX',
 '......XSCCCSSSSSSSSSsUsX',
 '.....XCSSSSSSSSSSSSsUsX',
 '...XXSSSSCCSSSssSSsUsX',
 '..XCSCCSSSSSsSssUsUUX',
 '.XCCSSssssUUUSsUUsX',
 'XwwCsssUUUSsUUssXX',
 '.XXUUsUUssUUssXX',
 '...XCCUUsssUXX',
 '..XwwCCsssXX',
 '...XXUUUXX',
 '.....XXX']
const raised=[
 '....XX',
 '...XwcX..X',
 '...XCwcXXXCX',
 '...XSCCsXsCX',
 '...XsCCsUsCX..XX',
 '...XsCCSUssX.XCX',
 '...XUSCSSUsXXSCX',
 '...XUSCSSsUUSSCX',
 '.XXXUSSCCssUSsX',
 'XwwCsUSCSSsUsSX',
 '.XwCsUSSCCsUsSX',
 '..XwCSSSCCssUSX',
 '..XXsCCSSCCsUsX',
 '....XssCCSSssSX',
 '.....XsSSCSSssSX',
 '.....XXsSSCSssSX',
 '......XssSSSsssX',
 '.......XssSSsssX',
 '........XXsSsUUX',
 '..........XXXXXX']
const tail=[
 '...................XXXXXXX',
 '..............XXXXXSSSSSsX',
 '..........XXXXUSSSssUUSsX',
 '.....XXXXXSSsUUSCsUUSsXX',
 '..XXXCSsUUSCsUUSCsUsXX',
 '.XwwCWWCUUSCUsSsUUsX',
 '..XXwwCCUsSCUsUssXX',
 '....XXCUuSsUssXXX',
 '...XwwCsUSsXXX',
 '....XXXXXXX']
export function cuckoo(f=0){
 const a=new Ink(64,64,plumage)
 const z=[0,-2,1,-4,3][f],open=f===3
 a.stamp(1,39+z,tail)
 for(let h of [0,1])a.stamp(27+h*10,46+z,'..KoK.. ..KggK. .KKooK. KgoKggoK KbK.KbbK')
 if(open)a.stamp(29,13+z,raised,plumage,true)
 a.stamp(17,31+z,body)
 a.stamp(27,16+z,head)
 if(f===2)a.stamp(39,22+z,'gggggggg obbbbbbo KKKKKKKK bbbboooo oooooooo')
 for(let d of [0,1,2])a.line(23,34+z+d,41,45+z+d,[p.K,p.m,p.K][d])
 a.stamp(16,34+z,'...XX......X.. ..XMMXXXXXXMX .XRRMRRRRRRMX XRRRMXXxMxXX XMMxX..XMX. .XX....XX...')
 a.stamp(24,31+z,'KKKKKKKKKKKKKKKKKK .KMRRRRRRMMRRRRMMK ..KMMMMMMxxMMMMxK ...KxxxxxxxxxxKK .....KKKKKKKKK')
 a.stamp(38,39+z,'..XXXXXX. .XgGgggoX XgKTuulKoX XgKuWuuKoX XoKuuuUKoX .XoKKKobX ..XXXXXX.')
 a.stamp(open?6:6,open?16+z:30+z+(f===1?-4:f===4?4:0),open?raised:wing)
 a.stamp(27,12+z,'......XXX.....X ....XXlTUXXXXXgX ..XXuuuUUUUlXgYK. .XluuUllllllXggX. XlllllLLLLLLLXX. XLLKKKKKKKKKKKKKK ..XoggggggggggooXX ...XKKKKKKKKKKKKKKX ......XXXUUUUUUUUXX ........XXXXXXXXX')
 if(open){
 a.stamp(48,31+z,'KKKKKK XRFfX XKXXX. KKgggoobK. .KKKKKKK')
 for(const x of [9,49])a.stamp(x,4,'...K.. ..KYK. ..KYK. KKYYYKK ..KYK. ...K..')
 }
 return a
}
export function egg(good){
 const a=new Ink(19,24,{...plumage,A:good?'c8ffe3':'ffe1ad',B:good?'47cbc2':'ff405a',D:good?'257687':'80193b'})
 a.stamp(2,1,[
 '......KKK',
 '....KKAAAKK',
 '...KAAAAAABK',
 '...KAABBAABK',
 '..KAAABBAAABK',
 '..KAWAAAAABDK',
 '.KAWAAAABBBBDK',
 '.KAWAAAABBDDDK',
 '.KAAABBAABBBBK',
 'KAAAAABAAAABBDK',
 'KAAAABAAAABBBDK',
 'KBAAAAAABBBBBDK',
 '.KBBABBBBBBDDK',
 '..KBBBBBDDDDK',
 '...KKDDDDDKK',
 '.....KKKKK'])
 a.stamp(0,14,'..KnDK.KK.KKnK.. KKKhnKnmmKhnmnDKKK .KmnmhhnmhnmnnhnK .KnmDnmnmmmnmnnK ..KKnnnDnnnnDKK .....KKKKKKK')
 if(good)a.stamp(0,6,'..KK.KK......... KKTUKuuK....... .KTuuluuuuuuTuuuuK ..KUlKuuKKKKKKKKK ...K.KKK..........')
 return a
}
export function birdArt(add){
 for(let i=0;i<5;i++)add('cuckoo'+i,cuckoo(i))
 add('brood',egg(false));add('guest',egg(true))
}
if(process.argv[1].endsWith('cuckoo.mjs')){
 const sheet=new Ink(1200,260,p)
 sheet.rect(0,0,1200,260,'524954')
 for(let j=0;j<5;j++)sheet.put(cuckoo(j),j*223,0,4)
 sheet.put(egg(false),1088,12,4);sheet.put(egg(true),1088,119,4)
 sheet.save(scratch+'/cuckoo.png')
}
