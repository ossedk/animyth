// The six Wardens, as the Hollow left them. A Warden in a battle is not its card: it stands half again as tall,
// its colours have drained to ash, light runs in cracks under its skin, smoke comes off it, and each carries one
// sign of its own realm gone wrong. It is meant to make an eight-year-old sit up, not to give anyone nightmares:
// no gore, no faces twisted in pain, only size, darkness, a slow breath and a light that should not be there.
import * as T from '../showcase/vendor/three/build/three.module.min.js';

// vein: the light under the skin. deep: what the body's own colour drains towards. smoke: what rises from it.
export const hollowed = {
  kazrith:    { realm: 'ember',   vein: 0xff5a1e, deep: 0x1c0d09, smoke: 0x120a08, sign: 'embers' },
  cindervale: { realm: 'grove',   vein: 0x9dff3c, deep: 0x0f160b, smoke: 0x0c1208, sign: 'thorns' },
  aegisaur:   { realm: 'bastion', vein: 0x7fd8ff, deep: 0x0d131b, smoke: 0x0b1017, sign: 'shards' },
  prismane:   { realm: 'lumen',   vein: 0xffd76a, deep: 0x17120a, smoke: 0x0f0c07, sign: 'eclipse' },
  lunessa:    { realm: 'veil',    vein: 0xc77bff, deep: 0x130b1d, smoke: 0x0e0816, sign: 'moon' },
  bulo:       { realm: 'tide',    vein: 0x35f2d6, deep: 0x07161a, smoke: 0x061114, sign: 'abyss' },
};
export const wardenStature = 1.65;

function paint(size, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  draw(canvas.getContext('2d'), size);
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  return texture;
}
let shared = null;
function textures() {
  return shared ??= {
    // A soft, uneven puff for smoke.
    puff: paint(128, (pen, s) => {
      for (let i = 0; i < 9; i++) {
        const x = s * (.5 + Math.sin(i * 2.4) * .16), y = s * (.5 + Math.cos(i * 1.7) * .16), r = s * (.2 + (i % 3) * .06);
        const fill = pen.createRadialGradient(x, y, 0, x, y, r);
        fill.addColorStop(0, 'rgba(255,255,255,.5)'); fill.addColorStop(1, 'rgba(255,255,255,0)');
        pen.fillStyle = fill; pen.fillRect(0, 0, s, s);
      }
    }),
    // The seal on the ground: two broken rings, ticks, and a gap where the Hollow got in.
    seal: paint(512, (pen, s) => {
      pen.translate(s / 2, s / 2); pen.strokeStyle = '#fff'; pen.lineCap = 'round';
      const ring = (radius, width, from, to) => { pen.lineWidth = width; pen.beginPath(); pen.arc(0, 0, radius, from, to); pen.stroke(); };
      ring(s * .44, s * .012, .35, Math.PI * 2 - .2); ring(s * .37, s * .005, 1.1, Math.PI * 2 + .6); ring(s * .22, s * .006, -.4, 4.4);
      for (let i = 0; i < 36; i++) {
        if (i % 9 === 4) continue;
        const a = i / 36 * Math.PI * 2, long = i % 3 === 0;
        pen.lineWidth = s * (long ? .008 : .004); pen.beginPath();
        pen.moveTo(Math.cos(a) * s * .385, Math.sin(a) * s * .385); pen.lineTo(Math.cos(a) * s * (long ? .43 : .41), Math.sin(a) * s * (long ? .43 : .41)); pen.stroke();
      }
      for (let i = 0; i < 6; i++) {
        const a = i / 6 * Math.PI * 2 + .26;
        pen.lineWidth = s * .006; pen.beginPath(); pen.moveTo(Math.cos(a) * s * .22, Math.sin(a) * s * .22);
        pen.lineTo(Math.cos(a + .5) * s * .30, Math.sin(a + .5) * s * .30); pen.lineTo(Math.cos(a + .2) * s * .37, Math.sin(a + .2) * s * .37); pen.stroke();
      }
    }),
    // The halo behind a Warden: a wide soft corona with a dark heart.
    corona: paint(256, (pen, s) => {
      const fill = pen.createRadialGradient(s / 2, s / 2, s * .16, s / 2, s / 2, s * .5);
      fill.addColorStop(0, 'rgba(255,255,255,0)'); fill.addColorStop(.18, 'rgba(255,255,255,.95)'); fill.addColorStop(.42, 'rgba(255,255,255,.28)'); fill.addColorStop(1, 'rgba(255,255,255,0)');
      pen.fillStyle = fill; pen.fillRect(0, 0, s, s);
      pen.globalCompositeOperation = 'destination-out';
      for (let i = 0; i < 28; i++) { pen.save(); pen.translate(s / 2, s / 2); pen.rotate(i / 28 * Math.PI * 2 + Math.sin(i * 7) * .08); pen.fillStyle = 'rgba(0,0,0,.5)'; pen.fillRect(s * .2, -s * .006, s * .32, s * .012 * (1 + i % 3)); pen.restore(); }
    }),
    crescent: paint(256, (pen, s) => {
      pen.fillStyle = '#fff'; pen.shadowColor = '#fff'; pen.shadowBlur = s * .08;
      pen.beginPath(); pen.arc(s / 2, s / 2, s * .34, 0, Math.PI * 2); pen.fill();
      pen.shadowBlur = 0; pen.globalCompositeOperation = 'destination-out';
      pen.beginPath(); pen.arc(s * .62, s * .44, s * .31, 0, Math.PI * 2); pen.fill();
    }),
    dot: paint(64, (pen, s) => {
      const fill = pen.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
      fill.addColorStop(0, 'rgba(255,255,255,1)'); fill.addColorStop(.35, 'rgba(255,255,255,.5)'); fill.addColorStop(1, 'rgba(255,255,255,0)');
      pen.fillStyle = fill; pen.fillRect(0, 0, s, s);
    }),
  };
}

