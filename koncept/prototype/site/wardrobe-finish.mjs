// Material pass on the existing Tripo exports. Coordinates are measured in
// the orthographic rear view (500 x 650). They stay attached during rotation.
// No overlay plane, texture download, extra render pass or change to the mesh.
const backs={
  'riverfinder-dragonscale':[115.6,288,30,45,-.211],
  'riverfinder-grove':[115.1,287.3,30,45,-.224],
  'moonsong-veil':[382.7,298.2,28,47,.355]
};
const finish=`
  // Burnished frame, midnight enamel and a four-point Awakener star.
  vec2 q=backUV.xy;
  vec2 uv=abs(q);
  float limit=max(max(uv.x,uv.y),dot(uv,vec2(.4,.6))+.052);
  if(limit<1. && backUV.z>.35 && diffuseColor.r<diffuseColor.g*1.94){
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
export function finishPortrait(root,key,span){
  const fit=backs[key];
  if(!fit)return;
  const [x,y,w,h,angle]=fit,cos=Math.cos(angle),sin=Math.sin(angle);
  const materials=new Set();
  root.traverse(node=>{if(node.isMesh)materials.add(node.material)});
  for(const material of materials){
    // Temper the broad plastic highlight on Star Cloak. The Dragon armour
    // keeps its fine normal map and its metallic edges.
    if(key==='moonsong-veil'){
      material.roughness=1;
      material.metalness*=.32;
    }
    material.customProgramCacheKey=()=>key;
    material.onBeforeCompile=shader=>{
      shader.uniforms.cardFit={value:[x,y,w,h]};
      shader.uniforms.cardAxis={value:[cos,sin,650/(1.09*span)]};
      shader.vertexShader='varying vec3 backUV; uniform vec4 cardFit; uniform vec3 cardAxis;\n'+shader.vertexShader.replace('#include <project_vertex>',`
        #include <project_vertex>
        vec3 bodyPosition=(modelMatrix*vec4(transformed,1.)).xyz;
        vec2 plane=vec2(250.,325.)+vec2(bodyPosition.z,-bodyPosition.y)*cardAxis.z-cardFit.xy;
        backUV.xy=mat2(cardAxis.x,-cardAxis.y,cardAxis.y,cardAxis.x)*plane/cardFit.zw;
        backUV.z=-(mat3(modelMatrix)*objectNormal).x;
      `);
      shader.fragmentShader='varying vec3 backUV;\n'+shader.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n'+finish);
      if(key==='moonsong-veil'){
        // Fine gold embroidery follows the rear of the hood and mantle.
        shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
          if(backUV.z>.24 && diffuseColor.b>diffuseColor.g*1.4 && limit>1.3){
            vec2 v=q*vec2(28.,47.);
            vec2 pos=vec2(.938*v.x-.348*v.y,.348*v.x+.938*v.y)+vec2(133.,-22.);
            float drop=pos.y;
            float thread=abs(abs(pos.x)-(.58*drop+8.));
            float arc=abs(drop-54.+.004*pos.x*pos.x);
            vec2 tile=mod(pos+vec2(26.,31.),vec2(52.,62.))-vec2(26.,31.);
            float star=sqrt(abs(tile.x)/4.)+sqrt(abs(tile.y)/7.);
            float silk=(1.-smoothstep(.42,1.52,min(thread,arc)))*.77;
            float motif=(1.-smoothstep(.76,1.16,star))*.75;
            float stitch=max(silk,motif)*smoothstep(27.,41.,drop);
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.61,.22),stitch);
          }

          #include <roughnessmap_fragment>
          if(diffuseColor.b>diffuseColor.g*1.4)roughnessFactor=max(.74,roughnessFactor);
        `);
      }
    };
  }
}

// The same burnished star on a hero's cape. fit=[z,y,halfWidth,halfHeight] in
// world units on the back of the cape. Only cape meshes receive it, so hair
// and companions are never painted. It runs after the steel tint, so the gold
// stays gold on a steel cape.
const crest=finish.replace('backUV.z>.35 && diffuseColor.r<diffuseColor.g*1.94','backUV.z>.35');
export function heroCrest(material,fit){
  const before=material.onBeforeCompile,key=material.customProgramCacheKey?.()??'';
  material.customProgramCacheKey=()=>key+'|crest';
  material.onBeforeCompile=(shader,renderer)=>{
    before?.call(material,shader,renderer);
    shader.uniforms.crestFit={value:fit};
    shader.vertexShader='varying vec3 backUV; uniform vec4 crestFit;\n'+shader.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      vec3 crestPosition=(modelMatrix*vec4(transformed,1.)).xyz;
      backUV.xy=vec2((crestPosition.z-crestFit.x)/crestFit.z,(crestPosition.y-crestFit.y)/crestFit.w);
      backUV.z=-normalize(mat3(modelMatrix)*objectNormal).x;
    `);
    shader.fragmentShader='varying vec3 backUV;\n'+shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+crest);
  };
}
