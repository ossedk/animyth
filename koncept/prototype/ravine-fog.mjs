import * as T from '../showcase/vendor/three/build/three.module.min.js';

const cloudNoise = `
  float hash(vec2 p) {
    vec3 n = fract(vec3(p.xyx)*.1031);
    n += dot(n,n.yzx + 33.33);
    return fract((n.x+n.y)*n.z);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f*f*(3.0-2.0*f);
    return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),f.x),
               mix(hash(i+vec2(0.0,1.0)),hash(i+1.0),f.x),f.y);
  }
  float clouds(vec2 p) {
    return noise(p)*.55 + noise(p*2.08)*.28 + noise(p*4.29)*.12 + noise(p*9.17)*.05;
  }
`;

// The colours of the air, shared by every shader here so a realm can change them while the arena stands.
export const air = {
  skyLow:{value:new T.Color(.045,.079,.123)}, skyTop:{value:new T.Color(.012,.036,.076)},
  mist:{value:new T.Color(1,1,1)}, skyline:{value:null}, sun:{value:0}, gain:{value:1.07},
};

export function installRuinSky(scene,texture) {
  const sky = new T.Mesh(new T.SphereGeometry(77,32,14),new T.ShaderMaterial({
    side:T.BackSide,
    depthWrite:false,
    uniforms:{ skyLow:air.skyLow, skyTop:air.skyTop, sun:air.sun, skyline:air.skyline },
    vertexShader:`
      varying vec3 direction;
      void main() {
        direction = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
      }
    `,
    fragmentShader:`
      varying vec3 direction;
      uniform vec3 skyLow;
      uniform vec3 skyTop;
      uniform float sun;
      uniform sampler2D skyline;
      void main() {
        float sky = smoothstep(-.05,.53,normalize(direction).y);
        vec3 color = mix(skyLow,skyTop,sky);
        if (sun>.5){
          vec3 ray=normalize(direction);
          float angle=atan(ray.x,-ray.z);
          vec2 uv=vec2(1.-abs(fract(.25+angle*.31831)*2.-1.),clamp(.65+ray.y*.91,.02,.99));
          vec3 clouds=texture2D(skyline,uv).rgb;
          color=mix(color,clouds,.95*smoothstep(.001,.05,dot(clouds,vec3(1.))));
        }
        gl_FragColor = vec4(color,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  }));
  sky.renderOrder = -10;
  scene.add(sky);
  if (!texture) return;

  // The matte sits behind every mesh on a distant arc and reads at the overview angle.
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 4;
  air.skyline.value = texture;
  const geometry = new T.CylinderGeometry(56,56,30,44,1,true,Math.PI*.61,Math.PI*.78);
  const city = new T.Mesh(geometry,new T.ShaderMaterial({
    side:T.BackSide,
    transparent:true,
    depthWrite:false,
    uniforms:{ skyline:air.skyline, gain:air.gain, sun:air.sun },
    vertexShader:`
      varying vec2 mural;
      void main() {
        mural = uv;
        gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);
      }
    `,
    fragmentShader:`
      uniform sampler2D skyline;
      uniform float gain;
      uniform float sun;
      varying vec2 mural;
      void main() {
        vec3 distant = texture2D(skyline,mural).rgb;
        float vignette = smoothstep(0.0,.13,mural.x)*(1.0-smoothstep(.87,1.0,mural.x));
        float bottom = smoothstep(.045,.32,mural.y);
        float top = 1.0-smoothstep(.94,1.0,mural.y);
        gl_FragColor = vec4(distant*gain,vignette*bottom*top*(1.-sun));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  }));
  city.position.y = -4.5;
  city.renderOrder = -9;
  scene.add(city);
}

