import {vec,type Point} from './math'
import type {Material} from './items'
import type {Ray} from './patterns'
import type {Year} from './history'
export type Kind='pangolin'|'cicada'|'heron'|'dormouse'|'beaver'|'squirrel'|'baker'|'fisher'|'barnaby'|'shrike'|'hare'|'crow'|'cuckoo'
export type Attack='parcel'|'chorus'|'shiver'|'parade'|'rinse'|'linen'|'tracks'|'scrump'|'surge'|'band'|'lob'|'dive'|'cart'|'fan'|'stamp'|'copy'|'pin'|'sweep'|'wheel'|'call'|'hedge'|'brood'
export type Enemy=Point&{
 forwarded?:boolean,impact?:{angle:number,force:number},pools?:Point[],blind?:number,detour?:Point[],meter?:boolean,id:number,kind:Kind,hp:number,max:number,r:number,age:number,wait:number,cd:number,cycle:number,attack:Attack|null,
 wind:number,duration:number,heading:number,target:Point,charge:number,flash:number,pin:number,stun:number,dir:number,walk:number,path:Point[],rays:Ray[],traces:Point[][],load:number,coat:number,alt:boolean,knock:Point,strikes:number
}
export type Shot=Point&{registered?:boolean,countable?:boolean,letter?:'sealed'|'opened',partner?:boolean,pierce?:boolean,plant?:boolean,chain?:boolean,orbit?:number,id:number,v:Point,r:number,age:number,life:number,mat:Material|null,bounce:number,damage:number,owner:'nell'|Kind,echo:boolean,tool:number,hits:number[],curve:number,start:Point,travel:number,returning:boolean,homing:number,bee:boolean}
export type Delay=Point&{kind:'echo'|'cider'|'lob'|'enemyEcho'|'barbs'|'seal'|'wind'|'sickle',left:number,total:number,angle:number,origin:Point,owner:Shot['owner'],power:number}
export type FxName='settle'|'reply'|'cut'|'fire'|'crack'|'hit'|'snap'|'puff'|'tap'|'jump'|'step'|'burst'|'defeat'|'ouch'|'heart'|'steal'|'beat'|'reload'|'ready'|'warning'|'release'|'nail'|'pry'|'choose'|'drop'|'clear'|'spring'|'paper'|'water'|'bank'|'stomp'|'splash'|'start'|'victory'|'speak'
export type Fx=Point&{contact?:{id:number,tick:number,hits:number,force:number,dx:number,dy:number},letters?:Point[],name:FxName,angle:number,tone:string,amount:number,material?:Material|null}
export type Hero=Point&{
 hp:number,max:number,angle:number,walk:number,moving:boolean,travel:number,dash:number,dashAngle:number,dashCD:number,bend?:number,rollAim?:Point,cut?:boolean,registered?:boolean,address?:Point,bufferAngle?:number,fireAngle?:number,inv:number,kick:number,hurt:number,coat:number,
 item:number,load:number[],cd:number,reload:number,offered:boolean,priority?:boolean,fold?:{mat:Material,count:number},stamp:Material|null,perks:number[],pocket:number[],buffer:number,shoot:number,tagged:boolean,bonus:number,nextEcho:boolean,counter:number,momentum:number,focus:number,snap:boolean,spent:boolean,swapCD:number,swapQueued:boolean,feedback:number,result:'early'|'late'|'gold'|''
}
export type Pad={x:number,y:number,aim:Point|null,shoot:boolean,dodge:boolean,use:boolean,pin:boolean,reload:boolean,swap:boolean}
export const idle=():Pad=>({x:0,y:0,aim:null,shoot:false,dodge:false,use:false,pin:false,reload:false,swap:false})
export type Option={name:string,description:string,icon?:string,action:()=>void}
export type Dialog={id:string,by:string,title:string,body:string,choices:Option[],cancel?:boolean}
export type Action=Point&{label:string,key?:string,reach:number,id:string,act:()=>void}
export type Stage='home'|'fight'|'tenant'|'duel'|'boss'|'clear'|'lost'|'won'
export type Floor=0|1|2|3|4
export type Place='summer'|'spring'|'autumn'|'orchard'|'mill'|'rain'|'works'|'post'
export type Room={index:Floor,place:Place,name:string,old:Year|null,wet:boolean,seed:number,boarded:boolean}
export const hero=():Hero=>({...vec(256,201),hp:6,max:6,angle:0,walk:0,moving:false,travel:0,dash:0,dashAngle:0,dashCD:0,inv:0,kick:0,hurt:0,coat:0,item:0,load:[8,6,4,3,5,5,4],cd:0,reload:0,offered:false,stamp:null,perks:[],pocket:[0],buffer:0,shoot:0,tagged:false,bonus:0,nextEcho:false,counter:0,momentum:0,focus:0,snap:false,spent:false,swapCD:0,swapQueued:false,feedback:0,result:''})
