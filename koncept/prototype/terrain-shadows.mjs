import * as T from '../showcase/vendor/three/build/three.module.min.js';

// The sun never changes position. Three visits casters in scene order, so the
// packed depth just after the fixed terrain contains no actors, flags or spells.
// Save that prefix once, then seed both colour and depth before moving casters.
// The normal PCF pass still handles occlusion, penumbra and bias for both.
export function fixedShadows(scene, sun, fixed) {
  const noop = () => {};
  if (new URLSearchParams(location.search).get('shadowCache') === '0') return noop;
  const {x:width,y:height} = sun.shadow.mapSize;
  // A single GPU texture shared across realms. No readback, second depth
  // attachment, extra shadow sampler in receiving materials or new models.
  const baked = {value:null};
  const screen = new T.BufferGeometry();
  screen.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));
  screen.setDrawRange(0,0);
  const pass = new T.Mesh(screen,new T.MeshBasicMaterial({ colorWrite:false, depthWrite:false, side:T.DoubleSide }));
  pass.name = 'terrain-shadow-restore';
  pass.raycast = noop;
  pass.frustumCulled = false;
  pass.castShadow = true;
  pass.customDepthMaterial = new T.ShaderMaterial({
    uniforms:{ baked },
    vertexShader:'void main(){ gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader:`
      #include <packing>
      uniform sampler2D baked;
      void main(){
        vec4 packedDepth=texelFetch(baked,ivec2(gl_FragCoord.xy),0);
        gl_FragDepth=unpackRGBAToDepth(packedDepth);
        gl_FragColor=packedDepth;
      }`
  });
  scene.add(pass);
  const cached = [];
  let owner;
  function invalidate() {
    for (const mesh of cached) mesh.castShadow = true;
    cached.length = 0;
  }
  // A restored context (even on the same canvas) has a new shadow subsystem.
  const before = scene.onBeforeRender;
  scene.onBeforeRender = function(renderer,...args) {
    before.call(this,renderer,...args);
    if (owner !== renderer.shadowMap) {
      invalidate();
      owner = renderer.shadowMap;
      // Textures have context-specific disposal listeners. Never delete an
      // old GL handle on a restored canvas or share it with its replacement.
      baked.value = new T.FramebufferTexture(width,height);
      pass.visible = true;
    }
    if (cached.length && owner.type !== T.PCFSoftShadowMap) invalidate();
  };
  pass.onBeforeShadow = (renderer,object,camera,lightCamera) => {
    if (lightCamera !== sun.shadow.camera) return;
    if (cached.length) {
      screen.setDrawRange(0,3);
      return;
    }
    const target = renderer.getRenderTarget();
    if (renderer.shadowMap.type !== T.PCFSoftShadowMap || target !== sun.shadow.map ||
        target.width !== width || target.height !== height) return;
    try {
      renderer.copyFramebufferToTexture(baked.value);
      // Check the allocation only when capturing, never in the steady loop.
      const gl = renderer.getContext();
      if (gl.getError() !== gl.NO_ERROR) throw Error('Terrain shadow texture unavailable');
    } catch {
      pass.visible = false;
      baked.value.dispose();
      baked.value = null;
      return; // Normal shadow rendering remains intact under memory pressure.
    }
    fixed.traverseVisible(mesh => {
      if (mesh.castShadow) { cached.push(mesh); mesh.castShadow = false; }
    });
  };
  // Never draw the restore triangle into the colour pass.
  pass.onAfterShadow = () => screen.setDrawRange(0,0);
  return invalidate;
}
