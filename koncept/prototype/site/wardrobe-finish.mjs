// Material pass on the Tripo heroes: the Awakener card printed on the cape.
// No overlay plane, texture download, extra render pass or change to the mesh.
const finish=`
  // Burnished frame, midnight enamel and a four-point Awakener star.
  vec2 q=backUV.xy;
  vec2 uv=abs(q);
  float limit=max(max(uv.x,uv.y),dot(uv,vec2(.4,.6))+.052);
  if(limit<1. && backUV.z>.35){
    float foil=.67+.24*cos(q.y*4.-q.x*3.);
    vec3 gold=vec3(1.,.61,.14)*foil;
    vec3 enamel=mix(vec3(.006,.011,.019),vec3(.105,.032,.009),1.-smoothstep(.0,.83,length(q)));
    float frame=max(smoothstep(.916,.956,limit),1.-smoothstep(.006,.025,abs(limit-.836)));
    vec2 aspect=uv*vec2(1.,1.5);
    float ring=1.-smoothstep(.013,.035,abs(length(aspect)-.531));
    float star=1.-smoothstep(.71,.81,sqrt(uv.x)+sqrt(uv.y));
    float gem=1.-smoothstep(.061,.094,dot(vec2(uv.x,abs(uv.y-.677)),vec2(1.,1.48)));
    vec3 ink=mix(enamel,gold,max(max(star,gem),max(frame,ring)));
    diffuseColor.rgb=mix(ink,diffuseColor.rgb,smoothstep(.96,1.,limit));
  }
`;

// A burnished star on a hero's cape. fit=[z,y,halfWidth,halfHeight,x] in
// world units on the back of the cape; only cloth behind x takes it. Tripo capes
// are two-layered and some have the outer layer's normals turned inwards, so the
// side is read from the position, not the normal. Only cape meshes receive it, so hair
// and companions are never painted. It runs after the steel tint, so the gold
// stays gold on a steel cape.
// gate is a GLSL vertex expression that is 1. on cape cloth and 0. elsewhere.
export function heroCrest(material,fit,gate='1.'){
  const before=material.onBeforeCompile,key=material.customProgramCacheKey?.()??'';
  material.customProgramCacheKey=()=>key+'|crest';
  // Cloth below this height at rest is left out, e.g. under a Leaf Cloak on a hooded cape.
  material.userData.crestCut={value:-1e3};
  material.onBeforeCompile=(shader,renderer)=>{
    before?.call(material,shader,renderer);
    shader.uniforms.crestFit={value:fit.slice(0,4)};shader.uniforms.crestBack={value:fit[4]};
    shader.uniforms.crestCut=material.userData.crestCut;
    shader.vertexShader='varying vec3 backUV; varying float restHeight; uniform vec4 crestFit; uniform float crestBack; attribute vec3 crestRest;\n'+shader.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      // crestRest is the cape at rest in world space, so the card stays printed on the cloth while it moves.
      backUV.xy=vec2((crestRest.z-crestFit.x)/crestFit.z,(crestRest.y-crestFit.y)/crestFit.w);
      backUV.z=crestRest.x<crestBack?${gate}:0.;
      restHeight=mix(1e3,crestRest.y,${gate});
    `);
    shader.fragmentShader='varying vec3 backUV; varying float restHeight; uniform float crestCut;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n  if(restHeight<crestCut)discard;').replace('#include <color_fragment>','#include <color_fragment>\n'+finish);
  };
}
