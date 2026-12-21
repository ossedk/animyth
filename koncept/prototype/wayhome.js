// The Way Home. Versioned by the roster. Pure reward logic shared by the client and the rival server.
(() => {
  const A = globalThis.Animyth;
  if (!A?.wayHomeEnabled) return;
  const realms = ['bastion','ember','grove','lumen','veil','tide'];
  const fixed = [
    ['clapper','wicket','pennykin'], ['snuffin','scuttlejaw','kettlekit'], ['dewlap','loftling','burrby'],
    ['lenslet','prismill','filament'], ['silkin','sootveil','mimble'], ['skifflet','moorla','reedpip'],
  ];
  const groups = realms.map(realm => A.playable.filter(id => A.cards[id].wave === 2 &&
    A.cards[id].faction === realm && !['tovo','marn'].includes(id)));
  const count = (data,i) => Math.min(3, Math.max(0, data.step - 1 - i*3));
  const options = i => groups[i].filter(id => !fixed[i].includes(id));
  // 18 first crossings followed by two return challenges per realm.
  // Keep only the player's decisions, never the hands, scores or opponent.
  function proof(index, raw) {
    const full=index%3===2;
    if (!Array.isArray(raw?.rounds) || raw.rounds.length!==(full?6:1)) return null;
    const result={rounds:[]};
    if (full) {
      if (!Number.isInteger(raw.seed) || raw.seed<0 || raw.seed>0xffffffff) return null;
      result.seed=raw.seed;
      if (raw.deck!=null) {
        if (!Array.isArray(raw.deck) || raw.deck.length!==12 || new Set(raw.deck).size!==12 ||
            raw.deck.some(id=>!A.playable.includes(id)) || raw.mix!=null) return null;
        result.deck=raw.deck.slice();
      } else if (raw.mix!=null) {
        if (!Number.isInteger(raw.mix) || raw.mix<0) return null;
        result.mix=raw.mix;
      }
      if (raw.call!=null) {
        if (typeof raw.call!=='string' || !Object.hasOwn(A.calls,raw.call)) return null;
        result.call=raw.call;
      }
    }
    for (const entry of raw.rounds) {
      const turn=Array.isArray(entry) ? {wake:entry[0],call:entry[1],plays:entry.slice(2).map(p=>({
        id:p?.[0],lane:p?.[1],...(p?.[2]===true?{cover:true}:{destination:p?.[2]})}))} : entry;
      if (!Array.isArray(turn?.plays) || turn.plays.length>6) return null;
      const lane=n=>Number.isInteger(n) && n>=0 && n<=2;
      const plan={plays:[]};
      for (const play of turn.plays) {
        if (!A.playable.includes(play?.id) || !lane(play.lane) ||
            (play.cover!=null && play.cover!==true) || (play.destination!=null && !lane(play.destination))) return null;
        plan.plays.push({id:play.id,lane:play.lane,...(play.cover && {cover:true}),
          ...(play.destination!=null && {destination:play.destination})});
      }
      if (turn.wake!=null) {
        if (!A.playable.includes(turn.wake)) return null;
        plan.wake=turn.wake;
      }
      if (turn.call!=null) {
        if (!lane(turn.call)) return null;
        plan.call=turn.call;
      }
      result.rounds.push(plan);
    }
    return result;
  }
  function clean(raw) {
    const d = { step: Number.isInteger(raw?.step) ? Math.min(19,Math.max(0,raw.step)) : 0 };
    d.picks = groups.map((_,i) => [...new Set(Array.isArray(raw?.picks?.[i]) ? raw.picks[i].filter(id => options(i).includes(id)) : [])].slice(0,count(d,i)));
    d.badges = groups.map((_,i) => count(d,i)===3 && Number.isInteger(raw?.badges?.[i]) ? raw.badges[i]&3 : 0);
    d.companion = d.step === 19 && fixed.flat().includes(raw?.companion) ? raw.companion : null;
    d.rescue = d.step && A.playable.includes(raw?.rescue) ? raw.rescue : null;
    if (Array.isArray(raw?.proofs)) d.proofs=Array.from(raw.proofs.slice(0,30),(mark,j)=>
      proof(j<18?j:Math.floor((j-18)/2)*3+(j-18)%2,mark));
    return d;
  }
  function earned(d) {
    if (!d.step) return [];
    const ids = ['tovo'];
    groups.forEach((_,i) => {
      const picks = d.picks[i];
      ids.push(...fixed[i].slice(0,count(d,i)),...picks);
      if (picks.length===3) options(i).filter(id=>!picks.includes(id)).forEach((id,j)=>{
        if (d.badges[i] & (1<<j)) ids.push(id);
      });
    });
    if (d.companion) ids.push('marn');
    return ids;
  }
  function progress(raw, action) {
    const d = clean(raw);
    const {type, index, card} = action;
    if (type==='begin' && !d.step) d.step=1;
    if (type==='finish' && !d.companion && d.step===19) d.companion=card;
    if (type==='rescue' && !d.rescue) d.rescue=card;
    if (type==='clear' && index===d.step-1 && index>=0 && index<18) d.step++;
    if (type==='choose' && groups[index] && !earned(d).includes(card)) d.picks[index].push(card);
    if (type==='badge' && groups[index] && d.picks[index].length===3 && [0,1].includes(action.badge)) d.badges[index] |= 1<<action.badge;
    if (Number.isInteger(action.crossing) && action.crossing>=0 && action.crossing<18 && action.proof) {
      const slot=type==='badge'?18+2*index+action.badge:action.crossing;
      const value=proof(action.crossing,action.proof);
      if (value) {
        const records=d.proofs??=[];
        records[action.crossing]??=value;
        records[slot]=value;
      }
    }
    return clean(d);
  }
  // Keep the entire collection below the shared 20 KB request limit.
  function sync(data) {
    const d=clean(data);
    for (const mark of d.proofs??[]) if (mark) mark.rounds=mark.rounds.map(({wake,call,plays})=>
      [wake??null,call??null,...plays.map(p=>[p.id,p.lane,...(p.cover?[true]:p.destination==null?[]:[p.destination])])]);
    return d;
  }
  A.wayHome = {realms,groups,fixed,count,options,clean,earned,progress,sync};
})();
