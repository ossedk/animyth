import * as T from '../showcase/vendor/three/build/three.module.min.js';

const vertexShader = `
  varying vec2 field;
  void main() {
    field = (uv - .5) * 2.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
  }
`;

const fragmentShader = `
  varying vec2 field;
  uniform vec3 available;
  uniform vec3 aimed;
  uniform float focus;
  uniform float shadowed;
  uniform float wave;
  uniform float drift;

  float lineAt(vec2 p, vec2 a, vec2 b) {
    vec2 d = b-a;
    vec2 offset = p-a-d*clamp(dot(p-a,d)/dot(d,d),0.0,1.0);
    return exp(-72.0 * length(offset));
  }
  float outline(vec2 p) {
    vec2 q = abs(p);
    return max(max(q.x/.77,q.y/.62),dot(q,vec2(.90,1.12))/1.32);
  }

  float crest(vec2 p) {
    vec2 petal = vec2(abs(p.x),p.y);
    return lineAt(p,vec2(0.,-.28),vec2(0.,.20))
      +lineAt(petal,vec2(.16,.18),vec2(.30,.21))
      +lineAt(petal,vec2(.30,.21),vec2(.24,.065))
      +lineAt(petal,vec2(.24,.065),vec2(0.,-.10))
      +lineAt(petal,vec2(.035,.22),vec2(0.,.33))
      +lineAt(petal,vec2(.035,.22),vec2(0.,.13));
  }

  void main() {
    vec2 p = field;
    float distance = outline(p);
    float pixel = max(.004,fwidth(distance));
    float bright = 1.0-smoothstep(pixel*.40,pixel*1.72,abs(distance-1.0));
    float inner = exp(-114.0*abs(distance-.916));
    float inside = 1.0-smoothstep(.90,1.04,distance);
    float halo = exp(-10.5*abs(distance-1.0));
    float sweep = pow(.5+.5*sin(p.x*8.0+p.y*5.0-drift*2.7),15.0);
    float engraved = crest(p)*inside;
    float nearEdge = smoothstep(.44,.62,abs(p.y));
    float corner = exp(-10.0*length(abs(p)-vec2(.69,.60)));
    float impact = exp(-25.0*abs(distance-mix(.82,1.09,wave)))*(1.0-wave);

    vec3 tint = mix(available,aimed,focus);
    vec3 metal = tint*(halo*(.31+.31*focus)+inside*(.054+.045*focus)+inner*.36
      +engraved*(.54+.19*focus)+sweep*halo*.47*focus+corner*focus*(.64+.24*nearEdge)+impact*.83);
    vec3 edge = mix(tint,vec3(1.,.92,.74),focus*.62)*bright*(.75+.48*focus);
    float shade = mix(1.0,.73,shadowed);
    // A dark keyline keeps the light legible on sunlit marble and coral.
    float ink = max(inside*.68,1.0-smoothstep(.055,.175,abs(distance-1.0)));
    gl_FragColor = vec4((metal+edge)*shade,ink);
  }
`;

const moteVertex = `
  attribute vec4 ember;
  uniform float drift;
  uniform float focus;
  uniform float wave;
  uniform float pixelRatio;
  varying float glow;
  varying float crossShape;
  void main() {
    float life = fract(ember.z+drift*(.29+ember.w*.46));
    float fade = smoothstep(0.,.14,life)*(1.-smoothstep(.42,.96,life));
    float flicker = .38+.62*pow(.5+.5*sin(drift*12.0+ember.z*104.0),2.6);
    float spread = .86+(1.-wave)*.16;
    vec3 p = vec3(ember.x*spread+sin(drift*1.8+ember.z*36.)*.10,
      .028+life*life*(.24+ember.w*.62),
      ember.y*spread+cos(ember.z*42.+drift*1.2)*.079);
    vec4 projected = modelViewMatrix*vec4(p,1.);
    gl_Position = projectionMatrix*projected;
    glow = fade*flicker*focus*(.71+ember.w*.91);
    crossShape = step(.67,ember.w);
    gl_PointSize = clamp((3.3+ember.w*9.+(1.-wave)*2.1)*12.0 / -projected.z,1.5,12.0)*pixelRatio;
  }
`;

const moteFragment = `
  varying float glow;
  varying float crossShape;
  void main() {
    vec2 p = abs(gl_PointCoord-.5)*2.;
    float radius = length(p);
    float star = max(exp(-p.x*16.)*(1.-p.y),exp(-p.y*16.)*(1.-p.x))*crossShape;
    float mist = exp(-4.4*radius)*(1.-smoothstep(.62,1.,radius));
    float core = 1.-smoothstep(.04,.31,radius);
    gl_FragColor = vec4(vec3(1.,.56,.18)*mist+vec3(1.,.78,.44)*star*.71+vec3(1.,.98,.83)*core,glow);
  }
`;

