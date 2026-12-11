// Writes, beside each creature's model, a copy whose pictures are stored the way a graphics card reads them
// (KTX2 with UASTC, KHR_texture_basisu). The card holds such a picture at a quarter of the memory of a plain one,
// and the page keeps no unpacked copy of it. Meshes, bones and clips are carried over untouched.
//
//   node tools/compress-textures.mjs assets/rillik-tripo.glb [more.glb ...]     writes assets/rillik-tripo.k1.glb
//
// Sizes follow what a phone already shows (device.mjs): colour and bumps 1024, the roughness sheet 512.
// Needs the Basis Universal encoder once:  brew install basis_universal
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, KHRTextureBasisu } from '@gltf-transform/extensions';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';
import sharp from 'sharp';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

await MeshoptDecoder.ready; await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const files = process.argv.slice(2).filter(a => !a.startsWith('--')), work = mkdtempSync(join(tmpdir(), 'ktx-'));
const caps = { colour: 1024, bumps: 1024, sheet: 512 };
let before = 0, after = 0;
for (const file of files) {
  const doc = await io.read(file), root = doc.getRoot();
  const role = new Map();
  for (const material of root.listMaterials()) {
    for (const texture of [material.getBaseColorTexture(), material.getEmissiveTexture()]) if (texture) role.set(texture, 'colour');
    if (material.getNormalTexture()) role.set(material.getNormalTexture(), 'bumps');
    for (const texture of [material.getMetallicRoughnessTexture(), material.getOcclusionTexture()]) if (texture && !role.has(texture)) role.set(texture, 'sheet');
  }
  for (const texture of root.listTextures()) {
    const kind = role.get(texture); if (!kind) throw new Error(`${file}: a picture no material uses`);
    const png = join(work, 'in.png'), out = join(work, 'out.ktx2');
    const picture = sharp(texture.getImage()), { width, height, channels } = await picture.metadata(), cap = caps[kind], longest = Math.max(width, height);
    const sized = longest > cap ? picture.resize(Math.round(width * cap / longest), Math.round(height * cap / longest), { kernel: 'lanczos3' }) : picture;
    writeFileSync(png, await sized.png({ compressionLevel: 1 }).toBuffer());
    // UASTC at its most careful setting, no rate-distortion pass: nothing is traded away for a smaller file.
    execFileSync('basisu', ['-ktx2', '-uastc', '-uastc_level', '4', '-mipmap', ...(kind === 'colour' ? [] : ['-linear', '-mip_linear']), '-output_file', out, png], { stdio: 'pipe' });
    texture.setImage(readFileSync(out)).setMimeType('image/ktx2');
    void channels;
  }
  for (const extension of root.listExtensionsUsed()) if (extension.extensionName === 'EXT_texture_webp') extension.dispose();
  doc.createExtension(KHRTextureBasisu).setRequired(true);
  const target = file.replace(/\.glb$/, '.k1.glb');
  await io.write(target, doc);
  before += statSync(file).size; after += statSync(target).size;
  console.log(target, (statSync(file).size / 1048576).toFixed(2) + ' MB ->', (statSync(target).size / 1048576).toFixed(2) + ' MB');
}
rmSync(work, { recursive: true, force: true });
console.log(`${files.length} models: ${(before / 1048576).toFixed(1)} MB -> ${(after / 1048576).toFixed(1)} MB`);
