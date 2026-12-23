// Four sculpts came back with a second face painted on the back of the head. This paints that face over with the
// figure's own surface: every spot inside the marked area takes its colour from a nearby spot of the same back,
// found on the model itself and not in the flat picture, and the edge is blended.
//
//   node tools/plain-back.mjs --look out-folder          draws front and back of each model, to find the spots
//   node tools/plain-back.mjs                            rewrites assets/<id>-tripo.glb (then run compress-textures.mjs)
//
// Spots are given in the model's own box: x and y from 0 to 1, seen from the front, only where the surface faces back.
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

await MeshoptDecoder.ready; await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const assets = fileURLToPath(new URL('../assets/', import.meta.url));
// at: middle of the painted eye; size: half width and half height; from: how far away the borrowed surface lies.
const spots = {
  gearling: { marks:[{ at:[.50,.757], size:[.118,.10], from:[0,-.317] }] },
  budlow: { marks:[{ at:[.525,.70], size:[.215,.115], from:[0,-.165], lift:1.65 }] },
  veilet: { marks:[{ at:[.415,.757], size:[.10,.072], from:[.10,.09] },{ at:[.655,.805], size:[.105,.072], from:[-.115,.05] }] },
  // This file stands a quarter turn round: its back faces along x.
  umbrette: { turned:1, marks:[{ at:[.32,.607], size:[.105,.085], from:[.02,-.105] },{ at:[.605,.652], size:[.105,.088], from:[.0,-.105] }] },
};
const look = process.argv.includes('--look') ? process.argv[process.argv.indexOf('--look')+1] : null;
const only = process.argv.filter(a => a.startsWith('--only=')).flatMap(a => a.slice(7).split(','));

// Which spot of the body does each point of the picture lie on? Position (in box units) and facing, per texel.
function surface(doc, size, turned) {
  const place = new Float32Array(size*size*4), covered = new Uint8Array(size*size);
  let shared = 0;
  const lo = [1e9,1e9,1e9], hi = [-1e9,-1e9,-1e9], parts = [];
  for (const mesh of doc.getRoot().listMeshes()) for (const part of mesh.listPrimitives()) {
    const pos = part.getAttribute('POSITION'), uv = part.getAttribute('TEXCOORD_0'), index = part.getIndices(), p = [], t = [];
    for (let i = 0; i < pos.getCount(); i++) { const raw = pos.getElement(i,[]), e = turned ? [-turned*raw[2],raw[1],turned*raw[0]] : raw; p.push(e); t.push(uv.getElement(i,[])); for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k],e[k]); hi[k] = Math.max(hi[k],e[k]); } }
    parts.push({ p, t, index });
  }
  const box = hi.map((h,k) => h-lo[k]), unit = e => e.map((n,k) => (n-lo[k])/box[k]);
  for (const { p, t, index } of parts) for (let i = 0; i < index.getCount(); i += 3) {
    const v = [0,1,2].map(k => index.getScalar(i+k)), [a,b,c] = v.map(k => p[k]), q = v.map(k => [t[k][0]*size,t[k][1]*size]);
    const nz = (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
    const area = (q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0]);
    if (Math.abs(area) < 1e-9) continue;
    const [ua,ub,uc] = [a,b,c].map(unit);
    const xs = q.map(n => n[0]), ys = q.map(n => n[1]);
    for (let y = Math.max(0,Math.floor(Math.min(...ys))-1); y <= Math.min(size-1,Math.ceil(Math.max(...ys))+1); y++)
      for (let x = Math.max(0,Math.floor(Math.min(...xs))-1); x <= Math.min(size-1,Math.ceil(Math.max(...xs))+1); x++) {
        const px = x+.5, py = y+.5;
        const w1 = ((px-q[0][0])*(q[2][1]-q[0][1])-(py-q[0][1])*(q[2][0]-q[0][0]))/area, w2 = ((q[1][0]-q[0][0])*(py-q[0][1])-(q[1][1]-q[0][1])*(px-q[0][0]))/area, w0 = 1-w1-w2;
        const inside = w0 >= 0 && w1 >= 0 && w2 >= 0, slack = 1.6/Math.sqrt(Math.abs(area));
        if (!inside && (w0 < -slack || w1 < -slack || w2 < -slack)) continue;
        const at = y*size+x;
        if (covered[at] === 2) { if (inside && Math.sign(nz) !== Math.sign(place[at*4+3])) shared++; continue; }
        if (covered[at] && !inside) continue;
        covered[at] = inside ? 2 : 1;
        for (let k = 0; k < 3; k++) place[at*4+k] = ua[k]*w0+ub[k]*w1+uc[k]*w2;
        place[at*4+3] = nz;
      }
  }
  return { place, covered, shared, box };
}

