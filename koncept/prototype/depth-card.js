(() => {
  // Living cards without a 3D model. The card's own painting is drawn through a depth map, so near parts
  // (snout, claws) slide over far parts as the card tilts; the creature breathes, and blinks by fading to a
  // closed-eyes version of the same painting. Pictures come from tools/living-assets.mjs:
  //   assets/living/<id>-depth.webp   white = near
  //   assets/living/<id>-blink.webp   closed eyes, transparent everywhere else
  // A card without those pictures still gets a gentle depth feel from a guessed, centre-forward depth.
  // A holder may name its own layers with data-depth-map and data-depth-blink (the Awakener card does).
  // Any `.artwork[data-depth="<id>"]` is picked up; the nearest `[data-depth-host]` (or the artwork's parent)
  // is the surface that follows the pointer and receives the --tilt-x / --tilt-y custom properties.
  const Animyth = (globalThis.Animyth ??= {});
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) <= 820;
  // Small thumbnails and hidden panels retain their still art. Give the
  // inspected card the one extra drawing surface available on a phone.
  const eligible = holder => !compact || (holder.closest('dialog[open]') && holder.clientWidth >= 120);
  const LIMIT = compact ? 1 : 6;
  const live = new Map();
  const stamp = path => globalThis.AnimythStamp?.(path) ?? path;

  const vertex = `attribute vec2 p; varying vec2 v; void main(){ v = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;
  const fragment = `precision mediump float;
varying vec2 v;
uniform sampler2D art, depthMap, blinkMap;
uniform vec2 lean, blink; uniform float time, eyeSplit, hasDepth, hasBlink, breathe;
float depthAt(vec2 uv) {
  float guess = 1. - smoothstep(.12, .62, length((uv - vec2(.5, .46)) * vec2(1., .78)));
  return mix(guess * .8, texture2D(depthMap, uv).r, hasDepth);
}
void main() {
  // A little margin so shifted samples never leave the painting.
  vec2 uv = (v - .5) * .955 + .5;
  uv.y = 1. - uv.y;
  float d = depthAt(uv);
  // Breathing: whatever is near swells a touch around the chest and rises.
  float air = (sin(time * 1.45) * .5 + .5) * breathe;
  vec2 chest = vec2(.5, .6);
  uv -= (uv - chest) * d * d * .016 * air;
  uv.y += d * .0045 * air;
  // Parallax: near parts move with the lean, the backdrop against it.
  vec2 slide = lean * vec2(.030, .022);
  for (int i = 0; i < 3; i++) d = depthAt(uv - slide * (d - .42));
  vec2 at = uv - slide * (d - .42);
  vec3 colour = texture2D(art, at).rgb;
  vec4 closed = texture2D(blinkMap, at);
  float amount = blink.x;
  if (eyeSplit != 0.) {
    // Use the same warped UVs as the painting. Ignore unrelated mask flecks on clothes.
    float pet = smoothstep(-.008, .008, (at.x - abs(eyeSplit)) * sign(eyeSplit));
    amount = mix(blink.x, blink.y, pet) * step(.14, at.y) * step(at.y, .57);
  }
  colour = mix(colour, closed.rgb, closed.a * amount * hasBlink);
  // Light follows the lean: near surfaces catch it, the far backdrop sinks a little.
  colour *= mix(.90, 1.06, d) + d * .10 * (lean.x * .6 - lean.y * .8);
  gl_FragColor = vec4(colour, 1.);
}`;

  function picture(url) {
    return new Promise(done => {
      const image = new Image();
      // Pictures that come from our own server on a game portal are read into the 3D layer, which needs this.
      if (/^https?:/.test(url)) image.crossOrigin = 'anonymous';
      image.onload = () => done(image);
      image.onerror = () => done(null);
      image.src = url;
    });
  }

  function texture(gl, unit, image) {
    const made = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, made);
    for (const [key, value] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, key, value);
    if (image) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    return made;
  }

  // Horizontal boundary between the two faces, measured on the 80-column
  // thumbnail of each blink layer. Negative means the companion is on the left.
  // The same layout is used by the base, awakened and outfit variants.
  const eyeBoundaries = {
    'beige-curly-chestnut-lumen-mossum':47, 'beige-long-silver-veil-rillik':47,
    'beige-short-copper-ember-ombi':-32, 'brown-curly-rose-veil-mossum':-35,
    'brown-puffs-black-ember-ombi':49, 'brown-scarf-black-lumen-rillik':50,
    'ebony-braids-black-grove-mossum':-34, 'ebony-bun-silver-bastion-rillik':40,
    'ebony-short-black-tide-rillik':45, 'olive-long-blue-tide-rillik':47,
    'olive-scarf-black-veil-ombi':54, 'olive-short-brown-bastion-mossum':48,
    'porcelain-braids-blond-bastion-ombi':52, 'porcelain-bun-copper-grove-ombi':-36,
    'porcelain-ponytail-blond-tide-mossum':-31, 'tan-braids-brown-ember-rillik':44,
    'tan-curly-chestnut-grove-mossum':-34, 'tan-ponytail-blond-lumen-ombi':46,
  };
  function eyeBoundary(image) {
    const key = image.src.match(/\/ready\/([^/]+?)(?:-awake|-o-[a-z]+)?-blink\.webp/)?.[1];
    if (eyeBoundaries[key]) return eyeBoundaries[key] / 80;
    // A custom painting has no layout record. Sample its eye mask once to find
    // a low-alpha gap between the two faces. No extra WebGL texture or request.
    const canvas = document.createElement('canvas');
    canvas.width = 80; canvas.height = 120;
    const ctx = canvas.getContext('2d');
    if (!ctx) return 0;
    ctx.drawImage(image, 0, 0, 80, 120);
    const pixels = ctx.getImageData(0, 18, 80, 50).data;
    const columns = new Float32Array(80);
    for (let i=3; i<pixels.length; i+=4) columns[(i>>2)%80] += pixels[i]/255;
    const total = columns.reduce((a,b)=>a+b,0);
    let sum=0, best=Infinity, split=0;
    for (let x=1; x<79; x++) {
      sum += columns[x-1];
      if (sum<8 || total-sum<8) continue;
      const score = columns[x-1]+columns[x]+Math.abs(sum/total-.5)*8;
      if (score<best) { best=score; split=(sum<total/2 ? -x : x)/80; }
    }
    return split;
  }

  async function mount(holder) {
    const id = holder.dataset.depth;
    const img = holder.querySelector('img');
    if (!img || live.has(holder) || !eligible(holder) || holder.dataset.depthFailed) return;
    // Only a few drawing surfaces at once. A hidden one gives up its place; otherwise this card waits as a still picture.
    if (live.size >= LIMIT) {
      const spare = [...live.values()].find(other => other.gl && !visible(other));
      if (!spare) return;
      unmount(spare.holder);
    }
    const entry = { holder, id, img, lean: { x: 0, y: 0 }, aim: null, nextBlink: 1.5 + Math.random() * 2.5, born: performance.now() / 1000, seed: Math.random() * 9 };
    live.set(holder, entry);
    const [art, depth, closed] = await Promise.all([picture(img.currentSrc || img.src), picture(holder.dataset.depthMap || `assets/${stamp(`living/${id}-depth.webp`)}`), picture(holder.dataset.depthBlink || `assets/${stamp(`living/${id}-blink.webp`)}`)]);
    if (live.get(holder) !== entry) return;
    if (!art || !holder.isConnected || !eligible(holder)) { live.delete(holder); return; }
    const canvas = document.createElement('canvas');
    canvas.className = 'living-face depth-face';
    const width = Math.min(art.naturalWidth, 720);
    canvas.width = width; canvas.height = Math.round(width * art.naturalHeight / art.naturalWidth);
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: false });
    if (!gl) { live.delete(holder); return; }
    const program = gl.createProgram();
    for (const [kind, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
      const shader = gl.createShader(kind); gl.shaderSource(shader, source); gl.compileShader(shader); gl.attachShader(program, shader);
    }
    gl.bindAttribLocation(program, 0, 'p');
    gl.linkProgram(program);
    canvas.addEventListener('webglcontextlost', () => {
      if (live.get(holder) !== entry) return;
      holder.dataset.depthFailed = '1';
      unmount(holder);
    });
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      live.delete(holder);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return;
    }
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    texture(gl, 0, art); texture(gl, 1, depth); texture(gl, 2, closed);
    const at = name => gl.getUniformLocation(program, name);
    gl.uniform1i(at('art'), 0); gl.uniform1i(at('depthMap'), 1); gl.uniform1i(at('blinkMap'), 2);
    const split = id === 'awakener' && closed ? eyeBoundary(closed) : 0;
    if (split) entry.nextPet = .75 + Math.random() * .55;
    gl.uniform1f(at('eyeSplit'), split);
    gl.uniform1f(at('hasDepth'), depth ? 1 : 0); gl.uniform1f(at('hasBlink'), closed ? 1 : 0);
    Object.assign(entry, { canvas, gl, uniforms: { lean: at('lean'), time: at('time'), blink: at('blink'), breathe: at('breathe') } });
    entry.host = holder.closest('[data-depth-host]') ?? holder.parentElement;
    entry.move = event => {
      const box = entry.host.getBoundingClientRect();
      entry.aim = { x: Math.max(-1, Math.min(1, ((event.clientX - box.left) / box.width - .5) * 2.2)), y: Math.max(-1, Math.min(1, ((event.clientY - box.top) / box.height - .5) * 2.2)) };
    };
    entry.leave = () => { entry.aim = null; };
    entry.host.addEventListener('pointermove', entry.move);
    entry.host.addEventListener('pointerleave', entry.leave);
    img.after(canvas);
    holder.classList.add('has-depth');
    draw(entry, performance.now() / 1000);
    start();
  }

  function unmount(holder) {
    const entry = live.get(holder);
    if (!entry) return;
    live.delete(holder);
    entry.host?.removeEventListener('pointermove', entry.move);
    entry.host?.removeEventListener('pointerleave', entry.leave);
    entry.host?.style.removeProperty('--tilt-x'); entry.host?.style.removeProperty('--tilt-y');
    if (entry.canvas) entry.canvas.dataset.freed = '1';
    entry.gl?.getExtension('WEBGL_lose_context')?.loseContext();
    entry.canvas?.remove();
    holder.classList.remove('has-depth');
  }

  const visible = entry => entry.canvas?.isConnected && entry.canvas.getClientRects().length > 0;

  const eyelid = age => age < 0 || age >= .27 ? 0 : age < .07 ? age/.07 : age < .14 ? 1 : (.27-age)/.13;
  function draw(entry, now) {
    const { gl, uniforms } = entry;
    const t = now - entry.born + entry.seed;
    const still = reduced.matches;
    // Idle: a slow figure-of-eight sway, so the depth shows without anyone touching the card.
    const goal = entry.aim ?? (still ? { x: 0, y: 0 } : { x: Math.sin(t * .55) * .42, y: Math.sin(t * .83 + 1.1) * .26 });
    entry.lean.x += (goal.x - entry.lean.x) * .09; entry.lean.y += (goal.y - entry.lean.y) * .09;
    const age = now - entry.born;
    // Independent clocks, with a short gap even after returning from a background tab.
    if (!still && age >= entry.nextBlink && age - (entry.petAt ?? -1) > .4) {
      entry.blinkAt = age;
      entry.nextBlink = age + (Math.random() < .22 ? .42 : 2.8 + Math.random() * 3.6);
    }
    if (!still && entry.nextPet != null && age >= entry.nextPet && age - (entry.blinkAt ?? -1) > .4) {
      entry.petAt = age;
      entry.nextPet = age + 2.1 + Math.random() * 3.3;
    }
    const blink = still ? 0 : eyelid(age - (entry.blinkAt ?? -1));
    const pet = still ? 0 : eyelid((age - (entry.petAt ?? -1)) * 1.2);
    gl.uniform2f(uniforms.lean, entry.lean.x, entry.lean.y);
    gl.uniform1f(uniforms.time, t); gl.uniform2f(uniforms.blink, blink, pet); gl.uniform1f(uniforms.breathe, still ? 0 : 1);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    entry.host.style.setProperty('--tilt-x', entry.lean.x.toFixed(3));
    entry.host.style.setProperty('--tilt-y', entry.lean.y.toFixed(3));
  }

  let running = 0;
  function tick(time) {
    running = 0;
    const now = time / 1000;
    for (const entry of [...live.values()]) {
      if (!entry.holder.isConnected) { unmount(entry.holder); continue; }
      if (entry.gl && visible(entry)) draw(entry, now);
    }
    if (live.size && !reduced.matches) start();
  }
  function start() { if (!running) running = requestAnimationFrame(tick); }

  function scan(root = document) {
    for (const holder of live.keys()) if (!holder.isConnected || !eligible(holder)) unmount(holder);
    for (const holder of root.querySelectorAll?.('.artwork[data-depth]') ?? []) if (!live.has(holder)) mount(holder);
  }
  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; scan(); });
  }).observe(document.documentElement, { childList: true, subtree: true, attributeFilter: ['open'] });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) start(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => scan()); else scan();

  // A card is alive when it is legendary, or when the player's copy has the Premium finish.
  function react(holder) {
    const entry = live.get(holder);
    if (!entry || reduced.matches) return;
    const age = performance.now()/1000 - entry.born;
    if (entry.nextPet != null) entry.nextPet = age + .12;
    entry.nextBlink = age + .65;
  }
  Animyth.depthCard = { scan, react, alive: (id, finish) => Animyth.cards?.[id]?.rarity === 'legendary' || finish === 'premium', peek: () => [...live.values()].map(entry => ({ id: entry.id, drawn: Boolean(entry.gl) })) };
})();
