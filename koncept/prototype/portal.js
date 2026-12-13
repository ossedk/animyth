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
  const packaged = document.documentElement.hasAttribute('data-crazygames');
  if (!packaged && !globalThis.CrazyGames && !(local && query.get('useLocalSdk') === 'true')) {
    Animyth.portal = inert;
    return;
  }
  document.documentElement.classList.add('on-portal');
  // The developer community link belongs only to the world menu. Open the
  // non-playable website without account data, an opener or a referring URL.
  if (packaged) {
    const menu = document.getElementById('topActions');
    const site = document.createElement('button');
    site.id = 'developerSite';
    site.type = 'button';
    site.className = 'quiet';
    site.setAttribute('aria-label', 'Animyth website ↗');
    site.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-globe"/></svg>';
    const show = () => { site.hidden = !menu.hasAttribute('data-open') || !document.body.classList.contains('world-open'); };
    const observer = new MutationObserver(show);
    observer.observe(document.body, { attributes:true, attributeFilter:['class'] });
    observer.observe(menu, { attributes:true, attributeFilter:['data-open'] });
    show();
    menu.append(site);
    site.onclick = () => window.open('https://animyth.gg/?from=portal&utm_source=crazygames&utm_medium=game_menu', '_blank', 'noopener,noreferrer');
  }
  // Only game progress travels between devices. The trail changes on every pagehide.
  const remote = new Set(JSON.parse(document.getElementById('portal-media')?.textContent ?? '[]'));
  function asset(path) {
    if (!remote.has(path.split('?')[0])) return path;
    return 'https://play.animyth.gg/painter/art/' + path;
  }
  const SAVE = 'animyth.save';
  const progress = key => /^animyth\.[a-z0-9._-]+$/i.test(key) &&
    !/^animyth\.(?:trail|funnel|rig|rival|save)(?:\.|$)/.test(key);
  const values = new Map();
  const storage = {
    getItem: key => values.get(key) ?? null,
    setItem(key, value) {
      if (!progress(key) || values.get(key) === String(value)) return;
      values.set(key, String(value));
      persist();
    },
    removeItem(key) { if (values.delete(key)) persist(); },
  };
  const safe = action => { try { return action(); } catch { return undefined; } };

  const script = () => globalThis.CrazyGames ? Promise.resolve() : new Promise((done, fail) => {
    const tag = document.createElement('script');
    tag.src = 'https://sdk.crazygames.com/crazygames-sdk-v3.js'; tag.onload = done; tag.onerror = fail;
    document.head.append(tag);
  });

  let sdk = null, playing = false, loaded = false, muted = false, mirror = false, profile = null;
  const media = new Set();

  // Sound: the portal's mute wins over the game's own sound button.
  const hush = on => {
    const wasMuted = muted;
    muted = !!on;
    globalThis.Animyth.soundscape?.hush?.(muted);
    for (const ref of media) {
      const element = ref.deref();
      if (!element) media.delete(ref);
      else {
        if (!wasMuted && muted) element.dataset.quiet = element.muted ? '1' : '0';
        element.muted = muted || element.dataset.quiet === '1';
      }
    }
  };
  const tracked = new WeakSet();
  const play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    if (!tracked.has(this)) {
      tracked.add(this);
      media.add(new WeakRef(this));
      this.dataset.quiet ??= this.muted ? '1' : '0';
    }
    if (muted) this.muted = true;
    return play.apply(this, arguments);
  };

  // The starter cards are playable pieces on the battlefield. Menus and movies pause play.
  const blocked = 'body.opening,body.intro-open,body.lesson-open,body.world-open,body.awk-open,dialog[open],#topActions[data-open],.chronicle,.intro';
  function judge() {
    if (!sdk) return;
    const battle = document.body.classList.contains('battle-live') || Boolean(document.querySelector('.first-hand [data-starter]'));
    const playable = battle && !document.querySelector(blocked);
    if (!loaded && (playable || document.body.classList.contains('world-open'))) {
      loaded = true;
      safe(() => sdk.game.loadingStop());
    }
    if (playable === playing) return;
    playing = playable;
    safe(() => playing ? sdk.game.gameplayStart() : sdk.game.gameplayStop());
  }
  function warnSave() {
    if (document.getElementById('portalSaveWarning')) return;
    const notice = document.createElement('p');
    notice.id = 'portalSaveWarning';
    notice.role = 'status';
    notice.textContent = 'Saving unavailable. Keep this tab open.';
    document.body.append(notice);
  }
  // The SDK handles guest storage, account changes, debouncing and cross-device sync.
  // Never mix a different player's browser snapshot into an empty SDK account.
  function persist() {
    if (!mirror) return;
    try { sdk.data.setItem(SAVE, JSON.stringify(Object.fromEntries(values))); }
    catch { mirror = false; warnSave(); }
  }
  function restore() {
    try {
      const raw = sdk.data.getItem(SAVE);
      const data = raw ? JSON.parse(raw) : {};
      if (!data || typeof data !== 'object' || Array.isArray(data)) throw Error('Invalid save');
      for (const [key,value] of Object.entries(data)) {
        if (progress(key) && typeof value === 'string') values.set(key,value);
      }
      mirror = true;
    } catch { warnSave(); }
  }
  async function connect() {
    await script();
    const SDK = globalThis.CrazyGames?.SDK;
    if (!SDK) throw Error('SDK unavailable');
    await SDK.init();
    if (SDK.environment === 'disabled') throw Error('Portal disabled');
    return SDK;
  }
  let timeout;
  const ready = Promise.race([connect(), new Promise((_,reject) => {
    timeout = setTimeout(() => reject(Error('SDK timeout')),8000);
  })]).then(async SDK => {
    sdk = SDK;
    safe(() => sdk.game.loadingStart());
    safe(() => hush(sdk.game.settings?.muteAudio));
    safe(() => sdk.game.addSettingsChangeListener(settings => hush(settings?.muteAudio)));
    restore();
    const observer = new MutationObserver(judge);
    observer.observe(document.body, { attributes:true, attributeFilter:['class'], childList:true });
    observer.observe(document.getElementById('topActions'), {attributes:true, attributeFilter:['data-open']});
    // Native dialogs may be nested or created after boot.
    new MutationObserver(judge).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
    judge();
    Promise.resolve(safe(() => sdk.user.getUser())).then(user => {
      if (!user?.username) return;
      profile = { name:user.username, avatar:user.profilePictureUrl };
      window.dispatchEvent(new Event('animyth:profile'));
    }).catch(()=>{});
    return sdk;
  }).catch(() => { warnSave(); return null; }).finally(()=>clearTimeout(timeout));

  // The release HTML preloads the original scripts. Run them in their normal order
  // only once the account's data is available, before any game code reads a save.
  async function start() {
    await ready;
    const scripts = [...document.querySelectorAll('link[data-game-script]')];
    await Promise.all(scripts.map(link => new Promise((resolve,reject) => {
      const tag = document.createElement('script');
      tag.async = false;
      tag.src = link.href;
      tag.onload = resolve;
      tag.onerror = reject;
      document.head.append(tag);
    })));
    if (muted) hush(true);
    window.dispatchEvent(new Event('animyth:boot'));
    judge();
  }

  Animyth.portal = {
    active: true, ready, asset,
    ...(packaged && {storage}),
    get profile() { return profile; },
    movie: path => packaged ? 'https://play.animyth.gg/' + path : path,
    get muted() { return muted; },
    setMediaMuted(element, quiet) {
      element.dataset.quiet = quiet ? '1' : '0';
      element.muted = muted || quiet;
    },
    get state() { return { environment: sdk?.environment ?? 'none', loaded, playing, muted, mirror }; },
    // A real win, not every round: the portal marks the moment for the player.
    cheer() { if (sdk) safe(() => sdk.game.happytime()); },
  };
  if (packaged) start().catch(() => {
    const message = document.getElementById('worldLoading');
    const retry = document.createElement('button');
    retry.textContent = 'Connection interrupted · Try again';
    retry.onclick = () => location.reload();
    message.replaceChildren(retry);
  });
})();