function addCascadeSpray(parent,time) {
  const shape = new T.PlaneGeometry(1,1);
  const plumes = [
    [-2.04,-1.44,.42,2.1,.69,.15], [-2.21,-.78,-3.96,2.6,.57,.17],
    [-2.29,-1.82,-5.43,2.9,.95,.20], [2.10,-1.61,-4.88,2.73,.86,.27],
    [2.20,-2.36,-3.71,2.52,1.02,.27], [2.03,-1.38,1.32,2.15,.84,.21],
    [6.61,-2.41,.4,2.62,1.03,.22], [6.49,-1.27,-1.96,1.75,.61,.16],
  ];
  for (const [index,[x,y,z,wide,tall,opacity]] of plumes.entries()) {
    const cloud = new T.Mesh(shape,new T.ShaderMaterial({
      transparent:true,
      depthWrite:false,
      uniforms:{
        time,
        breath:{value:opacity},
        tint:air.mist,
        showSize:{value:new T.Vector2(wide,tall)},
        seed:{value:index*1.72},
      },
      vertexShader:`
        uniform vec2 showSize;
        uniform float time;
        uniform float seed;
        varying vec2 mist;
        void main() {
          mist = uv;
          vec4 center = modelViewMatrix * vec4(0.0,0.0,0.0,1.0);
          center.x += sin(time*.47+seed)*.24;
          center.y += sin(time*.62+seed)*.06;
          gl_Position = projectionMatrix * (center + vec4(position.xy*showSize,0.0,0.0));
        }
      `,
      fragmentShader:`
        uniform vec3 tint;
        uniform float time;
        uniform float seed;
        uniform float breath;
        varying vec2 mist;
        ${cloudNoise}
        void main() {
          vec2 stretch = (mist-.5)*vec2(2.0,2.0);
          vec2 wind = mist*vec2(5.1,2.9) + vec2(seed-time*.38,time*.075);
          float billow = clouds(wind+vec2(clouds(wind*.67),clouds(wind*.75+5.4)));
          float radial = clamp(1.0-dot(stretch,stretch),0.0,1.0);
          float alpha = pow(radial,1.7)*smoothstep(.15,.80,billow)*breath;
          vec3 spray = mix(vec3(.18,.36,.51),vec3(.46,.60,.71),billow)*tint;
          gl_FragColor = vec4(spray,alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    }));
    cloud.position.set(x,y,z);
    cloud.frustumCulled = false;
    cloud.renderOrder = -3;
    parent.add(cloud);
  }
}

export function installRavineMist(scene) {
  const time = { value: 0 };
  const geometry = new T.PlaneGeometry(1,1);
  const parent = new T.Group();
  scene.add(parent);
  const banks = [
    { center:[-2.15,-2.57,.22], span:[2.68,16.3], depth:3.26, density:.43, count:10 },
    { center:[2.23,-2.70,-.06], span:[2.81,15.8], depth:3.47, density:.54, count:11 },
    { center:[6.64,-3.31,-.86], span:[4.14,16.2], depth:2.86, density:.38, count:8 },
    { center:[-8.34,-3.35,-1.24], span:[3.92,16.2], depth:2.79, density:.32, count:7 },
    { center:[-1.10,-3.82,-19.5], span:[34.0,21.0], depth:2.6, density:.24, count:7 },
  ];
  for (const [index,{center,span,depth,density,count}] of banks.entries()) {
    for (let layer=0;layer<count;layer++) {
      const height = layer/(count-1);
      const slice = new T.Mesh(geometry,new T.ShaderMaterial({
        side:T.DoubleSide,
        transparent:true,
        depthWrite:false,
        uniforms: {
          time,
          seed:{value:index*1.41+layer*.183},
          glow:{value:height},
          strength:{value:density*.67/count},
          tint:air.mist,
        },
        vertexShader:`
          varying vec2 mistUV;
          varying vec3 mistPosition;
          void main() {
            mistUV = uv;
            vec4 world = modelMatrix * vec4(position,1.0);
            mistPosition = world.xyz;
            gl_Position = projectionMatrix*viewMatrix*world;
          }
        `,
        fragmentShader:`
          uniform float time;
          uniform float seed;
          uniform float glow;
          uniform float strength;
          uniform vec3 tint;
          varying vec2 mistUV;
          varying vec3 mistPosition;
          ${cloudNoise}
          void main() {
            vec2 air = mistPosition.xz*vec2(.89,.51)+vec2(time*.23,-time*.40)+seed;
            vec2 curl = vec2(clouds(air*.58),clouds(air*.58+8.5))-.5;
            float billow = clouds(air+curl*2.35);
            float pockets = clouds(air*.45+vec2(-2.01,seed*.67));
            float cloud = smoothstep(.29,.72,billow)*(.34+smoothstep(.29,.66,pockets)*.86);
            vec2 edge = 1.0-abs(mistUV*2.0-1.0);
            float falloff = smoothstep(0.0,.27,edge.x)*smoothstep(0.0,.20,edge.y);
            float blue = smoothstep(-1.5,4.0,mistPosition.x);
            vec3 bottom = mix(vec3(.11,.18,.24),vec3(.073,.20,.31),blue);
            vec3 crest = mix(vec3(.32,.44,.55),vec3(.21,.41,.62),blue);
            vec3 color = mix(bottom,crest,cloud*.74+glow*.19)*tint;
            gl_FragColor = vec4(color,min(.33,cloud*falloff*strength*4.6));
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }
        `,
      }));
      slice.rotation.set(-Math.PI/2+Math.sin(layer*2.7+index)*.105,0,Math.sin(layer*2.2+index)*.044);
      slice.position.set(center[0]+Math.sin(layer*1.93+index)*.18,center[1]+(height-.5)*depth,center[2]);
      slice.scale.set(span[0]*(.93+height*.09),span[1],1);
      slice.renderOrder = -4+layer*.06;
      parent.add(slice);
    }
  }
  addCascadeSpray(parent,time);
  return time;
}
