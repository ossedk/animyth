// Device-only solo checkpoint. Replay the engine from a seed, never trust saved scores or HTML.
(() => {
  const {battle, cards, collection} = Animyth;
  const key = 'animyth.solo.v1';
  const random = seed => () => ((seed = (Math.imul(seed,1664525) + 1013904223) >>> 0) / 4294967296);
  const path = node => node ? node.realm + '-' + node.index : 'free';
  let run, previous = '', warned = false;
  function persist(data) {
    try {
      if (data) {
        const json = JSON.stringify(data);
        if (previous !== json) (globalThis.Animyth?.portal?.storage ?? globalThis.localStorage).setItem(key,json);
        previous = json;
      } else { (globalThis.Animyth?.portal?.storage ?? globalThis.localStorage).removeItem(key); previous = ''; }
    } catch {
      if (!warned) { warned = true; Animyth.ui?.say?.('ani','Device storage unavailable. Keep this tab open.',6000); }
    }
  }
  function start(index, options, node) {
    const [seed,nonce] = crypto.getRandomValues(new Uint32Array(2));
    const tactics = !options.lesson && Animyth.experiments?.enabled('tactics') === true;
    const relay = !!node && !options.lesson && !options.wayHome;
    run = {seed,relay,...(options.wayHome && {wayHome:true}),id: Date.now()+'-'+nonce, index, path:path(node), deck:options.deck,
      version:1, tactics, bridges:options.bridges===true, place: options.place ?? null, route:options.tide?.route ?? null,
      gifts:options.gifts[0], call:options.calls[0], realm:options.realms[0], rounds:[], plan:null};
    return battle.createMatch(index,{...options,tactics,relay,random:random(seed)});
  }
  function restore(options,node) {
    try {
      const r = JSON.parse((globalThis.Animyth?.portal?.storage ?? globalThis.localStorage).getItem(key));
      if (!r || (r.wayHome && !options.wayHome)) return null;
      if (r.path !== path(node) || r.id === collection.read().lastBattle || !/^\d+-\d+$/.test(r.id)
        || !Number.isInteger(r.seed) || !Number.isSafeInteger(r.index) || r.deck.length !== 12
        || new Set(r.deck).size !== 12 || !r.deck.every(id=>Object.hasOwn(cards,id))
        || r.rounds.length>5 || !r.gifts.every(id=>Object.values(Animyth.gifts).some(slot=>Object.hasOwn(slot,id)))
        || (r.call && !Object.hasOwn(Animyth.calls,r.call)) || (r.realm && !Object.hasOwn(Animyth.factions,r.realm))) throw Error();
      const config={...options,wayHome:r.version===1 && r.wayHome===true,bridges:r.version===1 && r.bridges===true && options.bridges===true,relay:!!node && r.relay===true && r.version===1,deck:r.deck,random:random(r.seed),gifts:[r.gifts,options.gifts[1]],
        calls:[r.call,options.calls[1]],realms:[r.realm,options.realms[1]],tactics:r.version===1 && r.tactics===true};
      if (r.version===1 && (r.place==null || Object.hasOwn(Animyth.factions,r.place))) config.place=r.place;
      // Reconstruct from the approved rules, never from a saved deck or scripted enemy plan.
      // Saves made before this experiment must still use the original opponents.
      if (node?.realm==='tide' && node.match) {
        const base=Animyth.campaign.paths.tide[node.index];
        const trial=r.version===1 && ['reef','channel'].includes(r.route);
        const rules=trial ? Animyth.tide.rules(node.index,r.route) : base.match();
        delete config.tide;
        Object.assign(config,rules);
      }
      let state = battle.createMatch(r.index,config);
      const wakes = state.sides[0].wakes;
      // Reconstruct the start of the last reveal to recover private draw
      // badges. The checkpoint itself still stores only the plans and seed.
      let priorHand = null;
      for (const plan of r.rounds) {
        priorHand = state.sides[0].hand;
        state = battle.resolveRound(state,[plan,battle.chooseBot(state,plan)],false).state;
        if (state.outcome !== null) throw Error();
      }
      battle.resolveRound(state,[r.plan,{}],false,false);
      run = r;
      return {state,plan:r.plan,wakes,index:r.index,priorHand};
    } catch { persist(null); return null; }
  }
  function checkpoint(state,plan) {
    if (!run || state.outcome !== null || state.round !== run.rounds.length+1) return;
    run.plan = {plays:[...plan.plays],wake:plan.wake,call:plan.call};
    persist(run);
  }
  function advance(plan,next) {
    if (!run || next.outcome !== null) return;
    run.rounds.push(plan);
    checkpoint(next,{plays:[],wake:null,call:null});
  }
  function advice(state) {
    const lane = state.sides[1].board.findIndex(row=>row.some(u=>u.boss));
    if (lane < 0) return null;
    const value = i=>battle.laneValue(state,i);
    if (state.rule === 'gate') {
      const sides = [0,1,2].reduce((n,i)=>n+(i===lane ? 0 : value(i)),0);
      return 'While Aegisaur stands, the middle is worth ' + value(lane) + '. Both sides together are worth ' + sides + '.';
    }
    return ({
      regrow:'Cindervale heals 2 each round. Strike together or take the side bridges.',
      noon:'Prismane has extra energy each round. Try two smaller legends on different bridges.',
      shadow:state.shadowSpent ? 'The shadow is gone. Lunessa cannot return again.' : 'Lunessa returns once. Try holding the side bridges.',
      tide:'Bulo gains 1 Power each round. Challenge it early or hold both sides.'
    })[state.rule] ?? 'Kazrith starts with extra Health. Try leading both side bridges.';
  }
  function participants(history,owned) {
    return [...new Set(history.flatMap(r=>r.events.filter(e=>e.type==='play' && e.side===0 && owned.has(e.id)).map(e=>e.id)))];
  }
  function buloGrowth() {
    const rules = Animyth.campaign.paths.tide.at(-1).match();
    let state = battle.createMatch(0,{...rules,place:'tide',random:random(1)});
    const powers = [];
    for (let round=1; round<=3; round++) {
      if (round>1) state = battle.resolveRound(state,[{},{}],false).state;
      powers.push(battle.power(state.sides[1].board.flat().find(unit=>unit.boss),[]));
    }
    return powers;
  }
  Animyth.journey={start,restore,buloGrowth,checkpoint,advance,advice,participants,
    get hasCheckpoint(){return !!run?.plan}, get id(){return run?.id}, finish(){run=null;persist(null)}};
})();
