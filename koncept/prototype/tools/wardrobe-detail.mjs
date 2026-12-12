// Take only the UV coordinates and base colour from Tripo's 2K packed export.
// The game keeps using the original geometry, skin and normal map throughout.
import {NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {MeshoptDecoder} from 'meshoptimizer';
import {writeFileSync} from 'node:fs';
import sharp from 'sharp';
import assert from 'node:assert/strict';
await MeshoptDecoder.ready;
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder});
const prefix='assets/awakener/tripo/riverfinder-';
const [a,b]=await Promise.all([prefix+'ruby.glb',process.argv[2]].map(f=>io.read(f)));
const parts={},uv=[];
for(const node of b.getRoot().listNodes().filter(n=>n.getMesh())){
  const name=node.getName();
  const src=a.getRoot().listNodes().find(n=>n.getName()===name).getMesh().listPrimitives()[0];
  const dest=node.getMesh().listPrimitives()[0];
  assert.deepEqual(src.getAttribute('POSITION').getArray(),dest.getAttribute('POSITION').getArray());
  const coords=dest.getAttribute('TEXCOORD_0');
  parts[name]=[uv.length,coords.getCount()*2];
  for(let i=0;i<coords.getCount();i++)for(const value of coords.getElement(i,[]))uv.push(Math.round(value*65535));
}
const header=Buffer.from(JSON.stringify({parts,count:uv.length})+'\n');
const atlas=await sharp(b.getRoot().listMaterials()[0].getBaseColorTexture().getImage()).webp({quality:90}).toBuffer();
writeFileSync(prefix+'detail.bin',Buffer.concat([header,Buffer.from(new Uint16Array(uv).buffer),atlas]));
