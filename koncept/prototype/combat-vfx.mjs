// Shader effects for the battle: fire, smoke, water, blades, shock fronts, columns and burnt stone.
// Everything moves on the graphics card. One burst is one draw call however many grains it has, and all
// bursts of a kind share one program, so nothing is compiled in the middle of a fight (see `warm`).
import * as T from '../showcase/vendor/three/build/three.module.min.js';

// Cool rim, body, white-hot heart. `ink` is how much a grain hides what is behind it: flame adds light,
// stone dust and shadow cover it.
export const elements = {
  ember:   { cool:0x6a1004, body:0xff5a14, hot:0xffe7a0, ink:.22, rise:1.25, gravity:-.9 },
  tide:    { cool:0x0c4f8c, body:0x3cc0ee, hot:0xeaffff, ink:.20, rise:1.70, gravity:4.6 },
  grove:   { cool:0x22521c, body:0x86cc44, hot:0xf6ffbe, ink:.24, rise:.95, gravity:.5 },
  veil:    { cool:0x1c0c44, body:0x8b4fe8, hot:0xf3dcff, ink:.62, rise:.80, gravity:-.5 },
  bastion: { cool:0x474f59, body:0x9dabb6, hot:0xffe9c4, ink:.72, rise:.85, gravity:1.3 },
  lumen:   { cool:0xb5640c, body:0xffc443, hot:0xfffbe2, ink:.08, rise:1.10, gravity:-.2 },
};

// Tileable cloud noise, two octave sets in one small picture. Made once at start.
function cloudTexture(size = 128) {
  const lattice = (cells,seed) => {
    const values = Float32Array.from({ length:cells*cells }, (_,i) => { const raw = Math.sin((i+1)*127.1+seed*311.7)*43758.5453; return raw-Math.floor(raw); });
    return (x,y) => {
      const u = x*cells, w = y*cells, x0 = Math.floor(u), y0 = Math.floor(w);
      const a = u-x0, b = w-y0, s = a*a*(3-2*a), t = b*b*(3-2*b);
      const at = (i,j) => values[(j%cells)*cells+i%cells];
      return (at(x0,y0)*(1-s)+at(x0+1,y0)*s)*(1-t)+(at(x0,y0+1)*(1-s)+at(x0+1,y0+1)*s)*t;
    };
  };
  const layers = [[4,8,16,32],[8,16,32,64]].map((octaves,set) => octaves.map((cells,i) => [lattice(cells,set*9+i),.5**(i+1)]));
  const data = new Uint8Array(size*size*4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const at = (y*size+x)*4;
    layers.forEach((octaves,set) => {
      const sum = octaves.reduce((total,[noise,weight]) => total+noise(x/size,y/size)*weight,0)/.9375;
      data[at+set] = Math.max(0,Math.min(255,((sum-.5)*1.7+.5)*255));
    });
    data[at+3] = 255;
  }
  const texture = new T.DataTexture(data,size,size);
  texture.wrapS = texture.wrapT = T.RepeatWrapping;
  texture.minFilter = texture.magFilter = T.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

const premultiplied = { transparent:true, depthWrite:false, blending:T.CustomBlending, blendEquation:T.AddEquation,
  blendSrc:T.OneFactor, blendDst:T.OneMinusSrcAlphaFactor, toneMapped:false, side:T.DoubleSide };
const ramp = `
  uniform sampler2D cloud; uniform vec3 cool, body, hot; uniform float ink, gain, age;
  vec3 heatOf(float h) { return h < .5 ? mix(cool,body,clamp(h*2.,0.,1.)) : mix(body,hot,clamp(h*2.-1.,0.,1.)); }
`;
const finish = `
  if (a < .004) discard;
  gl_FragColor = vec4(tint*a*gain,a*ink);
  #include <colorspace_fragment>
`;
const plain = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }';

