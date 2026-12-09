// Takes a legend as the model service rigs it (mesh, real skeleton, three pictures) and keeps only the mesh and
// the skeleton. In the game the skeleton wears the painted skin of the legend's existing model, which is the same
// sculpt with the same unwrapping, so the pictures would only be downloaded twice.
//
//   node tools/strip-skeleton.mjs <rigged.glb> [more.glb ...]      writes assets/<name>-bones.glb for each
//
// A skeleton the game could not use (no whole pair of legs with a joint to fold at, no spine, no neck) is reported and
// not written. Nothing but Node is needed: the compressed mesh data is moved as it is, byte for byte.
import { readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const assets = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets');
const pad = n => (n + 3) & ~3;

for (const file of process.argv.slice(2)) {
  const name = basename(file, '.glb'), glb = readFileSync(file);
  const jsonLength = glb.readUInt32LE(12), json = JSON.parse(glb.subarray(20, 20 + jsonLength).toString());
  const bin = glb.subarray(20 + jsonLength + 8, 20 + jsonLength + 8 + glb.readUInt32LE(20 + jsonLength));

  const joints = (json.skins?.[0]?.joints ?? []).map(index => json.nodes[index].name);
  const legs = {};
  for (const joint of joints) { const found = joint.match(/(\d+)_(Left|Right)_Limb_\d+$/); if (found) legs[found[1] + found[2]] = (legs[found[1] + found[2]] ?? 0) + 1; }
  const chains = Object.values(legs), count = pattern => joints.filter(joint => pattern.test(joint)).length;
  const whole = ['0', '1'].some(pair => (legs[pair + 'Left'] ?? 0) >= 2 && (legs[pair + 'Right'] ?? 0) >= 2);
  const human = ['L_Thigh', 'R_Thigh', 'L_Calf', 'R_Calf', 'Spine01', 'Head'].every(name => joints.includes(name));
  // KIND=avian: a flyer needs a spine and its wings; a head chain is welcome but not required.
  const sound = human || whole && count(/Spine_\d+$/) >= 1 && (process.env.KIND === 'avian' || count(/Head_\d+$/) >= 1);
  if (!sound) { console.log(`${name}: skeleton not usable (legs ${JSON.stringify(legs)}, spine ${count(/Spine_\d+$/)}, neck ${count(/Head_\d+$/)})`); continue; }

  const pictures = new Set((json.images ?? []).map(image => image.bufferView));
  delete json.images; delete json.textures; delete json.samplers;
  for (const material of json.materials ?? []) {
    delete material.normalTexture; delete material.occlusionTexture; delete material.emissiveTexture;
    if (material.pbrMetallicRoughness) { delete material.pbrMetallicRoughness.baseColorTexture; delete material.pbrMetallicRoughness.metallicRoughnessTexture; }
  }
  // Pack the remaining views one after another and point everything at their new places.
  const renumber = new Map(), views = [], parts = [];
  let offset = 0;
  for (const [index, view] of json.bufferViews.entries()) {
    if (pictures.has(index)) continue;
    const packed = view.extensions?.EXT_meshopt_compression, held = packed ?? view;
    if ((held.buffer ?? 0) === 0) {
      const from = held.byteOffset ?? 0, bytes = bin.subarray(from, from + held.byteLength);
      held.byteOffset = offset;
      parts.push(bytes, Buffer.alloc(pad(bytes.length) - bytes.length));
      offset += pad(bytes.length);
    }
    renumber.set(index, views.length);
    views.push(view);
  }
  json.bufferViews = views;
  for (const accessor of json.accessors ?? []) {
    if (accessor.bufferView !== undefined) accessor.bufferView = renumber.get(accessor.bufferView);
    for (const part of [accessor.sparse?.indices, accessor.sparse?.values]) if (part) part.bufferView = renumber.get(part.bufferView);
  }
  json.buffers[0].byteLength = offset;

  const text = Buffer.from(JSON.stringify(json)), textPadded = Buffer.concat([text, Buffer.alloc(pad(text.length) - text.length, 0x20)]);
  const body = Buffer.concat(parts), head = Buffer.alloc(12), jsonHead = Buffer.alloc(8), binHead = Buffer.alloc(8);
  head.writeUInt32LE(0x46546C67, 0); head.writeUInt32LE(2, 4); head.writeUInt32LE(12 + 8 + textPadded.length + 8 + body.length, 8);
  jsonHead.writeUInt32LE(textPadded.length, 0); jsonHead.writeUInt32LE(0x4E4F534A, 4);
  binHead.writeUInt32LE(body.length, 0); binHead.writeUInt32LE(0x004E4942, 4);
  const out = join(assets, name + '-bones.glb');
  writeFileSync(out, Buffer.concat([head, jsonHead, textPadded, binHead, body]));
  console.log(`${name}: ${joints.length} joints, ${(glb.length / 1024).toFixed(0)} KB -> ${(12 + 16 + textPadded.length + body.length) / 1024 | 0} KB`);
}
