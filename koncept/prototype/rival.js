// Rival matches (step 1 of the PvP plan): you meet another player's stored deck, played by the computer.
// The server keeps the match and the league; this file is the door to it and the panel that shows where you stand.
// Nothing personal leaves the device: a random account id, the two name words as numbers, a ready-made look, the deck.
// Open to every player who has an Awakener and three battles behind them.
(() => {
  const A = window.Animyth, KEY = 'animyth.rival.v1', ME = 'animyth.rival.me', OPENED = 'animyth.rival.opened';
  const BASE = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? 'http://127.0.0.1:8766/rival' : '/painter/rival';
  const store = { get(key) { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } }, set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} } };
  // On a game portal the game cannot reach our own server, so rival matches stay closed there.
  const ready = () => !A.portal?.active && Boolean(A.awakener?.get?.()) && (A.collection?.read().matches ?? 0) >= 3;
  const roman = ['I', 'II', 'III'];
  const place = me => me.tier ? `${me.leagueName} ${roman[me.tier - 1]}` : `${me.leagueName} · ${me.into} points`;
  let streakHere = 0;

  async function ask(path, body = {}, account = store.get(KEY)) {
    const response = await fetch(BASE + path, { method: 'POST', headers: { 'content-type': 'application/json', ...(account ? { authorization: `Bearer ${account.id}.${account.secret}` } : {}) }, body: JSON.stringify(body) });
    const answer = await response.json().catch(() => ({}));
    if (!response.ok) throw Object.assign(new Error(answer.error ?? 'server'), { status: response.status, answer });
    return answer;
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
    const hero = A.awakener.get(), look = /^assets\/awakener\/ready\/([a-z-]+)\.webp$/.exec(hero.portrait ?? '')?.[1] ?? null;
    return { deck: A.collection.deck() ?? A.starterDeck, build: A.awakener.build(), call: A.awakener.call(), realm: hero.realm, name: hero.name, portrait: look, hidden };
  }
  // The server keeps its own copy of the collection, so a deck can only hold legends the player really has.
  const sync = () => ask('/collection', { cards: Object.fromEntries(Object.entries(A.collection.read().cards).map(([id, entry]) => [id, { copies: entry.copies, finish: entry.finish }])) });
  // What the server says about me is remembered here: the league opens outfits, and a chapter's outfit comes home.
  function remember(me) {
    store.set(ME, { league: Math.max(me.league, store.get(ME)?.league ?? 0), outfits: me.outfits ?? [], chapter: me.chapter ?? 1 });
    for (const id of me.outfits ?? []) A.collection.addOutfit(id);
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
      if (count) { const answer = await ask('/packs/seal', { count }), opened = store.get(OPENED) ?? []; waiting = answer.packs.filter(pack => !opened.includes(pack.id)); }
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
  const face = rival => rival.training ? 'assets/voices/ani.webp' : rival.look ? `assets/awakener/ready/${rival.look}.webp` : 'assets/brand/emblem.webp';
  const title = rival => rival.training ? 'Training rival' : rival.name ? A.awakener.nameOf({ name: rival.name }) : 'A hidden rival';

  function resultLine(result, outcome) {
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
    } else if (result.weekDone) parts.push('<strong>This week\'s three matches are done.</strong>');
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
      else if (event.target.closest('[data-find]')) find();
      else if (event.target.closest('[data-friends]')) friends();
      else if (event.target.closest('[data-board]')) board();
      else if (event.target.closest('[data-back]')) show();
      else if (event.target.closest('[data-add]')) addFriend();
      else if (event.target.closest('[data-unfriend]')) friends('/friend/remove', { code: event.target.closest('[data-unfriend]').dataset.unfriend });
      else if (event.target.closest('[data-friendly]')) find(event.target.closest('[data-friendly]').dataset.friendly);
      else if (event.target.closest('[data-battle]')) battle();
      else if (event.target.closest('[data-pick]')) pick(event.target.closest('[data-pick]'));
      else if (event.target.closest('[data-hide]')) hide(event.target.closest('[data-hide]'));
      else if (event.target.closest('[data-forget]')) forget(event.target.closest('[data-forget]'));
    });
    return dialog;
  }
  const shell = inner => `<button type="button" class="quiet rival-close" data-close aria-label="Close">✕</button>${inner}`;
  function draw(me, note = '') {
    const league = me.league, bar = me.tier ? me.into : Math.min(100, me.into % 100);
    panel().dataset.league = league;
    panel().innerHTML = shell(`
      <p class="rival-kicker">Rival matches</p>
      <div class="rival-rank"><i class="rival-medal" aria-hidden="true"></i><div><h2 id="rivalTitle">${me.leagueName}${me.tier ? ` <span>${roman[me.tier - 1]}</span>` : ''}</h2>
        <div class="rival-bar" role="img" aria-label="${me.into} of 100 points to the next step"><i style="width:${bar}%"></i></div>
        <p>${me.tier ? `${me.into} of 100 points to ${me.tier === 3 ? A.rival.leagues[league + 1] : `${me.leagueName} ${roman[me.tier]}`}` : `${me.into} points on the Legend ladder`}</p></div></div>
      <ol class="rival-ladder" aria-label="The five leagues">${A.rival.leagues.map((name, index) => `<li data-league="${index}"${index === league ? ' aria-current="true"' : ''}><i aria-hidden="true"></i>${name}</li>`).join('')}</ol>
      <div class="rival-week"><span>This week</span><span class="rival-dots" role="img" aria-label="${Math.min(3, me.week)} of 3 matches played this week">${[0, 1, 2].map(index => `<i${index < me.week ? ' class="on"' : ''}></i>`).join('')}</span><span>${me.week >= 3 ? 'Three matches played. Well done.' : `${3 - me.week} to go. No hurry: the week ends on Sunday.`}</span></div>
      ${chapter(me)}
      ${me.defended ? `<p class="rival-note">Your deck defended itself ${me.defended === 1 ? 'once' : `${me.defended} times`} while you were away.</p>` : ''}
      ${note ? `<p class="rival-note">${note}</p>` : ''}
      <p class="rival-how">You meet another Awakener's deck, played by the computer. You never talk to anyone, and you can never fall out of a league you reached${league < 2 ? '. In this league a loss costs nothing' : ''}.</p>
      <div class="rival-actions"><button type="button" class="primary" data-find>Find a rival</button></div>
      <div class="rival-more"><button type="button" class="quiet" data-friends>Friends</button><button type="button" class="quiet" data-board>League board</button></div>
      <label class="rival-hide"><input type="checkbox" data-hide ${me.hidden ? 'checked' : ''}> Hide my name and look from other players</label>
      <p class="rival-small">The arena remembers this device's deck and league, never who you are. <a href="site/privacy/" target="_blank" rel="noopener">What is stored</a> · <button type="button" class="rival-forget" data-forget>Delete my rival record</button></p>`);
  }
  // The chapter's outfit: three pieces, one for each week with three matches. Each piece keeps the colour of the league it was won in.
  function chapter(me) {
    const item = A.outfits?.[me.chapterOutfit];
    if (!item) return '';
    const have = me.pieces.length, done = have >= me.piecesNeeded, art = A.awakener.outfitArt?.(me.chapterOutfit) ?? A.awakener.get().portrait;
    return `<div class="rival-chapter" data-done="${done}"><img alt="" src="${art}"><div><p class="rival-chapter-name">Chapter ${me.chapter} · <strong>${item.name}</strong></p>
      <span class="rival-pieces" role="img" aria-label="${Math.min(have, me.piecesNeeded)} of ${me.piecesNeeded} pieces">${Array.from({ length: me.piecesNeeded }, (_, index) => `<i${index < have ? ` class="on" data-league="${me.pieces[index]}"` : ''}></i>`).join('')}</span>
      <p>${done ? `The ${item.name} outfit is yours. Wear it from your Awakener.` : `Play three matches in a week to win a piece. ${me.piecesNeeded - have} to go, ${me.weeksLeft} ${me.weeksLeft === 1 ? 'week' : 'weeks'} left.`}</p></div></div>`;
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
    return ask('/deck', mine(store.get(KEY)?.hidden ?? false));
  }
  const notYet = error => error.status === 409 ? `Some legends in your deck have not reached the arena yet (${(error.answer?.missing ?? []).slice(0, 3).map(id => A.cards[id]?.name ?? id).join(', ')}). A few arrive each day. Choose a deck without them for now.` : null;
  async function show() {
    if (!ready()) return;
    panel().innerHTML = shell('<p class="rival-kicker">Rival matches</p><p class="rival-wait" role="status">Opening the arena…</p>');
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
    store.set(KEY, { ...account, hidden: box.checked });
    ask('/hide', { hidden: box.checked }).catch(() => { box.checked = !box.checked; });
  }
  // Deleting takes two presses, so it is never done by accident. It removes the record on the server and the key here.
  async function forget(button) {
    if (!button.dataset.sure) { button.dataset.sure = '1'; button.textContent = 'Press again to delete league and deck'; return; }
    try { await ask('/forget'); } catch (error) { if (error.status !== 401) { button.textContent = 'Could not reach the arena. Try again.'; delete button.dataset.sure; return; } }
    try { for (const key of [KEY, ME, OPENED, 'animyth.save.v1']) localStorage.removeItem(key); } catch {}
    waiting = [];
    panel().innerHTML = shell('<p class="rival-kicker">Rival matches</p><p class="rival-wait" role="status">Your rival record is deleted. Opening rival matches again starts a new one in Spark.</p>');
  }
  // Friends: a code typed in, never a search. A friendly match changes nothing in the league.
  const row = (who, extra = '') => `<img alt="" src="${who.look ? `assets/awakener/ready/${who.look}.webp` : 'assets/brand/emblem.webp'}"><span><strong>${who.name ? A.awakener.nameOf({ name: who.name }) : 'A hidden rival'}</strong><small>${place(who)}</small></span>${extra}`;
  async function friends(path = '/friends', body = {}, note = '') {
    try {
      const answer = await ask(path, body);
      panel().innerHTML = shell(`<p class="rival-kicker">Friends</p>
        <div class="rival-code"><span>Your friend code</span><b aria-label="${answer.code.split('').join(' ')}">${answer.code}</b><small>Give it only to friends you know. It shows them your Awakener's name and league, nothing else.</small></div>
        <div class="rival-add"><input type="text" inputmode="text" autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="7" placeholder="FRIEND CODE" aria-label="A friend's code" data-code><button type="button" class="primary" data-add>Add</button></div>
        ${note ? `<p class="rival-note" role="status">${note}</p>` : ''}
        <ul class="rival-list">${answer.friends.map(friend => `<li>${row(friend, `<button type="button" class="primary" data-friendly="${friend.code}"${friend.ready ? '' : ' disabled'}>Play</button><button type="button" class="quiet" data-unfriend="${friend.code}" aria-label="Remove this friend">✕</button>`)}</li>`).join('') || '<li class="rival-empty">No friends yet. Ask a friend for their code.</li>'}</ul>
        <p class="rival-how">A friendly match is against your friend's deck, played by the computer. It never changes points or leagues.</p>
        <div class="rival-more"><button type="button" class="quiet" data-back>Back</button></div>`);
    } catch (error) {
      if (path === '/friends') { panel().innerHTML = shell('<p class="rival-kicker">Friends</p><p class="rival-wait" role="status">The arena is resting right now. Try again a little later.</p>'); return; }
      friends('/friends', {}, error.status === 404 ? 'No Awakener has that code. Check the letters and try again.' : error.status === 429 ? 'That was many tries. Wait a while before the next one.' : error.status === 409 ? 'Your friend list is full.' : 'No answer from the arena. Try again in a moment.');
    }
  }
  function addFriend() {
    const typed = dialog.querySelector('[data-code]').value.trim();
    if (typed) friends('/friend/add', { code: typed });
  }
  // The board: a small group from my own league. It is only for looking; no prize hangs on it.
  async function board() {
    try {
      const answer = await ask('/board');
      panel().innerHTML = shell(`<p class="rival-kicker">${answer.leagueName} league board</p>
        <ol class="rival-list rival-board">${answer.rows.map((entry, index) => `<li${entry.me ? ' class="is-me" aria-current="true"' : ''}><i>${index + 1}</i>${row(entry.me ? { ...entry, name: A.awakener.get().name, look: mine(false).portrait } : entry, entry.me ? '<em>You</em>' : '')}</li>`).join('')}</ol>
        <p class="rival-how">A small group of Awakeners in your league, new every week. There are no prizes for a place here: it is just for looking.</p>
        <div class="rival-more"><button type="button" class="quiet" data-back>Back</button></div>`);
    } catch { panel().innerHTML = shell('<p class="rival-kicker">League board</p><p class="rival-wait" role="status">The arena is resting right now. Try again a little later.</p>'); }
  }
  let found = null;
  async function find(friend = null) {
    const button = dialog.querySelector(friend ? `[data-friendly="${friend}"]` : '[data-find]'), label = button.textContent; button.disabled = true; button.textContent = friend ? '…' : 'Looking for a rival…';
    try {
      await storeDeck();
      found = await ask(friend ? '/friend/match' : '/match', friend ? { code: friend } : {});
      const rival = found.rival;
      panel().innerHTML = shell(`
        <p class="rival-kicker">${rival.friendly ? 'A friendly match' : rival.training ? 'No rival is near your strength right now' : 'Your rival'}</p>
        <div class="rival-versus"><figure><img alt="" src="${A.awakener.get().portrait}"><figcaption><strong>${A.awakener.name()}</strong><span>You</span></figcaption></figure>
          <b aria-hidden="true">VS</b>
          <figure class="${rival.training ? 'is-training' : ''}"><img alt="" src="${face(rival)}"><figcaption><strong>${title(rival)}</strong><span>${rival.training ? 'Played by the computer' : place(rival)}</span></figcaption></figure></div>
        <p class="rival-how">${rival.training ? 'This is a training rival, not another player. The match still counts for your league.' : rival.friendly ? 'This is your friend\'s deck. The computer plays it for them, and nothing changes in your league.' : 'This is another Awakener\'s deck. The computer plays it for them; they are not here right now.'}</p>
        <div class="rival-actions"><button type="button" class="primary" data-battle>Battle</button></div>`);
      dialog.querySelector('[data-battle]').focus({ preventScroll: true });
      A.soundscape?.cue?.('call-ready', { volume: .7 });
    } catch (error) {
      button.disabled = false; button.textContent = label;
      const note = document.createElement('p'); note.className = 'rival-note'; note.setAttribute('role', 'status');
      note.textContent = notYet(error) ?? (error.status === 429 ? 'That was many matches in a short while. Take a breather and come back soon.' : 'No answer from the arena. Try again in a moment.');
      (dialog.querySelector('.rival-actions') ?? dialog.querySelector('.rival-list')).after(note);
    }
  }
  function battle() {
    if (!found) return;
    const match = found.match, rival = found.rival;
    A.rivalRun = {
      state: found.state, result: null,
      rival: { ...rival, title: title(rival), line: rival.friendly ? 'A friendly match' : rival.training ? 'Played by the computer' : place(rival) },
      // One round: my plan goes up, the rival's plan comes back. The server's copy of the match is the one that counts.
      async round(plan) {
        try { const answer = await ask('/round', { match, plan }); if (answer.result) streakHere += 1; return answer; }
        catch (error) { return error.status === 404 || error.status === 400 ? { gone: true } : null; }
      },
    };
    found = null;
    dialog.close();
    A.world?.close?.();
    document.getElementById('skipOpening')?.click();
  }

  A.rival = { api: { ask, account, key: KEY, base: BASE }, open: show, ready, resultLine, sealed, packs, league: () => store.get(KEY) ? store.get(ME)?.league ?? -1 : -1, chapter: () => store.get(ME)?.chapter ?? 1, leagues: ['Spark', 'Kindle', 'Blaze', 'Radiant', 'Legend'] };
  document.addEventListener('click', event => { if (event.target.closest('[data-rival]')) show(); });
  packs();
})();