const programs = {
  fume: {
    vertexShader:`
      attribute vec3 from, speed; attribute vec4 seed;
      uniform float age, gravity, drag, stretch, floorY; uniform vec2 grow;
      varying vec2 vUv; varying float vK, vSeed;
      void main() {
        vUv = uv; vSeed = seed.w;
        float t = age-seed.x, k = t/seed.y; vK = k;
        if (k <= 0. || k >= 1.) { gl_Position = vec4(2.,2.,2.,1.); return; }
        vec3 at = from+speed*(1.-exp(-drag*t))/drag; at.y -= .5*gravity*t*t; at.y = max(at.y,floorY);
        vec4 seen = viewMatrix*vec4(at,1.);
        float size = seed.z*mix(grow.x,grow.y,1.-(1.-k)*(1.-k));
        vec3 going = speed*exp(-drag*t); going.y -= gravity*t;
        vec2 run = (viewMatrix*vec4(going,0.)).xy; float pace = length(run);
        float turn = seed.w*6.283+(seed.w-.5)*2.6*k;
        vec2 along = stretch > 0. && pace > .001 ? run/pace : vec2(cos(turn),sin(turn));
        vec2 across = vec2(-along.y,along.x);
        seen.xy += (along*position.x*(1.+stretch*pace)+across*position.y)*size;
        gl_Position = projectionMatrix*seen;
      }`,
    fragmentShader:ramp+`
      uniform float rag, soft; varying vec2 vUv; varying float vK, vSeed;
      void main() {
        float far = length(vUv-.5)*2.;
        vec2 at = vUv*.42+vec2(vSeed*7.3,vSeed*3.7-vK*.24);
        float n = texture2D(cloud,at).r*.62+texture2D(cloud,at*2.1+vSeed).g*.38;
        float mass = (1.-smoothstep(.0,.96,far))*.92+(n-.5)*rag*1.25*(1.-.35*far);
        float worn = mix(.10,.86,vK*vK*(2.-vK));
        float a = smoothstep(worn,worn+soft,mass)*(1.-smoothstep(.82,1.,far));
        a *= smoothstep(0.,.05,vK)*(1.-smoothstep(.72,1.,vK));
        vec3 tint = heatOf(clamp(mass*1.18-vK*.92+(n-.5)*.35,0.,1.));
        ${finish}
      }` },
  // A crescent cut through the air. uv.x runs along the stroke, uv.y from the inside to the cutting edge.
  blade: {
    vertexShader:`
      uniform float first, span, wide, dish, straight; varying vec2 vUv;
      void main() {
        vUv = uv; float swell = pow(max(sin(3.1416*uv.x),0.),.7);
        float turn = first+span*uv.x, r = 1.-wide*swell*(1.-uv.y);
        vec3 arc = vec3(cos(turn)*r,sin(turn)*r,dish*cos(3.1416*(uv.x-.5)));
        vec3 line = vec3(uv.x*2.-1.,(uv.y-.5)*wide*swell,0.);
        gl_Position = projectionMatrix*modelViewMatrix*vec4(mix(arc,line,straight),1.);
      }`,
    fragmentShader:ramp+`
      uniform float straight; varying vec2 vUv;
      void main() {
        float run = 1.-pow(1.-min(1.,age*2.3),2.), old = smoothstep(.28,1.,age);
        float head = run*1.12;
        float drawn = smoothstep(head-1.05,head-.30,vUv.x+.12)*(1.-smoothstep(head-.05,head,vUv.x));
        // Long fibres of light that run with the stroke. They thin out towards the inside and tear as it dies.
        float n = texture2D(cloud,vec2(vUv.x*.45-age*.35,vUv.y*1.3)).r;
        float fine = texture2D(cloud,vec2(vUv.x*.30-age*.6,vUv.y*3.7+.3)).g;
        float edge = mix(vUv.y,1.-abs(vUv.y*2.-1.),straight);
        float fibre = smoothstep(.34,.78,fine*.55+n*.45+edge*.22);
        float rim = smoothstep(.70,.93,edge)*(1.-smoothstep(.965,1.,vUv.y)*(1.-straight));
        float a = drawn*(pow(edge,2.6)*fibre*.62+rim*(1.-old*.8))*(1.-smoothstep(.15,.95,old+(.5-n)*.7));
        vec3 tint = heatOf(clamp(rim*.62+pow(edge,3.)*.34+fibre*.12-old*.5+.12,0.,1.));
        ${finish}
      }` },
  // A torn shock front, on the stone or facing the eye.
  front: { vertexShader:plain, fragmentShader:ramp+`
      uniform float seedling, ground; varying vec2 vUv;
      void main() {
        vec2 q = vUv*2.-1.; float r = length(q), turn = atan(q.y,q.x);
        float n = texture2D(cloud,vec2(turn/6.2832*4.+seedling,r*.35-age*.3)).r;
        float open = .16+.72*(1.-pow(1.-age,3.)), torn = r+(n-.5)*.075*(.4+age);
        float off = torn-open; float line = exp(-abs(off)*mix(46.,30.,ground))+exp(-max(-off,0.)*7.)*step(off,0.)*.30*n+exp(-abs(off)*13.)*.28;
        float wake = ground*smoothstep(open-.55,open,torn)*(1.-smoothstep(open,open+.03,torn))*n*.62;
        float a = (line+wake)*pow(1.-age,1.35)*(1.-smoothstep(.93,1.,r));
        a *= mix(1.,smoothstep(.18,.62,n+(1.-age)*.55),.8);
        vec3 tint = heatOf(clamp(line*1.25-age*.55,0.,1.));
        ${finish}
      }` },
  // Light, flame or water standing up out of the stone.
  column: { vertexShader:plain, fragmentShader:ramp+`
      uniform float seedling; varying vec2 vUv;
      void main() {
        float x = abs(vUv.x*2.-1.), y = vUv.y;
        float n = texture2D(cloud,vec2(vUv.x*.55+seedling,y*.9-age*1.7)).r, fine = texture2D(cloud,vec2(vUv.x*1.4+seedling,y*1.6-age*2.9)).g;
        float top = 1.-pow(1.-min(1.,age*4.),3.), lean = .30+.52*(1.-y)*(1.-.35*age);
        float mass = 1.-smoothstep(0.,lean+(n-.5)*.42,x);
        float a = mass*(1.-smoothstep(top-.42,top,y+(fine-.5)*.22))*smoothstep(0.,.05,y)*pow(1.-age,1.25);
        a *= smoothstep(age*.82-.12,age*.82+.26,n+.18);
        vec3 tint = heatOf(clamp(mass*1.05-y*.42+(fine-.5)*.5,0.,1.));
        ${finish}
      }` },
  // What a blow leaves: soot, with heat that dies in the cracks.
  brand: { vertexShader:plain, fragmentShader:ramp+`
      uniform float seedling; varying vec2 vUv;
      void main() {
        vec2 q = vUv*2.-1.; float r = length(q);
        float n = texture2D(cloud,vUv*.55+seedling).r, fine = texture2D(cloud,vUv*.8+seedling*1.7).g;
        float torn = r+(n-.5)*.55, soot = (1.-smoothstep(.30,.82,torn));
        float vein = smoothstep(.86,.985,1.-abs(fine*2.-1.))+.8*smoothstep(.90,.99,1.-abs(n*2.-1.));
        float heat = vein*(1.-smoothstep(.45,.95,torn))*pow(1.-age,1.6)+soot*pow(max(0.,1.-age*4.),2.)*.75;
        float cover = soot*.62*min(1.,age*30.)*(1.-smoothstep(.62,1.,age));
        if (heat+cover < .004) discard;
        gl_FragColor = vec4(heatOf(clamp(heat*1.15,0.,1.))*heat*gain,cover);
        #include <colorspace_fragment>
      }` },
  // Glowing cracks: a jagged hot seam between two dark lips.
  seam: {
    vertexShader:'varying vec2 vUv; varying vec3 vAt; void main() { vUv = uv; vAt = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader:ramp+`
      varying vec2 vUv; varying vec3 vAt;
      void main() {
        float n = texture2D(cloud,vAt.xz*.75).r, fine = texture2D(cloud,vAt.xz*1.9+age*.15).g;
        float off = abs(vUv.x*2.-1.+(n-.5)*.7), wide = .16+.24*fine;
        float core = 1.-smoothstep(wide*.35,wide,off), glowing = exp(-off*4.2)*.34, cooling = pow(1.-age,1.5);
        float lips = (1.-smoothstep(wide,wide+.34,off))*.72*(1.-smoothstep(.7,1.,age));
        vec3 tint = heatOf(clamp(core*(.35+cooling*.8),0.,1.));
        gl_FragColor = vec4(tint*(core+glowing)*cooling*gain*(.8+.2*sin(age*40.+n*9.)),lips);
        #include <colorspace_fragment>
      }` },
};

// Edge smoothing samples a little outside a triangle, so a coordinate can arrive just below zero. A power of that is not
// a number, and the glow pass would spread it over the whole picture: every fragment reads its coordinates clamped.
for (const source of Object.values(programs)) source.fragmentShader = source.fragmentShader
  .replaceAll('varying vec2 vUv;','varying vec2 vUv;\n#define UV clamp(vUv,0.,1.)\n').replace(/vUv(?!;|,0)/g,'UV').replaceAll('pow(1.-age,','pow(max(0.,1.-age),');

const quad = new T.PlaneGeometry(1,1);
const bladeGeometry = new T.PlaneGeometry(1,1,40,3);
const stem = new T.PlaneGeometry(1,1); stem.translate(0,.5,0);

export function createVfx({ scene, camera, progress, heightAt, still, lite }) {
  const cloud = cloudTexture();
  // One prototype per program. Clones keep the source text, so the compiled program is shared.
  const originals = Object.fromEntries(Object.entries(programs).map(([name,source]) => [name,new T.ShaderMaterial({ ...source,...premultiplied })]));
  const colour = hue => new T.Color(hue);
  // A palette from an element, leaning towards the fighter's own colour. A bare number makes one from that colour alone.
  function palette(source, hue) {
    // A colour written as text ('#ff9a4d') is that colour, not the name of an element.
    if (typeof source === 'string' && !Object.hasOwn(elements,source)) source = colour(source).getHex();
    if (typeof source === 'number') {
      const body = colour(source);
      // Red and orange burn through yellow to white, never through pink.
      const warm = Math.max(0,Math.min(1,(body.r-Math.max(body.b,body.g*.8))*1.6));
      return { cool:body.clone().multiplyScalar(.28), body, hot:body.clone().lerp(colour(0xffffff).lerp(colour(0xffc64d),warm),.80), ink:.12 };
    }
    const base = typeof source === 'string' ? elements[source] : source;
    const body = colour(base.body);
    if (hue !== undefined) body.lerp(colour(hue),.5);
    return { ...base,cool:colour(base.cool),body,hot:colour(base.hot) };
  }
  function ink(kind, paint, extra = {}, gain = 1) {
    const material = originals[kind].clone(), values = { cloud, cool:paint.cool, body:paint.body, hot:paint.hot, ink:paint.ink, gain, age:0, ...extra };
    material.uniforms = Object.fromEntries(Object.entries(values).map(([key,value]) => [key,{ value }]));
    return material;
  }
  function show(object, seconds, { order = 6, shared = false, each } = {}) {
    object.frustumCulled = false; object.renderOrder = order;
    scene.add(object);
    progress({ duration:seconds, render(p) { object.material.uniforms.age.value = p; each?.(p); },
      clear() { object.removeFromParent(); object.material.dispose(); if (!shared) object.geometry.dispose(); } });
    return object;
  }
  const facing = object => object.quaternion.copy(camera.quaternion);
  const thin = count => Math.max(2,Math.round(count*(lite() ? .5 : 1)));

  // Grains of one material. `grains` lists { from, speed, delay, life, size }; everything after that is up to the shader.
  function fume(grains, source, { hue, gravity, drag = 2.2, grow = [.45,1.25], stretch = 0, rag = .85, soft = .30, gain = .98, cover, order = 6 } = {}) {
    if (still() || !grains.length) return;
    const paint = palette(source,hue), count = grains.length;
    if (cover !== undefined) paint.ink = cover;
    const geometry = new T.InstancedBufferGeometry();
    geometry.index = quad.index; geometry.setAttribute('position',quad.attributes.position); geometry.setAttribute('uv',quad.attributes.uv);
    geometry.instanceCount = count;
    const from = new Float32Array(count*3), speed = new Float32Array(count*3), seed = new Float32Array(count*4);
    let until = .05, low = Infinity;
    grains.forEach((grain,i) => {
      const { delay = 0, life = .6, size = .4 } = grain;
      grain.from.toArray(from,i*3); grain.speed.toArray(speed,i*3);
      seed.set([delay,life,size,Math.random()],i*4);
      until = Math.max(until,delay+life); low = Math.min(low,grain.from.y);
    });
    geometry.setAttribute('from',new T.InstancedBufferAttribute(from,3));
    geometry.setAttribute('speed',new T.InstancedBufferAttribute(speed,3));
    geometry.setAttribute('seed',new T.InstancedBufferAttribute(seed,4));
    const floorY = Math.min(low,heightAt(grains[0].from.x,grains[0].from.z)+.05);
    const cloudlet = new T.Mesh(geometry,ink('fume',paint,{ gravity:gravity ?? paint.gravity ?? 0, drag, stretch, floorY, grow:new T.Vector2(...grow), rag, soft },gain));
    // This effect is timed in seconds, not in shares of its own length: grains start and end on their own.
    cloudlet.frustumCulled = false; cloudlet.renderOrder = order;
    scene.add(cloudlet);
    progress({ duration:until, render(p) { cloudlet.material.uniforms.age.value = p*until; },
      clear() { cloudlet.removeFromParent(); geometry.dispose(); cloudlet.material.dispose(); } });
  }
  // An outburst: grains thrown from a point, mostly up and out, or along `aim` when the blow has a direction.
  function plume(point, source, { hue, count = 16, reach = 1.1, rise, life = .62, size = .5, aim = null, delay = 0, ...look } = {}) {
    const lift = rise ?? (typeof source === 'string' ? elements[source].rise : 1);
    fume(Array.from({ length:thin(count) }, (_,i) => {
      const turn = i*2.39996+Math.random()*.6, far = reach*(.35+Math.random()*.75);
      const speed = new T.Vector3(Math.cos(turn)*far,lift*(.25+Math.random()),Math.sin(turn)*far);
      if (aim) speed.multiplyScalar(.55).addScaledVector(aim,reach*(.6+Math.random()*1.3));
      return { from:point.clone().addScaledVector(speed,.05), speed, delay:delay+Math.random()*.05, life:life*(.5+Math.random()*.8), size:size*(.35+Math.random()**2*1.15) };
    }),source,{ hue, stretch:.10, ...look });
  }
  // Low dust or spray that rolls out over the stone.
  function skirt(ground, source, { hue, count = 14, reach = 1.7, life = .75, size = .55, ...look } = {}) {
    fume(Array.from({ length:thin(count) }, (_,i) => {
      const turn = i/thin(count)*6.283+Math.random()*.3, far = reach*(.7+Math.random()*.5);
      return { from:new T.Vector3(ground.x+Math.cos(turn)*.16,ground.y+.10,ground.z+Math.sin(turn)*.16), speed:new T.Vector3(Math.cos(turn)*far,.16+Math.random()*.22,Math.sin(turn)*far),
        life:life*(.7+Math.random()*.5), size:size*(.7+Math.random()*.6) };
    }),source,{ hue, gravity:-.1, drag:3.4, grow:[.4,1.5], ...look });
  }
  // What a thrown thing or a moving body trails: `path(u)` gives where it is at each share of the way.
  function wake(path, seconds, source, { hue, count = 22, life = .34, size = .3, drift = .16, delay = 0, ...look } = {}) {
    const many = thin(count);
    fume(Array.from({ length:many }, (_,i) => {
      const u = i/many;
      return { from:path(u), speed:new T.Vector3((Math.random()-.5)*drift,(Math.random()-.2)*drift,(Math.random()-.5)*drift), delay:delay+u*seconds, life:life*(.5+Math.random()*.8), size:size*(.6+Math.random()*.7) };
    }),source,{ hue, gravity:-.2, drag:1.4, grow:[1,.25], rag:1.1, soft:.42, ...look });
  }
  // A stroke of light. `roll` turns it on the screen, `tip` leans it away from the eye so that it has depth.
  const spinZ = new T.Quaternion(), leanX = new T.Quaternion(), axisX = new T.Vector3(1,0,0), axisZ = new T.Vector3(0,0,1);
  function blade(point, source, { hue, size = 1.4, roll = 0, tip = .55, span = 2.5, wide = .5, seconds = .3, side = 1, straight = 0, delay = 0, gain = .95, turn = .5 } = {}) {
    if (still()) return;
    const paint = palette(source,hue);
    paint.ink *= .15;
    const material = ink('blade',paint,{ first:Math.PI/2-span/2, span, wide, dish:.22, straight },gain);
    const object = new T.Mesh(bladeGeometry,material), total = seconds+delay, r = size*.56;
    show(object,total,{ order:7, shared:true, each(p) {
      const k = Math.max(0,(p*total-delay)/seconds);
      material.uniforms.age.value = k; object.visible = k > 0;
      facing(object);
      object.quaternion.multiply(spinZ.setFromAxisAngle(axisZ,roll+side*turn*(k-.5))).multiply(leanX.setFromAxisAngle(axisX,tip));
      object.scale.set(r*side*(.86+.2*k),r*(.86+.2*k),r);
      // The point is where the stroke lands, not the middle of the circle it is a part of.
      object.position.set(0,straight ? 0 : -.62*r,0).applyQuaternion(object.quaternion).add(point);
    } });
  }
  function shock(point, source, { hue, size = 1.4, seconds = .36, flat = false, gain = 1.1 } = {}) {
    if (still()) return;
    const paint = palette(source,hue);
    paint.ink *= .35;
    const material = ink('front',paint,{ seedling:Math.random(), ground:flat ? 1 : 0 },gain);
    if (flat) { material.polygonOffset = true; material.polygonOffsetFactor = -5; }
    const object = new T.Mesh(quad,material);
    object.position.copy(point);
    object.scale.setScalar(size*(flat ? 2 : 1.16));
    if (flat) { object.rotation.x = -Math.PI/2; object.position.y = heightAt(point.x,point.z)+.055; }
    show(object,seconds,{ order:flat ? 3 : 7, shared:true, each:flat ? null : () => facing(object) });
  }
  function column(ground, source, { hue, tall = 2.6, wide = .95, seconds = .7, gain = .9 } = {}) {
    if (still()) return;
    const object = new T.Mesh(stem,ink('column',palette(source,hue),{ seedling:Math.random() },gain));
    object.position.copy(ground); object.scale.set(wide,tall,1);
    show(object,seconds,{ order:5, shared:true, each() { object.rotation.y = Math.atan2(camera.position.x-ground.x,camera.position.z-ground.z); } });
  }
  function brand(ground, source, { hue, size = 1.2, seconds = 1.5, gain = 1.2 } = {}) {
    if (still()) return;
    const material = ink('brand',palette(source,hue),{ seedling:Math.random() },gain);
    material.polygonOffset = true; material.polygonOffsetFactor = -3;
    const object = new T.Mesh(quad,material);
    object.rotation.set(-Math.PI/2,0,Math.random()*6.28);
    object.position.set(ground.x,heightAt(ground.x,ground.z)+.034,ground.z);
    object.scale.setScalar(size*1.7);
    show(object,seconds,{ order:2, shared:true });
  }
  const seamInk = hue => { const paint = palette(hue); paint.cool = paint.body.clone().multiplyScalar(.5); return ink('seam',paint,{},1.35); };

  // The streak a paw, a horn or a wing tip draws. `tip()` returns where it is now, or null once the blow has landed.
  function streamer(tip, source, { hue, wide = .15, seconds = .9, keep = .15 } = {}) {
    if (still()) return;
    const most = 18, position = new T.BufferAttribute(new Float32Array(most*6),3), uv = new T.BufferAttribute(new Float32Array(most*4),2);
    const geometry = new T.BufferGeometry().setAttribute('position',position).setAttribute('uv',uv);
    geometry.setIndex(Array.from({ length:most-1 }, (_,i) => [i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2]).flat());
    const paint = palette(source,hue), trail = [], along = new T.Vector3(), over = new T.Vector3();
    paint.ink = 0;
    const material = new T.MeshBasicMaterial({ color:paint.body.clone().lerp(paint.hot,.35), map:streamerTexture(), transparent:true, depthWrite:false, blending:T.AdditiveBlending, toneMapped:false, side:T.DoubleSide });
    const object = new T.Mesh(geometry,material);
    object.frustumCulled = false; object.renderOrder = 6; object.visible = false;
    scene.add(object);
    progress({ duration:seconds, render(p) {
      const t = p*seconds, at = tip();
      if (at && !(trail[0]?.at.distanceToSquared(at) < .0004)) trail.unshift({ at:at.clone(), t });
      while (trail.length && (trail.length > most || t-trail.at(-1).t > keep)) trail.pop();
      object.visible = trail.length > 2;
      if (!object.visible) return;
      for (let i = 0; i < trail.length; i++) {
        const here = trail[i].at, ahead = trail[Math.max(0,i-1)].at, behind = trail[Math.min(trail.length-1,i+1)].at;
        along.subVectors(ahead,behind); over.subVectors(camera.position,here).cross(along).normalize().multiplyScalar(wide*(1-i/trail.length)**.8);
        position.setXYZ(i*2,here.x+over.x,here.y+over.y,here.z+over.z); position.setXYZ(i*2+1,here.x-over.x,here.y-over.y,here.z-over.z);
        uv.setXY(i*2,0,1-i/(trail.length-1)); uv.setXY(i*2+1,1,1-i/(trail.length-1));
      }
      geometry.setDrawRange(0,(trail.length-1)*6);
      position.needsUpdate = uv.needsUpdate = true;
    }, clear() { object.removeFromParent(); geometry.dispose(); material.dispose(); } });
  }
  // Everything once, far under the board, so that each program exists before the first blow.
  function warm(deep) {
    plume(deep,'ember',{ count:2, life:.1 }); blade(deep,'ember',{ seconds:.1 }); shock(deep,'ember',{ seconds:.1 });
    column(deep,'ember',{ seconds:.1 }); brand(deep,'ember',{ seconds:.1 });
    show(new T.Mesh(new T.PlaneGeometry(1,1),seamInk(0xffffff)),.1).position.copy(deep);
  }
  return { fume, plume, skirt, wake, blade, shock, column, brand, seamInk, streamer, warm };
}

let streamerPicture;
function streamerTexture() {
  if (streamerPicture) return streamerPicture;
  const wide = 32, long = 64, data = new Uint8Array(wide*long*4);
  for (let y = 0; y < long; y++) for (let x = 0; x < wide; x++) {
    const off = Math.abs(x/(wide-1)*2-1), light = Math.max(0,1-off)**1.7*(y/(long-1))**1.5;
    data.set([255,255,255,light*255],(y*wide+x)*4);
  }
  streamerPicture = new T.DataTexture(data,wide,long);
  streamerPicture.minFilter = streamerPicture.magFilter = T.LinearFilter;
  streamerPicture.needsUpdate = true;
  return streamerPicture;
}
