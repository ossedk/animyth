import * as T from '../showcase/vendor/three/build/three.module.min.js';

export const overview = {
  width: 1672,
  height: 941,
  yaw: .11,
  distance: 11.8,
  elevation: 5.48,
  lookHeight: .47,
  lookDepth: 1.37,
  fieldWidth: 14.94,
  shiftX: -.0269,
  shiftY: .0648,
};

export function referenceCamera() {
  const shot = overview;
  const camera = new T.PerspectiveCamera(42,shot.width/shot.height,.12,100);
  const target = new T.Vector3(0,shot.lookHeight,shot.lookDepth);
  camera.position.set(
    Math.sin(shot.yaw)*shot.distance,
    shot.elevation,
    shot.lookDepth+Math.cos(shot.yaw)*shot.distance,
  );
  camera.fov = T.MathUtils.radToDeg(2*Math.atan((shot.fieldWidth/camera.aspect)/(2*camera.position.distanceTo(target))));
  camera.lookAt(target);
  camera.setViewOffset(shot.width,shot.height,shot.width*shot.shiftX,shot.height*shot.shiftY,shot.width,shot.height);
  camera.updateMatrixWorld();
  return camera;
}
