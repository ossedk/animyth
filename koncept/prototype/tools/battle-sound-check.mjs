// What the battle sounds like, measured: the device itself is kept silent, and the mix is read just before it.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {freshPage,origin} from './isolated-game.mjs';
const {chromium}=createRequire(import.meta.url)('playwright'),root=fileURLToPath(new URL('../',import.meta.url));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--mute-audio','--disable-background-networking','--autoplay-policy=no-user-gesture-required']});
const {page,errors}=await freshPage(browser,900,600,{ember:6},false,'',async p=>{
  await p.context().route(origin+'/assets/audio/**',r=>r.fulfill({path:root+new URL(r.request().url()).pathname.slice(1)}));
  await p.addInitScript(()=>{
    const connect=AudioNode.prototype.connect;
    AudioNode.prototype.connect=function(node,...rest){
      if(node!==this.context.destination)return connect.call(this,node,...rest);
      const c=this.context,ear=c.createScriptProcessor(1024,2,1),none=c.createGain();none.gain.value=0;window.tape=[];window.ac=c;
      ear.onaudioprocess=e=>{const l=e.inputBuffer.getChannelData(0),r=e.inputBuffer.getChannelData(1);let sum=0,top=0;for(let i=0;i<l.length;i++){sum+=l[i]*l[i]+r[i]*r[i];top=Math.max(top,Math.abs(l[i]),Math.abs(r[i]))}tape.push([e.playbackTime,Math.sqrt(sum/l.length/2),top])};
      connect.call(this,ear);connect.call(ear,none);connect.call(none,node);return node;
    };
  });
},{clockProbe:true});
const result=await page.evaluate(async()=>{
  const s=Animyth.soundscape,wait=ms=>new Promise(done=>setTimeout(done,ms));
  s.start();await wait(500);
  const db=v=>+(20*Math.log10(Math.max(v,1e-6))).toFixed(1);
  const heard=async(act,ms)=>{const from=ac.currentTime;act();await wait(ms+90);const part=tape.filter(x=>x[0]>=from);return{rms:db(Math.max(...part.map(x=>x[1]))),peak:db(Math.max(...part.map(x=>x[2])))}};
  s.scene('none');await wait(1300);
  const out={};
  // A step is measured inside a held breath, where wind and music are out of the way.
  const alone=async act=>{s.hold(.75);await wait(230);const heardIt=await heard(act,240);await wait(420);return heardIt};
  out.quiet=await alone(()=>{});
  for(const gait of ['trot','heavy','prowl','hop','float','flutter','swim','slither','roll','crab','march'])out['step-'+gait]=await alone(()=>s.step({gait,body:'stone',place:'bastion',weight:.6}),240);
  for(const place of ['ember','tide','grove','lumen','veil'])out['floor-'+place]=await alone(()=>s.step({gait:'heavy',body:'metal',place,weight:.9}),240);
  out.heart=await heard(()=>s.lastHeart({lane:1}),1000);out.lock=await heard(()=>s.lock({lane:1,seconds:.4}),450);out.unlock=await heard(()=>s.unlock({lane:1}),400);
  out.bridgeMine=await heard(()=>s.laneScore('taken',0,0),800);out.bridgeTheirs=await heard(()=>s.laneScore('taken',0,1),800);out.blow=await heard(()=>s.impactLayer(1),500);
  // The theme itself, then the breath before a blow, and its return with the blow.
  s.scene('battle');for(let n=0;n<60&&!(tape.at(-1)[1]>.004);n++)await wait(200);await wait(2600);
  const mean=(from,to)=>{const part=tape.filter(x=>x[0]>=from&&x[0]<to);return db(Math.sqrt(part.reduce((a,x)=>a+x[1]**2,0)/Math.max(1,part.length)))};
  const now=()=>ac.currentTime;
  let at=now();await wait(2500);out.theme=mean(at,at+2.4);
  at=now();s.hold(.34);await wait(420);out.breath=mean(at+.18,at+.36);
  s.impactLayer(1);await wait(1700);out.after=mean(at+1.0,at+2.0);
  const drums={};
  for(const [name,state] of Object.entries({early:{round:1,lead:0},middle:{round:4,lead:0},fifth:{round:5,lead:0},last:{round:6,lead:0},behind:{round:6,lead:-3},ahead:{round:6,lead:3}})){
    let beats=0;const make=ac.createGain.bind(ac);ac.createGain=()=>{beats++;return make()};s.standing({...state,rounds:6});await wait(1500);at=now();beats=0;await wait(2150);drums[name]={beats,level:mean(at,at+2.1)};ac.createGain=make;
  }
  out.drums=drums;const ear=s.tap();out.tap=ear?.stream.getAudioTracks().length;ear?.close();
  s.muteToggle();out.mutedTap=s.tap();s.step({});await wait(400);at=now();await wait(300);out.muted=mean(at,at+.3);
  return out;
});
for(const [name,value] of Object.entries(result))console.log(name.padEnd(14),JSON.stringify(value));
const steps=Object.entries(result).filter(([name])=>/^(step|floor)/.test(name));
for(const [name,{rms}] of steps){assert.ok(rms>result.theme-13,name+' can be heard under the music');assert.ok(rms<result.blow.rms-6,name+' stays under a blow')}
for(const name of ['heart','lock','unlock','bridgeMine','bridgeTheirs'])assert.ok(result[name].rms>-45&&result[name].peak<=0,name);
assert.ok(result.breath<result.theme-10,'the music holds its breath');assert.ok(result.after>result.theme-6,'and comes back');
const {early,middle,fifth,last}=result.drums;assert.equal(early.beats,0);assert.ok(middle.beats>0&&fifth.beats>middle.beats&&last.beats>fifth.beats,'the rhythm tightens');
assert.equal(result.tap,1);assert.equal(result.mutedTap,null);assert.ok(result.muted<-70);
assert.deepEqual(errors,[]);console.log('ok');await browser.close();
