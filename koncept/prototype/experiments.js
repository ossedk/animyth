// Release controls. Ship a new version of this small file to pause a flag.
// AB is the combined release on both hosted editions, not a split test.
// A separate randomized phase, when configured, replaces it for NEW starts only.
// Local preview ?trial=A, B, AB, all, control. Never accept query overrides in production.
(() => {
  const A = Animyth, query = new URLSearchParams(location.search);
  const local = ['127.0.0.1','localhost','[::1]'].includes(location.hostname);
  const portal = !!A.portal?.active;
  const config = { phase: 'control', percent: 0, acceptedA: false, release:'AB',
    pilots: { tactics:false, tide:true, replay:true },
    allow: { A:true, B:true, tactics:true, tide:true, replay:true, challenges:true } };
  const test = local && query.get('trial');
  const phase = test && ['A','B','AB','all','control'].includes(test) ? test : null;
  const control = local && query.has('disable') ? query.get('disable').split(',') : [];
  const shared = !portal && ['wave-1','wave-2'].includes(query.get('challenge')) &&
    config.allow.challenges && phase!=='control' && !control.includes('challenges');
  const continuation = !portal && query.get('fromCrossing')==='1';
  const baseKey = 'animyth-local.start.v2.'+(portal?'portal':'site');
  // Never overwrite an existing first-game cohort when somebody follows a link.
  const key = baseKey + (shared || continuation ? '.crossing' : '');
  const day = 864e5, now = () => Date.now();
  const read = () => {
    try {
      const row = JSON.parse(localStorage.getItem(key));
      return row && Number.isFinite(row.at) && row.seen && row.pending &&
        typeof row.seen==='object' && typeof row.pending==='object' ? row : null;
    } catch { return null; }
  };
  const crossingSteps = ['challenge','picked','continue','played'];
  const gameSteps = ['start','first','result','lost','won','second','pack','d1','d7','error','lostGl','restored'];
  const previewOnly = local && query.has('study') || ['try','fullIntro','place','warden'].some(name=>query.has(name));
  let saved = read(), volatile = false, measuring=false, ready, locks;
  try { locks=navigator.locks; } catch { /* blocked in some embedded contexts */ }
  // A mutation only touches local storage. Never wait for the network while
  // holding this lock. The game also runs if the browser blocks storage.
  function change(fn) {
    const run = () => { refresh(); return fn(); };
    if (!locks?.request) return run();
    // A portal can expose Web Locks while blocking requests for its origin.
    const fallback=()=>{locks=null;return run();};
    try { return locks.request(key,run).catch(fallback); }
    catch { return fallback(); }
  }
  function save() {
    try { localStorage.setItem(key,JSON.stringify(saved)); volatile=false; }
    catch { volatile=true; }
  }
  function refresh() { if (!volatile) saved=read(); }
  const enabled = feature => {
    if (!config.allow[feature] || control.includes(feature)) return false;
    if (feature === 'A' || feature === 'B') {
      // A loaded game keeps its own progression, not this device's previous
      // onboarding assignment. A recorded firstGift is honoured by app.js.
      if (saved?.excluded && !phase) return false;
      const arm = phase || saved?.arm || 'control';
      return arm==='all'||arm==='AB'||arm===feature||(feature==='A' && config.acceptedA && !phase && arm!=='A0');
    }
    // Tide and memories are available to existing players too. Journey.restore
    // uses the checkpoint's rules for a battle that already started.
    // The tactical opponent remains an independent, opt-in trial.
    if (feature === 'tactics') return phase === 'all' || config.pilots.tactics;
    if (feature === 'challenges') return phase !== 'control' && !portal;
    return phase !== 'control' && (local || config.pilots[feature] === true);
  };
  const url = local ? 'http://127.0.0.1:8766/rival/count' : portal ? 'https://play.animyth.gg/painter/rival/count' : '/painter/rival/count';
  // A random receipt is unique to ONE event. It is never re-used for a different step.
  let sending=false, timer;
  async function flush() {
    if (sending || !saved || volatile || navigator.onLine===false) return;
    sending=true;
    try {
      await change(()=>{});
      const batch = Object.entries(saved?.pending ?? {});
      if (!batch.length || now()-saved.at > 14*day) return;
      const {start,arm,form,source} = saved;
      const result = await fetch(url,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true,
        headers:{'content-type':'text/plain'},body:JSON.stringify({cohort:{start,arm,form,source,events:batch}})});
      if (!result.ok || (await result.json()).accepted!==batch.length) return;
      await change(()=>{
        if(!saved || saved.start!==start) return;
        for(const [name,receipt] of batch) if(saved.pending[name]===receipt) delete saved.pending[name];
        save();
      });
    } catch { /* Retry the same receipts after visibility/network returns. */ }
    finally {
      sending=false;
      if (saved && Object.keys(saved.pending).length && now()-saved.at<14*day) schedule(30000);
    }
  }
  function schedule(ms=1200) { clearTimeout(timer); timer=setTimeout(flush,ms); }
  function record(step) {
    if (!measuring || !saved || saved.excluded || saved.seen[step] || volatile || !globalThis.crypto?.randomUUID) return;
    const crossing=saved.arm==='challenge';
    if (!(crossing ? crossingSteps : gameSteps).includes(step)) return;
    if (step==='start') {
      // The title or the starter cards can actually be used now. Start the
      // return window here, even if a background tab spent a day loading.
      saved.at=now();
      saved.start=new Date(saved.at).toISOString().slice(0,10);
    } else if ((!crossing && !saved.seen.start) || now()-saved.at>=8*day) return;
    if (step==='second' && (!saved.seen.won || now()-saved.at>=day)) return;
    if (step==='lost' && saved.seen.won) return;
    saved.seen[step]=true;
    saved.pending[step]=saved.receipts?.[step] ?? crypto.randomUUID();
    if(saved.receipts) delete saved.receipts[step];
    if(step==='start') saved.startReceipt=saved.pending.start;
    if(step==='first' || step==='result') delete saved.startReceipt;
    save();schedule();
  }
  function mark(step) { return change(()=>record(step)); }
  function start() {
    if(!measuring || shared || continuation) return;
    if(document.hidden) {
      document.addEventListener('visibilitychange',start,{once:true});
      return;
    }
    return mark('start');
  }
  function action(step,hadPlay=true) {
    if(!hadPlay) return;
    return change(()=>{
      if(!saved||saved.excluded)return;
      if(saved.arm==='challenge'){if(saved.seen.continue)record('played');return;}
      const age=(now()-saved.at)/day;
      if(age>=1&&age<2) record('d1');
      if(age>=7&&age<8) record('d7');
      if(step?.realm!=='ember')return;
      if(step.index===0) record('first');
      if(step.index===1) record('second');
    });
  }
  function result(step,outcome) {
    if(step?.realm!=='ember'||step.index!==0) return;
    return change(()=>{
      if(!saved?.seen?.result){record('result');if(outcome!==1)record('lost');}
      if(outcome===1) record('won');
    });
  }
  function exclude() {
    // An explicit login can happen well after the first impression. Cancel
    // that exact start, even if it is in flight. A real match already played
    // stays in the cohort; subsequent activity on a different save does not.
    return change(()=>{
      if(!saved || saved.excluded || saved.arm==='challenge') return;
      const receipt=saved.startReceipt ?? saved.pending.start;
      const cancel=receipt && !saved.seen.first && !saved.seen.result && now()-saved.at<14*day;
      saved.excluded=true;
      if(cancel) saved.pending={cancel:receipt};
      delete saved.startReceipt;
      delete saved.receipts;
      save();schedule(0);
    });
  }
  function boot(){
    if (previewOnly || A.portal?.party) return;
    if(saved && !(shared && now()-saved.at>=8*day)) {
      measuring=!saved.excluded;
      if(now()-saved.at>=14*day && (saved.startReceipt || saved.receipts || Object.keys(saved.pending).length)){
        // Keep the assigned interface stable without retaining expired receipts.
        delete saved.startReceipt;
        delete saved.receipts;
        saved.pending={};
        save();
      }
      if(Object.keys(saved.pending).length) schedule();
      return;
    }
    if(continuation && !shared)return;
    const profile=A.collection.read();
    const eligible = !A.ui?.pending?.() && !profile.matches && !profile.starterOpened &&
      !profile.firstJourney && !profile.firstGift && !A.awakener?.get?.() && !A.intro?.seen?.();
    // A prior standalone crossing or an invalid/test entry must never lock
    // somebody out of a future, independent first campaign.
    if(!eligible&&!shared) return;
    const randomized = !shared && !phase && ['A','B'].includes(config.phase);
    const bucket = randomized ? Math.floor(Math.random()*100) : null;
    let arm = 'control';
    if (shared) arm='challenge';
    else if (phase) arm=phase==='all'?'AB':phase;
    else if (randomized) {
      if (bucket<config.percent) arm=config.phase+(Math.random()<.5?'0':'');
    } else if (!local && config.release==='AB' && config.allow.A && config.allow.B) {
      arm='AB';
    }
    const from = (query.get('utm_source')||query.get('from')||'').toLowerCase();
    const source = portal?'portal':!from?'site':['slowden','playmint'].includes(from)?from:'unknown';
    const at = now();
    saved = {at,bucket,start:new Date(at).toISOString().slice(0,10),arm,source,
      form:matchMedia('(pointer:coarse)').matches?'mobile':'desktop',pending:{},seen:{}};
    // Browsers without Web Locks can still retry and share one random UUID
    // per step across tabs. These are unrelated and stay out of cloud saves.
    if(!locks?.request && globalThis.crypto?.randomUUID)
      saved.receipts=Object.fromEntries((shared?crossingSteps:gameSteps).map(name=>[name,crypto.randomUUID()]));
    save();
    measuring=true;
    if(shared)record('challenge');
  }
  A.experiments = {enabled,mark,start,action,result,exclude,flush,get ready(){return ready;}};
  addEventListener('animyth:boot',()=>{ready=change(boot);},{once:true});
  addEventListener('pagehide',flush);
  addEventListener('online',flush);
  document.addEventListener('visibilitychange',()=>document.hidden?flush():schedule());
  addEventListener('animyth:deferred-pack-done',()=>mark('pack'));
  for(const [event,name] of [['error','error'],['unhandledrejection','error'],['webglcontextlost','lostGl'],['webglcontextrestored','restored']])
    addEventListener(event,e=>{if(!e.target?.dataset?.freed)mark(name);},true);
})();
