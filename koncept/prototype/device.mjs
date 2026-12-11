// What the device in the player's hand can carry. A phone shows a creature a few hundred pixels tall, so a 2048 px
// texture is drawn at a fraction of its size while still taking its full room in the phone's graphics memory.
// Sixteen megabytes per texture, three per creature, is what makes a phone browser throw the page away mid-battle.
export const handheld = matchMedia('(pointer: coarse)').matches && Math.min(screen.width,screen.height) <= 820
  || new URLSearchParams(location.search).has('handheld');

const caps = [['map',1024],['normalMap',1024],['emissiveMap',1024],['roughnessMap',512],['metalnessMap',512],['aoMap',512]];
const fitted = new WeakSet();

// On a phone, fits a model's textures to what its screen can show. Elsewhere it does nothing.
export function fitTextures(scene) {
  if (!handheld) return scene;
  scene.traverse(object => {
    if (!object.isMesh) return;
    for (const material of [].concat(object.material)) for (const [key,cap] of caps) {
      const texture = material[key], image = texture?.image;
      if (!image || fitted.has(texture)) continue;
      fitted.add(texture);
      const longest = Math.max(image.width,image.height);
      if (!(longest > cap)) continue;
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(image.width*cap/longest); canvas.height = Math.round(image.height*cap/longest);
      const ink = canvas.getContext('2d');
      ink.imageSmoothingQuality = 'high';
      ink.drawImage(image,0,0,canvas.width,canvas.height);
      image.close?.();
      texture.image = canvas; texture.needsUpdate = true;
      // The canvas was only the tool: the fitted picture is kept as a plain bitmap and the canvas gives its memory
      // back at once. A phone browser allows a page only so much canvas, and every creature seen would hold three.
      if (typeof createImageBitmap === 'function') createImageBitmap(canvas).then(bitmap => {
        if (texture.image !== canvas) { bitmap.close(); return; }
        texture.image = bitmap; texture.needsUpdate = true;
        canvas.width = canvas.height = 0;
      },() => {});
    }
  });
  return scene;
}

// Hands a model's textures and meshes back to the graphics card. They are sent again by themselves if it is drawn again.
export function rest(scene) {
  scene.traverse(object => {
    if (!object.isMesh) return;
    object.geometry?.dispose();
    for (const material of [].concat(object.material)) for (const [key] of caps) material[key]?.dispose();
  });
}
