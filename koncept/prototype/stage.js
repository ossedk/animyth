// Staged loading. The story and menus come first, the globe loads behind them, and the 3D arena comes last.
(() => {
  const version = document.currentScript.src.split('?')[1] ?? '';
  const load = name => new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `${name}?${version}`;
    script.onload = resolve;
    script.onerror = reject;
    document.head.append(script);
  });
  let arena = null;
  const loadArena = () => arena ??= load('arena.bundle.js').then(() => window.dispatchEvent(new Event('animyth:arena')), () => {});
  const loadGlobe = () => load('globe.bundle.js').then(() => setTimeout(loadArena, 8000), loadArena);
  window.Animyth.stage = { arena: loadArena };
  window.addEventListener('animyth:world-ready', loadArena, { once: true });
  // Pressing Play never waits for the timer.
  document.addEventListener('click', event => { if (event.target.closest('.world-play, #skipOpening')) loadArena(); }, true);
  window.addEventListener('DOMContentLoaded', () => {
    // A first-time visitor sees the story at once; the globe starts loading a beat later so it does not compete with the first picture.
    if (window.Animyth.intro?.seen?.()) loadGlobe(); else setTimeout(loadGlobe, 400);
  });
})();
