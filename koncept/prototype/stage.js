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
  const loadArena = () => arena ??= load('arena.bundle.js').catch(async () => {
    // Retry an explicit script load failure only. A second script racing a
    // slow first download would create two renderers for the same canvas.
    await new Promise(resolve => setTimeout(resolve, 750));
    await load('arena.bundle.js');
  }).then(() => window.dispatchEvent(new Event('animyth:arena')), () => {
    arena = null;
    window.Animyth.trail?.loadFailed?.('arena.bundle.js');
  });
  // The actual hand is known only after packs, lessons and campaign choices.
  // Never create a battle renderer behind the globe on a phone.
  const mobile = (matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) <= 820)
    || new URLSearchParams(location.search).has('handheld');
  // A stalled download must never lock players out of the existing menu.
  const deadline = setTimeout(revealWorld, 12000);
  function revealWorld() {
    clearTimeout(deadline);
    document.documentElement.classList.remove('loading-world');
  }
  let globe;
  const loadGlobe = () => globe ??= load('globe.bundle.js').then(() => {
    if (!mobile) setTimeout(loadArena, 8000);
  }, () => { revealWorld(); return loadArena(); });
  document.getElementById('openWorld')?.addEventListener('click', () => {
    if (!window.Animyth.world) loadGlobe().then(() => window.Animyth.world?.open(true));
  });
  window.Animyth.stage = { arena: loadArena, globe: loadGlobe, mobile, revealWorld };
  if (!mobile) window.addEventListener('animyth:world-ready', loadArena, { once: true });
  window.addEventListener('animyth:boot', () => {
    if (window.Animyth.echo?.landing || window.Animyth.homeChapters?.invited()) { revealWorld(); return; }
    if (document.body.matches('.intro-open, :not(.opening)')) revealWorld();
    if (document.body.classList.contains('first-battle')) return;
    // A first-time visitor sees the story at once; the globe starts loading a beat later so it does not compete with the first picture.
    if (!window.Animyth.intro?.seen?.() && !window.Animyth.collection.read().starterOpened && !window.Animyth.collection.read().matches && !window.Animyth.awakener?.get() && !new URLSearchParams(location.search).has('fullIntro')) {
      // Load navigation code on demand. No hidden WebGL globe beneath the first arena.
      // The first real commit or an explicit World action requests the globe.
      if (window.Animyth.collection.read().firstJourney) loadGlobe();
    } else if (window.Animyth.intro?.seen?.()) loadGlobe(); else setTimeout(loadGlobe, 400);
  });
})();
