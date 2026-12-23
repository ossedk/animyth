// Every creature file is meant to face +Z. These five were sculpted facing sideways (checked in rig-gallery.html
// from the front, both sides and above, December 2026), so they are turned once when they load, before any rig,
// box or placement reads them. The turn sits on a group between the file's scene and its contents.
export const modelTurns = {
  ondeel: -Math.PI / 2,  // faced +X
  stellit: -Math.PI / 2, // faced +X
  skimmit: Math.PI / 2,  // faced -X
  revling: Math.PI / 2,  // faced -X
  solette: Math.PI / 2,  // faced -X
};

export function faceForward(id, scene, Group) {
  const yaw = modelTurns[id];
  if (!yaw || scene.userData.turned) return scene;
  const turn = new Group();
  turn.name = 'facing-turn'; turn.rotation.y = yaw;
  for (const child of [...scene.children]) turn.add(child);
  scene.add(turn);
  scene.userData.turned = true;
  scene.updateMatrixWorld(true);
  return scene;
}
