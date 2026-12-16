// Saving the game across devices and browsers is a choice, never a need: the game plays fully without it.
// A player who asks gets a save code. Typing that code on another device brings the same game there.
// No name, e-mail or password is involved. On a game portal the portal's own account does this instead.
(() => {
  const A = window.Animyth, FLAG = 'animyth.save.v1', LIMIT = 1_750_000;
  if (A.portal?.active) { document.documentElement.dataset.portal = '1'; A.save = { open() {}, on: () => false }; return; }
  // What belongs to this device alone and is never part of the save.
  const device = new Set([FLAG, 'animyth.solo.v1', 'animyth.rival.v1', 'animyth.rival.opened', 'animyth.funnel.v1', 'animyth.trail.v1', 'animyth.trail.portal.v1', 'animyth.site.cg.day', 'animyth.rig']);
  const ours = key => typeof key === 'string' && key.startsWith('animyth.') && !device.has(key);
  const read = key => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
  const flag = () => read(FLAG);
  const { setItem, removeItem } = Storage.prototype;
  const mark = value => setItem.call(localStorage, FLAG, JSON.stringify(value));
  const api = () => A.rival.api;

  const solo = 'animyth.solo.v1';
  const owner = () => read(api().key)?.id;
  function localGame() {
    const all = {};
    for (let index = 0; index < localStorage.length; index += 1) { const key = localStorage.key(index); if (ours(key)) all[key] = localStorage.getItem(key); }
    return all;
  }
  function snapshot() {
    const all = localGame();
    // A painted Awakener carries large pictures. If the save is too big, the outfit and the awakened picture are left out; they can be made again.
    for (const drop of [['worn'], ['awake', 'awakeDepth', 'awakeBlink']]) {
      if (JSON.stringify(all).length <= LIMIT) break;
      const hero = read('animyth.awakener.v1'); if (!hero) break;
      const slim = JSON.parse(all['animyth.awakener.v1']); for (const field of drop) delete slim[field];
      all['animyth.awakener.v1'] = JSON.stringify(slim);
    }
    return JSON.stringify(all).length <= LIMIT ? all : null;
  }
  function adopt(data, version, login=null) {
    const before = localGame(), checkpoint = localStorage.getItem(solo), previous = localStorage.getItem(FLAG);
    const changedProfile = login && login.id!==owner();
    const clear = () => {
      for (const key of Object.keys(localGame())) removeItem.call(localStorage,key);
    };
    const restore = values => {
      for (const [key,value] of Object.entries(values)) if (ours(key) && typeof value === 'string') setItem.call(localStorage,key,value);
    };
    try {
      clear();
      restore(data);
      removeItem.call(localStorage,solo);
      mark({ on:true, version, dirty:false });
      // Commit credentials last. A failed storage write leaves the old
      // account untouched, including when a new credential exceeds quota.
      if (login) setItem.call(localStorage,api().key,JSON.stringify(login));
    } catch (error) {
      clear();
      if (previous===null) removeItem.call(localStorage,FLAG);
      else if (previous!==localStorage.getItem(FLAG)) setItem.call(localStorage,FLAG,previous);
      if (checkpoint !== null) setItem.call(localStorage,solo,checkpoint);
      restore(before);
      throw error;
    }
    if (changedProfile) A.keepsakes?.clear();
    location.reload();
  }
  let timer = 0, sending = false, sent = null;
  function push() { return serial(writeSave); }
  function serial(task) {
    // Both tabs may hide at the same time. Serialize their snapshots so a
    // delayed reply cannot replace the other tab's newly secured first pack.
    if (!navigator.locks?.request) return task();
    return navigator.locks.request('animyth.cloud-save',task).catch(error => {
      if (error.name === 'SecurityError') return task();
      throw error;
    });
  }
  async function writeSave() {
    const state = flag(), account=owner();
    if (!state?.on || state.conflict || sending) return;
    const data = snapshot(); if (!data) return;
    // Nothing new since the last save: nothing to send.
    const text = JSON.stringify(data);
    if (sent?.text===text && sent.version===state.version && sent.account===account) { mark({ ...state, dirty: false }); return; }
    sending = true;
    try {
      const answer = await api().ask('/save/put', { data, base: state.version });
      if (owner()!==account || !flag()?.on || flag().conflict || flag().version !== state.version) return;
      const dirty = JSON.stringify(snapshot()) !== text;
      mark({ on: true, version: answer.version, dirty });
      sent = {text,version:answer.version,account};
      if (dirty) later();
    }
    catch (error) {
      if (owner()!==account || !flag()?.on || flag().version !== state.version) return;
      // A stale upload never authorizes replacing either copy.
      if (error.status === 409) pauseSync();
      else if (error.status === 403 || error.status === 401) removeItem.call(localStorage, FLAG);
    } finally { sending = false; }
  }
  const later = () => {
    const state = flag();
    if (!state?.on || state.conflict) return;
    if (!state.dirty) mark({ ...state, dirty: true });
    clearTimeout(timer);
    timer = setTimeout(push,4000);
  };
  Storage.prototype.setItem = function (key) { const result = setItem.apply(this, arguments); if (this === localStorage && ours(key)) later(); return result; };
  Storage.prototype.removeItem = function (key) { const result = removeItem.apply(this, arguments); if (this === localStorage && ours(key)) later(); return result; };
  addEventListener('pagehide', () => { if (flag()?.dirty) push(); });
  addEventListener('online', () => { if (flag()?.dirty) push(); });
  // Coming back to the game after it was put aside: another device may have played on. Take its game before playing here.
  let checked = Date.now();
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') { if (flag()?.dirty) push(); return; }
    if (flag()?.conflict && !dialog?.open && !A.rivalRun) { compare(); return; }
    if (Date.now() - checked > 20000 && !A.rivalRun) { checked = Date.now(); start(); }
  });
  // Adopt a newer cloud save only when there are no unsent changes and
  // no local battle. Check again after BOTH requests, not only on boot.
  async function start() {
    const state = flag(), account = owner();
    if (!state?.on || !account) return;
    if (state.conflict) { compare(); return; }
    const current = () => owner()===account && flag()?.on && !flag().conflict && flag().version===state.version;
    try {
      const latest = await api().ask('/save/get', { only:'version' });
      if (!current()) return;
      if (!latest.saving) { removeItem.call(localStorage, FLAG); return; }
      if (latest.version > state.version) {
        const full = await api().ask('/save/get');
        if (!current() || !full.data || full.version<=state.version) return;
        if (flag().dirty || localStorage.getItem(solo) || progressAtRisk(full.data)) pauseSync(full);
        else adopt(full.data,full.version);
      } else if (flag().dirty || latest.version===0) push();
    } catch {}
  }

  let dialog = null, choice = null;
  function pauseSync(remote) {
    clearTimeout(timer);
    mark({...flag(),dirty:true,conflict:true});
    A.world?.refresh?.();
    if (!document.hidden && !A.rivalRun) compare(remote);
  }
  function collectionOf(data) {
    try { return JSON.parse(data['animyth.collection.v3']); } catch { return null; }
  }
  function progressAtRisk(data) {
    // Older builds can write a newer save without the sealed gift or the
    // personal stories. Their absence is a conflict, never a request to erase.
    const here=read('animyth.collection.v3'), there=collectionOf(data);
    if (here?.starterOpened > (there?.starterOpened??0) ||
      (here?.firstGift && (!there?.firstGift || (here.firstGift.shown && !there.firstGift.shown) ||
        (here.firstGift.won && !there.firstGift.won) || here.starterPal!==there.starterPal))) return true;
    for (const [id,book] of Object.entries(here?.books??{})) {
      const local=book?.life, remote=there?.books?.[id]?.life;
      if (!local?.pages?.arrival) continue;
      // First deeds are permanent. Later encounters and the player's choice
      // of which earned title to wear can legitimately differ across devices.
      if (!remote?.pages || !(there?.cards?.[id]?.copies>0) ||
          !(there?.bond?.[id]>=here.bond?.[id]) || (remote.visits??0)<(local.visits??0) ||
          (local.title && !Object.hasOwn(remote.pages,remote.title)) ||
          (Array.isArray(local.realms) && local.realms.some(r=>!Array.isArray(remote.realms)||!remote.realms.includes(r)))) return true;
      for (const [kind,row] of Object.entries(local.pages)) {
        if (JSON.stringify(row)!==JSON.stringify(remote.pages[kind])) return true;
      }
    }
    return false;
  }
  function summary(data) {
    const c=collectionOf(data);
    const legends=Object.keys(c?.cards??{}).length;
    const titles=Object.values(c?.books??{}).reduce((n,b)=>n+Object.keys(b?.life?.pages??{}).length,0);
    const matches=Number.isSafeInteger(c?.matches) ? c.matches : 0;
    const pack=c?.firstGift?.shown===false ? ' · First pack waiting'
      : c?.firstJourney==='reserved' ? ' · First pack reserved' : c?.starterOpened ? ' · First pack opened' : '';
    return matches + (matches===1?' battle':' battles') + ' · ' + legends + (legends===1?' legend':' legends') +
      ' · ' + titles + (titles===1?' earned title':' earned titles') + pack;
  }
  const localStamp = () => JSON.stringify([localGame(),localStorage.getItem(solo)]);
  const sameConflict = item => item && choice===item && dialog.open && flag()?.on &&
    flag().conflict && flag().version===item.base && owner()===item.account;
  async function compare(remote, note='') {
    if (!flag()?.conflict || document.hidden || A.rivalRun) return;
    const item=choice={account:owner(),base:flag().version};
    const view=panel();
    view.innerHTML=shell('<h2 id="saveTitle" class="save-title">Two saves</h2><p class="rival-how" role="status">Checking both games…</p>');
    if (!view.open) view.showModal();
    try {
      const cloud=remote ?? await api().ask('/save/get');
      if (!sameConflict(item)) return;
      if (!cloud?.data || !Number.isSafeInteger(cloud.version) || cloud.version<=item.base) throw Error();
      item.version=cloud.version;
      item.stamp=localStamp();
      view.innerHTML=shell(`<h2 id="saveTitle" class="save-title">Two saves</h2>
        <p class="rival-how">Both games changed. Saving is paused. Choose one to keep or decide later in Save.</p>
        ${note?`<p class="rival-note" role="status">${note}</p>`:''}
        <p class="rival-note"><strong>This device</strong><br>${summary(localGame())}${localStorage.getItem(solo)?' · Battle in progress':''}</p>
        <div class="rival-more"><button type="button" class="quiet" data-choose="device">Keep device game</button></div>
        <p class="rival-note"><strong>Cloud</strong><br>${summary(cloud.data)}</p>
        <div class="rival-more"><button type="button" class="quiet" data-choose="cloud">Keep cloud game</button></div>
        <div class="rival-more"><button type="button" class="quiet" data-close>Decide later</button></div>`);
      view.scrollTop=0;
    } catch { if(sameConflict(item)) retryConflict(); }
  }
  function retryConflict() {
    dialog.innerHTML=shell(`<h2 id="saveTitle" class="save-title">Saving paused</h2>
      <p class="rival-how" role="status">Your game is still on this device. Check both games again before choosing.</p>
      <div class="rival-more"><button type="button" class="quiet" data-compare>Check again</button>
      <button type="button" class="quiet" data-close>Decide later</button></div>`);
  }
  const changed='One game changed. Check both again before choosing.';
  function choose(side) {
    if (!sameConflict(choice)) { dialog.close(); return; }
    if (choice.stamp!==localStamp()) return compare(null,changed);
    choice.side=side;
    const local=side==='device';
    dialog.innerHTML=shell(`<h2 id="saveTitle" class="save-title">Are you sure?</h2>
      <p class="rival-note">${local?'This device’s game will replace your cloud game on all devices.'
        :'The cloud game will replace the game on this device, including any unfinished battle.'} This cannot be undone.</p>
      <div class="rival-more"><button type="button" class="quiet" data-compare>Go back</button></div>
      <div class="rival-more"><button type="button" class="quiet" data-replace>Replace ${local?'cloud':'device'} game</button></div>`);
    dialog.scrollTop=0;
    dialog.querySelector('[data-compare]').focus({preventScroll:true});
  }
  async function confirmChoice(item) {
    if (!sameConflict(item) || !item.side) return;
    if (item.stamp!==localStamp()) return compare(null,changed);
    try {
      if (item.side==='cloud') {
        const cloud=await api().ask('/save/get');
        if (!sameConflict(item)) return;
        if (!cloud?.data || cloud.version!==item.version || item.stamp!==localStamp()) return compare(cloud,changed);
        adopt(cloud.data,cloud.version);
      } else {
        const data=snapshot();
        if (!data) return retryConflict();
        // Compare-and-swap. Another cloud change requires a new choice.
        const answer=await api().ask('/save/put',{data,base:item.version});
        if (!sameConflict(item)) return;
        const dirty=item.stamp!==localStamp();
        mark({on:true,version:answer.version,dirty});
        sent={text:JSON.stringify(data),version:answer.version,account:item.account};
        if(dirty) later();
        choice=null;
        draw('The game from this device is now your cloud save.');
        A.world?.refresh?.();
      }
    } catch (error) {
      if (!sameConflict(item)) return;
      if (error.status===409) return compare(null,changed);
      retryConflict();
    }
  }
  function panel() {
    if (dialog) return dialog;
    dialog = document.createElement('dialog'); dialog.className = 'rival-panel save-panel'; dialog.setAttribute('aria-labelledby', 'saveTitle');
    document.body.append(dialog);
    dialog.addEventListener('click', event => {
      const hit = name => event.target.closest(`[data-${name}]`);
      if (event.target === dialog || hit('close')) dialog.close();
      else if (hit('compare')) compare();
      else if (hit('choose')) choose(hit('choose').dataset.choose);
      else if (hit('replace')) {
        hit('replace').disabled=true;
        const current=choice;
        serial(()=>confirmChoice(current));
      }
      else if (hit('make')) make();
      else if (hit('have')) enter();
      else if (hit('signin')) signin(hit('signin'));
      else if (hit('stop')) stop(hit('stop'));
      else if (hit("save-home")) draw();
    });
    dialog.addEventListener('close',()=>{ if(!dialog.open) choice=null; });
    dialog.addEventListener('keydown', event => { if (event.key === 'Enter' && event.target.matches('[data-typed]')) signin(dialog.querySelector('[data-signin]')); });
    return dialog;
  }
  const shell = inner => `<button type="button" class="quiet rival-close" data-close aria-label="Close">✕</button><p class="rival-kicker"><svg class="icon" aria-hidden="true"><use href="#i-shield"/></svg> Save my game</p>${inner}`;
  function draw(note = '') {
    const on = flag()?.on;
    panel().innerHTML = shell(on ? `
      <h2 id="saveTitle" class="save-title">Your game is saved</h2>
      <p class="rival-how">Every step is kept safe. To play on another phone, tablet or computer, choose "I have a save code" there and type your code.</p>
      ${note ? `<p class="rival-note" role="status">${note}</p>` : ''}
      <div class="rival-actions"><button type="button" class="primary" data-make>Show a new save code</button></div>
      <p class="rival-small">A new code replaces the old one. <button type="button" class="rival-forget" data-stop>Stop saving and delete the saved game</button></p>` : `
      <h2 id="saveTitle" class="save-title">Play on any device</h2>
      <p class="rival-how">A save code brings your legends, decks, Awakener and campaign to another device. A solo battle resumes in this browser only. Loading another save replaces this progress.</p>
      ${note ? `<p class="rival-note" role="status">${note}</p>` : ''}
      <div class="rival-actions"><button type="button" class="primary" data-make>Make a save code</button></div>
      <div class="rival-more"><button type="button" class="quiet" data-have>I have a save code</button></div>
      <p class="rival-small">Your game is then kept on our server until you stop saving. <a href="site/privacy/" target="_blank" rel="noopener">What is stored</a></p>`);
  }
  const resting = 'No answer from the server. Your game is safe on this device. Try again in a moment.';
  async function make() {
    const button = dialog.querySelector('[data-make]'); button.disabled = true;
    try {
      await api().account();
      const answer = await api().ask('/save/code');
      if (!flag()?.on) mark({ on: true, version: 0, dirty: true });
      push();
      panel().innerHTML = shell(`<h2 id="saveTitle" class="save-title">Your save code</h2>
        <div class="rival-code save-code"><b aria-label="${answer.code.replaceAll('-', ' ').split('').join(' ')}">${answer.code}</b><small>Write it down or show it to a grown-up. It is the key to your game: keep it secret. It is shown only now.</small></div>
        <div class="rival-actions"><button type="button" class="primary" data-save-home>I have written it down</button></div>`);
    } catch (error) { draw(error.status === 429 ? 'That was many codes in a short while. Try again later.' : resting); }
  }
  function enter(note = '') {
    const has = Boolean(read('animyth.awakener.v1') || read('animyth.collection.v3') || read('animyth.solo.v1'));
    panel().innerHTML = shell(`<h2 id="saveTitle" class="save-title">Type your save code</h2>
      <div class="rival-add"><input type="text" autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="14" placeholder="XXXX-XXXX-XXXX" aria-label="Save code" data-typed><button type="button" class="primary" data-signin>Open</button></div>
      ${note ? `<p class="rival-note" role="status">${note}</p>` : ''}
      <p class="rival-how">${has ? '<strong>The saved game takes the place of the game on this device.</strong> Press Open twice to agree.' : 'Your saved game opens here, just as you left it.'}</p>
      <div class="rival-more"><button type="button" class="quiet" data-save-home>Back</button></div>`);
    dialog.querySelector('[data-typed]').focus();
  }
  async function signin(button) {
    const typed = dialog.querySelector('[data-typed]').value.trim();
    if (!typed || button.disabled) return;
    if ((read('animyth.awakener.v1') || read('animyth.collection.v3') || read('animyth.solo.v1')) && !button.dataset.sure) { button.dataset.sure = '1'; button.textContent = 'Open and replace'; return; }
    button.disabled = true;
    const account=owner(), stamp=localStamp();
    const current=()=>dialog.open && button.isConnected!==false && account===owner() &&
      stamp===localStamp() && dialog.querySelector('[data-typed]')?.value.trim()===typed;
    try {
      const response = await fetch(api().base + '/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ code: typed }) });
      if (!dialog.open || button.isConnected===false) return;
      if (!response.ok) { enter(response.status === 404 ? 'That code does not open a saved game. Check the letters and try again.' : response.status === 429 ? 'That was many tries. Wait a while before the next one.' : resting); dialog.querySelector('[data-typed]').value = typed; return; }
      const answer = await response.json();
      if (!current()) { if (dialog.open && button.isConnected!==false) enter(changed); return; }
      // A freshly issued code may predate the first upload. Opening it does
      // not grant permission to upload this device's game to that account.
      if (!answer.data || !Object.entries(answer.data).some(([k,v])=>ours(k) && typeof v==='string')) {
        return enter('That save is not ready yet. Finish saving on the first device, then try again.');
      }
      if (!answer.id || !answer.secret || !Number.isSafeInteger(answer.version) || answer.version<1) throw Error();
      const login={id:answer.id,secret:answer.secret};
      if (answer.id===account && read(api().key)?.hidden) login.hidden=true;
      if (answer.id!==account) await A.experiments?.exclude();
      await serial(()=>{
        if (!dialog.open || button.isConnected===false) return;
        if (!current()) return enter(changed);
        adopt(answer.data,answer.version,login);
      });
    } catch { if (dialog.open && button.isConnected!==false) enter(resting); }
  }
  async function stop(button) {
    if (!button.dataset.sure) { button.dataset.sure = '1'; button.textContent = 'Press again: the saved game is deleted, this device keeps its game'; return; }
    try { await api().ask('/save/stop'); removeItem.call(localStorage, FLAG); draw('Saving is stopped and the saved game is deleted. Other devices are signed out.'); }
    catch { draw(resting); }
  }
  function open(entering = false) { if (flag()?.conflict) return compare(); if (entering === true) enter(); else draw(); if (!dialog.open) dialog.showModal(); }

  A.save = { open, on: () => Boolean(flag()?.on && !flag().conflict) };
  document.addEventListener('click', event => { const hit = event.target.closest('[data-save]'); if (hit) { document.querySelector('dialog.rival-panel[open]:not(.save-panel)')?.close(); open(hit.dataset.save === 'enter'); } });
  start();
})();
