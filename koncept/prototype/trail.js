// A technical failure can report only its own code and the game release.
// Never record a play history, inspect hardware or recover a previous tab.
(() => {
  const A = globalThis.Animyth ??= {};
  const portal = document.documentElement.hasAttribute('data-crazygames') || A.portal?.active;
  const endpoint = portal ? 'https://play.animyth.gg/painter/rival/trail'
    : /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) ? 'http://127.0.0.1:8766/rival/trail' : '/painter/rival/trail';
  const bundle = document.querySelector('link[data-game-script][href*="app.js?v="]')?.href
    ?? document.querySelector('script[src*="?v="]')?.src;
  const release = bundle?.split('?v=')[1]?.split(/[&#]/)[0];
  const version = /^[a-z0-9.-]{1,20}$/i.test(release ?? '') ? release : '';
  const scripts = new Set(['app.js', 'portal.js', 'arena.bundle.js', 'globe.bundle.js']);
  const basename = path => typeof path === 'string' ? path.split(/[?#]/)[0].split('/').pop() : '';
  for (const link of document.querySelectorAll('link[data-game-script]')) {
    const name = basename(link.href);
    if (/^[a-z0-9.-]+\.js$/i.test(name)) scripts.add(name);
  }
  const category = value => {
    try {
      const name = value?.name;
      if (typeof name === 'string' && /^(?:Type|Syntax|Range|Reference|URI|Eval)?Error$/.test(name)) return name;
    } catch { /* Promise rejections can contain arbitrary values. */ }
    return 'Error';
  };

  let errors = 0, losses = 0;
  function notify(code, detail = '') {
    const lost = code === 'gl-lost';
    if ((lost ? ++losses : ++errors) > 3) return;
    try {
      // Retain the single-entry diagnostic format during a rolling release.
      // No wall time or session duration is sent. Recovery never waits for I/O.
      fetch(endpoint, {method:'POST', headers:{'content-type':'application/json'}, keepalive:true,
        credentials:'omit', referrerPolicy:'no-referrer', redirect:'error',
        body:JSON.stringify({kind:lost?'lost':'error', version, trail:[[0,code,detail]]})
      }).catch(() => {});
    } catch { /* Local recovery must work even when reporting is blocked. */ }
  }

  addEventListener('error', event => {
    if (!event.error && !event.message) return;
    const file = basename(event.filename);
    const line = Number.isSafeInteger(event.lineno) && event.lineno > 0 && event.lineno < 1e6 ? event.lineno : 0;
    const location = scripts.has(file) ? file + ':' + line : 'page:0';
    notify('error', category(event.error) + ' @ ' + location);
  });
  addEventListener('unhandledrejection', event => notify('rejected', category(event.reason)));
  addEventListener('webglcontextlost', event => {
    if (event.target?.dataset?.freed) return;
    const canvas = event.target?.id === 'arenaCanvas' ? 'arenaCanvas'
      : event.target?.classList?.contains('world-canvas') ? 'world-canvas' : 'canvas';
    notify('gl-lost', canvas);
  }, true);

  A.trail = {
    loadFailed(file) {
      const name = basename(file);
      if (scripts.has(name)) notify('load-failed', name);
    },
    mark(code) { if (code === 'model-failed') notify('model-failed'); },
  };
})();
