// From prototype: node tools/cut-memories.mjs [shot ...]. Uses the offline
// character animation masters, plus a few inserts from the original release.
import { execFileSync } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';
const root = '../story-films/chapters/encore/';
const base = 'assets/story/film/';
const originals = ['crossing','missing','threshold','silver','unwritten','names','goodnight','vigil','bud','snowbound','message'];
const edits = Object.fromEntries(originals.map(name=>[name,[[name]]]));
// Respect the voice takes. Each array is [source, in, out, length on screen].
// We cut to the warden's reaction at the end of the companion's movement.
for(const friend of ['ombi','mossum','rillik']) {
  edits['answer-'+friend]=[['answer-'+friend]];
  edits['coal-'+friend]=[['coal-'+friend,0,3.55],['breath',0,4.35]];
}
edits.sheltered=[['haven',0,4.1],['sheltered']];
edits.choir=[['dust',3.3,6],['windows',0,6,6.35]];
edits.counting=[['moon'],['ripple',0,3]];
edits.postmark=[['lamp',3.25,5.9],['letter',0,1.9]];
edits.knocks=[['bastion',0,2.1],['gate',0,1.85,2.6]];
// Cut out the cinematic mattes before reframing for phones.
const heights = {bud:644,message:636,'answer-ombi':642,'answer-rillik':606,'coal-mossum':686,'coal-ombi':632,
  'coal-rillik':626,crossing:638,missing:666,silver:626};
function encode(name, cuts) {
  const sources=[], filters=[], parts=[];
  for(const [i,[id,start=0,end=6,length=end-start]] of cuts.entries()){
    const raw = root+id+'.mp4';
    const src = existsSync(raw) ? raw : base+'hd/'+id+'.mp4';
    if (!existsSync(raw) && originals.includes(id)) throw Error('Missing master '+raw);
    if (!existsSync(raw) && (id.startsWith('coal-') || id.startsWith('answer-') || ['sheltered','ripple'].includes(id))) throw Error('Missing master '+raw);
    sources.push('-ss',start,'-t',end-start,'-i',src);
    const crop = heights[id] ? 'crop=1280:'+heights[id]+',' : '';
    filters.push('['+i+':v]'+crop+'setpts=(PTS-STARTPTS)*'+length/(end-start)+',fps=24,scale=1152:576:force_original_aspect_ratio=increase:flags=lanczos,crop=1152:576,setsar=1,format=yuv420p[v'+i+']');
    parts.push('[v'+i+']');
  }
  filters.push(parts.join('')+'concat=n='+parts.length+':v=1:a=0,split[large][base]');
  filters.push('[base]scale=672:336:flags=lanczos[small]');
  const total = cuts.reduce((s,[id,a=0,b=6,d=b-a])=>s+d,0);
  const target = key=>base+key+'/'+name+'.mp4';
  const output = (key,track,crf,budget)=>{
    const rate = Math.floor(budget*8/(total+.75));
    return ['-map','['+track+']','-an','-sn','-map_metadata','-1','-c:v','libx264','-preset','medium','-profile:v','main','-threads','3',
      '-crf',crf,'-maxrate',rate+'k','-bufsize',rate+'k','-g',48,'-movflags','+faststart',target(key)];
  };
  execFileSync('ffmpeg',['-v','error','-y','-filter_complex_threads',3,...sources,'-filter_complex',filters.join(';'),
    ...output('hd','large',19,1670),...output('sm','small',22,546)].map(String),{stdio:'inherit'});
  const hd=statSync(target('hd')).size,sm=statSync(target('sm')).size;
  if(hd>=1800000 || sm>=600000) throw Error('Budget exceeded by '+name);
  console.log(name,total,hd,sm);
}
for (const name of process.argv.length>2 ? process.argv.slice(2) : Object.keys(edits)) {
  if(!edits[name]) throw Error('Unknown shot '+name);
  encode(name, edits[name]);
}
