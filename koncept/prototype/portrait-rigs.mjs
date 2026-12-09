import * as T from '../showcase/vendor/three/build/three.module.min.js';
import sculptures from './assets/portrait-meshes.json';

const sourceArt = { ombi: 'duel-ombi-art.webp', tuffel: 'tuffel.webp' };
const shapeCache = new Map();
const textureCache = new Map();

function textureFor(id, name) {
  if (!textureCache.has(name)) {
    const loader = new T.TextureLoader();
    const texture = loader.load('assets/' + name);
    texture.colorSpace = T.SRGBColorSpace;
    texture.anisotropy = 8;
    if (name === id + '-stone.webp') texture.wrapS = texture.wrapT = T.RepeatWrapping;
    textureCache.set(name, texture);
  }
  return textureCache.get(name);
}

function getPart(id, name) {
  const key = id + '-' + name;
  if (!shapeCache.has(key)) {
    const blueprint = sculptures[id][name];
    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position', new T.Float32BufferAttribute(blueprint.vertices, 3));
    geometry.setAttribute('uv', new T.Float32BufferAttribute(blueprint.uv, 2));
    geometry.setIndex(blueprint.triangles);
    geometry.computeVertexNormals();
    geometry.addGroup(0, blueprint.front, 0);
    geometry.addGroup(blueprint.front, blueprint.triangles.length - blueprint.front, 1);
    shapeCache.set(key, geometry);
  }
  return shapeCache.get(key);
}

const pulse = (progress, at, width) => {
  const delta = Math.min(1, Math.abs(progress - at) / width);
  return (1 - delta * delta) ** 2;
};

export function buildPortraitRig(id) {
  const isStone = id === 'tuffel';
  const root = new T.Group();
  const shoulder = new T.Group();
  const parts = {};
  root.add(shoulder);
  const surface = new T.MeshBasicMaterial({ map: textureFor(id, sourceArt[id]), toneMapped: false });
  const basalt = textureFor(id, id + '-stone.webp');
  const sides = new T.MeshStandardMaterial({ color: isStone ? 0x454954 : 0x4e3128, roughness: .88, map: basalt, bumpMap: basalt, bumpScale: .048 });
  for (const [part, { offset }] of Object.entries(sculptures[id])) {
    const object = new T.Mesh(getPart(id, part), [surface, sides]);
    object.position.set(...offset);
    object.castShadow = true;
    object.receiveShadow = true;
    shoulder.add(object);
    parts[part] = object;
  }
  const pitch = isStone ? -.218 : -.268;
  const fixed = (time, hz, shift = 0) => Math.sin(time*hz+shift);

  return {
    root,
    scale: isStone ? 1.11 : 1.18,
    pose({ t, action, progress: p, charged, facing, recoil = 0 }) {
      const wake = action === 'wake' ? pulse(p, .53, .49) : 0;
      const enters = action === 'enter' ? Math.sin(p*Math.PI) : 0;
      const windup = action === 'attack' ? pulse(p, .30, .30) : 0;
      const strike = action === 'attack' ? pulse(p, .56, .26) : 0;
      const hit = action === 'hit' ? Math.sin(p*Math.PI) : recoil;
      const down = action === 'fall' ? p : 0;
      const inhale = fixed(t,2.1)*.018;
      shoulder.position.y = .071+inhale+enters*Math.abs(fixed(p,27))*.067+wake*.15+windup*.12-strike*(isStone ? .13 : 0)-down*.38;
      shoulder.rotation.set(pitch+hit*.14+(isStone ? strike*.14 : -strike*.19)-wake*.09-down*.14,
        -facing*windup*.15+facing*strike*.18, inhale+facing*hit*.15-down*.72);
      parts.head.rotation.set(inhale*1.6-wake*.13+strike*.13+hit*.10,
        fixed(t,1.3)*.035+facing*(strike*.14-hit*.13), -facing*windup*.055+hit*.05);
      parts.head.position.y = sculptures[id].head.offset[1]+inhale*.64+wake*.045;
      parts.paw.rotation.set(-enters*fixed(p,20)*.15+(isStone ? -windup*1.15+strike*.21 : -strike*.57),
        isStone ? -windup*.16 : facing*strike*.15, (isStone ? -.29 : -.17)*windup+strike*.12);
      if (parts.rear_hand) parts.rear_hand.rotation.x = enters*fixed(p,20)*.12-wake*.24-windup*.52+strike*.12;
      if (parts.tail) parts.tail.rotation.set(-wake*.14, fixed(t,2.5)*.11+strike*.12, inhale*3+enters*.068);
      surface.color.setRGB(1+wake*.20+Number(charged)*.026,1+wake*.09,1+(isStone ? wake*.28 : -wake*.05));
    },
  };
}
