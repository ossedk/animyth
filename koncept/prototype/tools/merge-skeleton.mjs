// Folds a legend's real skeleton into the legend's own model file, so the game downloads one file per legend and the
// release carries each body once. Takes assets/<id>-bones.glb (mesh and skeleton, made by strip-skeleton.mjs) and
// assets/<id>-tripo.glb (the earlier model with the painted skin), and rewrites <id>-tripo.glb as: the skeleton's mesh
// and bones, wearing the earlier file's pictures and material, turned to face +Z as the earlier model did, and marked
// with the height it must stand at. The -bones.glb is then removed.
//
//   node tools/merge-skeleton.mjs <id> <height> [<id> <height> ...]        (KIND=avian in the environment marks flyers; WINGS=1 marks a walker whose back carries wings)
//
// Height is the standing height of the earlier model in game units (the skeleton is scaled to it when it is built).
import { readFileSync, writeFileSync, unlinkSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const assets = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets');
const pad = n => (n + 3) & ~3;
const read = file => {
  const glb = readFileSync(file), length = glb.readUInt32LE(12);
  return { json: JSON.parse(glb.subarray(20, 20 + length).toString()), bin: glb.subarray(20 + length + 8, 20 + length + 8 + glb.readUInt32LE(20 + length)) };
};

const args = process.argv.slice(2);
for (let index = 0; index < args.length; index += 2) {
  const id = args[index], height = Number(args[index + 1]);
  const bonesFile = join(assets, id + '-bones.glb'), skinFile = join(assets, id + '-tripo.glb');
  if (!existsSync(bonesFile) || !(height > 0)) { console.log(`${id}: skipped`); continue; }
  const bones = read(bonesFile), skin = read(skinFile), json = bones.json;
  if (skin.json.scenes[0].extras?.bones) { console.log(`${id}: already merged`); continue; }
  if (skin.json.materials.length !== 1 || json.meshes.some(mesh => mesh.primitives.some(part => !part.attributes.TEXCOORD_0))) { console.log(`${id}: unexpected materials, left alone`); continue; }

  const own = json.buffers[0].byteLength, parts = [bones.bin.subarray(0, own), Buffer.alloc(pad(own) - own)];
  let offset = pad(own);
  json.images = skin.json.images.map(image => {
    const view = skin.json.bufferViews[image.bufferView], from = view.byteOffset ?? 0, bytes = skin.bin.subarray(from, from + view.byteLength);
    json.bufferViews.push({ buffer: 0, byteOffset: offset, byteLength: bytes.length });
    parts.push(bytes, Buffer.alloc(pad(bytes.length) - bytes.length));
    offset += pad(bytes.length);
    return { ...image, bufferView: json.bufferViews.length - 1 };
  });
  json.samplers = skin.json.samplers; json.textures = skin.json.textures; json.materials = skin.json.materials;
  for (const mesh of json.meshes) for (const part of mesh.primitives) part.material = 0;
  for (const list of ['extensionsUsed', 'extensionsRequired']) json[list] = [...new Set([...(json[list] ?? []), ...(skin.json[list] ?? [])])];
  // The service's models face +X; the game's face +Z.
  const scene = json.scenes[json.scene ?? 0];
  json.nodes.push({ name: 'facing', rotation: [0, -Math.SQRT1_2, 0, Math.SQRT1_2], children: scene.nodes });
  scene.nodes = [json.nodes.length - 1];
  scene.extras = { bones: true, height, ...(process.env.KIND ? { kind: process.env.KIND } : {}), ...(process.env.WINGS ? { wings: true } : {}) };
  json.buffers[0].byteLength = offset;

  const text = Buffer.from(JSON.stringify(json)), padded = Buffer.concat([text, Buffer.alloc(pad(text.length) - text.length, 0x20)]);
  const body = Buffer.concat(parts), head = Buffer.alloc(12), jsonHead = Buffer.alloc(8), binHead = Buffer.alloc(8);
  head.writeUInt32LE(0x46546C67, 0); head.writeUInt32LE(2, 4); head.writeUInt32LE(28 + padded.length + body.length, 8);
  jsonHead.writeUInt32LE(padded.length, 0); jsonHead.writeUInt32LE(0x4E4F534A, 4);
  binHead.writeUInt32LE(body.length, 0); binHead.writeUInt32LE(0x004E4942, 4);
  writeFileSync(skinFile, Buffer.concat([head, jsonHead, padded, binHead, body]));
  unlinkSync(bonesFile);
  console.log(`${id}: merged, ${(28 + padded.length + body.length) / 1024 | 0} KB`);
}
