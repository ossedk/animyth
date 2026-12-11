// Saving the game across devices and browsers is a choice, never a need: the game plays fully without it.
// A player who asks gets a save code. Typing that code on another device brings the same game there.
// No name, e-mail or password is involved. On a game portal the portal's own account does this instead.
(() => {
  const A = window.Animyth, FLAG = 'animyth.save.v1', LIMIT = 1_750_000;
  if (A.portal?.active) { document.documentElement.dataset.portal = '1'; A.save = { open() {}, on: () => false }; return; }
  // What belongs to this device alone and is never part of the save.
  const device = new Set([FLAG, 'animyth.solo.v1', 'animyth.rival.v1', 'animyth.rival.opened', 'animyth.funnel.v1', 'animyth.trail.v1', 'animyth.rig']);
  const ours = key => typeof key === 'string' && key.startsWith('animyth.') && !device.has(key);
  const read = key => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
  const flag = () => read(FLAG);
  const { setItem, removeItem } = Storage.prototype;
  const mark = value => setItem.call(localStorage, FLAG, JSON.stringify(value));
  const api = () => A.rival.api;

  function snapshot() {
    const all = {};
    for (let index = 0; index < localStorage.length; index += 1) { const key = localStorage.key(index); if (ours(key)) all[key] = localStorage.getItem(key); }
    // A painted Awakener carries large pictures. If the save is too big, the outfit and the awakened picture are left out; they can be made again.
    for (const drop of [['worn'], ['awake', 'awakeDepth', 'awakeBlink']]) {
      if (JSON.stringify(all).length <= LIMIT) break;
      const hero = read('animyth.awakener.v1'); if (!hero) break;
      const slim = JSON.parse(all['animyth.awakener.v1']); for (const field of drop) delete slim[field];
      all['animyth.awakener.v1'] = JSON.stringify(slim);
    }
    return JSON.stringify(all).length <= LIMIT ? all : null;
  }
  function adopt(data, version) {
    const keep = Object.keys(data).filter(ours);
    for (let index = localStorage.length - 1; index >= 0; index -= 1) { const key = localStorage.key(index); if (ours(key)) removeItem.call(localStorage, key); }
    removeItem.call(localStorage, 'animyth.solo.v1');
    for (const key of keep) if (typeof data[key] === 'string') setItem.call(localStorage, key, data[key]);
    mark({ on: true, version, dirty: false });
    location.reload();
  }
  let timer = 0, sending = false, sent = '';
  async function push() {
    const state = flag();
    if (!state?.on || sending) return;
    const data = snapshot(); if (!data) return;
    // Nothing new since the last save: nothing to send.
    const text = JSON.stringify(data);
    if (text === sent) { mark({ ...state, dirty: false }); return; }
    sending = true;
    try { const answer = await api().ask('/save/put', { data, base: state.version }); mark({ on: true, version: answer.version, dirty: false }); sent = text; }
    catch (error) {
      // Another device saved in between: take that game. The server stopped saving: stop here too.
      if (error.status === 409) { try { const latest = await api().ask('/save/get'); if (latest.data) adopt(latest.data, latest.version); } catch {} }
      else if (error.status === 403 || error.status === 401) removeItem.call(localStorage, FLAG);
    } finally { sending = false; }
  }
  const later = () => { const state = flag(); if (!state?.on) return; if (!state.dirty) mark({ ...state, dirty: true }); clearTimeout(timer); timer = setTimeout(push, 4000); };
  Storage.prototype.setItem = function (key) { const result = setItem.apply(this, arguments); if (this === localStorage && ours(key)) later(); return result; };
  Storage.prototype.removeItem = function (key) { const result = removeItem.apply(this, arguments); if (this === localStorage && ours(key)) later(); return result; };
  addEventListener('pagehide', () => { if (flag()?.dirty) push(); });
  // Coming back to the game after it was put aside: another device may have played on. Take its game before playing here.
  let checked = Date.now();
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') { if (flag()?.dirty) push(); return; }
    if (Date.now() - checked > 20000 && !A.rivalRun) { checked = Date.now(); start(); }
  });
  // On opening the game: if another device saved a newer game, take it; if this one has unsaved steps, send them.
  async function start() {
    const state = flag();
    if (!state?.on || !read(api().key)) return;
    try {
      const latest = await api().ask('/save/get', { only: 'version' });
      if (!latest.saving) { removeItem.call(localStorage, FLAG); return; }
      if (latest.version > state.version) { const full = await api().ask('/save/get'); if (full.data) adopt(full.data, full.version); }
      else if (state.dirty || latest.version === 0) push();
    } catch {}
  }

  let dialog = null;
  function panel() {
    if (dialog) return dialog;
    dialog = document.createElement('dialog'); dialog.className = 'rival-panel save-panel'; dialog.setAttribute('aria-labelledby', 'saveTitle');
    document.body.append(dialog);
    dialog.addEventListener('click', event => {
      const hit = name => event.target.closest(`[data-${name}]`);
      if (event.target === dialog || hit('close')) dialog.close();
      else if (hit('make')) make();
      else if (hit('have')) enter();
      else if (hit('signin')) signin(hit('signin'));
      else if (hit('stop')) stop(hit('stop'));
      else if (hit("save-home")) draw();
    });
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
    const has = Boolean(read('animyth.awakener.v1'));
    panel().innerHTML = shell(`<h2 id="saveTitle" class="save-title">Type your save code</h2>
      <div class="rival-add"><input type="text" autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="14" placeholder="XXXX-XXXX-XXXX" aria-label="Save code" data-typed><button type="button" class="primary" data-signin>Open</button></div>
      ${note ? `<p class="rival-note" role="status">${note}</p>` : ''}
      <p class="rival-how">${has ? '<strong>The saved game takes the place of the game on this device.</strong> Press Open twice to agree.' : 'Your saved game opens here, just as you left it.'}</p>
      <div class="rival-more"><button type="button" class="quiet" data-save-home>Back</button></div>`);
    dialog.querySelector('[data-typed]').focus();
  }
  async function signin(button) {
    const typed = dialog.querySelector('[data-typed]').value.trim();
    if (!typed) return;
    if ((read('animyth.awakener.v1') || read('animyth.collection.v3') || read('animyth.solo.v1')) && !button.dataset.sure) { button.dataset.sure = '1'; button.textContent = 'Open and replace'; return; }
    button.disabled = true;
    try {
      const response = await fetch(api().base + '/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ code: typed }) });
      if (!response.ok) { enter(response.status === 404 ? 'That code does not open a saved game. Check the letters and try again.' : response.status === 429 ? 'That was many tries. Wait a while before the next one.' : resting); dialog.querySelector('[data-typed]').value = typed; return; }
      const answer = await response.json();
      setItem.call(localStorage, api().key, JSON.stringify({ id: answer.id, secret: answer.secret }));
      if (answer.data) adopt(answer.data, answer.version);
      else { mark({ on: true, version: 0, dirty: true }); push(); draw('You are signed in. This device\'s game is now the saved one.'); }
    } catch { enter(resting); }
  }
  async function stop(button) {
    if (!button.dataset.sure) { button.dataset.sure = '1'; button.textContent = 'Press again: the saved game is deleted, this device keeps its game'; return; }
    try { await api().ask('/save/stop'); removeItem.call(localStorage, FLAG); draw('Saving is stopped and the saved game is deleted. Other devices are signed out.'); }
    catch { draw(resting); }
  }
  function open(entering = false) { if (entering === true) enter(); else draw(); if (!dialog.open) dialog.showModal(); }

  A.save = { open, on: () => Boolean(flag()?.on) };
  document.addEventListener('click', event => { const hit = event.target.closest('[data-save]'); if (hit) { document.querySelector('dialog.rival-panel[open]:not(.save-panel)')?.close(); open(hit.dataset.save === 'enter'); } });
  start();
})();
