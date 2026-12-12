import png from 'pngjs'
import fs from 'node:fs'
import path from 'node:path'
const {PNG}=png
const colors=new Map()
export const rgba=(s)=>{
 if(typeof s==='number')return s
 if(!colors.has(s)){
 const hex=s.replace('#','')
 if(!/^[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$/.test(hex))throw Error('invalid paint '+s)
 colors.set(s,Buffer.from(hex.length===6?hex+'ff':hex,'hex').readUInt32LE())}
 return colors.get(s)
}
export const rand=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
export function mix(a,b,p){a=rgba(a);b=rgba(b);let x=0;for(let k=0;k<=24;k+=8)x|=Math.round((a>>k&255)*(1-p)+(b>>k&255)*p)<<k;return x>>>0}
export function brighten(a,v){return mix(a,v>0?'fff1b5':'151333',Math.abs(v))}
export class Ink{
 constructor(w,h,pal={},seed=1){this.w=w;this.h=h;this.pal=pal;this.buf=new Uint32Array(w*h);this.rand=rand(seed)}
 pick(list){return list[Math.floor(this.rand()*list.length)]}
 n(a,b){return a+Math.floor(this.rand()*(b-a+1))}
 p(x,y,c){x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<this.w&&y<this.h)this.buf[y*this.w+x]=rgba(c)}
 at(x,y){return this.buf[Math.round(y)*this.w+Math.round(x)]||0}
 rect(x,y,w,h,c){const a=Math.max(0,Math.round(x)),b=Math.min(this.w,Math.round(x+w));if(b<=a)return
 c=rgba(c);for(let j=Math.max(0,Math.round(y));j<Math.min(this.h,Math.round(y+h));j++)this.buf.fill(c,j*this.w+a,j*this.w+b)}
 line(x,y,b,d,c,width=1){
 let dx=b-x,dy=d-y,n=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))))
 for(let i=0;i<=n;i++)this.rect(x+dx*i/n,y+dy*i/n,width,width,c)}
 stroke(pts,c,w=1){for(let i=0;i<pts.length-2;i+=2)this.line(...pts.slice(i,i+4),c,w)}
 poly(pts,c){let hi=-Infinity,lo=Infinity
 for(let i=1;i<pts.length;i+=2){lo=Math.min(lo,pts[i]);hi=Math.max(hi,pts[i])}
 for(let y=Math.max(0,Math.ceil(lo));y<=Math.min(this.h-1,hi);y++){
 let xs=[];for(let i=0;i<pts.length;i+=2){let j=(i+2)%pts.length;let x1=pts[i],x2=pts[j],y1=pts[i+1],y2=pts[j+1];if((y1>y)!=(y2>y))xs.push(x1+(y-y1)*(x2-x1)/(y2-y1))}
 xs.sort((a,b)=>a-b);for(let i=0;i<xs.length;i+=2)this.rect(xs[i],y,xs[i+1]-xs[i],1,c)}
 }
 oval(x,y,rx,ry,c){for(let j=-Math.floor(ry);j<=ry;j++){let dx=Math.floor(rx*Math.sqrt(1-j*j/((ry+.24)**2)));this.rect(x-dx,y+j,2*dx+1,1,c)}}
 stamp(x,y,map,pal=this.pal,flip=false){
 const rows=typeof map==='string'?map.trim().split(/\s+/):map,w=Math.max(...rows.map(s=>s.length))
 for(const [i,row] of rows.entries())for(let k=0;k<row.length;k++){let g=row[k];if(g==='.'||g===' ')continue
 if(pal[g]===undefined)throw Error('missing '+g+' in '+row);this.p(x+(flip?w-1-k:k),y+i,pal[g])}
 }
 put(src,x,y,scale=1,convert=null){
 for(let j=0;j<src.h;j++)for(let i=0;i<src.w;i++){let c=src.buf[j*src.w+i];if(!c)continue;if(convert)c=convert(c,i,j);if(scale===1)this.p(x+i,y+j,c);else this.rect(x+i*scale,y+j*scale,scale,scale,c)}
 }
 crop(x,y,w,h){let a=new Ink(w,h);a.put(this,-x,-y);return a}
 flip(){let a=new Ink(this.w,this.h);this.buf.forEach((c,i)=>a.buf[i+this.w-1-2*(i%this.w)]=c);return a}
 save(file){fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,PNG.sync.write({width:this.w,height:this.h,data:Buffer.from(this.buf.buffer)},{filterType:0,deflateStrategy:0}))}
}
export const scratch=process.env.BB_SCRATCH || 'art-source/review'
