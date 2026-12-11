import atlasUrl from '../assets/atlas.png'
import placesUrl from '../assets/places.png'
import data from '../assets/index.json'
import {clamp,type Point} from '../game/math'
const index=data.index as Record<string,number[]>
export const clocks=data.clocks
export const makeCanvas=(w:number,h:number)=>{
 const a=document.createElement('canvas');a.width=w;a.height=h;const c=a.getContext('2d')!;c.imageSmoothingEnabled=false;return c
}
export async function load(url:string){
 const a=new Image();a.src=url;await a.decode();return a
}
export const assets=async()=>Promise.all([load(atlasUrl),load(placesUrl)])
export class Pixel{
 white:HTMLCanvasElement
 constructor(public c:CanvasRenderingContext2D,public atlas:HTMLImageElement,public places:HTMLImageElement,white?:HTMLCanvasElement){
 if(white){this.white=white;return}
 const a=makeCanvas(atlas.width,atlas.height)
 a.drawImage(atlas,0,0);a.globalCompositeOperation='source-in';a.fillStyle='#fff5c5';a.fillRect(0,0,a.canvas.width,a.canvas.height)
 this.white=a.canvas
 }
 sprite(key:string,x:number,y:number,flip=false,flash=false,scale=1){
 const [sx,sy,w,h]=index[key]
 const c=this.c
 x=Math.round(x);y=Math.round(y)
 if(flip){c.save();c.translate(x*2+w*scale,0);c.scale(-1,1)}
 c.drawImage(flash?this.white:this.atlas,sx,sy,w,h,x,y,w*scale,h*scale)
 if(flip)c.restore()
 }
 rect(x:number,y:number,w:number,h:number,color:string){
 const c=this.c;c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))
 }
 oval(x:number,y:number,w:number,h:number,col:string){
 const jmax=Math.floor(h)
 for(let j=-jmax;j<=jmax;j++){
 const r=Math.floor(Math.sqrt(1-j*j/((h+.15)**2))*w);this.rect(x-r,y+j,r*2+1,1,col)}
 }
 line(x:number,y:number,tx:number,ty:number,col:string,thick=1,step=1,gap=0){
 const dx=tx-x,dy=ty-y,n=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))))
 const c=this.c;c.fillStyle=col
 for(let i=0;i<=n;i++)if(i%(step+gap)<step)c.fillRect(Math.round(x+dx*i/n),Math.round(y+dy*i/n),thick,thick)
 }
 ring(x:number,y:number,r:number,col:string,w=1,part=1){
 if(r<1)return
 const c=this.c;c.fillStyle=col
 for(let i=0;i<r*7*part;i++){const a=i/(r*7)*Math.PI*2-Math.PI/2
 c.fillRect(Math.round(x+Math.cos(a)*r),Math.round(y+Math.sin(a)*r),w,w)}
 }
 diamond(x:number,y:number,r:number,col:string){for(let i=-r;i<=r;i++)this.rect(x-r+Math.abs(i),y+i,(r-Math.abs(i))*2+1,1,col)}
 light(x:number,y:number,r:number,color:string){
 const c=this.c
 const m=c.createRadialGradient(x,y,0,x,y,r);m.addColorStop(0,color);m.addColorStop(1,'#00000000')
 c.save();c.globalCompositeOperation='lighter';c.fillStyle=m;c.fillRect(x-r,y-r,r*2,r*2);c.restore()
 }
 shadow(p:Point,width:number,below=9){this.oval(p.x+2,p.y+below,width,Math.max(2,width*.34),'#29122f55')}
 alpha(value:number,fn:()=>void){const c=this.c;c.save();c.globalAlpha*=clamp(value,0,1);fn();c.restore()}
}
export function cel(seq:number[],ms:number){
 let n=ms%seq.reduce((a,b)=>a+b,0)
 for(let i=0;i<seq.length;i++){if(n<seq[i])return i;n-=seq[i]}
 return 0
}
