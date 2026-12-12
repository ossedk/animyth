// Packs the game's 3D models smaller without changing what is drawn: every triangle, every bone and every
// texture pixel stays. Only the way the numbers are stored changes (EXT_meshopt_compression): positions on a
// 16-bit grid per mesh (a step of about 0.02 mm on a 1.4 m legend), normals at 12 bits, texture coordinates at 14.
//
//   node tools/compress-models.mjs assets/rillik-tripo.glb [more.glb ...]     pack in place
//   node tools/compress-models.mjs --unpack assets/rillik-tripo.glb           back to plain floats (for the Python tools)
//
// Needs, once, next to this file:  npm i --no-save @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer
// A file that is already packed is skipped, so the whole folder can be passed every time.
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions';
import { meshopt, dequantize } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';
import { statSync, renameSync } from 'node:fs';

await MeshoptDecoder.ready; await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const args = process.argv.slice(2), unpack = args.includes('--unpack'), files = args.filter(a => !a.startsWith('--'));
const shape = doc => {
  let vertices = 0, triangles = 0;
  for (const mesh of doc.getRoot().listMeshes()) for (const prim of mesh.listPrimitives()) {
    vertices += prim.getAttribute('POSITION').getCount();
    triangles += (prim.getIndices()?.getCount() ?? prim.getAttribute('POSITION').getCount()) / 3;
  }
  // Quantizing gives each skinned mesh its own skin over the same joints, so count each joint once.
  return { vertices, triangles, bones: new Set(doc.getRoot().listSkins().flatMap(s => s.listJoints())).size,
    clips: doc.getRoot().listAnimations().length, pixels: doc.getRoot().listTextures().reduce((n, t) => n + (t.getImage()?.byteLength ?? 0), 0) };
};
let before = 0, after = 0, done = 0;
for (const file of files) {
  const doc = await io.read(file), packed = doc.getRoot().listExtensionsUsed().some(e => e.extensionName === 'EXT_meshopt_compression');
  if (packed !== unpack) continue;
  const was = shape(doc), size = statSync(file).size;
  if (unpack) { for (const e of doc.getRoot().listExtensionsUsed()) if (e.extensionName === 'EXT_meshopt_compression') e.dispose(); await doc.transform(dequantize()); }
  else await doc.transform(meshopt({ encoder: MeshoptEncoder, level: 'medium', quantizePosition: 16, quantizeNormal: 12, quantizeTexcoord: 14, quantizeWeight: 16 }));
  const now = shape(doc);
  // Welding may merge identical vertices; nothing else may change.
  for (const key of ['triangles', 'bones', 'clips', 'pixels']) if (was[key] !== now[key]) throw new Error(`${file}: ${key} changed ${was[key]} -> ${now[key]}`);
  const temp = file.replace(/\.glb$/, '.packing.glb'); await io.write(temp, doc); renameSync(temp, file);
  before += size; after += statSync(file).size; done++;
}
console.log(`${done} of ${files.length} files ${unpack ? 'unpacked' : 'packed'}: ${(before / 1e6).toFixed(1)} MB -> ${(after / 1e6).toFixed(1)} MB`);
