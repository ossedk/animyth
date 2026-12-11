// The bridge to a game portal (CrazyGames, SDK v3). On our own site this file does nothing and loads nothing:
// the portal's script is only on the page in the portal build (tools/release.sh puts it there), or on localhost
// with ?useLocalSdk=true for testing. Everything the portal is told: loading began and ended, a battle is being
// played or not, a win happened. Everything it tells us: mute the sound. A signed-in portal player's save is
// kept with their portal account so the collection follows them between devices.
(() => {
  const Animyth = globalThis.Animyth ??= {};
  const inert = { active: false, cheer() {}, ready: Promise.resolve(null) };
  const query = new URLSearchParams(location.search);
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  if (!globalThis.CrazyGames && !(local && query.get('useLocalSdk') === 'true')) { Animyth.portal = inert; return; }

  document.documentElement.classList.add('on-portal');
  const SAVE = 'animyth.save', device = new Set(['animyth.solo.v1','animyth.funnel.v1', 'animyth.rig']);
  const ours = key => typeof key === 'string' && key.startsWith('animyth.') && !device.has(key);
  // The save exactly as this device had it before the game touched anything this visit.
  const snapshot = () => {
    const all = {};
    try { for (let i = 0; i < localStorage.length; i += 1) { const key = localStorage.key(i); if (ours(key)) all[key] = localStorage.getItem(key); } } catch {}
    return JSON.stringify(Object.fromEntries(Object.entries(all).sort(([a], [b]) => a < b ? -1 : 1)));
  };
  const atBoot = snapshot();
  const safe = action => { try { return action(); } catch { return undefined; } };

  const script = () => globalThis.CrazyGames ? Promise.resolve() : new Promise((done, fail) => {
    const tag = document.createElement('script');
    tag.src = 'https://sdk.crazygames.com/crazygames-sdk-v3.js'; tag.onload = done; tag.onerror = fail;
    document.head.append(tag);
  });

  let sdk = null, playing = false, loaded = false, muted = false, mirror = false, pending = 0;
  const media = new Set();

  // Sound: the portal's mute wins over the game's own sound button.
  const hush = on => {
    muted = !!on;
    Animyth.soundscape?.hush?.(muted);
    for (const element of media) element.muted = muted || element.dataset.quiet === '1';
  };
  const play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    if (!media.has(this)) { media.add(this); this.dataset.quiet = this.muted ? '1' : '0'; }
    if (muted) this.muted = true;
    return play.apply(this, arguments);
  };

  // Play state: a battle is on screen and nothing lies over it.
  const veils = ['opening', 'intro-open', 'lesson-open', 'world-open', 'awk-open'];
  const inPlay = () => document.body.classList.contains('battle-live') && !veils.some(name => document.body.classList.contains(name))
    && !document.querySelector('dialog[open]');
  let queued = false;
  const judge = () => {
    queued = false;
    if (!sdk) return;
    if (!loaded && document.body.classList.contains('battle-live')) { loaded = true; safe(() => sdk.game.loadingStop()); }
    const now = inPlay();
    if (now === playing) return;
    playing = now;
    safe(() => now ? sdk.game.gameplayStart() : sdk.game.gameplayStop());
  };
  const watch = () => { if (!queued) { queued = true; setTimeout(judge, 120); } };

  // Save: the portal's copy is the truth at the start of a visit; after that every change here is passed on.
  const push = () => {
    pending = 0;
    if (!mirror) return;
    try { sdk.data.setItem(SAVE, snapshot()); } catch { mirror = false; }
  };
  const later = () => { if (mirror && !pending) pending = setTimeout(push, 1500); };
  const flush = () => { if (pending) { clearTimeout(pending); push(); } };
  const { setItem, removeItem } = Storage.prototype;
  Storage.prototype.setItem = function (key) { const result = setItem.apply(this, arguments); if (this === localStorage && ours(key)) later(); return result; };
  Storage.prototype.removeItem = function (key) { const result = removeItem.apply(this, arguments); if (this === localStorage && ours(key)) later(); return result; };
  addEventListener('pagehide', flush);
  document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });

  const adopt = () => {
    let kept = null;
    try { kept = sdk.data.getItem(SAVE); } catch { return; }
    mirror = true;
    if (!kept || kept === atBoot) { if (snapshot() !== kept) later(); return; }
    let save = null;
    try { save = JSON.parse(kept); } catch {}
    // One reload at most per tab, so a save that cannot be applied never loops.
    if (!save || typeof save !== 'object' || sessionStorage.getItem('animyth.portal.adopted')) { later(); return; }
    mirror = false;
    try {
      sessionStorage.setItem('animyth.portal.adopted', '1');
      localStorage.removeItem('animyth.solo.v1');
      for (let i = localStorage.length - 1; i >= 0; i -= 1) { const key = localStorage.key(i); if (ours(key)) removeItem.call(localStorage, key); }
      for (const [key, value] of Object.entries(save)) if (ours(key) && typeof value === 'string') setItem.call(localStorage, key, value);
      location.reload();
    } catch { mirror = true; }
  };

  const ready = script().then(async () => {
    const SDK = globalThis.CrazyGames?.SDK;
    if (!SDK) return null;
    await SDK.init();
    if (SDK.environment === 'disabled') return null;
    sdk = SDK;
    safe(() => sdk.game.loadingStart());
    safe(() => hush(sdk.game.settings?.muteAudio));
    safe(() => sdk.game.addSettingsChangeListener(settings => hush(settings?.muteAudio)));
    adopt();
    new MutationObserver(watch).observe(document.body, { attributes: true, attributeFilter: ['class', 'open'], subtree: true });
    judge();
    return sdk;
  }).catch(() => null);

  Animyth.portal = {
    active: true, ready,
    get muted() { return muted; },
    get state() { return { environment: sdk?.environment ?? 'none', loaded, playing, muted, mirror }; },
    // A real win, not every round: the portal marks the moment for the player.
    cheer() { if (sdk) safe(() => sdk.game.happytime()); },
  };
})();
