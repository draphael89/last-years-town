import type {Hero} from './types'
import type {Material} from './items'

// The apple or the mill comes first. One folded charge may wait behind it,
// including a projectile touched earlier or later during that same jink.
export function deliver(p:Hero,mat:Material,count:number,terrain=false){
 if(!terrain&&p.priority&&p.stamp){
 p.fold={mat,count}
 return
 }
 if(terrain&&p.stamp&&(p.priority||p.dash&&p.tagged)&&!p.fold){
 p.fold={mat:p.stamp,count:p.counter}
 }
 p.priority=terrain
 p.stamp=mat
 p.counter=count
}
export function discharge(p:Hero){
 if(!p.stamp||--p.counter>0)return
 p.stamp=p.fold?.mat??null
 p.counter=p.fold?.count??0
 p.fold=undefined
 p.priority=false
}