// The body: its paint drains towards ash, cracks of light run under the skin and breathe, and its edge is lit
// from behind in the realm's own colour, so the silhouette reads on any stone.
function hollowMaterial(material, id, look, clock, grain) {
  const earlier = material.onBeforeCompile, key = material.customProgramCacheKey?.() ?? '';
  material.onBeforeCompile = (shader, renderer) => {
    earlier?.call(material, shader, renderer);
    const time = { get value() { return clock.ref.value; }, set value(_) {} };
    shader.uniforms.hollowTime = time;
    shader.uniforms.hollowVein = { value: new T.Color(look.vein) };
    shader.uniforms.hollowDeep = { value: new T.Color(look.deep) };
    shader.uniforms.hollowGrain = { value: grain };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vHollowAt;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvHollowAt = position;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
uniform float hollowTime; uniform float hollowGrain; uniform vec3 hollowVein; uniform vec3 hollowDeep; varying vec3 vHollowAt;
float hollowHash(vec3 p) { p = fract(p*.3183099+.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float hollowNoise(vec3 p) { vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(hollowHash(i),hollowHash(i+vec3(1,0,0)),f.x),mix(hollowHash(i+vec3(0,1,0)),hollowHash(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hollowHash(i+vec3(0,0,1)),hollowHash(i+vec3(1,0,1)),f.x),mix(hollowHash(i+vec3(0,1,1)),hollowHash(i+vec3(1,1,1)),f.x),f.y),f.z); }
float hollowCracks(vec3 p) {
  p *= hollowGrain;
  float wide = abs(hollowNoise(p*4.6+vec3(0.,hollowTime*.03,0.))-.5)*2.0;
  float fine = abs(hollowNoise(p*11.0+4.7)-.5)*2.0;
  return smoothstep(.07,.0,wide)*.9 + smoothstep(.04,.0,fine)*smoothstep(.5,.12,wide)*.45;
}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
float hollowLuma = dot(diffuseColor.rgb,vec3(.299,.587,.114));
diffuseColor.rgb = mix(diffuseColor.rgb*.34, hollowDeep + vec3(hollowLuma)*.26, .84);`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
float hollowPulse = .62 + .38*sin(hollowTime*1.15 + vHollowAt.y*hollowGrain*3.0);
float hollowVeins = hollowCracks(vHollowAt);
float hollowRim = pow(1.0 - clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.), 3.6);
// Keep the realm colour in the veins. Lift the silhouette toward pearl on dark or similarly coloured terrain.
vec3 hollowEdge = mix(hollowVein,vec3(1.,.94,.83),.37);
totalEmissiveRadiance = totalEmissiveRadiance*.12 + hollowVein*hollowVeins*(1.0+.9*hollowPulse) + hollowEdge*hollowRim*(.56+.16*hollowPulse);`);
  };
  material.customProgramCacheKey = () => key + '-hollowed-' + id;
  material.roughness = Math.min(1, (material.roughness ?? .8) + .06);
  material.needsUpdate = true;
}

