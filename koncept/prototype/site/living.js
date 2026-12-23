// The living website: sound, drifting light, portraits with depth, the film that plays as you scroll,
// the card you wake by holding it, the codex filters and the 3D stage on a legend's page.
(() => {
  const html = document.documentElement, body = document.body;
  html.classList.remove('no-js');
  // `root` leads up to the game's folder (its pictures and models); `top` is the top of this website; the game itself has its own address.
  const root = document.currentScript.dataset.root, top = root.slice(3) || './', play = document.querySelector('.bar .needs-play')?.href ?? 'https://animyth.gg/play', assets = root + 'assets/', version = new URL(document.currentScript.src).searchParams.get('v') ?? '1';
  if (new URLSearchParams(location.search).get('from') === 'portal') body.classList.add('portal');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (pick, from = document) => from.querySelector(pick), $$ = (pick, from = document) => [...from.querySelectorAll(pick)];
  const store = { get(key) { try { return sessionStorage.getItem(key); } catch { return null; } }, set(key, value) { try { sessionStorage.setItem(key, value); } catch {} } };
  const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // The loan game resolves these choices at build time. Keep the two examples
  // independent so a visitor can compare results without resetting either one.
  for (const tactic of $$('.tactic')) {
    const choices = $$('[data-choice]', tactic);
    const counter = $('[data-add-cindrel]', tactic);
    function show() {
      const selected = $('[data-choice][aria-pressed="true"]', tactic).dataset.choice;
      const added = counter?.getAttribute('aria-pressed') ?? 'false';
      for (const panel of $$('[data-outcome]', tactic)) {
        panel.hidden = panel.dataset.outcome !== selected || panel.dataset.counter !== added;
      }
    }
    for (const button of choices) button.addEventListener('click', () => {
      for (const choice of choices) choice.setAttribute('aria-pressed', String(choice === button));
      show();
    });
    counter?.addEventListener('click', () => {
      counter.setAttribute('aria-pressed', String(counter.getAttribute('aria-pressed') !== 'true'));
      show();
    });
  }

  // ---- The bar, and things that rise into view ----
  const bar = $('.bar');
  const shade = () => bar?.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', shade, { passive: true }); shade();
  const seen = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add('seen'); seen.unobserve(entry.target); }
  }, { rootMargin: '0px 0px -7% 0px' });
  $$('.rise').forEach(item => seen.observe(item));

  // ---- The menu on small screens ----
  const menu = $('.menu'), pages = $('.pages');
  if (menu && pages) {
    const open = on => { pages.classList.toggle('open', on); menu.setAttribute('aria-expanded', String(on)); };
    menu.addEventListener('click', () => open(menu.getAttribute('aria-expanded') !== 'true'));
    addEventListener('keydown', event => { if (event.key === 'Escape') open(false); });
    document.addEventListener('click', event => { if (!event.target.closest('.bar nav')) open(false); });
  }

  // A slow or metered connection gets the pictures, not the films and the 3D stage, until it asks.
  const net = navigator.connection, light = !!(net && (net.saveData || /(^|-)2g|3g/.test(net.effectiveType ?? '')));
  // Large paintings far down the page are fetched only when they come near.
  const coming = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) { entry.target.style.backgroundImage = `url(${entry.target.dataset.back})`; coming.unobserve(entry.target); }
  }, { rootMargin: '600px 0px' });
  $$('[data-back]').forEach(item => coming.observe(item));

  // ---- Sound: off until asked for. One bed of music or realm air at a time, with short sounds on top. ----
  const sound = {
    on: store.get('animyth.site.sound') === '1', bed: null, want: null, unlocked: false,
    one(name, volume = .7) {
      if (!this.on) return null;
      const clip = new Audio(`${assets}audio/${name}.mp3`); clip.volume = volume; clip.play().catch(() => {}); return clip;
    },
    // A legend's cry: its realm's call at a pitch of its own. Legends that share a call are spread evenly from low to
    // high, so two legends in the same realm have different voices.
    pitches: null,
    async cry(id, realm, large, volume = .9) {
      if (!this.on) return null;
      this.pitches ??= fetch(`${top}legends.json?v=${version}`).then(answer => answer.json()).then(list => {
        const big = item => ['epic', 'legendary'].includes(item.rarity), groups = {}, rates = {};
        for (const item of list) (groups[`${item.realm}-${big(item)}`] ??= []).push(item.id);
        for (const ids of Object.values(groups)) ids.sort().forEach((one, at) => { rates[one] = 0.78 + 0.44 * (ids.length > 1 ? at / (ids.length - 1) : .5); });
        return rates;
      }).catch(() => ({}));
      const rate = (await this.pitches)[id] ?? 1;
      // The legend page's Hear button plays even with sound off, so the switch is held on for this one clip.
      const was = this.on; this.on = true;
      const clip = this.one(`cry-${realm}-${large ? 'large' : 'small'}`, volume); this.on = was;
      if (clip) { clip.preservesPitch = false; clip.playbackRate = rate; }
      return clip;
    },
    fade(clip, to, ms = 900, then) {
      const from = clip.volume, start = performance.now();
      const step = now => { const k = clamp((now - start) / ms); clip.volume = clamp(from + (to - from) * k); if (k < 1) requestAnimationFrame(step); else then?.(); };
      requestAnimationFrame(step);
    },
    air(name, volume = .32) {
      this.want = name ? [name, volume] : null;
      if (!this.on || this.held) return;
      if (this.bed?.name === name) return;
      const old = this.bed; this.bed = null;
      if (old) this.fade(old.clip, 0, 900, () => old.clip.pause());
      if (!name) return;
      const clip = new Audio(`${assets}audio/${name}.mp3`); clip.loop = true; clip.volume = 0;
      this.bed = { name, clip, volume };
      clip.play().then(() => { this.unlocked = true; this.fade(clip, volume, 1400); }).catch(() => { this.bed = null; });
    },
    // While the story film plays with its own sound, the site's music and realm air keep quiet.
    held: false,
    hold(on) {
      this.held = on;
      if (on && this.bed) { const old = this.bed; this.bed = null; this.fade(old.clip, 0, 400, () => old.clip.pause()); }
      else if (!on && this.want) this.air(...this.want);
    },
    duck(ms) { if (!this.bed) return; const bed = this.bed; this.fade(bed.clip, bed.volume * .3, 300); setTimeout(() => this.bed === bed && this.fade(bed.clip, bed.volume, 900), ms); },
    set(on) {
      this.on = on; store.set('animyth.site.sound', on ? '1' : '0');
      $$('.sound').forEach(button => button.setAttribute('aria-pressed', String(on)));
      if (on) { const want = this.want; this.bed = null; if (want) this.air(...want); }
      else if (this.bed) { const old = this.bed; this.bed = null; this.fade(old.clip, 0, 400, () => old.clip.pause()); }
      document.dispatchEvent(new CustomEvent('sound', { detail: on }));
    },
  };
  $$('.sound').forEach(button => { button.setAttribute('aria-pressed', String(sound.on)); button.addEventListener('click', () => { sound.set(!sound.on); sound.one('card-lift', .5); }); });
  // A page opened with sound already on may not start it until the first touch.
  addEventListener('pointerdown', () => { if (sound.on && !sound.bed && sound.want) sound.air(...sound.want); }, { passive: true });

  // ---- Motes of light, in the colour of whatever realm is on screen ----
  const tint = { now: [231, 185, 111], aim: [231, 185, 111] };
  const rgb = hex => { const text = hex.trim().replace('#', ''); return [0, 2, 4].map(at => parseInt(text.slice(at, at + 2), 16)); };
  const setHue = hex => { if (/^#?[0-9a-f]{6}$/i.test(hex.trim())) { tint.aim = rgb(hex); body.style.setProperty('--hue', hex.trim()); } };
  const motes = $('.motes');
  if (motes && !calm) {
    const pen = motes.getContext('2d'), count = innerWidth < 820 ? 26 : 54;
    let wide = 0, tall = 0, ratio = 1;
    const size = () => { ratio = Math.min(devicePixelRatio || 1, 1.5); wide = motes.width = innerWidth * ratio; tall = motes.height = innerHeight * ratio; };
    size(); addEventListener('resize', size);
    const specks = Array.from({ length: count }, () => ({ x: Math.random(), y: Math.random(), r: .6 + Math.random() * 2.2, v: .012 + Math.random() * .03, sway: Math.random() * 6.28, a: .25 + Math.random() * .6 }));
    let last = performance.now(), pull = 0, lastScroll = scrollY;
    const draw = now => {
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      pull += ((scrollY - lastScroll) * .0004 - pull) * .08; lastScroll = scrollY;
      for (let at = 0; at < 3; at++) tint.now[at] += (tint.aim[at] - tint.now[at]) * .04;
      pen.clearRect(0, 0, wide, tall);
      const [r, g, b] = tint.now.map(Math.round);
      for (const speck of specks) {
        speck.y -= speck.v * dt + pull * speck.r * .4; speck.sway += dt * .6; speck.x += Math.sin(speck.sway) * .0004;
        if (speck.y < -.03) { speck.y = 1.03; speck.x = Math.random(); } if (speck.y > 1.04) speck.y = -.02;
        const x = speck.x * wide, y = speck.y * tall, radius = speck.r * ratio * 3.2, flicker = speck.a * (.6 + .4 * Math.sin(speck.sway * 3));
        const light = pen.createRadialGradient(x, y, 0, x, y, radius);
        light.addColorStop(0, `rgba(${r},${g},${b},${flicker})`); light.addColorStop(1, `rgba(${r},${g},${b},0)`);
        pen.fillStyle = light; pen.fillRect(x - radius, y - radius, radius * 2, radius * 2);
      }
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }

  // ---- The Awakener's light follows the pointer; cards and portraits lean toward it ----
  const pointer = { x: innerWidth / 2, y: innerHeight / 2, moved: false };
  const glow = $('.glow');
  addEventListener('pointermove', event => {
    pointer.x = event.clientX; pointer.y = event.clientY; pointer.moved = true;
    if (glow && fine) { glow.classList.add('on'); glow.style.transform = `translate(${pointer.x}px, ${pointer.y}px)`; }
  }, { passive: true });
  if (fine && !calm) {
    document.addEventListener('pointermove', event => {
      const card = event.target.closest?.('.tile, .alive'); if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty('--tx', ((event.clientX - box.left) / box.width * 2 - 1).toFixed(3));
      card.style.setProperty('--ty', ((event.clientY - box.top) / box.height * 2 - 1).toFixed(3));
    }, { passive: true });
    document.addEventListener('pointerout', event => { const card = event.target.closest?.('.tile, .alive'); if (card && !card.contains(event.relatedTarget)) { card.style.setProperty('--tx', 0); card.style.setProperty('--ty', 0); } }, { passive: true });
  }
  // The picture you click travels with you to the legend's own page.
  document.addEventListener('click', event => { const tile = event.target.closest?.('.tile, .friend, .realm-warden'); if (tile) { const img = $('img', tile); if (img) img.style.viewTransitionName = 'legend-art'; sound.one('card-lift', .5); } });

  // ---- Living portraits: the painting is drawn through a depth map, sways, breathes and blinks ----
  const vertex = 'attribute vec2 p; varying vec2 uv; void main(){ uv = p * .5 + .5; uv.y = 1. - uv.y; gl_Position = vec4(p, 0., 1.); }';
  const fragment = `precision mediump float; varying vec2 uv;
uniform sampler2D art, depthMap, blinkMap; uniform vec2 lean; uniform float time, blink, hasDepth, hasBlink;
float depthAt(vec2 at) { vec2 c = at - vec2(.5, .46); float guess = smoothstep(.62, .05, length(c * vec2(1., .8))); return mix(guess * .8, texture2D(depthMap, at).r, hasDepth); }
void main() {
  vec2 at = uv; float d = depthAt(at);
  at.y += sin(time * 1.3) * .0035 * d;                       // breathing lifts what is near
  vec2 slide = lean * vec2(.042, .03);
  for (int i = 0; i < 3; i++) d = depthAt(at - slide * (d - .42));
  at -= slide * (d - .42);
  vec3 colour = texture2D(art, at).rgb;
  vec4 closed = texture2D(blinkMap, at);
  colour = mix(colour, closed.rgb, closed.a * blink * hasBlink);
  colour += d * d * .05 * (.5 + .5 * sin(time * .8));          // a slow light passes over what is near
  gl_FragColor = vec4(colour, 1.);
}`;
  const picture = src => new Promise(done => { if (!src) return done(null); const img = new Image(); img.decoding = 'async'; img.onload = () => done(img); img.onerror = () => done(null); img.src = src; });
  const portraits = new Set();
  async function enliven(holder) {
    if (calm || holder.live) return; holder.live = true;
    const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false });
    if (!gl) return;
    const compile = (kind, text) => { const shader = gl.createShader(kind); gl.shaderSource(shader, text); gl.compileShader(shader); return shader; };
    const program = gl.createProgram(); gl.attachShader(program, compile(gl.VERTEX_SHADER, vertex)); gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragment)); gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const spot = gl.getAttribLocation(program, 'p'); gl.enableVertexAttribArray(spot); gl.vertexAttribPointer(spot, 2, gl.FLOAT, false, 0, 0);
    const at = name => gl.getUniformLocation(program, name);
    const texture = (unit, img) => {
      gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      for (const [key, value] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, key, value);
      if (img) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    };
    gl.uniform1i(at('art'), 0); gl.uniform1i(at('depthMap'), 1); gl.uniform1i(at('blinkMap'), 2);
    const entry = { holder, canvas, gl, lean: [0, 0], nextBlink: 1.5 + Math.random() * 3, seed: Math.random() * 9, shown: false, ready: false,
      uniforms: { lean: at('lean'), time: at('time'), blink: at('blink'), hasDepth: at('hasDepth'), hasBlink: at('hasBlink') },
      async load(set) {
        const [art, depth, closed] = await Promise.all([picture(set.art), picture(set.depth), picture(set.blink)]);
        if (!art) return;
        canvas.width = Math.min(art.naturalWidth, 900); canvas.height = Math.round(canvas.width * art.naturalHeight / art.naturalWidth);
        gl.viewport(0, 0, canvas.width, canvas.height);
        texture(0, art); texture(1, depth); texture(2, closed);
        gl.uniform1f(this.uniforms.hasDepth, depth ? 1 : 0); gl.uniform1f(this.uniforms.hasBlink, closed ? 1 : 0);
        this.ready = true; holder.classList.add('live');
      } };
    holder.append(canvas); holder.portrait = entry; portraits.add(entry);
    canvas.addEventListener('webglcontextlost', () => { entry.ready = false; holder.classList.remove('live'); portraits.delete(entry); });
    const sets = holder.dataset.set ? JSON.parse(holder.dataset.set) : [{ art: holder.dataset.art, depth: holder.dataset.depth, blink: holder.dataset.blink }];
    entry.sets = sets; await entry.load(sets[0]);
  }
  const near = new IntersectionObserver(entries => { for (const entry of entries) { if (entry.isIntersecting) enliven(entry.target); if (entry.target.portrait) entry.target.portrait.shown = entry.isIntersecting; } }, { rootMargin: '200px' });
  $$('.alive[data-art], .alive[data-set]').forEach(holder => near.observe(holder));
  if (!calm) requestAnimationFrame(function frame(now) {
    const t = now / 1000;
    for (const entry of portraits) {
      if (!entry.ready || !entry.shown) continue;
      const box = entry.holder.getBoundingClientRect(), gl = entry.gl;
      const towardX = pointer.moved ? clamp((pointer.x - (box.left + box.width / 2)) / (innerWidth * .5), -1, 1) : 0, towardY = pointer.moved ? clamp((pointer.y - (box.top + box.height / 2)) / (innerHeight * .5), -1, 1) : 0;
      const scrollLean = clamp((box.top + box.height / 2 - innerHeight / 2) / innerHeight, -1, 1);
      const aimX = towardX * .9 + Math.sin(t * .55 + entry.seed) * .5, aimY = towardY * .7 + scrollLean * .9 + Math.sin(t * .9 + entry.seed) * .25;
      entry.lean[0] += (aimX - entry.lean[0]) * .07; entry.lean[1] += (aimY - entry.lean[1]) * .07;
      if (t > entry.nextBlink) { entry.blinkAt = t; entry.nextBlink = t + (Math.random() < .2 ? .42 : 2.8 + Math.random() * 3.6); }
      const since = t - (entry.blinkAt ?? -9), blink = since < .07 ? since / .07 : since < .14 ? 1 : since < .27 ? 1 - (since - .14) / .13 : 0;
      gl.uniform2f(entry.uniforms.lean, entry.lean[0], entry.lean[1]); gl.uniform1f(entry.uniforms.time, t + entry.seed); gl.uniform1f(entry.uniforms.blink, blink);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    requestAnimationFrame(frame);
  });

  // ---- Home: the hero film and the film that plays as you scroll ----
  const tallScreen = () => innerHeight > innerWidth * 1.15;
  const feed = video => { const want = tallScreen() ? video.dataset.tall : video.dataset.wide; if (video.dataset.fed !== want) { video.dataset.fed = want; if (tallScreen() && video.dataset.posterTall) video.poster = video.dataset.posterTall; video.src = want; } };
  const heroFilm = $('.hero-film');
  if (heroFilm && !calm && !light) { feed(heroFilm); heroFilm.play().catch(() => {}); new IntersectionObserver(([entry]) => entry.isIntersecting ? heroFilm.play().catch(() => {}) : heroFilm.pause()).observe(heroFilm); }
  // Two synchronised recordings, each using its own in-game layout. Keep the
  // poster on metered networks or when motion is reduced until the viewer asks.
  const playFilm = $('.play-film');
  if (playFilm) {
    const controls = $('.game-controls'), toggle = $('[data-toggle-film]'), audio = $('[data-toggle-audio]'), expand = $('[data-expand-film]');
    const portrait = matchMedia('(max-aspect-ratio: 20/23)');
    const full = () => document.fullscreenElement === playFilm || playFilm.webkitDisplayingFullscreen;
    let visible = false, auto = !calm && !light, pendingTime = 0, holding = false;
    const sync = () => {
      const playing = !playFilm.paused;
      toggle.toggleAttribute('data-active', playing);
      toggle.setAttribute('aria-label', playing ? 'Pause gameplay' : 'Play gameplay');
      audio.toggleAttribute('data-active', !playFilm.muted);
      audio.setAttribute('aria-label', playFilm.muted ? 'Unmute gameplay' : 'Mute gameplay');
      const wantsSound = playing && !playFilm.muted;
      if (wantsSound === holding) return;
      holding = wantsSound;
      if (holding) $('.story-film')?.pause();
      if ($('.story-film')?.paused !== false) sound.hold(holding);
    };
    const source = () => {
      const url = portrait.matches ? playFilm.dataset.tall : playFilm.dataset.wide;
      if (playFilm.dataset.fed === url && !playFilm.error) return;
      if (playFilm.readyState) pendingTime = playFilm.currentTime;
      playFilm.removeAttribute('data-on');
      playFilm.dataset.fed = url;
      playFilm.src = url;
    };
    const start = () => {
      source();
      playFilm.play().catch(sync);
    };
    const update = () => {
      if (full()) return;
      if (!visible || document.hidden) { playFilm.pause(); return; }
      if (auto) start();
    };
    playFilm.addEventListener('loadedmetadata', () => {
      if (pendingTime > 0) playFilm.currentTime = Math.min(pendingTime, playFilm.duration);
      pendingTime = 0;
    });
    playFilm.addEventListener('playing', () => playFilm.toggleAttribute('data-on', true));
    playFilm.addEventListener('error', () => { playFilm.removeAttribute('data-on'); playFilm.pause(); sync(); });
    for (const event of ['play','pause','volumechange']) playFilm.addEventListener(event, sync);
    toggle.onclick = () => {
      auto = playFilm.paused;
      if (auto) start(); else playFilm.pause();
    };
    audio.onclick = () => {
      playFilm.muted = !playFilm.muted;
      if (!playFilm.muted) { auto = true; start(); }
    };
    $('.story-film')?.addEventListener('play', () => { playFilm.muted = true; });
    document.addEventListener('sound', event => { if (!event.detail) playFilm.muted = true; });
    expand.hidden = !(playFilm.requestFullscreen && document.fullscreenEnabled || playFilm.webkitEnterFullscreen);
    expand.onclick = async () => {
      auto = true; start();
      playFilm.controls = true;
      try {
        if (document.fullscreenEnabled) await playFilm.requestFullscreen();
        else playFilm.webkitEnterFullscreen();
      } catch { playFilm.controls = false; }
    };
    const leave = () => { if (!full()) { playFilm.controls = false; auto = !playFilm.paused; update(); } };
    document.addEventListener('fullscreenchange', leave);
    playFilm.addEventListener('webkitendfullscreen', leave);
    controls.hidden = false;
    portrait.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }).observe(playFilm);
  }

  $('.enter')?.addEventListener('click', () => { sound.set(true); sound.one('world-dive', .6); $('#film').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); });

  const film = $('.film');
  if (film) {
    const shots = $$('.shot', film), lines = $$('.film-words p', film), dots = $$('.film-dots li', film);
    let showing = -1, inside = false, voice = null;
    const show = index => {
      if (index === showing) return; showing = index;
      shots.forEach((shot, at) => { shot.toggleAttribute('data-on', at === index); if (at === index && !calm) { feed(shot); shot.currentTime = 0; shot.play().catch(() => {}); } else shot.pause(); });
      lines.forEach((line, at) => line.toggleAttribute('data-on', at === index)); dots.forEach((dot, at) => dot.toggleAttribute('data-on', at === index));
      if (inside && sound.on) { voice?.pause(); voice = new Audio(shots[index].dataset.line); voice.volume = 1; voice.play().catch(() => {}); sound.duck(4200); if (index === 1) sound.one('film/wake-crack', .5); }
    };
    const place = () => {
      const box = film.getBoundingClientRect(), span = box.height - innerHeight, progress = clamp(-box.top / span);
      inside = box.top < innerHeight * .5 && box.bottom > innerHeight * .5;
      if (inside) show(Math.min(shots.length - 1, Math.floor(progress * shots.length * .999)));
      else if (showing >= 0) { shots[showing]?.pause(); voice?.pause(); }
    };
    if (film.classList.contains('film-short')) {
      // One screen: the four pictures take turns while the film is in view.
      let turn = null, at = 0;
      const next = () => { show(at = (at + 1) % shots.length); };
      new IntersectionObserver(([entry]) => {
        inside = entry.isIntersecting; clearInterval(turn);
        if (inside) { const first = showing < 0 ? 0 : showing; showing = -1; show(first); if (!calm) turn = setInterval(next, 5200); }
        else if (showing >= 0) { shots[showing]?.pause(); voice?.pause(); }
      }, { threshold: .55 }).observe(film);
      film.addEventListener('click', next);
    } else { addEventListener('scroll', place, { passive: true }); addEventListener('resize', place); showing = 0; place(); }
  }

  // Both stories share one native player and keep independent lists. A link can
  // select a chapter, but only a viewer gesture can fetch the movie or play sound.
  const story = $('.story-film');
  if (story) {
    const cinema = story.closest('.cinema'), button = $('.cinema-play', cinema);
    const lights = $$('.reel[data-reel]'), next = $('.film-next'), cc = $('.film-cc');
    const shelf = $('#home-reels'), home = shelf ? $$('.reel[data-reel]',shelf.content) : [];
    const series = $$('[data-film-series]');
    let reels = lights;
    function showStory(list) {
      if (list===reels || !list.length) return;
      reels = list;
      cinema.toggleAttribute('data-home',list===home);
      $('#film-choices').replaceChildren(...list);
      $('.film-friends').hidden = $('.film-before').hidden = list===home;
      $('.film-after').hidden = list!==home;
      for (const b of series) b.setAttribute('aria-pressed',String((b.dataset.filmSeries==='home')===(list===home)));
    }
    let track = $('track',story);
    const status = $('.film-status');
    const original = { poster: story.poster, captions: track.src };
    const chapters = assets+'film/chapters/';
    const friends = $$('[data-film-friend]'), cue = $('.friend-cue');
    // These are edit points in all three character cuts, just before the line.
    const encounters = {ember:105.19,veil:77.81,haven:129.16};
    let current = 0, selection = 0, fed = false, captions = false, friend = 'ombi', resumeAt = 0;
    let stallTimer;
    // A mobile connection can stop sending bytes without raising a media error.
    // A paused or superseded film must never be restarted by the timer.
    function watchBuffer() {
      clearTimeout(stallTimer);
      if (!fed || story.paused || document.hidden) return;
      const turn = selection;
      stallTimer = setTimeout(()=>{
        if (turn===selection && fed && !story.paused && !document.hidden && story.readyState<3) failed();
      }, 16000);
    }
    const name = () => friends.find(b=>b.dataset.filmFriend===friend)?.textContent.trim() || 'Ombi';
    const filmFile = (key,ext) => chapters+key+(encounters[key] && friend!=='ombi' ? '-'+friend : '')+ext+
      (key.startsWith('home-')?'?v=home1':'?v=seven2');
    function linkFilm() {
      const part = current || reels===home ? '-'+reels[current].dataset.reel : '';
      const suffix = friend==='ombi' || reels===home ? '' : '-'+friend;
      try { history.replaceState(history.state,'','#film'+part+suffix); } catch {}
    }
    function credit() {
      const {reel,copy} = reels[current].dataset;
      friends.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filmFriend===friend)));
      $('.film-description p').textContent = copy.replace('Ombi',name());
      if (!cue) return;
      cue.hidden = !encounters[reel] || !fed;
      cue.lastElementChild.textContent = 'Jump to '+name()+'’s scene';
    }
    function message(text) {
      status.hidden = !text;
      status.textContent = text;
    }
    function subtitleMode(show) {
      captions = show;
      cc.setAttribute('aria-pressed',String(show));
      track.track.mode = show ? 'showing' : 'disabled';
    }
    function reveal(frameTitle = false) {
      const area = cinema.getBoundingClientRect();
      // Move the screen into view in the click itself. A smooth scroll from
      // the last row can otherwise trigger the offscreen pause on small phones.
      // Leave space for the sticky header, subtitles switch and chapter title.
      const heading = $('#film .head').getBoundingClientRect();
      const withTitle = area.top - heading.top + 88;
      const withFriends = reels===home ? Infinity : area.top - ($('.film-friends') || cinema).getBoundingClientRect().top + 84;
      const offset = withTitle+area.height+132<innerHeight ? withTitle :
        withFriends+area.height+120<innerHeight ? withFriends :
        Math.max(82, (innerHeight-area.height-60)/2);
      if (frameTitle || area.top<74 || area.bottom>innerHeight-86) {
        window.scrollTo({top:scrollY+area.top-offset,behavior:'instant'});
      }
    }
    function overlay(heading,subline) {
      const words = $('span',button);
      const note = document.createElement('small');
      note.textContent = subline;
      words.replaceChildren(heading,note);
      button.setAttribute('aria-label',heading+' · '+$('#film-name').textContent+' · '+subline);
      cinema.removeAttribute('data-playing');
      button.hidden = false;
    }
    function select(i,scroll,link) {
      if (!reels[i]) return;
      selection++;
      current = i;
      resumeAt = 0;
      fed = false;
      story.pause();
      story.controls = false;
      if (story.hasAttribute('src')) {
        story.removeAttribute('src');
        story.load();
      }
      sound.hold(false);
      const item = reels[i], key = item.dataset.reel;
      const finale = i===reels.length-1, prologue = key==='kalyra';
      reels.forEach((card,j)=>card.setAttribute('aria-pressed',String(i===j)));
      $('.reel-label').textContent = item.dataset.label;
      $('#film-name').textContent = $('strong',item).textContent;
      credit();
      story.poster = prologue ? original.poster : item.dataset.still;
      // A loaded TextTrack can retain its cues when only src changes.
      const fresh = document.createElement('track');
      fresh.kind = 'subtitles';
      fresh.srclang = 'en';
      fresh.label = 'English';
      fresh.src = prologue ? original.captions : filmFile(key,'.vtt');
      track.replaceWith(fresh);
      track = fresh;
      track.onerror = captionError;
      next.innerHTML = (finale?(reels===home?'First film':'Prologue'):'Next film')+' <span aria-hidden="true">'+(finale?'↺':'→')+'</span>';
      next.title = $('strong',reels[(i+1)%reels.length]).textContent;
      message('');
      overlay(finale?'Watch the finale':prologue?'Play the film':'Play chapter',
        $('.reel-time',item).textContent+(finale?' · Reveals the ending':' · Sound on'));
      if (link) linkFilm();
      if (scroll) reveal();
    }
    function failed() {
      clearTimeout(stallTimer);
      const key = reels[current].dataset.reel;
      if (fed && (key==='kalyra'||reels===home) && story.getAttribute('src') === (key==='kalyra'?story.dataset.mp4:filmFile(key,'.mp4'))) {
        start(story.currentTime || 0, true);
        return;
      }
      selection++;
      resumeAt = story.currentTime || 0;
      story.pause();
      fed = false;
      credit();
      story.controls = false;
      sound.hold(false);
      message('The film couldn’t load. Try again or choose another chapter.');
      overlay('Try again','Play with sound');
    }
    function start(position = resumeAt, compact = false) {
      resumeAt = 0;
      const turn = ++selection;
      const key = reels[current].dataset.reel;
      if (!fed || compact) {
        const small = compact || light || innerWidth < 760;
        const prologue = small ? story.dataset.mp4Small : story.dataset.mp4;
        story.src = key==='kalyra' ? prologue : filmFile(key,small?'-sm.mp4':'.mp4');
        fed = true;
        credit();
      }
      if (position) {
        if (story.readyState) story.currentTime = position;
        else story.addEventListener('loadedmetadata',()=>{
          if (selection===turn) story.currentTime = position;
        },{once:true});
      } else if (story.ended) story.currentTime = 0;
      message('');
      button.hidden = true;
      cinema.toggleAttribute('data-playing',true);
      story.controls = true;
      story.muted = false;
      subtitleMode(captions);
      story.play().catch(err=>{
        if (turn!==selection || err.name==='AbortError') return;
        if (err.name==='NotAllowedError') {
          story.controls=false;
          overlay('Play with sound','Tap to begin');
        } else failed();
      });
    }
    function choose(i) {
      select(i,true,true);
      // The ending always takes a separate, deliberate tap.
      if (i===reels.length-1) button.focus({preventScroll:true});
      else start();
    }
    friends.forEach(b=>b.addEventListener('click',()=>{
      if (friend===b.dataset.filmFriend) return;
      friend=b.dataset.filmFriend;
      // Only replace the stream for a film in which this friend appears.
      if (encounters[reels[current].dataset.reel]) {
        const restart = fed && !story.paused;
        const position = fed ? (story.ended ? 0 : story.currentTime) : resumeAt;
        select(current,false,true);
        if (restart) start(position);
        else if (position) {
          resumeAt = position;
          overlay('Resume film','With '+name()+' · Sound on');
        }
      } else { credit(); linkFilm(); }
    }));
    cue?.addEventListener('click',()=>{
      const at = encounters[reels[current].dataset.reel];
      if (!fed || !at) return;
      reveal();
      if (story.readyState) {
        story.currentTime = at;
        story.controls = true;
        button.hidden = true;
        cinema.toggleAttribute('data-playing',true);
        story.play().catch(()=>message('Press play to continue.'));
      } else start(at);
    });
    for (const b of series) b.addEventListener('click',()=>{
      const list=b.dataset.filmSeries==='home'?home:lights;
      if (reels===list) return;
      showStory(list);
      select(0,true,true);
    });
    for (const list of [lights,home]) list.forEach((item,i)=>item.addEventListener('click',()=>choose(i)));
    button.addEventListener('click',()=>{ reveal(); start(); story.focus({preventScroll:true}); });
    next.addEventListener('click',()=>choose((current+1)%reels.length));
    cc.addEventListener('click',()=>subtitleMode(!captions));
    function captionError(e) {
      if (captions && e.target===track) message('Subtitles are temporarily unavailable.');
    }
    track.onerror = captionError;
    // WebKit can reset a subtitle track during the initial media load.
    // Apply the viewer's choice once the new source is ready.
    story.addEventListener('loadedmetadata',()=>{
      if (fed && captions) subtitleMode(true);
    });
    // Keep our CC switch in sync with the browser's own fullscreen menu.
    story.textTracks.addEventListener('change',()=>{
      if (!fed || !story.controls || !story.readyState) return;
      captions = track.track.mode==='showing';
      cc.setAttribute('aria-pressed',String(captions));
    });
    $$('[data-watch]').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();showStory(lights);choose(0);}));
    story.addEventListener('play',()=>sound.hold(true));
    story.addEventListener('play',watchBuffer);
    story.addEventListener('waiting',watchBuffer);
    for (const type of ['playing','pause','ended']) story.addEventListener(type,()=>clearTimeout(stallTimer));
    story.addEventListener('pause',()=>sound.hold(false));
    story.addEventListener('error',()=>{ if (fed && story.error && story.hasAttribute('src')) failed(); });
    story.addEventListener('ended',()=>{
      story.controls=false;
      sound.hold(false);
      overlay('Watch again',$('.reel-time',reels[current]).textContent+' · '+$('#film-name').textContent);
      if (document.fullscreenElement===story) document.exitFullscreen?.().catch(()=>{});
    });
    document.addEventListener('visibilitychange',()=>{ if (document.hidden) story.pause(); });
    new IntersectionObserver(([entry])=>{
      if (entry.isIntersecting || story.paused || document.fullscreenElement || story.webkitDisplayingFullscreen) return;
      const rect = story.getBoundingClientRect();
      if (rect.bottom<=0 || rect.top>=innerHeight) story.pause();
    }).observe(story);
    function fromLink() {
      const parts = /^#film(?:-((?:home-)?(?:ember|grove|bastion|lumen|veil|tide|haven)|kalyra|home))?(?:-(ombi|mossum|rillik))?$/.exec(location.hash);
      if (!parts) return;
      const list = parts[1]?.startsWith('home') ? home : lights;
      const index=parts[1]==='home'?0:list.findIndex(item=>item.dataset.reel===(parts[1]||'kalyra'));
      if (!list[index]) return;
      showStory(list);
      if (list===lights) friend = parts[2] || 'ombi';
      if (index>=0 && location.hash!=='#film') {
        select(index,false,false);
        cinema.closest('.screening').classList.add('seen');
        requestAnimationFrame(()=>reveal(true));
      } else if (location.hash==='#film') select(0,false,false);
    }
    story.poster = original.poster;
    fromLink();
    addEventListener('hashchange',fromLink);
  }


  // ---- Home: press and hold a card to wake a legend ----
  const sleeper = $('.sleeper');
  if (sleeper) {
    const ids = sleeper.dataset.ids.split(','), face = $('.sleeper-face img', sleeper), ring = $('.ring', sleeper), told = $('.woken'), hint = $('.wake-hint');
    let legends = null, queue = [], held = null, charge = null;
    fetch(`${top}legends.json?v=${version}`).then(reply => reply.json()).then(list => { legends = Object.fromEntries(list.map(item => [item.id, item])); }).catch(() => {});
    const next = () => { if (!queue.length) queue = [...ids].sort(() => Math.random() - .5); return queue.pop(); };
    // Each thumbnail's address carries its fingerprint (written by the site builder), so a repainted legend shows at once.
    const stamps = JSON.parse(sleeper.dataset.stamps || '{}'), thumb = id => `${assets}thumbs/${id}.webp${stamps[id] ? `?v=${stamps[id]}` : ''}`;
    let waiting = next(); face.src = thumb(waiting);
    const wake = () => {
      const item = legends?.[waiting] ?? { id: waiting, name: waiting, realm: 'ember', rarity: 'rare', title: '', line: '' };
      sleeper.classList.remove('held'); sleeper.classList.add('awake'); hint.hidden = true;
      charge?.pause(); sound.one('pack-wake', .8); setTimeout(() => sound.cry(item.id, item.realm, ['epic', 'legendary'].includes(item.rarity), .8), 420);
      $('.eyebrow', told).textContent = `${item.realm[0].toUpperCase()}${item.realm.slice(1)} · ${item.rarity}`;
      $('h3', told).textContent = item.name; $('.woken-line', told).textContent = item.line; $('a', told).href = `legends/${item.id}/`;
      told.hidden = false; navigator.vibrate?.(30);
    };
    const let_go = () => { if (held) cancelAnimationFrame(held); held = null; charge?.pause(); if (!sleeper.classList.contains('awake')) { sleeper.classList.remove('held'); ring.style.setProperty('--held', 0); } };
    const press = () => {
      if (sleeper.classList.contains('awake') || held) return;
      sleeper.classList.add('held'); charge = sound.one('pack-charge', .6);
      const start = performance.now();
      const fill = now => { const k = clamp((now - start) / 950); ring.style.setProperty('--held', k); if (k >= 1) { held = null; wake(); } else held = requestAnimationFrame(fill); };
      held = requestAnimationFrame(fill);
    };
    sleeper.addEventListener('pointerdown', event => { event.preventDefault(); press(); });
    for (const kind of ['pointerup', 'pointerleave', 'pointercancel']) sleeper.addEventListener(kind, let_go);
    sleeper.addEventListener('keydown', event => { if ((event.key === 'Enter' || event.key === ' ') && !event.repeat) { event.preventDefault(); press(); } });
    sleeper.addEventListener('keyup', let_go);
    sleeper.addEventListener('contextmenu', event => event.preventDefault());
    $('.again', told).addEventListener('click', () => {
      sleeper.classList.remove('awake'); ring.style.setProperty('--held', 0); told.hidden = true; hint.hidden = false; sound.one('pack-turn', .6);
      waiting = next(); setTimeout(() => { face.src = thumb(waiting); }, 500);
    });
  }

  // ---- Realms: the painting drifts as you scroll, and the air of the realm you are in is what you hear ----
  const realmParts = $$('.realm');
  const pageRealm = body.dataset.realm;
  if (realmParts.length) {
    const backs = realmParts.map(part => [part, $('.realm-back', part)]);
    const drift = () => { for (const [part, back] of backs) { const box = part.getBoundingClientRect(); if (box.bottom > 0 && box.top < innerHeight) back.style.setProperty('--shift', ((box.top + box.height / 2 - innerHeight / 2) * -.08).toFixed(1)); } };
    if (!calm) { addEventListener('scroll', drift, { passive: true }); drift(); }
    const zones = [...realmParts, ...$$('.hero, .film, .story, .wake, .you, .battle, .promise, .cast, .tease')];
    const where = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const realm = entry.target.dataset.realm;
        if (realm) { setHue(getComputedStyle(entry.target).getPropertyValue('--hue')); sound.air(`realm-${realm}`, .5); }
        else { setHue('#e7b96f'); sound.air('film/theme', .3); }
      }
    }, { rootMargin: '-45% 0px -45% 0px' });
    zones.forEach(zone => where.observe(zone));
  } else if (pageRealm) { setHue(getComputedStyle(body).getPropertyValue('--hue')); sound.air(`realm-${pageRealm}`, .4); }
  else sound.air('music-menu', .25);

  // ---- The Awakener: six of the many you could be ----
  const you = $('.you-portrait');
  if (you) {
    const dots = $$('.you-stage .you-dots button'), sets = JSON.parse(you.dataset.set), still = $('img', you);
    let at = 0, timer = null;
    const pick = index => { at = index; dots.forEach((dot, n) => dot.setAttribute('aria-pressed', String(n === index))); still.src = sets[index].art; you.portrait?.load(sets[index]); };
    const turn = () => { clearInterval(timer); if (!calm) timer = setInterval(() => { if (you.portrait?.shown) pick((at + 1) % sets.length); }, 5200); };
    dots.forEach((dot, index) => dot.addEventListener('click', () => { pick(index); sound.one('card-land', .5); turn(); }));
    turn();
  }

  // ---- Your hero grows: looks, the Call, the Forge ----
  const grow = $('.grow');
  if (grow) {
    const frame = $('.grow-frame', grow), [front, back] = $$('.grow-art', grow), looks = $$('.grow-looks button', grow), who = $$('.grow-who button', grow);
    const tier = $('.grow-tier', grow), name = $('.grow-name', grow), how = $('.grow-how', grow), base = front.src.slice(0, front.src.lastIndexOf('/') + 1);
    const tiers = { start: 'Where you begin', awake: 'The Awakened form', rare: 'Rare outfit', epic: 'Epic outfit', legendary: 'Legendary outfit' };
    let hero = who[0].dataset.hero, look = '', shown = front, token = 0;
    const file = () => { const own = look.startsWith('o-') && look.slice(2) === hero.split('-')[3]; return `${base}${hero}${look && !own ? '-' + look : ''}.webp`; };
    const paint = () => {
      const button = looks.find(item => item.dataset.look === look), own = look.startsWith('o-') && look.slice(2) === hero.split('-')[3], mine = ++token;
      looks.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      frame.dataset.rarity = button.dataset.rarity;
      tier.textContent = tiers[button.dataset.rarity]; name.textContent = look ? $('b', button).textContent : 'You, today';
      how.textContent = !look ? 'This is your Awakener on day one, in the clothes of the realm you come from.' : own ? 'This Awakener comes from this realm, so this outfit is the one they start in.' : button.dataset.how;
      const next = shown === front ? back : front, image = new Image();
      image.onload = () => { if (mine !== token) return; next.src = image.src; next.classList.add('on'); shown.classList.remove('on'); shown = next; frame.classList.remove('flash'); void frame.offsetWidth; frame.classList.add('flash'); };
      image.src = file();
    };
    front.classList.add('on');
    looks.forEach(button => button.addEventListener('click', () => { look = button.dataset.look; paint(); sound.one(look === 'awake' ? 'awaken' : 'card-land', .5); }));
    who.forEach(button => button.addEventListener('click', () => { hero = button.dataset.hero; who.forEach(dot => dot.setAttribute('aria-pressed', String(dot === button))); paint(); sound.one('card-lift', .5); }));
    // Until someone touches it, the showcase walks through the looks by itself while it is on screen.
    let auto = null, touched = false, at = 0;
    const order = ['', 'awake', 'o-dragonscale', 'o-starborn', 'o-tide', 'o-grove'];
    grow.addEventListener('pointerdown', () => { touched = true; clearInterval(auto); }, { once: true });
    grow.addEventListener('keydown', () => { touched = true; clearInterval(auto); }, { once: true });
    if (!calm) new IntersectionObserver(([entry]) => { clearInterval(auto); if (entry.isIntersecting && !touched) auto = setInterval(() => { look = order[at = (at + 1) % order.length]; paint(); }, 2600); }, { threshold: .5 }).observe($('.grow-hero', grow));

    const calls = $$('.grow-calls button', grow), callText = $('.grow-call-text', grow);
    calls.forEach(button => button.addEventListener('click', () => { calls.forEach(item => item.setAttribute('aria-pressed', String(item === button))); callText.textContent = button.dataset.text; sound.one('call-' + button.dataset.call, .6); }));

    const art = $('.forge-try-art img', grow), title = $('.forge-try-art strong', grow), kind = $('.forge-try-art span', grow), made = { material: 'gold', shape: 'owl', realm: 'ember' };
    const firsts = { ember: 'Ember', tide: 'Tide', grove: 'Root', veil: 'Moon', bastion: 'Iron', lumen: 'Bright' }, seconds = { owl: 'watcher', key: 'keeper', horn: 'call', lantern: 'light', compass: 'wish', feather: 'song', bell: 'song', hourglass: 'keeper', dragon: 'heart', star: 'spark' };
    $$('.forge-try-row button', grow).forEach(button => button.addEventListener('click', () => {
      const row = button.parentElement; made[row.dataset.key] = button.dataset.pick;
      $$('button', row).forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      const text = key => $(`.forge-try-row[data-key="${key}"] [aria-pressed="true"]`, grow).dataset.text;
      art.src = `${base.replace('ready/', 'forge/')}${made.material}-${made.shape}-${made.realm}.webp`;
      title.textContent = firsts[made.realm] + seconds[made.shape]; kind.textContent = `${text('material')} ${text('shape').toLowerCase()} of ${text('realm')}`;
      art.classList.remove('struck'); void art.offsetWidth; art.classList.add('struck'); sound.one('forge-strike', .55);
    }));
  }

  // ---- The codex: realm, rarity and name ----
  const shelves = $$('.shelf');
  if (shelves.length) {
    const tiles = $$('.codex-grid .tile'), count = $('.count'), none = $('.none'), find = $('.find input');
    const params = new URLSearchParams(location.search), homeOnly = $('[data-wayhome-only]');
    const realmTabs = $$('.tabs button[data-realm]');
    const chosen = {
      realm: realmTabs.find(tab => tab.dataset.realm === params.get('realm'))?.dataset.realm ?? '',
      rarity: '', name: '', home: !!homeOnly && params.get('wayhome') === '1',
    };
    const apply = () => {
      let shown = 0;
      for (const tile of tiles) {
        const ok = (!chosen.home || tile.dataset.wayhome === '1') &&
          (!chosen.realm || tile.dataset.realm === chosen.realm) &&
          (!chosen.rarity || tile.dataset.rarity === chosen.rarity) &&
          (!chosen.name || tile.dataset.name.includes(chosen.name));
        tile.hidden = !ok;
        shown += ok;
      }
      for (const shelf of shelves) shelf.hidden = !$$('.tile', shelf).some(tile => !tile.hidden);
      none.hidden = shown > 0; count.textContent = shown === tiles.length ? `${shown} legends in all` : `${shown} of ${tiles.length} legends`;
      homeOnly?.setAttribute('aria-pressed', String(chosen.home));
      realmTabs.forEach(tab => tab.setAttribute('aria-pressed', String(tab.dataset.realm === chosen.realm)));
      $$('.tabs.rar button').forEach(tab => tab.setAttribute('aria-pressed', String(tab.dataset.rarity === chosen.rarity)));
      const realmTab = $(`.tabs button[data-realm="${chosen.realm}"]`);
      setHue(chosen.realm ? getComputedStyle(realmTab).getPropertyValue('--hue') : '#e7b96f');
      sound.air(chosen.realm ? `realm-${chosen.realm}` : 'music-menu', chosen.realm ? .45 : .25);
    };
    $$('.tabs button').forEach(tab => tab.addEventListener('click', () => {
      if (tab === homeOnly) chosen.home = !chosen.home;
      else if ('realm' in tab.dataset) chosen.realm = tab.dataset.realm;
      else chosen.rarity = tab.dataset.rarity;
      const url = new URL(location.href);
      if (chosen.realm) url.searchParams.set('realm', chosen.realm);
      else url.searchParams.delete('realm');
      if (chosen.home) url.searchParams.set('wayhome', '1');
      else url.searchParams.delete('wayhome');
      history.replaceState(null, '', url);
      sound.one('card-land', .4); apply();
    }));
    find.addEventListener('input', () => { chosen.name = find.value.trim().toLowerCase(); apply(); });
    apply();
  }

  // ---- A legend's page: its cry, and the 3D stage ----
  const cry = $('.cry');
  if (cry) cry.addEventListener('click', () => {
    const was = sound.on; sound.on = true;
    sound.cry(body.dataset.id, pageRealm, body.dataset.big === 'true'); sound.on = was;
    const shout = $('.lg-sound'); if (shout) { shout.classList.remove('shout'); void shout.offsetWidth; shout.classList.add('shout'); }
    const art = $('.lg-portrait'); art?.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.05) rotate(-1.5deg)' }, { transform: 'scale(1)' }], { duration: 520, easing: 'ease-out' });
  });
  const stage = $('.stage');
  if (stage) {
    const wakeButton = $('.stage-wake', stage), wait = $('.stage-wait', stage), moves = $('.stage-moves', stage);
    let asked = false;
    const begin = () => {
      if (asked) return; asked = true; wakeButton.hidden = true; wait.hidden = false; sound.one('pack-charge', .5);
      // The standalone stage shares the game's model loader. The site build
      // marks only the current legend, after checking the registry and file.
      if (stage.hasAttribute('data-home-model')) {
        (globalThis.Animyth ??= {}).wayHomeEnabled = true;
        (globalThis.AnimythHomeAssets ??= {})[stage.dataset.id] = { model: true };
      }
      const script = document.createElement('script'); script.src = `${top}stage.bundle.js?v=${version}.2`;
      script.onload = () => window.KalyraStage.mount({ canvas: $('canvas', stage), id: stage.dataset.id, root, hue: getComputedStyle(body).getPropertyValue('--hue').trim(), calm })
        .then(show => { wait.hidden = true; moves.hidden = false; stage.classList.add('ready'); sound.one('awaken', .7);
          let strike;
          moves.addEventListener('click',event=>{
            const move=event.target.closest('button')?.dataset.move;
            if(!move||!show.act(move))return;
            clearTimeout(strike);
            if(move!=='attack'){
              sound.one(move==='cheer'?`cry-${pageRealm}-small`:'card-land',.6);
              return;
            }
            if(!sound.on)return;
            const clip=stage.hasAttribute('data-no-strike-clip') ? null : new Audio(`${assets}audio/strikes/${stage.dataset.id}.mp3?v=1`);
            if(clip)clip.volume=.85;
            if(show.breathes)sound.one(`cry-${pageRealm}-large`,.52);
            strike=setTimeout(()=>{
              if(!sound.on||document.hidden||!stage.matches('.ready'))return;
              if(clip?.readyState>=2)clip.play().catch(()=>{});
              else sound.one(show.breathes?'clash-heavy':'clash-light',.65);
            },show.blow*1000);
          }); })
        .catch(() => { wait.textContent = 'This legend would not wake here. It will in the game.'; });
      script.onerror = () => { wait.textContent = 'This legend would not wake here. It will in the game.'; };
      document.head.append(script);
    };
    wakeButton.addEventListener('click', begin);
    // It wakes by itself when you reach it; the button is for those who asked for less motion.
    if (!calm && fine && !light) new IntersectionObserver((entries, watch) => { if (entries[0].isIntersecting) { watch.disconnect(); begin(); } }, { threshold: .35 }).observe(stage);
  }
  // A story read aloud by the narrator. Asking for it is asking for sound, so it plays whatever the sound button says.
  const listen = $('.listen');
  if (listen) {
    let tale = null;
    const label = $('span', listen);
    listen.addEventListener('click', () => {
      if (!tale) {
        tale = new Audio(listen.dataset.tale);
        tale.addEventListener('timeupdate', () => listen.style.setProperty('--done', tale.duration ? tale.currentTime / tale.duration : 0));
        tale.addEventListener('ended', () => { listen.setAttribute('aria-pressed', 'false'); label.textContent = 'Listen again'; listen.style.setProperty('--done', 0); if (sound.bed) sound.fade(sound.bed.clip, sound.bed.volume, 900); });
      }
      if (tale.paused) { tale.play().catch(() => {}); listen.setAttribute('aria-pressed', 'true'); label.textContent = 'Pause the story'; if (sound.bed) sound.fade(sound.bed.clip, sound.bed.volume * .25, 500); }
      else { tale.pause(); listen.setAttribute('aria-pressed', 'false'); label.textContent = 'Go on with the story'; if (sound.bed) sound.fade(sound.bed.clip, sound.bed.volume, 900); }
    });
  }
  const keepsake = $('.keepsake');
  if (keepsake) {
    const parts = $$('.chapter');
    const mark = () => { let on = 0; parts.forEach((part, index) => { if (part.getBoundingClientRect().top < innerHeight * .55) on = index; }); if (keepsake.dataset.part !== String(on)) { keepsake.dataset.part = on; if (on === 2) sound.one('awaken', .5); } };
    addEventListener('scroll', mark, { passive: true }); mark();
  }
  // ---- The Arena: World, recent league standings and this week's top decks ----
  // Only what the server makes public: a name and a hero for players who chose to show them, never ids, codes or history.
  const arena = $('.arena');
  if (arena) {
    const api = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? 'http://127.0.0.1:8766/rival' : arena.dataset.api;
    const calls = JSON.parse(arena.dataset.calls || '{}');
    const ask = (path, body = {}) => fetch(api + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }).then(answer => answer.ok ? answer.json() : Promise.reject(answer.status));
    const esc = text => String(text ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
    // Outfit looks are painted on the server and served from there; the plain looks ship with the site.
    const face = look => /-o-/.test(look) && !/^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? `https://play.animyth.gg/painter/art/assets/awakener/ready/${encodeURIComponent(look)}.webp` : `${assets}awakener/ready/${encodeURIComponent(look)}.webp`;
    const nameOf = name => Array.isArray(name) ? name.join(' ') : name;
    const legends = fetch(`${top}legends.json?v=${version}`).then(answer => answer.json()).then(list => Object.fromEntries(list.map(item => [item.id, item]))).catch(() => ({}));
    const tones = { common: '#b9b4a8', rare: '#6fb4ff', epic: '#c48bff', legendary: '#ffc861' };
    const list = $('.board-list'), deckList = $('.deck-list');
    const quiet = (where, text) => { where.innerHTML = `<${where.tagName === 'OL' ? 'li' : 'p'} class="board-wait">${text}</${where.tagName === 'OL' ? 'li' : 'p'}>`; };

    // The week turns at Monday 00:00 UTC, so the countdown works even while the server rests.
    const monday = () => { const day = new Date(); day.setUTCHours(0, 0, 0, 0); day.setUTCDate(day.getUTCDate() - ((day.getUTCDay() + 6) % 7) + 7); return day.getTime(); };
    let endsAt = monday();
    const tick = () => {
      if (!endsAt) return;
      const left = Math.max(0, endsAt - Date.now()), days = Math.floor(left / 864e5), hours = Math.floor(left / 36e5) % 24, minutes = Math.floor(left / 6e4) % 60;
      $('.season-left').textContent = days ? `${days}d ${hours}h` : `${hours}h ${minutes}m`;
    };
    // The active player count is independent of the World standings.
    ask('/public/season').then(season => {
      endsAt = season.weekEnds || endsAt; tick();
      const chapter = $('.season-chapter'), titles = JSON.parse(chapter.dataset.titles || '{}');
      chapter.textContent = season.chapter ? `${['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'][season.chapter - 1] ?? season.chapter}${titles[season.chapter] ? ` · ${titles[season.chapter]}` : ''}` : '–';
      const seasonTitle = $('[data-season-title]');
      if (seasonTitle && season.chapter) seasonTitle.textContent = 'Chapter ' + chapter.textContent;
      for (const template of $$('.win-list template')) {
        const {seasonOutfit, seasonCall} = template.dataset;
        if ((seasonOutfit && seasonOutfit === season.chapterOutfit) || Number(seasonCall) === season.chapter) {
          const content = template.content.cloneNode(true);
          content.querySelector('.win-prize')?.classList.add('seen');
          template.replaceWith(content);
        }
      }
      $('.season-players').textContent = (season.leagues ?? []).reduce((sum, row) => sum + (row.players || 0), 0).toLocaleString('en');
    }).catch(() => {});
    tick(); setInterval(tick, 30e3);

    const scope = $('.board-scope'), columns = $('.board-columns'), more = $('.board-more');
    let boardRequest = 0;
    const board = button => {
      const request = ++boardRequest;
      const world = button.dataset.scope === 'world', title = button.textContent;
      $$('.league-tabs button').forEach(tab => tab.setAttribute('aria-pressed', String(tab === button)));
      list.replaceChildren();
      list.setAttribute('aria-label', title + ' standings');
      more.hidden = columns.hidden = true;
      more.setAttribute('aria-expanded', 'false');
      scope.textContent = 'Reading the board…';
      ask('/public/board', world ? { scope: 'world' } : { league: Number(button.dataset.league) }).then(answer => {
        if (request !== boardRequest) return;
        if (!answer.rows?.length) {
          scope.textContent = world ? 'No World standings yet.' : `No active ${title} rivals in the last 14 days.`;
          return;
        }
        scope.textContent = world ? 'Across all five leagues' : `${title} league · Active in the last 14 days`;
        columns.hidden = false;
        list.innerHTML = answer.rows.map(({ name, look, rank, points, leagueName, tier }, index) => {
          const label = nameOf(name), portrait = label && look, level = ['I', 'II', 'III'][tier - 1];
          return `<li${rank <= 3 ? ' class="podium"' : ''}${index >= 10 ? ' hidden' : ''}>
            <span class="rank"><span class="sr">Rank </span>${esc(rank)}</span>
            <span class="face${portrait ? '' : ' hidden'}"><img src="${portrait ? face(look) : `${assets}brand/emblem.webp`}" alt="" loading="lazy" decoding="async" width="52" height="52"></span>
            <div class="identity"><span class="who${label ? '' : ' hidden'}">${label ? esc(label) : 'A hidden Awakener'}</span>
              <span class="division">${esc(leagueName || title)}${level ? ' ' + level : ''}</span></div>
            <span class="pts">${esc(points)}<span class="sr"> points</span></span></li>`;
        }).join('');
        more.hidden = answer.rows.length <= 10;
        more.textContent = 'Show all ' + answer.rows.length;
      }).catch(() => { if (request === boardRequest) scope.textContent = 'The board is resting. Choose a tab to try again.'; });
    };
    more.addEventListener('click', () => {
      const expand = more.getAttribute('aria-expanded') === 'false';
      for (const row of $$('li:nth-child(n+11)', list)) row.hidden = !expand;
      more.setAttribute('aria-expanded', String(expand));
      more.textContent = expand ? 'Show top 10' : 'Show all ' + list.childElementCount;
      const target = expand ? list.children[10] : list.firstElementChild;
      target.tabIndex = -1;
      target.focus({preventScroll: true});
      target.scrollIntoView({block: 'start'});
    });
    $$('.league-tabs button').forEach(button => button.addEventListener('click', () => {
      board(button);
      sound.one('card-lift', .4);
    }));
    board($('.league-tabs [data-scope="world"]'));

    Promise.all([ask('/public/decks'), legends]).then(([answer, cards]) => {
      if (!answer.decks?.length) return quiet(deckList, 'No recent decks to show yet. Look again soon.');
      deckList.innerHTML = answer.decks.map(deck => {
        const link = new URL(play);
        link.searchParams.set('deck', deck.cards.join('.'));
        if (deck.call) link.searchParams.set('call', deck.call);
        return `<article class="deck rise seen"><div class="deck-top"><b>${esc(deck.leagueName ?? '')} league deck</b><span>${deck.wins ?? 0} wins in ${deck.matches ?? 0} matches${deck.call && calls[deck.call] ? ` · ${esc(calls[deck.call])}` : ''}</span></div>
          <div class="deck-cards">${deck.cards.map(id => `<a href="${top}legends/${encodeURIComponent(id)}/" title="${esc(cards[id]?.name ?? id)}" style="--rarity:${tones[cards[id]?.rarity] ?? '#fff3'}"><img src="${assets}thumbs/${encodeURIComponent(id)}.webp${cards[id]?.t ? `?v=${cards[id].t}` : ''}" alt="${esc(cards[id]?.name ?? id)}" loading="lazy" decoding="async"></a>`).join('')}</div>
          <a class="play needs-play" href="${esc(link.href)}">Play this deck</a></article>`;
      }).join('');
    }).catch(() => quiet(deckList, 'The top decks are resting right now. Try again a little later.'));
  }
})();
