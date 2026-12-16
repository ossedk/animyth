// The trail: the last steps of this session, kept on the device. A page that is killed (a phone out of memory)
// cannot say so itself, so the next start looks at the trail it left: if that session never said goodbye, its
// last steps are sent to our server as a crash report. No account, no key, nothing that names the player.
(() => {
  const A = (globalThis.Animyth ??= {});
  const portal = document.documentElement.hasAttribute('data-crazygames') || A.portal?.active;
  const legacy = portal ? 'animyth.trail.portal.v1' : 'animyth.trail.v1', MOST = 40, BEAT = 5000;
  // One slot per document, including same-origin frames and duplicated tabs. Keep
  // slot names out of the animyth.* cloud-save namespace and out of the payload.
  const prefix = portal ? 'animyth-trail:portal:' : 'animyth-trail:site:';
  const slot = prefix + (globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36));
  const BASE = portal ? 'https://play.animyth.gg/painter/rival'
    : /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? 'http://127.0.0.1:8766/rival' : '/painter/rival';
  const bundle = document.querySelector('link[data-game-script][href*="app.js?v="]')?.href
    ?? document.querySelector('script[src*="?v="]')?.src;
  const version = bundle?.split('?v=')[1]?.split(/[&#]/)[0] ?? '';
  const gpu = () => { try { if (matchMedia('(pointer: coarse)').matches) return ''; const gl = document.createElement('canvas').getContext('webgl'); const info = gl.getExtension('WEBGL_debug_renderer_info'); const name = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : ''; gl.getExtension('WEBGL_lose_context')?.loseContext(); return name; } catch { return ''; } };
  function device() {
    const type = A.portal?.deviceType;
    const ua = navigator.userAgent;
    // The portal groups some iPads under mobile, and Safari can use a Mac UA.
    const tablet = /iPad|Tablet|Android(?!.*Mobile)/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    const form = tablet ? 'tablet' : ['mobile','desktop','tablet'].includes(type) ? type
      : /Mobile|iPhone|iPod|Android/i.test(ua) || navigator.userAgentData?.mobile ? 'mobile'
      : /Windows|Macintosh|Linux|CrOS|X11/i.test(ua) ? 'desktop' : 'unknown';
    if (portal) return {form};
    return { form, w:innerWidth, h:innerHeight, dpr:devicePixelRatio, mem:navigator.deviceMemory ?? '', cores:navigator.hardwareConcurrency ?? '', gpu:gpu() };
  }
  const send = (kind, session) => {
    if (!session?.steps?.length) return;
    try {
      fetch(`${BASE}/trail`, { method: 'POST', headers: { 'content-type': 'application/json' }, keepalive: true,
        credentials:'omit', referrerPolicy:'no-referrer',
        body: JSON.stringify({ kind, version: session.version, lasted: Math.round((session.last - session.start) / 1000), device: session.device, trail: session.steps }) }).catch(() => {});
    } catch {}
  };

  const session = { start: Date.now(), last: Date.now(), version, device: device(), steps: [], bye: false, hidden: document.hidden };
  let before = null, recording = false, release;
  // Hold our own slot until pagehide. A hard kill releases the lock, leaving its
  // trail behind. Never queue for another page's lock: it is still playing.
  function guard(key, visit) {
    try {
      if (navigator.locks?.request) {
        navigator.locks.request(key, {ifAvailable:key !== slot}, lock => {
          if (lock) return visit(true);
        }).catch(() => visit(false));
        return;
      }
    } catch {}
    visit(false);
  }
  function write() {
    if (!recording) return;
    try {
      if (session.bye || session.hidden) localStorage.removeItem(slot);
      else localStorage.setItem(slot, JSON.stringify(session));
    } catch {}
  }
  function start() {
    guard(slot, locked => {
      if (session.bye) return;
      session.locked = locked;
      recording = true;
      write();
      if (locked) return new Promise(done => { release = done; });
    });
  }
  function check(key, locked, unchanged) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw || (unchanged && raw !== unchanged)) return;
      const old = JSON.parse(raw);
      // Old builds and restricted frames may have no Web Locks. Give the
      // previous document three heartbeats to show it is still running.
      if (!unchanged && !(locked && old?.locked)) {
        setTimeout(() => guard(key, lock => check(key, lock, raw)), 3 * BEAT);
        return;
      }
      localStorage.removeItem(key);
      if (old && !old.bye && !old.hidden && old.steps?.length > 1) {
        before = old;
        send('crash', old);
      }
    } catch {}
  }
  try {
    const keys = Array.from({length:localStorage.length}, (_, i) => localStorage.key(i));
    for (const key of keys) {
      if (key === legacy || key?.startsWith(prefix)) guard(key, lock => check(key, lock));
    }
  } catch {}
  let errors = 0;
  function mark(what, note = '') {
    // The portal only needs event codes. Never include player choices, URLs,
    // arbitrary exception messages or data from the SDK's user profile.
    if (portal && !['error','rejected','gl-lost','gl-back','load-failed'].includes(what)) note = '';
    session.last = Date.now();
    session.steps.push([Math.round((session.last - session.start) / 100) / 10, String(what).slice(0, 24), String(note ?? '').slice(0, 140)]);
    if (session.steps.length > MOST) session.steps.splice(0, session.steps.length - MOST);
    write();
  }
  mark('boot', `${innerWidth}x${innerHeight}`);
  start();
  // A heartbeat, so the report says how far into a battle the page got.
  setInterval(() => { if (document.hidden) return; session.last = Date.now(); write(); }, BEAT);
  addEventListener('pagehide', () => {
    session.bye = true;
    write();
    recording = false;
    release?.();
    release = null;
  });
  addEventListener('pageshow', () => {
    if (!session.bye) return;
    session.bye = false;
    session.hidden = document.hidden;
    start();
  });
  document.addEventListener('visibilitychange', () => { session.hidden = document.hidden; mark(document.hidden ? 'hidden' : 'shown'); });
  const category = value => /^(?:Type|Syntax|Range|Reference|URI|Eval)?Error$/.test(value?.name) ? value.name : 'Error';
  addEventListener('error', event => {
    if (!event.message) return;
    const file = (event.filename ?? '').split(/[?#]/)[0].split('/').pop();
    const script = /^[a-z0-9.-]+\.js$/i.test(file) ? file : 'page';
    mark('error', `${portal ? category(event.error) : event.message} @ ${script}:${event.lineno}`);
    if (++errors <= 3) send('error', session);
  });
  addEventListener('unhandledrejection', event => { mark('rejected', portal ? category(event.reason) : String(event.reason?.message ?? event.reason)); if (++errors <= 3) send('error', session); });
  // Graphics memory taken away by the browser: the step before a phone kills the page.
  addEventListener('webglcontextlost', event => { if (event.target?.dataset?.freed) return; mark('gl-lost', event.target?.id || event.target?.className || 'canvas'); send('lost', session); }, true);
  addEventListener('webglcontextrestored', event => mark('gl-back', event.target?.id || ''), true);

  function loadFailed(file) {
    mark('load-failed',file);
    if (++errors <= 3) send('error',session);
  }
  A.trail = { mark, loadFailed, read: () => session, last: () => before };
  // Every step the funnel already counts is also a step on the trail.
  addEventListener('animyth:boot', () => {
    const funnel = A.funnel;
    if (funnel?.mark) { const count = funnel.mark; funnel.mark = (name, data = {}) => { mark(name, Object.values(data).join(' ')); return count(name, data); }; }
  });
})();
