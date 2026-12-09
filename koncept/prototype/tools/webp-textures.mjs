// Re-encodes the JPEG and PNG pictures inside GLB files as WebP at the same size in pixels, in place. Geometry is moved
// byte for byte. Needs ImageMagick (`magick`) on the path.
//   node tools/webp-textures.mjs assets/places/*.glb          (QUALITY=90 by default)
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const quality = process.env.QUALITY ?? '90', pad = n => (n + 3) & ~3;
const work = mkdtempSync(join(tmpdir(), 'webp-'));
let before = 0, after = 0;
for (const file of process.argv.slice(2)) {
  const glb = readFileSync(file), length = glb.readUInt32LE(12), json = JSON.parse(glb.subarray(20, 20 + length).toString());
  const bin = glb.subarray(20 + length + 8, 20 + length + 8 + glb.readUInt32LE(20 + length));
  const old = (json.images ?? []).filter(image => image.mimeType !== 'image/webp' && image.bufferView !== undefined);
  if (!old.length) { console.log(file, 'kept'); continue; }
  const fresh = new Map();
  for (const image of old) {
    const view = json.bufferViews[image.bufferView], from = view.byteOffset ?? 0;
    const source = join(work, 'in'), target = join(work, 'out.webp');
    writeFileSync(source, bin.subarray(from, from + view.byteLength));
    execFileSync('magick', [source, '-quality', quality, '-define', 'webp:method=6', target]);
    fresh.set(image.bufferView, readFileSync(target));
    image.mimeType = 'image/webp';
  }
  // Every stretch of the first buffer, in file order: plain views, and the packed data that meshopt views point to.
  const spans = [];
  json.bufferViews.forEach((view, index) => {
    const packed = view.extensions?.EXT_meshopt_compression;
    if (packed && (packed.buffer ?? 0) === 0) spans.push({ holder: packed, index });
    else if (!packed && (view.buffer ?? 0) === 0) spans.push({ holder: view, index });
  });
  spans.sort((a, b) => (a.holder.byteOffset ?? 0) - (b.holder.byteOffset ?? 0));
  const parts = []; let offset = 0;
  for (const { holder, index } of spans) {
    const from = holder.byteOffset ?? 0, bytes = fresh.get(index) ?? bin.subarray(from, from + holder.byteLength);
    holder.byteOffset = offset; holder.byteLength = bytes.length;
    parts.push(bytes, Buffer.alloc(pad(bytes.length) - bytes.length));
    offset += pad(bytes.length);
  }
  json.buffers[0].byteLength = offset;
  for (const texture of json.textures ?? []) {
    if (texture.source === undefined || json.images[texture.source].mimeType !== 'image/webp') continue;
    texture.extensions = { ...texture.extensions, EXT_texture_webp: { source: texture.source } };
    delete texture.source;
  }
  for (const list of ['extensionsUsed', 'extensionsRequired']) json[list] = [...new Set([...(json[list] ?? []), 'EXT_texture_webp'])];
  const text = Buffer.from(JSON.stringify(json)), padded = Buffer.concat([text, Buffer.alloc(pad(text.length) - text.length, 0x20)]), body = Buffer.concat(parts);
  const head = Buffer.alloc(12), jsonHead = Buffer.alloc(8), binHead = Buffer.alloc(8);
  head.writeUInt32LE(0x46546C67, 0); head.writeUInt32LE(2, 4); head.writeUInt32LE(28 + padded.length + body.length, 8);
  jsonHead.writeUInt32LE(padded.length, 0); jsonHead.writeUInt32LE(0x4E4F534A, 4);
  binHead.writeUInt32LE(body.length, 0); binHead.writeUInt32LE(0x004E4942, 4);
  const out = Buffer.concat([head, jsonHead, padded, binHead, body]);
  writeFileSync(file, out);
  before += glb.length; after += out.length;
  console.log(file, (glb.length / 1024 | 0) + ' KB ->', (out.length / 1024 | 0) + ' KB');
}
rmSync(work, { recursive: true, force: true });
console.log(`total ${(before / 1048576).toFixed(1)} MB -> ${(after / 1048576).toFixed(1)} MB`);