const flat = object => { object.rotation.x = -Math.PI / 2; return object; };
const additive = (map, color, opacity) => new T.SpriteMaterial({ map, color, opacity, transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false });

// Makes a Warden of a creature that already stands in the scene. `piece` is the arena's own record of it; the
// returned object is updated once a frame and disposed when the piece leaves.
export function hollowWarden(scene, piece, { lite = false, still = false } = {}) {
  const look = hollowed[piece.id] ?? hollowed.kazrith, art = textures(), clock = { value: 0 };
  // The rig is kept between matches, so its skin is hollowed once and only its clock is handed on.
  const seen = new Set();
  // Models are sculpted at different sizes; the cracks are sized to the body, not to its units.
  let tall = 0;
  piece.rig.root.traverse(object => { if (object.isMesh) { object.geometry.boundingBox ?? object.geometry.computeBoundingBox(); tall = Math.max(tall, object.geometry.boundingBox.max.y - object.geometry.boundingBox.min.y, object.geometry.boundingBox.max.z - object.geometry.boundingBox.min.z); } });
  const grain = 1.6 / (tall || 1.6);
  piece.rig.root.traverse(object => {
    if (!object.isMesh) return;
    for (const material of [].concat(object.material)) if (!seen.has(material)) {
      seen.add(material);
      if (material.userData.hollowClock) material.userData.hollowClock.ref = clock;
      else { material.userData.hollowClock = { ref: clock }; hollowMaterial(material, piece.id, look, material.userData.hollowClock, grain); }
    }
  });
  const group = new T.Group(), made = [];
  const keep = thing => { made.push(thing); return thing; };
  scene.add(group);

  // The seal under it: turning slowly, brighter with every breath.
  const seal = flat(new T.Mesh(keep(new T.PlaneGeometry(3.3, 3.3)), keep(new T.MeshBasicMaterial({ map: art.seal, color: look.vein, transparent: true, opacity: .5, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -3 }))));
  seal.position.y = .03; seal.renderOrder = 2; group.add(seal);
  const stain = flat(new T.Mesh(keep(new T.PlaneGeometry(4.4, 4.4)), keep(new T.MeshBasicMaterial({ map: art.dot, color: 0x000000, transparent: true, opacity: .62, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }))));
  stain.position.y = .02; stain.renderOrder = 1; group.add(stain);

  // The light it gives off, in the wrong colour for the place.
  const light = new T.PointLight(look.vein, 9, 6.5, 1.9);
  light.position.set(0, 1.3, .5); group.add(light);
  const halo = new T.Sprite(keep(additive(art.dot, look.vein, .3)));
  halo.position.set(0, 1.5, -.7); halo.scale.setScalar(6.2); group.add(halo);
  // And the dark it stands in: a pall behind it that takes the colour out of whatever is there.
  const pall = new T.Sprite(keep(new T.SpriteMaterial({ map: art.dot, color: 0x000000, transparent: true, opacity: 0, depthWrite: false })));
  pall.position.set(0, 1.5, -.55); pall.scale.set(7, 5.6, 1); group.add(pall);

  // Smoke coming off it, and sparks of the vein light carried up in it.
  const puffs = Array.from({ length: lite ? 7 : 13 }, (_, i) => {
    const sprite = new T.Sprite(keep(new T.SpriteMaterial({ map: art.puff, color: look.smoke, transparent: true, opacity: 0, depthWrite: false })));
    sprite.userData = { seed: i * 1.618, turn: i * 2.399, reach: .35 + (i % 5) * .13 };
    group.add(sprite);
    return sprite;
  });
  const motes = Array.from({ length: lite ? 8 : 16 }, (_, i) => {
    const sprite = new T.Sprite(keep(additive(art.dot, look.vein, 0)));
    sprite.userData = { seed: i * .731, turn: i * 2.399, reach: .3 + (i % 4) * .22 };
    group.add(sprite);
    return sprite;
  });

  // One sign each of a realm gone wrong.
  const extras = [];
  if (look.sign === 'embers') {
    // Kazrith: the ground itself has split around it and burns from below.
    const scar = flat(new T.Mesh(keep(new T.PlaneGeometry(3.9, 3.9)), keep(new T.MeshBasicMaterial({ map: art.corona, color: 0xff3a0c, transparent: true, opacity: .34, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -4 }))));
    scar.position.y = .035; group.add(scar);
    extras.push(time => { scar.material.opacity = .26 + Math.sin(time * 2.3) * .08 + Math.sin(time * 7.1) * .03; scar.rotation.z = time * -.05; });
  } else if (look.sign === 'thorns') {
    // Cindervale: a ring of black thorns has grown up around it, tips glowing, leaning in as it breathes.
    const spike = keep(new T.ConeGeometry(.13, 1.7, 5)), bark = keep(new T.MeshStandardMaterial({ color: 0x0c0f09, roughness: .9, emissive: look.vein, emissiveIntensity: .04 }));
    const thorns = Array.from({ length: 11 }, (_, i) => {
      const thorn = new T.Mesh(spike, bark), a = i / 11 * Math.PI * 2 + .2;
      thorn.position.set(Math.cos(a) * 1.55, .6, Math.sin(a) * 1.55);
      thorn.scale.setScalar(.7 + (i * 37 % 10) / 14); thorn.userData = { a, lean: .42 + (i % 3) * .1 };
      thorn.castShadow = true; group.add(thorn);
      const tip = new T.Sprite(keep(additive(art.dot, look.vein, .8))); tip.scale.setScalar(.16); thorn.add(tip); tip.position.y = .86;
      return thorn;
    });
    extras.push(time => { for (const thorn of thorns) { const lean = thorn.userData.lean + Math.sin(time * .9 + thorn.userData.a * 2) * .07; thorn.rotation.set(Math.sin(thorn.userData.a) * -lean, 0, Math.cos(thorn.userData.a) * lean); } });
  } else if (look.sign === 'shards') {
    // Aegisaur: its shield broke, and the pieces still circle it, looking for the rest.
    const piece3 = keep(new T.OctahedronGeometry(.2, 0)), iron = keep(new T.MeshStandardMaterial({ color: 0x1a222c, metalness: .7, roughness: .35, emissive: look.vein, emissiveIntensity: .5, flatShading: true }));
    const shards = Array.from({ length: 7 }, (_, i) => {
      const shard = new T.Mesh(piece3, iron);
      shard.scale.set(.9 + i % 3 * .35, 1.5 + i % 2 * .7, .22); shard.userData = { a: i / 7 * Math.PI * 2, height: .7 + (i * 53 % 10) / 7, radius: 1.35 + (i % 3) * .16 };
      shard.castShadow = true; group.add(shard);
      return shard;
    });
    extras.push(time => { for (const shard of shards) { const a = shard.userData.a + time * .42; shard.position.set(Math.cos(a) * shard.userData.radius, shard.userData.height + Math.sin(time * 1.1 + shard.userData.a * 3) * .12, Math.sin(a) * shard.userData.radius); shard.rotation.set(time * .6 + shard.userData.a, -a, .4); } });
  } else if (look.sign === 'eclipse') {
    // Prismane: the sun it carried has gone dark. A black disc hangs behind it and drinks the light of the place.
    const disc = new T.Mesh(keep(new T.CircleGeometry(.62, 40)), keep(new T.MeshBasicMaterial({ color: 0x030202, toneMapped: false })));
    const ring = new T.Sprite(keep(additive(art.corona, 0xfff0b8, .85)));
    const sun = new T.Group(); sun.add(disc); sun.add(ring); ring.scale.setScalar(2.5); ring.position.z = -.02;
    sun.position.set(0, 2.9, -.8); group.add(sun);
    extras.push((time, camera) => { sun.quaternion.copy(camera.quaternion); sun.position.y = 2.9 + Math.sin(time * .6) * .06; ring.material.rotation = time * .08; ring.material.opacity = .72 + Math.sin(time * 1.7) * .13; });
  } else if (look.sign === 'moon') {
    // Lunessa: a thin wrong-way moon above her, and veils of dusk that turn about her like a court that will not leave.
    const moon = new T.Sprite(keep(additive(art.crescent, look.vein, .9)));
    moon.position.set(.2, 3.1, -.5); moon.scale.setScalar(1.15); group.add(moon);
    const veils = Array.from({ length: 5 }, (_, i) => {
      const veil = new T.Sprite(keep(new T.SpriteMaterial({ map: art.puff, color: look.vein, transparent: true, opacity: .08, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false })));
      veil.userData = { a: i / 5 * Math.PI * 2 }; veil.scale.set(1.1, 2.6, 1); group.add(veil);
      return veil;
    });
    extras.push(time => { moon.material.rotation = Math.sin(time * .3) * .12; moon.material.opacity = .78 + Math.sin(time * 1.4) * .14; for (const veil of veils) { const a = veil.userData.a + time * .33; veil.position.set(Math.cos(a) * 1.15, 1.25 + Math.sin(time * .7 + veil.userData.a) * .15, Math.sin(a) * 1.15); veil.material.opacity = .03 + (1 - Math.sin(a)) * .05; } });
  } else {
    // Bulo: the deep has come up with it. Rings of dark water spread from where it stands, with small cold lights in them.
    const rings = Array.from({ length: 3 }, (_, i) => {
      const ring = flat(new T.Mesh(keep(new T.RingGeometry(.94, 1, 56)), keep(new T.MeshBasicMaterial({ color: look.vein, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4 }))));
      ring.position.y = .04; ring.userData = { offset: i / 3 }; group.add(ring);
      return ring;
    });
    extras.push(time => { for (const ring of rings) { const p = (time * .22 + ring.userData.offset) % 1; ring.scale.setScalar(.5 + p * 2.3); ring.material.opacity = Math.sin(p * Math.PI) * .5; } });
  }

  let born = null;
  return {
    look,
    update(time, camera, at, breathing = 1) {
      born ??= time;
      const age = time - born, arrive = Math.min(1, age / 1.6), moving = still ? 0 : time;
      clock.value = moving;
      group.position.copy(at);
      const breath = .5 + .5 * Math.sin(moving * 1.15);
      seal.rotation.z = moving * .11; seal.material.opacity = (.34 + breath * .3) * arrive; seal.scale.setScalar(.6 + .4 * arrive);
      stain.material.opacity = .62 * arrive;
      light.intensity = (7 + breath * 5) * arrive * breathing;
      halo.material.opacity = (look.sign === 'eclipse' ? .06 : .1 + breath * .08) * arrive; pall.material.opacity = .82 * arrive;
      for (const puff of puffs) {
        const { seed, turn, reach } = puff.userData, p = (moving * .16 + seed) % 1, a = turn + moving * .2;
        puff.position.set(Math.cos(a) * reach * (1 + p * .8), .15 + p * 2.9, Math.sin(a) * reach * (1 + p * .8));
        puff.scale.setScalar(.75 + p * 1.6); puff.material.opacity = Math.sin(p * Math.PI) * .78 * arrive; puff.material.rotation = seed + moving * .1;
      }
      for (const mote of motes) {
        const { seed, turn, reach } = mote.userData, p = (moving * .27 + seed) % 1, a = turn + moving * .5 + p * 2;
        // In the eclipse the lights fall inward and down, into the dark sun's pull; everywhere else they rise.
        const pull = look.sign === 'eclipse' ? 1 - p : p;
        mote.position.set(Math.cos(a) * reach * (1.6 - pull * .7), .1 + pull * 2.6, Math.sin(a) * reach * (1.6 - pull * .7));
        mote.scale.setScalar(.05 + Math.sin(p * Math.PI) * .09); mote.material.opacity = Math.sin(p * Math.PI) * .95 * arrive;
      }
      for (const run of extras) run(moving, camera);
    },
    dispose() {
      group.removeFromParent();
      for (const thing of made) thing.dispose();
    },
  };
}