function glitterGeometry() {
  const count = 70;
  const geometry = new T.BufferGeometry();
  const positions = new Float32Array(count*3);
  const values = new Float32Array(count*4);
  for (let i=0;i<count;i++) {
    const u = (i*.61803398875)%1;
    const phase = ((i+1)*.4718)%1;
    const weight = ((i+1)*.7236)%1;
    const outer = i%4!==0;
    const alongX = i%2===0;
    const side = i%8<4 ? -1 : 1;
    const x = alongX || !outer ? (u-.5)*2.68 : side*(1.16+weight*.20);
    const z = !alongX || !outer ? (phase-.5)*1.71 : side*(.63+weight*.16);
    values.set([x,z,phase,weight],i*4);
  }
  geometry.setAttribute('position',new T.BufferAttribute(positions,3));
  geometry.setAttribute('ember',new T.BufferAttribute(values,4));
  return geometry;
}

export function placementFields(scene) {
  const shape = new T.PlaneGeometry(3.19,2.16).rotateX(-Math.PI/2);
  const glitter = glitterGeometry();
  const bounce = new T.PointLight(0xffaa38,0,3.8,2);
  scene.add(bounce);
  const fields = Array.from({ length:3 }, (_,lane) => {
    const uniforms = {
      available:{ value:new T.Vector3(.08,.77,.79) },
      aimed:{ value:new T.Vector3(1.0,.41,.047) },
      focus:{ value:0 },
      shadowed:{ value:0 },
      wave:{ value:1 },
      drift:{ value:0 },
      pixelRatio:{ value:Math.min(devicePixelRatio || 1,1.35) },
    };
    const holder = new T.Group();
    const field = new T.Mesh(shape,new T.ShaderMaterial({
      uniforms, vertexShader, fragmentShader, transparent:true, depthWrite:false,
      premultipliedAlpha:true, toneMapped:false,
    }));
    const stars = new T.Points(glitter,new T.ShaderMaterial({
      uniforms, vertexShader:moteVertex, fragmentShader:moteFragment, transparent:true, depthWrite:false,
      blending:T.AdditiveBlending, toneMapped:false,
    }));
    field.renderOrder = 2;
    stars.renderOrder = 3;
    stars.frustumCulled = false;
    holder.add(field,stars);
    holder.visible = stars.visible = false;
    scene.add(holder);
    return { lane, holder, stars, uniforms, button:null, landedAt:-Infinity, aimedAt:-Infinity, wasAiming:false };
  });

  let active = false;
  function sync(anchors,terrain) {
    active = false;
    for (const data of fields) {
      const pin = anchors.find(item => item.dropLane === data.lane);
      data.button = pin?.element.firstElementChild ?? null;
      // A rear slot already has a solid, labelled button between the two HUD plates.
      data.holder.visible = Boolean(pin) && pin.dropRow === 0;
      if (pin) {
        active = true;
        const {point,yaw,pitch,span,depth} = terrain.placementFrame(data.lane,pin.dropRow);
        pin.point.copy(point); // Keep the DOM button and the light on the same anchor.
        data.holder.position.copy(point);
        data.holder.rotation.set(pitch,yaw,0,'YXZ');
        // outline() reaches .77 and .62 of the plane dimensions, leaving room for bloom.
        data.holder.scale.set(span / (3.19*.77),1,depth / (2.16*.62));
      } else {
        data.wasAiming = false;
        data.uniforms.focus.value = 0;
      }
    }
  }

  function update(time, reduce, aimedLane) {
    let light = null;
    for (const data of fields) {
      const { button, uniforms } = data;
      if (!data.holder.visible) continue;
      const aiming = aimedLane === data.lane;
      if (aiming && !data.wasAiming) data.aimedAt = time;
      data.wasAiming = aiming;
      const planned = button.getAttribute('aria-pressed') === 'true';
      const ease = reduce ? 1 : .24;
      const brightness = aiming ? 1 : planned && aimedLane === null ? .86 : 0;
      uniforms.focus.value += (brightness-uniforms.focus.value)*ease;
      const inactive = aimedLane !== null && !aiming && !planned;
      uniforms.shadowed.value += (Number(inactive)-uniforms.shadowed.value)*ease;
      const pulseStart = Math.max(data.landedAt,data.aimedAt);
      uniforms.wave.value = reduce ? 1 : Math.min(1,Math.max(0,(time-pulseStart)/.62));
      uniforms.drift.value = reduce ? 0 : time;
      data.stars.visible = !reduce && uniforms.focus.value > .025;
      if (!light || brightness>light.brightness) light = { position:data.holder.position, brightness };
    }
    if (light?.brightness) {
      bounce.position.copy(light.position);
      bounce.position.y += .44;
    }
    const intensity = (light?.brightness ?? 0)*3.1;
    bounce.intensity += (intensity-bounce.intensity)*(reduce ? 1 : .22);
  }

  function land(lane,time) {
    const field = fields[lane];
    if (!field?.button) return null;
    field.landedAt = time;
    return field.holder.position;
  }

  return { sync, update, land, get active() { return active; } };
}
