// Cache 24 camera views of each existing Tripo GLB for phones without usable
// GPU acceleration. No geometry, textures or player portraits are generated.
import {createRequire} from 'node:module';
import {writeFile,readdir} from 'node:fs/promises';
const {chromium}=createRequire(import.meta.url)('playwright');
const url=new URL(process.argv[2]||'http://127.0.0.1:18855/');
if(!['127.0.0.1','localhost'].includes(url.hostname))throw Error('Use a local build');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader','--mute-audio']});
try {
 // Reduced motion keeps the rigged heroes in their standing pose for every angle.
 const p=await browser.newPage({viewport:{width:336,height:400},reducedMotion:'reduce'});
 await p.route('**/views',route=>route.fulfill({contentType:'text/html',body:'<style>body{margin:0}canvas{width:336px;height:400px}</style><canvas></canvas><script src="wardrobe.bundle.js"></script>'}));
 await p.goto(new URL('views',url).href);
 await p.evaluate(()=>{
   const canvas=document.querySelector('canvas'),context=canvas.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true});
   if(!context)throw Error('WebGL unavailable');
   window.view=AnimythFigure.mount(canvas,()=>{throw Error('View failed')});
 });
 // Every split Tripo hero; pass names after the URL to redo only those.
 const only=process.argv.slice(3);
 const keys=(await readdir(new URL('../assets/awakener/tripo/',import.meta.url))).filter(f=>/^hero-.+\.glb$/.test(f)).map(f=>f.slice(0,-4)).filter(k=>!only.length||only.includes(k));
 for(const key of keys){
   const uri=await p.evaluate(async key=>{
     const src=document.querySelector('canvas');
     const sheet=document.createElement('canvas');
     sheet.width=336*6;sheet.height=400*4;
     const ctx=sheet.getContext('2d');
     await view.update('/assets/awakener/tripo/'+key+'.glb');
     for(let i=0;i<24;i++){
       view.turn(i===0?0:Math.PI/12);
       await new Promise(requestAnimationFrame);
       ctx.drawImage(src,(i%6)*336,Math.floor(i/6)*400,336,400);
     }
     if(!ctx.getImageData(168,0,1,400).data.some((v,i)=>i%4===3&&v))throw Error('Blank frame');
     return sheet.toDataURL('image/webp',.94);
   },key);
   if(!uri.startsWith('data:image/webp'))throw Error('WebP required');
   const data=Buffer.from(uri.split(',')[1],'base64');
   await writeFile(new URL('../assets/awakener/tripo/'+key+'-views.webp',import.meta.url),data);
   console.log(key,data.length);
 }
}finally{await browser.close()}
