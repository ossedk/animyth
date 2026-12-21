// Rival matches (step 1 of the PvP plan): you meet another player's stored deck, played by the computer.
// The server keeps the match and the league; this file is the door to it and the panel that shows where you stand.
// Nothing personal leaves the device: a random account id, the two name words as numbers, a ready-made look, the deck.
// Open to every player who has an Awakener and three battles behind them.
(() => {
  const A = window.Animyth, KEY = 'animyth.rival.v1', ME = 'animyth.rival.me', OPENED = 'animyth.rival.opened';
  // On a developer's own machine another local server can be named, for tests.
  const portal = A.portal?.storage;
  const BASE = portal ? 'https://play.animyth.gg/painter/rival' : /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? (() => { try { return localStorage.getItem('animyth.rival.base'); } catch { return null; } })() ?? 'http://127.0.0.1:8766/rival' : '/painter/rival';
  // The SDK save holds a random namespace only. Anonymous arena credentials stay on
  // this device, isolated between profiles. A blocked third-party store lasts one tab.
  const slot = 'animyth.arena.slot', memory = new Map();
  function localKey(key, create = false) {
    if (!portal) return key;
    let id = portal.getItem(slot);
    if (!id && create) { id = crypto.randomUUID(); portal.setItem(slot, id); }
    return id ? key + '.' + id : null;
  }
  const store = {
    get(key) {
      const id = localKey(key);
      if (!id) return null;
      if (memory.has(id)) return memory.get(id);
      try { return JSON.parse(localStorage.getItem(id)); } catch { return null; }
    },
    set(key, value) {
      const id = localKey(key, true);
      try { localStorage.setItem(id, JSON.stringify(value)); memory.delete(id); } catch { memory.set(id, value); }
    },
    remove(key) {
      const id = localKey(key);
      if (id) { memory.delete(id); try { localStorage.removeItem(id); } catch {} }
    },
  };
  const ready = () => (!A.portal?.active || (portal && A.portal.state.mirror)) && Boolean(A.awakener?.get?.()) && (A.collection?.read().matches ?? 0) >= 3;
  const roman = ['I', 'II', 'III'];
  const place = me => me.tier ? `${me.leagueName} ${roman[me.tier - 1]}` : `${me.leagueName} · ${me.into} points`;
  let streakHere = 0;

  // Opening Rivals and preparing a seat also wait on the account, collection and deck.
  // Bound both headers and body. A timeout does not mean a write is safe to repeat.
  const timed = new Set(['/account', '/collection', '/deck', '/me', '/hide', '/board', '/public-name', '/round']);
  async function ask(path, body = {}, account = store.get(KEY)) {
    if (A.wayHomeEnabled && ['/collection','/deck','/match','/friend/match','/round','/public/decks'].includes(path))
      body = { ...body, bridgeVersion: 1, wayHomeVersion: 1 };
    const controller = path.startsWith('/live/') || timed.has(path) ? new AbortController() : null;
    const timer = controller && setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch(BASE + path, { method: 'POST', signal:controller?.signal, credentials: 'omit', referrerPolicy: 'no-referrer', headers: { 'content-type': 'application/json', ...(account ? { authorization: `Bearer ${account.id}.${account.secret}` } : {}) }, body: JSON.stringify(body) });
      if (response.ok) return await response.json();
      const answer = await response.json().catch(() => ({}));
      throw Object.assign(new Error(answer.error ?? 'server'), { status: response.status, answer });
    } finally { if (timer) clearTimeout(timer); }
  }
  // The account is made the first time it is needed, and remade if the server no longer knows it.
  async function account(fresh = false) {
    let mine = fresh ? null : store.get(KEY);
    if (!mine) { mine = await ask('/account', {}, null); store.set(KEY, mine); }
    return mine;
  }
  async function withAccount(run) {
    await account();
    try { return await run(); } catch (error) { if (error.status !== 401) throw error; await account(true); return run(); }
  }
  // What others may see of me: the deck, the gifts, the Call, and a ready-made look (never a picture I painted myself).
  function mine(hidden) {
    const hero = A.awakener.get(), look = /(?:^|\/)assets\/awakener\/ready\/([a-z-]+)\.webp$/.exec(hero.portrait ?? '')?.[1] ?? null;
    const deck = A.collection.deck() ?? A.starterDeck, progress=A.collection.read(), {cards,bond}=progress;
    const copies = Object.fromEntries(deck.map(id => [id, { keepsake:hidden?null:A.studio.publicBond(id,progress), bond: bond[id], edition: cards[id]?.edition, serial: cards[id]?.serial }]));
    const item = A.awakener.artifact();
    const artifact = item && { material: item.material, shape: item.shape, realm: item.realm, name: item.name };
    return { deck, copies, artifact, sigil:hero.sigil, build: A.awakener.build(), call: A.awakener.call(), realm: hero.realm, name: hero.name, portrait: look, hidden };
  }
  // The server keeps its own copy of the collection, so a deck can only hold legends the player really has.
  const sync = () => {
    const { cards, wayHome } = A.collection.read();
    return ask('/collection', { ...(A.wayHomeEnabled && { wayHome:A.wayHome.sync(wayHome) }),
      cards: Object.fromEntries(Object.entries(cards).filter(([id])=>!A.wayHomeEnabled || A.cards[id].wave===1)
        .map(([id, entry]) => [id, { copies: entry.copies, finish: entry.finish }])) });
  };
  // What the server says about me is remembered here: the league opens outfits, and a chapter's outfit comes home.
  function remember(me) {
    store.set(ME, { league: Math.max(me.league, store.get(ME)?.league ?? 0), outfits: me.outfits ?? [], chapter: me.chapter ?? 1, calls: me.calls ?? [], callProgress: me.callProgress ?? null,
      // What the hub's arena card shows until the arena is opened again: where I stand now, this week and this chapter.
      now: { league: me.league, leagueName: me.leagueName, tier: me.tier, into: me.into, week: me.week ?? 0, pieces: me.pieces ?? [], piecesNeeded: me.piecesNeeded ?? 3, weeksLeft: me.weeksLeft, chapterOutfit: me.chapterOutfit, at: Date.now() } });
    for (const id of me.outfits ?? []) A.collection.addOutfit(id);
    hubCard();
    return me;
  }
  // Packs: once a player has a rival record, the server decides what is in every pack before it is opened.
  let waiting = [], busy = false;
  async function packs() {
    if (busy || !store.get(KEY)) return;
    busy = true;
    try {
      for (const id of store.get(OPENED) ?? []) {
        try { await ask('/packs/open', { id }); } catch (error) { if (error.status !== 404) throw error; }
        store.set(OPENED, (store.get(OPENED) ?? []).filter(other => other !== id));
      }
      const count = Math.min(6, A.collection.read().packs);
      // The server keeps the count: it is told how many packs this game has earned in all, and how many it holds now.
      if (count) { const answer = await ask('/packs/seal', { count, earned: A.collection.read().earned, have: A.collection.read().packs }), opened = store.get(OPENED) ?? []; waiting = answer.packs.filter(pack => !opened.includes(pack.id)); }
    } catch {} finally { busy = false; }
  }
  // The next decided pack, if one is here. Without one the game rolls the pack itself and tells the server later.
  function sealed() {
    const pack = waiting.shift();
    if (!pack) return null;
    store.set(OPENED, [...(store.get(OPENED) ?? []), pack.id]);
    return pack.pulls;
  }
  const outfitName = id => A.outfits?.[id]?.name ?? 'chapter';
  let wonOutfit = null;
  const face = rival => {
    const path = rival.training ? 'assets/voices/ani.webp' : rival.look ? `assets/awakener/ready/${rival.look}.webp` : 'assets/brand/emblem.webp';
    return A.portal?.asset?.(path) ?? path;
  };
  const title = rival => rival.training ? 'Training rival' : rival.name ? A.awakener.nameOf({ name: rival.name }) : 'A hidden rival';

  function resultLine(result, outcome) {
    // Two friends against a Warden: the line is theirs together (see live.js).
    if (result.coop && A.live?.coopLine) return A.live.coopLine(outcome);
    if (result.friendly) return `<strong>A friendly match.</strong> ${outcome === 1 ? 'Well played!' : outcome === 0 ? 'A draw.' : 'Your friend\'s deck held.'} Nothing changes in your league.`;
    const me = result.me, parts = [];
    if (result.promoted) parts.push(`<strong>Promoted to ${me.leagueName}!</strong> Your next three matches cannot cost points.`);
    else if (outcome === 1) parts.push(`<strong>+${result.change} points</strong>${result.streak >= 2 && result.change > 10 ? ` · ${result.streak} wins in a row` : ''}`);
    else if (outcome === 0) parts.push('A draw. No points change.');
    else parts.push(result.change < 0 ? `${result.change} points` : '<strong>No points lost.</strong> Nothing is taken from you here.');
    parts.push(place(me));
    if (result.prize?.outfit && A.outfits?.[result.prize.outfit]) {
      if (result.prize.complete) { wonOutfit = result.prize.outfit; A.collection.addOutfit(wonOutfit); parts.push(`<strong>This week's prize completes the ${outfitName(result.prize.outfit)} outfit!</strong>`); }
      else if (result.prize.piece < result.prize.needed) parts.push(`<strong>This week's prize: piece ${result.prize.piece} of ${result.prize.needed} of the ${outfitName(result.prize.outfit)} outfit.</strong>`);
      else parts.push('<strong>This week\'s three matches are done.</strong>');
    } else if (result.weekDone) parts.push(me.pickRarity ? `<strong>You earned a choice of three ${me.pickRarity} foils at chapter end.</strong>` : '<strong>This week’s three matches are done.</strong>');
    if (result.call && A.calls?.[result.call]) parts.push(`<strong>You opened a new Call: ${A.calls[result.call].name}!</strong> Choose it from your Awakener.`);
    remember(me); packs();
    return parts.join(' · ');
  }

  let dialog = null;
  function panel() {
    if (dialog) return dialog;
    dialog = document.createElement('dialog');
    dialog.className = 'rival-panel';
    dialog.setAttribute('aria-labelledby', 'rivalTitle');
    document.body.append(dialog);
    dialog.addEventListener('click', event => {
      if (event.target === dialog || event.target.closest('[data-close]')) dialog.close();
      else if (event.target.closest('[data-copy]')) copy(event.target.closest('[data-copy]'));
      else if (event.target.closest('[data-find]')) find();
      else if (event.target.closest('[data-friends]')) friends();
      else if (event.target.closest('[data-board]')) board();
      else if (event.target.closest('[data-board-jump]')) jumpToRank(event.target.closest('[data-board-jump]').dataset.boardJump);
      else if (event.target.closest('[data-back]')) show();
      else if (event.target.closest('[data-add]')) addFriend();
      else if (event.target.closest('[data-unfriend]')) friends('/friend/remove', { code: event.target.closest('[data-unfriend]').dataset.unfriend });
      else if (event.target.closest('[data-friendly]')) find(event.target.closest('[data-friendly]').dataset.friendly);
      else if (event.target.closest('[data-battle]')) battle();
      else if (event.target.closest('[data-pick]')) pick(event.target.closest('[data-pick]'));
      else if (event.target.closest('[data-hide]')) hide(event.target.closest('[data-hide]'));
      else if (event.target.closest('[data-public]')) showPublic(event.target.closest('[data-public]'));
      else if (event.target.closest('[data-use-deck]')) useDeck();
      else if (event.target.closest('[data-forget]')) forget(event.target.closest('[data-forget]'));
    });
    return dialog;
  }
  // One frame for every view of the arena: a title bar with the three places to go, and the view below it.
  const places = [['league', 'League', 'data-back'], ['friends', 'Friends', 'data-friends'], ['board', 'Board', 'data-board']];
  const shell = (inner, at = '') => `<header class="arena-head"><p class="arena-name"><i aria-hidden="true"></i>The Rival Arena</p>
      ${at ? `<nav class="arena-tabs" aria-label="Arena">${places.map(([id, label, attr]) => `<button type="button" ${attr}${id === at ? ' aria-current="page"' : ''}>${label}</button>`).join('')}</nav>` : ''}
      <button type="button" class="quiet rival-close" data-close aria-label="Close">✕</button></header>
    <div class="arena-body" data-view="${at || 'plain'}">${inner}</div>`;
  // The league crests are painted (tools/arena-art.mjs); the game sets the tier numeral on a plate under each.
  const crestArt = ['spark', 'kindle', 'blaze', 'radiant', 'legend'];
  const crest = (league, tier, small = false) => `<span class="arena-crest${small ? ' is-small' : ''}" data-league="${league}" aria-hidden="true"><img alt="" src="assets/arena/crest-${crestArt[league] ?? 'spark'}.webp" decoding="async">${small ? '' : `<b>${tier ? roman[tier - 1] : '★'}</b>`}</span>`;
  // Each chapter of the rival season has a name and a painted banner, so a child can always see which chapter it is.
  const chapters = { 1: { title: 'The Wavecrest Tide' }, 2: { title: 'The Stormfeather Sky' } }, WEEKS = 8;
  const numeral = n => ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][n - 1] ?? String(n);
  function banner(me) {
    const number = me.chapter ?? 1, item = chapters[number], left = Math.max(0, Math.min(WEEKS, me.weeksLeft ?? WEEKS)), week = Math.max(1, WEEKS - left + 1);
    const art = item ? `assets/arena/chapter-${number}.webp` : null;
    return `<section class="arena-chapter"${art ? ` style="--art:url('${art}')"` : ''}>
        <div class="arena-chapter-name"><p class="arena-label">Chapter ${numeral(number)} of the rival season</p><p class="arena-chapter-title">${item?.title ?? `Chapter ${numeral(number)}`}</p></div>
        <div class="arena-weeks"><ol role="img" aria-label="Week ${week} of ${WEEKS}">${Array.from({ length: WEEKS }, (_, index) => `<li${index + 1 < week ? ' class="is-done"' : index + 1 === week ? ' class="is-now"' : ''}></li>`).join('')}</ol>
          <p>Week ${week} of ${WEEKS} · ${left === 1 ? 'last week' : `${left} weeks left`}</p></div></section>`;
  }
  // What can be won this chapter: the chapter's outfit and Call, the league outfits, and a legend to keep at the end.
  // Everything shown here is real: it comes from cards.js and the server's answer, and nothing is for sale.
  function prizes(me) {
    const own = new Set([...(A.awakener.outfits?.() ?? []), ...(me.outfits ?? [])]);
    const art = id => A.awakener.outfitArt?.(id) ?? `assets/awakener/ready/tan-curly-chestnut-grove-mossum-o-${id}.webp`;
    const list = [], outfit = A.outfits?.[me.chapterOutfit];
    if (outfit) list.push({ art: art(me.chapterOutfit), name: outfit.name, how: `Chapter ${numeral(me.chapter)} outfit · a piece a week`, rarity: outfit.rarity, have: own.has(me.chapterOutfit) });
    const callId = Object.keys(A.calls ?? {}).find(id => A.calls[id].chapter === me.chapter);
    if (callId) list.push({ art: `assets/awakener/calls/${callId}.webp`, round: true, name: `${A.calls[callId].name} Call`, how: 'Play ten matches, win or lose', have: (me.calls ?? []).includes(callId) });
    for (const [id, item] of Object.entries(A.outfits ?? {}).filter(([, item]) => item.rival != null).sort((a, b) => a[1].rival - b[1].rival))
      list.push({ art: art(id), name: item.name, how: `Reach ${A.rival.leagues[item.rival]}`, league: item.rival, rarity: item.rarity, have: me.league >= item.rival || own.has(id) });
    // The highest league at a weekly qualification sets the final pick. Do not promise an unearned tier.
    const rarity = me.pickRarity ?? me.projectedRarity;
    const fan = A.playable.filter(id => A.cards[id].rarity === rarity && A.cards[id].art).slice(0, 3).map(id => `assets/thumbs/${id}.webp`);
    const tier = { rare: 'Rare', epic: 'Epic', legendary: 'Legendary' }[rarity];
    if (tier) list.push({ fan, name: `${tier} foil`, how: me.pickRarity ? 'Earned · choose 1 of 3 at chapter end' : 'At your league · play 3 this week to qualify', rarity });
    return `<section class="arena-prizes" aria-labelledby="arenaPrizes"><p class="arena-label" id="arenaPrizes">What you can win this chapter</p>
      <ul>${list.map(item => `<li class="arena-prize" data-rarity="${item.rarity ?? ''}"${item.have ? ' data-have' : ''}>
        <span class="arena-prize-art${item.round ? ' is-round' : ''}${item.fan ? ' is-fan' : ''}">${(item.fan ?? [item.art]).map(src => `<img alt="" src="${src}" loading="lazy">`).join('')}${item.rarity === 'legendary' ? '<em>Legendary</em>' : ''}<i aria-hidden="true">${item.have ? '✓' : ''}</i>${item.league != null ? crest(item.league, 0, true) : ''}</span>
        <strong>${item.name}</strong><small>${item.have ? 'Yours' : item.how}</small></li>`).join('')}</ul></section>`;
  }
  async function copy(button) {
    try { await navigator.clipboard.writeText(button.dataset.copy); button.textContent = 'Copied ✓'; } catch { button.textContent = 'Press and hold the code'; }
    setTimeout(() => { button.textContent = 'Copy'; }, 1800);
  }
  function draw(me, note = '') {
    const league = me.league, bar = me.tier ? me.into : Math.min(100, me.into % 100);
    panel().dataset.league = league;
    const hero = A.awakener.get(), goal = me.tier ? `${100 - me.into} points to ${me.tier === 3 ? A.rival.leagues[league + 1] : `${me.leagueName} ${roman[me.tier]}`}` : `${me.into} points on the Legend ladder`;
    panel().innerHTML = shell(`
      ${banner(me)}
      <div class="arena-notes">${me.defended ? `<p class="rival-note">Your deck defended itself ${me.defended === 1 ? 'once' : `${me.defended} times`} while you were away.</p>` : ''}${note ? `<p class="rival-note">${note}</p>` : ''}</div>
      <section class="arena-hero">
        <figure class="arena-me"><img alt="" src="${hero.portrait}"><figcaption><strong>${A.awakener.name()}</strong><span>Your Awakener</span></figcaption></figure>
        <div class="arena-standing">
          <div class="arena-rank">${crest(league, me.tier)}<div><p class="arena-label">Your league</p><h2 id="rivalTitle">${me.leagueName}${me.tier ? ` <span>${roman[me.tier - 1]}</span>` : ''}</h2></div></div>
          <div class="rival-bar" role="img" aria-label="${me.into} of 100 points to the next step"><i style="width:${bar}%"></i></div>
          <p class="arena-goal"><b>${me.into}</b>${me.tier ? ' / 100' : ''} · ${goal}</p>
          <ol class="rival-ladder" aria-label="The five leagues">${A.rival.leagues.map((name, index) => `<li data-league="${index}"${index === league ? ' aria-current="true"' : index < league ? ' class="is-passed"' : ''}>${crest(index, 0, true)}<span>${name}</span></li>`).join('')}</ol>
        </div>
      </section>
      ${prizes(me)}
      <section class="arena-tiles">
        <div class="arena-tile arena-week"><p class="arena-label">This week</p>
          <span class="rival-dots" role="img" aria-label="${Math.min(3, me.week)} of 3 matches played this week">${[0, 1, 2].map(index => `<i${index < me.week ? ' class="on"' : ''}></i>`).join('')}</span>
          <p>${me.week >= 3 ? 'Three matches played. Well done.' : `${3 - me.week} ${3 - me.week === 1 ? 'match' : 'matches'} to go. No hurry: the week ends on Sunday.`}</p></div>
        ${chapter(me)}${ability(me)}
      </section>
      <footer class="arena-foot">
        <div class="rival-actions"><button type="button" class="primary" data-find><svg class="icon" aria-hidden="true"><use href="#i-shield"/></svg>Rival deck<small>Ranked · computer plays</small></button></div>
        <p class="rival-how">You keep every league you reach.${league < 2 ? ' A loss costs no points in this league.' : ''}</p>
        <details class="arena-record"><summary>Privacy and my record</summary>
          ${me.deckRecord ? `<p class="rival-small">This deck · ${me.deckRecord.wins} wins in ${me.deckRecord.matches} matches</p>` : ''}
          <p class="rival-small">All decks · ${me.wins} wins in ${me.matches} matches</p>
          ${me.earlierRecord?.matches ? `<p class="rival-small">Includes ${me.earlierRecord.wins} wins in ${me.earlierRecord.matches} earlier matches with unknown decks.</p>` : ''}
          <label class="rival-hide"><input type="checkbox" data-hide ${me.hidden ? 'checked' : ''}> Hide my name and look from other players</label>
          <p class="rival-small">The arena remembers this device's deck and league. ${portal ? 'Your campaign saves separately on CrazyGames.' : '<a href="site/privacy/" target="_blank" rel="noopener">What is stored</a>'} · <button type="button" class="rival-forget" data-forget>Delete my rival record</button></p></details>
      </footer>`, 'league');
  }
  // The chapter's outfit: three pieces, one for each week with three matches. Each piece keeps the colour of the league it was won in.
  function chapter(me) {
    const item = A.outfits?.[me.chapterOutfit];
    if (!item) return '';
    const have = me.pieces.length, done = have >= me.piecesNeeded, art = A.awakener.outfitArt?.(me.chapterOutfit) ?? A.awakener.get().portrait;
    return `<div class="arena-tile rival-chapter" data-done="${done}"><img alt="" src="${art}"><div><p class="arena-label">Chapter ${me.chapter} outfit</p><p class="rival-chapter-name"><strong>${item.name}</strong></p>
      <span class="rival-pieces" role="img" aria-label="${Math.min(have, me.piecesNeeded)} of ${me.piecesNeeded} pieces">${Array.from({ length: me.piecesNeeded }, (_, index) => `<i${index < have ? ` class="on" data-league="${me.pieces[index]}"` : ''}></i>`).join('')}</span>
      <p>${done ? `The ${item.name} outfit is yours. Wear it from your Awakener.` : `Play three matches in a week to win a piece. ${me.piecesNeeded - have} to go, ${me.weeksLeft} ${me.weeksLeft === 1 ? 'week' : 'weeks'} left.`}</p></div></div>`;
  }
  // The chapter's Call: a new move for the Awakener, opened by playing ten matches in the chapter, whoever wins them.
  function ability(me) {
    const open = (me.calls ?? []).filter(id => A.calls?.[id]?.chapter === me.chapter), at = me.callProgress, id = at?.id ?? open.at(-1), item = A.calls?.[id];
    if (!item) return '';
    const played = at ? Math.min(at.played, at.needed) : 0;
    return `<div class="arena-tile arena-ability" data-done="${!at}"><img alt="" src="assets/awakener/calls/${id}.webp"><div><p class="arena-label">Chapter ${item.chapter} Call</p><p class="rival-chapter-name"><strong>${item.name}</strong></p>
      ${at ? `<div class="rival-bar arena-ability-bar" role="img" aria-label="${played} of ${at.needed} matches played"><i style="width:${played / at.needed * 100}%"></i></div>` : ''}
      <p>${at ? `${item.text} Play ${at.needed - played} more ${at.needed - played === 1 ? 'match' : 'matches'} to open it. Winning is not needed.` : `${item.text} It is yours: choose it from your Awakener.`}</p></div></div>`;
  }
  // When a chapter is over: one legend of three, to keep.
  function choose(me) {
    panel().innerHTML = shell(`<p class="rival-kicker">Chapter ${me.pick.chapter} is over</p><h2 id="rivalTitle" class="rival-pick-title">Choose one legend to keep</h2>
      <div class="rival-pick">${me.pick.options.map(id => `<button type="button" data-pick="${id}" data-chapter="${me.pick.chapter}" aria-label="${A.cards[id].name}">${A.cardFace(id, { finish: 'foil', labels: true, alive: false })}</button>`).join('')}</div>
      <p class="rival-how">A thank-you for playing the chapter. Take your time: the three wait for you.</p>`);
  }
  async function pick(button) {
    for (const other of dialog.querySelectorAll('[data-pick]')) other.disabled = true;
    try {
      const answer = await ask('/pick', { chapter: Number(button.dataset.chapter), id: button.dataset.pick });
      A.collection.gift([answer.card]);
      A.soundscape?.cue?.('outfit-found');
      draw(remember(answer.me), `${A.cards[answer.card.id].name} joined your collection, with a foil finish.`);
    } catch { for (const other of dialog.querySelectorAll('[data-pick]')) other.disabled = false; }
  }
  // Storing the deck. If the server has not yet seen some of its legends, they are named.
  async function storeDeck() {
    await sync().catch(() => {});
    const account=store.get(KEY);
    const answer=await ask('/deck', mine(account?.hidden ?? false));
    if (answer.me?.hidden && account && store.get(KEY)?.id===account.id) store.set(KEY,{...store.get(KEY),hidden:true});
    return answer;
  }
  const notYet = error => error.answer?.error === 'room-version' ? 'This deck needs a compatible version of The Way Home on both sides.'
    : error.status === 409 ? `Some legends in your deck have not reached the arena yet (${(error.answer?.missing ?? []).slice(0, 3).map(id => A.cards[id]?.name ?? id).join(', ')}). A few arrive each day. Choose a deck without them for now.` : null;
  async function show() {
    if (!ready()) return;
    panel().innerHTML = shell('<p class="rival-wait" role="status"><i class="arena-spin" aria-hidden="true"></i>Opening the arena…</p>');
    if (!dialog.open) dialog.showModal();
    try {
      await withAccount(storeDeck);
      const me = remember((await ask('/me')).me);
      packs();
      if (me.pick) { choose(me); return; }
      draw(me, streakHere >= 5 ? 'Ani: That was five matches in a row. A good moment for a break. The league will be here when you come back.' : '');
      if (wonOutfit) { const id = wonOutfit; wonOutfit = null; A.awakener.gotOutfit?.(id); }
    } catch (error) { panel().innerHTML = shell(`<p class="rival-kicker">Rival matches</p><p class="rival-wait" role="status">${notYet(error) ?? 'The rival arena is resting right now. Your league is safe. Try again a little later.'}</p>`); }
  }
  async function hide(box) {
    const account = store.get(KEY); if (!account) return;
    const label=box.closest('label');
    label.querySelector('[role=status]')?.remove();
    box.disabled=true;
    try {
      const {hidden}=await ask('/hide',{hidden:box.checked});
      if (store.get(KEY)?.id===account.id) store.set(KEY,{...store.get(KEY),hidden});
      box.checked=hidden;
    } catch {
      box.checked=Boolean(account.hidden);
      label.insertAdjacentHTML('beforeend','<small role="status">Could not confirm. Check your connection and try again.</small>');
    } finally { box.disabled=false; }
  }
  // The public Arena page on the website: my name and hero appear there only if I turn this on. Off by default, and nothing is won by it.
  function showPublic(box) {
    box.disabled = true;
    const status = box.closest('.arena-public').querySelector('[role=status]');
    status.textContent = '';
    ask('/public-name', { on: box.checked }).then(answer => { box.checked = answer.publicName; }, () => {
      box.checked = !box.checked;
      status.textContent = 'Could not confirm your choice. Please try again.';
    }).finally(() => { box.disabled = false; });
  }
  // Deleting takes two presses, so it is never done by accident. It removes the record on the server and the key here.
  async function forget(button) {
    if (!button.dataset.sure) { button.dataset.sure = '1'; button.textContent = 'Press again to delete league and deck'; return; }
    try { await ask('/forget'); } catch (error) { if (error.status !== 401) { button.textContent = 'Could not reach the arena. Try again.'; delete button.dataset.sure; return; } }
    for (const key of [KEY, ME, OPENED]) store.remove(key);
    if (!portal) store.remove('animyth.save.v1');
    waiting = [];
    panel().innerHTML = shell('<p class="rival-kicker">Rival matches</p><p class="rival-wait" role="status">Your rival record is deleted. Opening rival matches again starts a new one in Spark.</p>');
  }
  // Friends: a code typed in, never a search. A friendly match changes nothing in the league.
  const row = (who, extra = '') => `<img alt="" src="${face(who)}"><span><strong>${who.name ? A.awakener.nameOf({ name: who.name }) : who.code ? 'Friend · …'+who.code.slice(-2) : 'A hidden rival'}</strong><small>${place(who)}</small></span>${extra}`;
  async function friends(path = '/friends', body = {}, note = '') {
    // A code that came in a link waits in the add box once; the child still presses Add.
    const linked = friendLink ?? ''; friendLink = null;
    try {
      const answer = await ask(path, body);
      panel().innerHTML = shell(`<div class="arena-friends">
        <div class="rival-code"><span>Your friend code</span><b aria-label="${answer.code.split('').join(' ')}">${answer.code}</b><button type="button" class="quiet arena-copy" data-copy="${answer.code}">Copy</button><small>Give it only to friends you know. Your league is visible. You can hide your name and look under Privacy.</small></div>
        <div class="arena-add"><p class="arena-label">Add a friend</p><div class="rival-add"><input type="text" inputmode="text" autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="7" placeholder="FRIEND CODE" aria-label="A friend's code" data-code value="${linked}"><button type="button" class="primary" data-add>Add</button></div>
          ${note ? `<p class="rival-note" role="status">${note}</p>` : linked ? '<p class="rival-note" role="status">A friend\'s code from a link is filled in. Press Add if you know who gave it to you.</p>' : ''}
          <p class="rival-how">A friend code adds someone to this list. To join a room now, choose Play a friend under League. Friendly matches never change your league.</p></div></div>
        <p class="arena-label arena-count">${answer.friends.length ? `${answer.friends.length} ${answer.friends.length === 1 ? 'friend' : 'friends'}` : 'Your friends'}</p>
        <ul class="rival-list">${answer.friends.map(friend => `<li>${row(friend, `<button type="button" class="primary" data-friendly="${friend.code}"${friend.ready ? '' : ' disabled'}>Play</button><button type="button" class="quiet" data-unfriend="${friend.code}" aria-label="Remove this friend">✕</button>`)}</li>`).join('') || '<li class="rival-empty"><i aria-hidden="true"></i><strong>No friends here yet</strong>Ask a friend for their code and type it in above.</li>'}</ul>`, 'friends');
    } catch (error) {
      if (path === '/friends') { friendLink ??= linked || null; panel().innerHTML = shell('<p class="rival-wait" role="status">The arena is resting right now. Try again a little later.</p>', 'friends'); return; }
      friends('/friends', {}, error.status === 404 ? 'No Awakener has that code. Check the letters and try again.' : error.status === 429 ? 'That was many tries. Wait a while before the next one.' : error.status === 409 ? 'Your friend list is full.' : 'No answer from the arena. Try again in a moment.');
    }
  }
  function addFriend() {
    const typed = dialog.querySelector('[data-code]').value.trim();
    if (typed) friends('/friend/add', { code: typed });
  }
  function jumpToRank(where) {
    const list = dialog.querySelector('.board-scroll');
    const target = where === 'top' ? list : list.querySelector(where === 'me' ? '.is-me' : '.arena-public');
    if (!target) return;
    if (target === list) list.scrollTop = 0;
    else target.scrollIntoView({ block: 'center' });
    target.focus({preventScroll:true});
  }
  // Use the five shared crests instead of fetching and decoding a portrait for every row.
  const scoreText = points => points.toLocaleString('en-US');
  function rankRow(entry, index) {
    const league = A.rival.leagues[entry.league], tier = roman[entry.tier - 1] ?? '';
    const name = entry.me ? A.awakener.name() : title(entry);
    return `<li data-place="${entry.rank}"${entry.me ? ' class="is-me" aria-current="true" tabindex="-1"' : ''}>
      ${entry.me && index >= 100 ? '<div class="board-gap">Your place</div>' : ''}
      <i>#${scoreText(entry.rank)}</i>${crest(entry.league, 0, true)}
      <span><strong>${name}</strong><small>${league} ${tier}${entry.me ? '<em>You</em>' : ''}</small></span>
      <b class="board-score">${scoreText(entry.points)} <span>pts</span></b></li>`;
  }
  async function board() {
    panel().innerHTML = shell('<p class="rival-wait" role="status"><i class="arena-spin" aria-hidden="true"></i>Loading rankings…</p>', 'board');
    const view = dialog.querySelector('[data-view=board]');
    dialog.querySelector('[data-board]').focus({ preventScroll:true });
    try {
      const answer = await ask('/board', {scope:'world'});
      if (!view.isConnected || !dialog.open) return;
      // Older servers only send a weekly league group, without global ranks or a total.
      const world = Number.isSafeInteger(answer.total), rows = answer.rows;
      rows.forEach((entry,index) => {
        entry.rank ??= rows[index - 1]?.points === entry.points ? rows[index - 1].rank : index + 1;
      });
      const me = rows.find(entry => entry.me);
      const chapter = currentChapter();
      dialog.dataset.league = answer.league;
      view.innerHTML = `<div class="board-summary">
        <div class="arena-board-head"${chapters[chapter] ? ` style="--art:url('assets/arena/chapter-${chapter}.webp')"` : ''}>
          <div><p class="arena-label">${world ? 'All leagues' : 'This week’s group'}</p><h2 id="rivalTitle">${world ? 'World rankings' : A.rival.leagues[answer.league] + ' league'}</h2></div>
          ${me ? `<div class="board-standing"><small>Your rank</small><b>#${scoreText(me.rank)}</b></div>
            <div class="board-standing"><small>League pts</small><b>${scoreText(me.points)}</b></div>` : ''}
        </div>
        <div class="board-nav">
          <button type="button" data-board-jump="top"><svg class="icon" aria-hidden="true"><use href="#i-crown"/></svg>Top${world && answer.total >= 100 ? ' 100' : ''}</button>
          ${me ? '<button type="button" data-board-jump="me"><svg class="icon" aria-hidden="true"><use href="#i-spark"/></svg>Find me</button>' : ''}
          ${portal ? '' : '<button type="button" data-board-jump="privacy"><svg class="icon" aria-hidden="true"><use href="#i-shield"/></svg>Privacy</button>'}
        </div></div>
        <div class="board-scroll" role="region" aria-labelledby="rivalTitle" tabindex="0">
          <ol class="rival-list rival-board">${rows.map(rankRow).join('')}</ol>
          <p class="rival-how">Equal points share a rank.</p>
          ${portal ? '' : `<div class="arena-public" tabindex="-1"><label class="rival-hide"><input type="checkbox" data-public ${answer.publicName ? 'checked' : ''}> Show my name and hero on the Arena page</label>
            <p class="rival-small">Anyone can see the Arena page. Your friend code and matches are never shown.${answer.hidden ? ' While "Hide my name and look" is on, you stay hidden there too.' : ''}</p>
            <p role="status"></p></div>`}
        </div>`;
    } catch {
      view.innerHTML = '<div class="rival-wait"><p id="rivalTitle" role="status">Could not load the rankings.</p><button class="quiet" type="button" data-board>Try again</button></div>';
    }
  }
  let found = null;
  async function find(friend = null) {
    const button = dialog.querySelector(friend ? `[data-friendly="${friend}"]` : '[data-find]'), label = button.innerHTML; button.disabled = true; button.textContent = friend ? '…' : 'Looking for a rival…';
    try {
      await storeDeck();
      found = await ask(friend ? '/friend/match' : '/match', { bridgeVersion: 1, code: friend ?? undefined });
      const rival = found.rival;
      panel().innerHTML = shell(`
        <p class="rival-kicker">${rival.friendly ? 'A friendly match' : rival.training ? 'No rival is near your strength right now' : 'Your rival'}</p>
        <div class="rival-versus"><figure><img alt="" src="${A.awakener.get().portrait}"><figcaption><strong>${A.awakener.name()}</strong><span>You</span></figcaption></figure>
          <b aria-hidden="true"><i></i>VS</b>
          <figure class="${rival.training ? 'is-training' : ''}"><img alt="" src="${face(rival)}"><figcaption><strong>${title(rival)}</strong><span>${rival.training ? 'Played by the computer' : place(rival)}</span>${element(rival)}</figcaption></figure></div>
        <p class="rival-how">${rival.training ? 'This is a training rival, not another player. The match still counts for your league.' : rival.friendly ? 'This is your friend\'s deck. The computer plays it for them, and nothing changes in your league.' : 'This is another Awakener\'s deck. The computer plays it for them; they are not here right now.'}</p>
        ${found.state.bridges ? '<p class="rival-how">Tied after 6 rounds? Start overtime with 4 fresh cards. Take the lead to win.</p>' : ''}
        <div class="rival-actions"><button type="button" class="primary" data-battle>Battle</button><button type="button" class="quiet" data-back>Not now</button></div>`);
      dialog.querySelector('[data-battle]').focus({ preventScroll: true });
      A.soundscape?.cue?.('call-ready', { volume: .7 });
    } catch (error) {
      button.disabled = false; button.innerHTML = label;
      const note = document.createElement('p'); note.className = 'rival-note'; note.setAttribute('role', 'status');
      note.textContent = notYet(error) ?? (error.status === 429 ? 'That was many matches in a short while. Take a breather and come back soon.' : 'No answer from the arena. Try again in a moment.');
      (dialog.querySelector('.rival-actions') ?? dialog.querySelector('.rival-list')).after(note);
    }
  }
  function battle() {
    if (!found) return;
    const { match, rival, state } = found;
    let turn = state.round, pending = null;
    A.rivalRun = {
      state, result: null,
      rival: { ...rival, title: title(rival), line: rival.friendly ? 'A friendly match' : rival.training ? 'Played by the computer' : place(rival) },
      // One round: my plan goes up, the rival's plan comes back. The server's copy of the match is the one that counts.
      async round(plan) {
        try {
          const answer = await ask('/round', { match, plan, ...(state.bridges && { bridgeVersion: 1, round: turn }) });
          if (state.bridges) pending = answer;
          if (answer.result) streakHere += 1;
          return answer;
        } catch (error) { return [400, 404, 409].includes(error.status) ? { gone: true } : null; }
      },
      // Only the locked plays and our own earned draws are needed to animate the reveal.
      reveal(view, bot) {
        if (!pending) return;
        const [own, foe] = view.sides;
        own.deck.splice(0, pending.draws.length, ...pending.draws);
        if (pending.discount) foe.discount = pending.discount;
        for (const [index, play] of bot.plays.entries()) foe.hand[index] = play.id;
      },
      // Preserve the local public history. Fresh deals and Glimpse come from the server.
      adopt(next) {
        if (!pending) return;
        const { history, ...view } = pending.next;
        Object.assign(next, view);
        turn = next.round;
        pending = null;
      },
    };
    found = null;
    dialog.close();
    A.world?.close?.();
    document.getElementById('skipOpening')?.click();
  }

  // ---- Links from the website ----
  // ?friend=ABC123 opens Friends with the code in the add box. ?deck=id.id.… (&call=…) offers that deck, if every legend in it is mine.
  const query = new URLSearchParams(location.search);
  let friendLink = String(query.get('friend') ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 7) || null;
  const linkedDeck = (() => {
    const ids = String(query.get('deck') ?? '').split('.');
    return ids.length === 12 && new Set(ids).size === 12 && ids.every(id => A.playable?.includes(id) && A.cards?.[id]) ? ids : null;
  })();
  const linkedCall = A.calls?.[query.get('call')] ? query.get('call') : null;
  // Nothing opens over the opening, the first steps, a lesson or another window.
  const calm = () => !['opening', 'intro-open', 'lesson-open', 'awk-open'].some(name => document.body.classList.contains(name)) && !document.querySelector('dialog[open]');
  function whenCalm(run, tries = 400) { if (calm()) run(); else if (tries > 0) setTimeout(() => whenCalm(run, tries - 1), 1500); }
  async function openFriendLink() {
    if (!friendLink || !ready()) return;
    panel().innerHTML = shell('<p class="rival-wait" role="status"><i class="arena-spin" aria-hidden="true"></i>Opening the arena…</p>');
    if (!dialog.open) dialog.showModal();
    try { await withAccount(storeDeck); } catch {}
    friends();
  }
  function offerDeck() {
    if (!linkedDeck || !Object.keys(A.collection?.read().cards ?? {}).length) return;
    const have = A.collection.read().cards, missing = linkedDeck.filter(id => !have[id]);
    const chip = id => `<li>${A.cards[id].name}</li>`, call = linkedCall ? A.calls[linkedCall].name : null;
    panel().innerHTML = shell(`<p class="rival-kicker">A deck from the Arena page</p><h2 id="rivalTitle" class="rival-pick-title">${missing.length ? 'You do not have every legend yet' : 'Use this deck?'}</h2>
      <ul class="arena-deck-link">${linkedDeck.map(chip).join('')}</ul>
      ${missing.length ? `<p class="rival-how">Still missing: <strong>${missing.map(id => A.cards[id].name).join(', ')}</strong>. Nothing was changed. Keep opening packs and try again later.</p>
        <div class="rival-actions"><button type="button" class="quiet" data-close>Close</button></div>`
      : `<p class="rival-how">You have all twelve legends. The deck goes into an empty deck slot, or replaces the deck you use now if every slot is full.${call ? ` It was played with the ${call} Call: you can choose your Call from your Awakener.` : ''}</p>
        <div class="rival-actions"><button type="button" class="primary" data-use-deck>Use this deck</button><button type="button" class="quiet" data-close>Not now</button></div>`}`);
    if (!dialog.open) dialog.showModal();
  }
  function useDeck() {
    const progress = A.collection.read();
    if (!linkedDeck || linkedDeck.some(id => !progress.cards[id])) return;
    const empty = progress.decks.findIndex(entry => !entry.cards.length);
    if (empty >= 0 && empty !== progress.slot) A.collection.chooseSlot(empty);
    A.collection.setDeck([...linkedDeck]);
    panel().innerHTML = shell(`<p class="rival-kicker">Deck loaded</p><p class="rival-wait" role="status">The twelve legends are now your deck. Change it any time in the deck builder.</p>
      <div class="rival-actions"><button type="button" class="primary" data-close>Done</button></div>`);
  }
  if (friendLink || linkedDeck) window.addEventListener('animyth:boot', () => setTimeout(() => whenCalm(() => { if (linkedDeck) offerDeck(); else openFriendLink(); }), 1500));

  // The element the rival's deck plays most, with the element that beats it, so a child can plan before the match.
  function element(rival) {
    const lead = A.factions?.[rival?.faction];
    if (!lead) return '';
    const answer = Object.keys(A.factions).find(id => A.factions[id].beats === rival.faction);
    return `<span class="rival-element" style="--faction:${lead.color}"><svg class="icon" aria-hidden="true"><use href="#i-${lead.mark}"/></svg>Mostly ${lead.name}${answer ? ` · <b style="color:${A.factions[answer].color}">${A.factions[answer].name} beats it</b>` : ''}</span>`;
  }
  A.rival = { api: { ask, account, hasAccount: () => Boolean(store.get(KEY)), key: KEY, base: BASE }, ui: { shell, crest, panel, place, face, title, element, storeDeck, withAccount, canCelebrate: () => !store.get(KEY)?.hidden }, open: show, ready, resultLine, sealed, packs, league: () => store.get(KEY) ? store.get(ME)?.league ?? -1 : -1, calls: () => store.get(KEY) ? store.get(ME)?.calls ?? [] : [], callProgress: id => { const at = store.get(KEY) ? store.get(ME)?.callProgress : null; return at?.id === id ? at : null; }, chapter: currentChapter, leagues: ['Spark', 'Kindle', 'Blaze', 'Radiant', 'Legend'] };
  document.addEventListener('click', event => { if (event.target.closest('[data-rival]')) show(); });
  // The world hub's arena card: this chapter, my league and the outfit pieces, one tap from the arena.
  const monday = time => { const day = new Date(time); day.setUTCHours(0, 0, 0, 0); day.setUTCDate(day.getUTCDate() - (day.getUTCDay() + 6) % 7); return day.getTime(); };
  function currentChapter() {
    // Follow the last server response across whole chapter boundaries, even after months away.
    const saved = store.get(KEY) ? store.get(ME) : null, was = saved?.now;
    if (was?.weeksLeft != null && Number.isFinite(was.at)) {
      const elapsed = Math.max(0, Math.round((monday(Date.now()) - monday(was.at)) / 6048e5));
      return saved.chapter + Math.max(0, 1 + Math.floor((elapsed - was.weeksLeft) / WEEKS));
    }
    return Math.max(1, 1 + Math.floor((Date.now() - Date.UTC(2026, 11, 7)) / (WEEKS * 6048e5)));
  }
  function hubCard() {
    const world = document.getElementById('world');
    if (!world) return;
    let card = world.querySelector('.world-arena');
    if (!ready() || world.dataset.still) { card?.remove(); return; }
    const saved = store.get(KEY) ? store.get(ME) : null, was = saved?.now ?? null;
    // A week or more since the arena last answered: the week's matches start again, and the chapter has moved on.
    const weeks = was ? Math.max(0, Math.round((monday(Date.now()) - monday(was.at)) / 6048e5)) : 0;
    const me = was ? { ...was, week: weeks ? 0 : was.week, weeksLeft: was.weeksLeft == null ? null : was.weeksLeft - weeks } : null;
    const number = currentChapter(), item = chapters[number];
    // An unconfirmed chapter has no announced outfit until the server names it.
    const outfit = me?.weeksLeft > 0 && number === saved.chapter ? A.outfits?.[me.chapterOutfit] : null;
    const fresh = !me || me.weeksLeft <= 0, pieces = fresh ? [] : me.pieces, needed = me?.piecesNeeded ?? 3, outfitId = outfit ? Object.keys(A.outfits).find(id => A.outfits[id] === outfit) : null, art = outfitId ? A.awakener.outfitArt?.(outfitId) ?? `assets/awakener/ready/tan-curly-chestnut-grove-mossum-o-${outfitId}.webp` : null;
    const left = fresh ? null : Math.min(WEEKS, me.weeksLeft), week = left ? WEEKS - left + 1 : null, toGo = me ? Math.max(0, 3 - me.week) : 3;
    const line = !outfit ? 'Meet decks other players built.' : pieces.length >= needed ? `The ${outfit.name} outfit is yours.` : toGo ? `${toGo} ${toGo === 1 ? 'match' : 'matches'} to the next ${outfit.name} piece.` : `This week's ${outfit.name} piece is won.`;
    if (!card) { card = document.createElement('aside'); card.className = 'world-arena'; card.setAttribute('aria-label', 'The Rival Arena'); world.append(card); }
    card.innerHTML = `<div class="world-arena-head"${item ? ` style="--art:url('assets/arena/chapter-${number}.webp')"` : ''}><p class="arena-label">The Rival Arena</p><strong>Chapter ${numeral(number)}${item ? ` · ${item.title}` : ''}</strong>${week ? `<small>Week ${week} of ${WEEKS}</small>` : ''}</div>
      <div class="world-arena-rank">${crest(me?.league ?? 0, me ? me.tier : 1)}<div><strong>${me ? place(me) : 'Spark I'}</strong>${me?.tier ? `<span class="rival-bar" role="img" aria-label="${me.into} of 100 points"><i style="width:${me.into}%"></i></span>` : '<small>Every Awakener starts here</small>'}</div></div>
      ${outfit ? `<div class="world-arena-pieces"><p class="arena-label">${outfit.name} outfit</p><ul role="img" aria-label="${Math.min(pieces.length, needed)} of ${needed} pieces">${Array.from({ length: needed }, (_, index) => `<li${index < pieces.length ? ' class="on"' : ''}>${art ? `<img alt="" src="${art}" loading="lazy">` : ''}</li>`).join('')}</ul></div>` : ''}
      <p class="world-arena-line">${line}</p>
      <button type="button" class="primary world-arena-go" data-rival>Enter the arena</button>`;
  }
  // The card follows the hub: drawn when the world opens and whenever the arena has answered.
  const worldRoot = document.getElementById('world');
  if (worldRoot) new MutationObserver(() => { if (!worldRoot.hidden) hubCard(); }).observe(worldRoot, { attributes: true, attributeFilter: ['hidden', 'data-still'] });
  window.addEventListener('animyth:boot', () => setTimeout(hubCard, 500));
  packs();
})();