for (const [id,{ marks, turned = 0 }] of Object.entries(spots)) {
  if (only.length && !only.includes(id)) continue;
  const file = assets+id+'-tripo.glb', doc = await io.read(file), material = doc.getRoot().listMaterials()[0];
  const pictures = { colour:material.getBaseColorTexture(), bumps:material.getNormalTexture(), sheet:material.getMetallicRoughnessTexture() };
  const load = async texture => { const { data, info } = await sharp(texture.getImage()).removeAlpha().raw().toBuffer({ resolveWithObject:true }); return { data, size:info.width }; };
  if (look) {
    const { data, size } = await load(pictures.colour), { place, covered, shared, box } = surface(doc,size,turned);
    const tall = 800, wide = Math.round(tall*box[0]/box[1]), sheet = Buffer.alloc(wide*2*tall*3), depth = new Float32Array(wide*2*tall).fill(-9);
    for (let i = 0; i < size*size; i++) if (covered[i]) {
      const back = place[i*4+3] < 0, x = Math.min(wide-1,Math.floor(place[i*4]*wide)), y = Math.min(tall-1,Math.floor((1-place[i*4+1])*tall));
      const z = back ? 1-place[i*4+2] : place[i*4+2];
      for (const [dx,dy] of [[0,0],[1,0],[0,1],[1,1]]) { const at = Math.min(tall-1,y+dy)*wide*2+Math.min(wide-1,x+dx)+(back ? wide : 0); if (z > depth[at]) { depth[at] = z; for (let k = 0; k < 3; k++) sheet[at*3+k] = Math.min(255,data[i*3+k]*1.5); } }
    }
    const lines = Array.from({ length:19 },(_,n) => (n+1)/20).map(n => `<path d="M0 ${n*tall}H${wide*2}M${n*wide} 0V${tall}M${wide+n*wide} 0V${tall}" stroke="#fff" stroke-opacity="${n*20%2 < .1 ? .5 : .15}"/><text x="2" y="${n*tall}" fill="#fff" font-size="11">${(1-n).toFixed(2)}</text>`).join('');
    await sharp(sheet,{ raw:{ width:wide*2, height:tall, channels:3 } }).composite([{ input:Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${wide*2}" height="${tall}">${lines}</svg>`) }]).jpeg().toFile(`${look}/${id}-map.jpg`);
    console.log(id,size,'both sides share',shared,'texels');
    continue;
  }
  if (!marks.length) continue;
  for (const texture of new Set(Object.values(pictures))) {
    if (!texture) continue;
    const bumps = texture === pictures.bumps, { data, size } = await load(texture), { place, covered } = surface(doc,size,turned), out = Buffer.from(data);
    // The back in small cells, to find the nearest spot quickly.
    const cells = new Map(), grid = 64, key = (x,y) => Math.floor(x*grid)*1000+Math.floor(y*grid);
    for (let i = 0; i < size*size; i++) if (covered[i] === 2 && place[i*4+3] < 0) { const k = key(place[i*4],place[i*4+1]); (cells.get(k) ?? cells.set(k,[]).get(k)).push(i); }
    const nearest = (x,y,z) => {
      let best = -1, far = 1e9;
      for (let cx = -2; cx <= 2; cx++) for (let cy = -2; cy <= 2; cy++) for (const i of cells.get(key(x+cx/grid,y+cy/grid)) ?? []) {
        const d = (place[i*4]-x)**2+(place[i*4+1]-y)**2+.2*(place[i*4+2]-z)**2;
        if (d < far) { far = d; best = i; }
      }
      return best;
    };
    let painted = 0;
    for (let i = 0; i < size*size; i++) if (covered[i] && place[i*4+2] < .5) {
      const [x,y,z] = [place[i*4],place[i*4+1],place[i*4+2]];
      for (const { at, size:half, from, lift = 1 } of marks) {
        const r = Math.hypot((x-at[0])/half[0],(y-at[1])/half[1]);
        if (r >= 1) continue;
        const source = nearest(x+from[0],y+from[1],z);
        if (source < 0) continue;
        const k = Math.min(1,(1-r)/.22), blend = k*k*(3-2*k);
        for (let c = 0; c < 3; c++) out[i*3+c] = Math.round(data[i*3+c]*(1-blend)+(bumps ? [128,128,255][c] : Math.min(255,data[source*3+c]*(texture === pictures.colour ? lift : 1)))*blend);
        painted++;
        break;
      }
    }
    texture.setImage(await sharp(out,{ raw:{ width:size, height:size, channels:3 } }).webp({ quality:91, effort:6 }).toBuffer()).setMimeType('image/webp');
    console.log(id,size,painted,'texels painted');
  }
  await io.write(file,doc);
}
