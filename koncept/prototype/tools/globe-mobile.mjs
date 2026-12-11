// Build the small 3D figures seen from orbit. The original skeletons, poses and colour
// maps are kept. At this scale the normal and roughness sheets cost more than they add.
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { prune, simplify } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import '../art-ready.js';
import '../cards.js';

process.chdir(fileURLToPath(new URL('../assets/', import.meta.url)));
const { playable, cards, factions } = globalThis.Animyth;
const dir = 'world/mini';
await mkdir(dir, { recursive: true });
await sharp('world/surface.webp').resize(2048).webp({quality:90}).toFile(dir+'/surface.webp');
await sharp('world/surface-data.png').resize(1024).png().toFile(dir+'/surface-data.png');
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({
  'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder,
});
for (const realm of Object.keys(factions)) {
  for (const id of playable.filter(key => cards[key].faction === realm).slice(0,5)) {
    const doc = await io.read(id+'-tripo.glb');
    for (const material of doc.getRoot().listMaterials()) {
      material.setMetallicRoughnessTexture(null).setNormalTexture(null).setOcclusionTexture(null)
        .setRoughnessFactor(.82).setMetallicFactor(.04);
    }
    await doc.transform(prune({keepLeaves:true}), simplify({simplifier:MeshoptSimplifier, ratio:.22, error:.005}));
    for (const texture of doc.getRoot().listTextures()) {
      const image = sharp(texture.getImage()).resize(256,256,{fit:'inside',withoutEnlargement:true});
      texture.setImage(await image.toFormat(texture.getMimeType().split('/')[1]).toBuffer());
    }
    await io.write(dir+'/'+id+'.glb',doc);
  }
}
