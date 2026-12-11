import {Ink,scratch} from './ink.mjs'
import {nell} from './nell.mjs'
const a=new Ink(5*40*6,40*6)
a.rect(0,0,a.w,a.h,'94a354')
for(let v=0;v<5;v++)a.put(nell(v).crop(4,3,40,40),v*240,0,6)
a.save(scratch+'/keys.png')
