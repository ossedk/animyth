// Optional feedback for adults on the standalone game. No storage, identity,
// automatic measurements or cross-page state. Gameplay never waits for this.
(() => {
  const A = globalThis.Animyth;
  if (!A || location.origin !== 'https://play.animyth.gg' || window.top !== window ||
      A.portal?.active || document.documentElement.hasAttribute('data-crazygames')) return;
  const links = document.querySelector('#rulesDialog .rules-links');
  if (!links || A.funnel) return;

  const box = document.createElement('div');
  box.className = 'playtest';
  box.innerHTML = `
    <details>
      <summary>Optional playtest · 18+ <span aria-live="polite">Off</span></summary>
      <div class="playtest-info">
        <p id="playtestAbout">Help us balance Animyth. Share counts of solo battles, turns, campaign stages and use of Legends, Awakener, packs and Story. Appointed A/S keeps hourly totals for 60 days. No rewards or changes to play. Stop here or reload at any time. Past totals remain counted. <a href="https://animyth.gg/privacy/" target="_blank" rel="noopener noreferrer">Privacy</a></p>
        <label><input type="checkbox" autocomplete="off" aria-describedby="playtestAbout"><span>I am 18 or older and agree to share these counts in this tab.</span></label>
      </div>
    </details>
    <button class="quiet" type="button" hidden>Stop sharing</button>`;
  const choice = box.querySelector('input');
  const stop = box.querySelector('button');
  const status = box.querySelector('summary span');
  links.after(box);

  const keys = new Set(['solo_start','solo_round','solo_active','solo_win','solo_loss','solo_draw','solo_leave',
    'legends','awakening','pack','story']);
  const campaign = /^campaign_(ember|grove|bastion|veil|lumen|tide)_[1-7]_(start|win|loss|draw)$/;
  let consent = null;
  function setSharing(on) {
    if (consent) {
      consent.pending.length = 0;
      consent.controller.abort();
      consent = null;
    }
    if (on) consent = {pending:[], controller:new AbortController()};
    choice.checked = on;
    status.textContent = on ? 'On' : 'Off';
    stop.hidden = !on;
  }
  choice.addEventListener('click', event => {
    if (choice.checked && !event.isTrusted) { event.preventDefault(); return; }
    setSharing(choice.checked);
    if (consent) box.scrollIntoView({block:'nearest'});
  });
  stop.addEventListener('click', () => {
    setSharing(false);
    box.querySelector('summary').focus();
  });
  // Returning from the back/forward cache never opts someone in again.
  addEventListener('pagehide', () => setSharing(false));
  addEventListener('pageshow', event => { if (event.persisted) setSharing(false); });

  function count(key) {
    if (!consent || typeof key !== 'string' || (!keys.has(key) && !campaign.test(key))) return;
    const batch = consent;
    batch.pending.push(key);
    if (batch.pending.length !== 1) return;
    // Combine simultaneous stage and result signals. Revoking before this
    // microtask runs discards everything, even after a subsequent opt-in.
    queueMicrotask(() => {
      while (batch === consent && batch.pending.length) {
        try {
          // WebKit sends Origin: null for mode same-origin combined with
          // no-referrer. Use normal fetch mode, a fixed first-party URL and
          // no redirects so the server can check Origin on both engines.
          fetch('https://play.animyth.gg/painter/rival/count', {
            method:'POST', mode:'cors', credentials:'omit', referrerPolicy:'no-referrer',
            redirect:'error', cache:'no-store', signal:batch.controller.signal,
            headers:{'content-type':'application/json'},
            body:JSON.stringify({events:batch.pending.splice(0,12)}),
          }).catch(() => {});
        } catch { batch.pending.length = 0; }
      }
    });
  }
  // Old screens may still call mark while a release rolls out. Drop it.
  A.funnel = {count, get sharing() { return consent !== null; }, mark() {}};
})();
