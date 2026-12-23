import * as T from '../showcase/vendor/three/build/three.module.min.js';

// What a match leaves on the stone. Heavy blows mark the bridge for the rest of the match: cracks, soot, frost, roots,
// scorched light and stains of shadow, by who struck. All of them are one mesh and one picture, laid on the deck itself,
// so a whole match of marks costs a single draw call. Nothing here touches a rule.
export const scarKinds = ['soot','frost','roots','stain','cracks','sear'];
export const scarOf = { ember:'soot', tide:'frost', grove:'roots', veil:'stain', bastion:'cracks', lumen:'sear' };
export const mostScars = 24, mostOnBridge = 8;
const grid = 7, cell = 256;

function random(seed) { let n = Math.floor(seed*1e6)+7; return () => { n = (n*1103515245+12345)%2147483648; return n/2147483648; }; }
// Jagged or curling lines that split as they run out, thinner for each split.
function branches(roll,{ arms, reach, bend, split, wide }) {
  const lines = [], grow = (x,y,angle,length,width,depth) => {
    const points = [[x,y,width]]; let left = length;
    while (left > 0) {
      const step = 6+roll()*9; angle += (roll()-.5)*bend; x += Math.cos(angle)*step; y += Math.sin(angle)*step; left -= step;
      points.push([x,y,Math.max(.5,width*left/length)]);
      if (depth < 3 && roll() < split) grow(x,y,angle+(roll() < .5 ? -1 : 1)*(.45+roll()*.6),left*(.45+roll()*.35),width*.6*left/length+.4,depth+1);
    }
    lines.push(points);
  };
  for (let i = 0; i < arms; i++) grow(128,128,i/arms*Math.PI*2+roll()*.7,reach*(.65+roll()*.45),wide*(.7+roll()*.5),0);
  return lines;
}
function trace(pen,lines,color,extra = 0,dx = 0,dy = 0) {
  pen.strokeStyle = color; pen.lineCap = pen.lineJoin = 'round';
  for (const points of lines) for (let i = 1; i < points.length; i++) {
    pen.lineWidth = points[i][2]+extra; pen.beginPath(); pen.moveTo(points[i-1][0]+dx,points[i-1][1]+dy); pen.lineTo(points[i][0]+dx,points[i][1]+dy); pen.stroke();
  }
}
function cloud(pen,roll,{ color, count, reach, size, strength }) {
  for (let i = 0; i < count; i++) {
    const a = roll()*6.283, r = reach*roll()**.75, s = size*(.4+roll()), x = 128+Math.cos(a)*r, y = 128+Math.sin(a)*r;
    const g = pen.createRadialGradient(x,y,0,x,y,s); g.addColorStop(0,`rgba(${color},${strength*(.5+roll()*.5)})`); g.addColorStop(1,`rgba(${color},0)`);
    pen.fillStyle = g; pen.fillRect(x-s,y-s,s*2,s*2);
  }
}
const drawn = {
  soot(pen,glow,roll) {
    cloud(pen,roll,{ color:'16,10,8', count:80, reach:72, size:34, strength:.34 });
    cloud(pen,roll,{ color:'92,82,76', count:46, reach:102, size:13, strength:.34 });
    const veins = branches(roll,{ arms:6, reach:74, bend:1.1, split:.16, wide:3.2 });
    trace(pen,veins,'rgba(20,8,5,.9)',2.2); trace(pen,veins,'rgba(190,74,24,.85)',-.6); trace(glow,veins,'rgba(255,96,24,.8)',-.4);
  },
  frost(pen,glow,roll) {
    cloud(pen,roll,{ color:'176,218,240', count:54, reach:70, size:26, strength:.10 });
    const needles = branches(roll,{ arms:11, reach:96, bend:.16, split:.34, wide:2.8 });
    trace(pen,needles,'rgba(74,140,182,.55)',1.8,1.2,1.6); trace(pen,needles,'rgba(240,251,255,.95)',-.2); trace(glow,needles,'rgba(130,208,255,.26)',.6);
    for (let i = 0; i < 26; i++) { const a = roll()*6.283, r = 24+roll()*82; pen.fillStyle = 'rgba(250,254,255,.9)'; pen.fillRect(128+Math.cos(a)*r,128+Math.sin(a)*r,2.4,2.4); }
  },
  roots(pen,glow,roll) {
    cloud(pen,roll,{ color:'44,58,24', count:52, reach:66, size:26, strength:.26 });
    const roots = branches(roll,{ arms:6, reach:104, bend:.75, split:.17, wide:9 });
    trace(pen,roots,'rgba(18,12,7,.75)',3.4,1.6,2.4); trace(pen,roots,'rgb(98,68,40)'); trace(pen,roots,'rgba(166,124,76,.75)',-3,-1,-1.2);
    for (const points of roots) for (let i = 2; i < points.length; i += 2) if (roll() < .62) {
      const [x,y] = points[i], a = roll()*6.283; pen.save(); pen.translate(x,y); pen.rotate(a);
      pen.fillStyle = roll() < .5 ? '#7fa53f' : '#567f2f'; pen.beginPath(); pen.ellipse(7,0,7,3.4,0,0,6.283); pen.fill(); pen.strokeStyle = 'rgba(26,44,14,.7)'; pen.lineWidth = 1; pen.stroke(); pen.restore();
    }
  },
  stain(pen,glow,roll) {
    cloud(pen,roll,{ color:'20,8,40', count:92, reach:70, size:32, strength:.32 });
    const wisps = branches(roll,{ arms:9, reach:92, bend:1.35, split:.07, wide:7 });
    trace(pen,wisps,'rgba(22,8,44,.72)'); trace(pen,wisps,'rgba(134,88,196,.42)',-4); trace(glow,wisps,'rgba(126,66,214,.28)',-3.4);
  },
  cracks(pen,glow,roll) {
    cloud(pen,roll,{ color:'196,200,206', count:44, reach:62, size:17, strength:.22 });
    const cracks = branches(roll,{ arms:7, reach:108, bend:1.0, split:.24, wide:5.4 });
    trace(pen,cracks,'rgba(222,226,232,.5)',1.6,1.5,1.9); trace(pen,cracks,'rgba(9,10,14,.95)');
    for (let i = 0; i < 24; i++) { const a = roll()*6.283, r = roll()*88, s = 2+roll()*5; pen.save(); pen.translate(128+Math.cos(a)*r,128+Math.sin(a)*r); pen.rotate(roll()*3); pen.fillStyle = 'rgba(10,11,15,.6)'; pen.fillRect(1.2,1.6,s,s*.8); pen.fillStyle = `rgb(${128+roll()*56},${130+roll()*56},${138+roll()*54})`; pen.fillRect(0,0,s,s*.8); pen.restore(); }
  },
  sear(pen,glow,roll) {
    cloud(pen,roll,{ color:'255,236,182', count:52, reach:54, size:25, strength:.24 });
    for (const surface of [pen,glow]) for (let i = 0; i < 18; i++) {
      const a = i/18*6.283+roll()*.14, r = 48+roll()*60; surface.save(); surface.translate(128,128); surface.rotate(a);
      const g = surface.createLinearGradient(18,0,r,0); g.addColorStop(0,surface === pen ? 'rgba(255,244,206,.85)' : 'rgba(255,206,110,.42)'); g.addColorStop(1,'rgba(214,150,60,0)');
      surface.fillStyle = g; surface.beginPath(); surface.moveTo(18,-3.4); surface.lineTo(r,0); surface.lineTo(18,3.4); surface.fill(); surface.restore();
    }
    pen.strokeStyle = 'rgba(112,74,30,.7)'; pen.lineWidth = 5; pen.beginPath(); pen.arc(128,128,24,0,6.283); pen.stroke();
    pen.strokeStyle = 'rgba(255,238,186,.9)'; pen.lineWidth = 2; pen.beginPath(); pen.arc(128,128,24,0,6.283); pen.stroke();
  },
};
function pictures() {
  const sheets = [0,1].map(() => { const canvas = document.createElement('canvas'); canvas.width = cell*3; canvas.height = cell*2; return canvas; });
  const pens = sheets.map(canvas => canvas.getContext('2d'));
  pens[1].fillStyle = '#000'; pens[1].fillRect(0,0,cell*3,cell*2);
  scarKinds.forEach((kind,index) => {
    for (const pen of pens) { pen.save(); pen.beginPath(); pen.rect(index%3*cell,Math.floor(index/3)*cell,cell,cell); pen.clip(); pen.translate(index%3*cell,Math.floor(index/3)*cell); }
    drawn[kind](...pens,random(.137*(index+1)));
    // Every mark dies out before the edge of its own picture.
    const [pen,glow] = pens, edge = pen.createRadialGradient(128,128,78,128,128,125);
    edge.addColorStop(0,'rgba(0,0,0,0)'); edge.addColorStop(1,'rgba(0,0,0,1)');
    pen.globalCompositeOperation = 'destination-out'; pen.fillStyle = edge; pen.fillRect(0,0,cell,cell);
    glow.fillStyle = edge; glow.fillRect(0,0,cell,cell);
    for (const each of pens) each.restore();
  });
  return sheets.map(canvas => { const texture = new T.CanvasTexture(canvas); texture.colorSpace = T.SRGBColorSpace; texture.anisotropy = 6; return texture; });
}

export function createScars(scene,heightAt) {
  let marks = [], mesh = null, dirty = false;
  function build() {
    const [map,emissiveMap] = pictures(), many = mostScars*grid*grid, geometry = new T.BufferGeometry();
    geometry.setAttribute('position',new T.BufferAttribute(new Float32Array(many*3),3));
    geometry.setAttribute('normal',new T.BufferAttribute(new Float32Array(many*3).map((_,i) => i%3 === 1 ? 1 : 0),3));
    geometry.setAttribute('uv',new T.BufferAttribute(new Float32Array(many*2),2));
    geometry.setAttribute('color',new T.BufferAttribute(new Float32Array(many*4).fill(1),4));
    const index = [];
    for (let m = 0; m < mostScars; m++) for (let j = 0; j < grid-1; j++) for (let i = 0; i < grid-1; i++) {
      const at = m*grid*grid+j*grid+i; index.push(at,at+grid,at+1,at+1,at+grid,at+grid+1);
    }
    geometry.setIndex(index);
    mesh = new T.Mesh(geometry,new T.MeshStandardMaterial({ map, emissiveMap, emissive:0xffffff, emissiveIntensity:.55, vertexColors:true, transparent:true, depthWrite:false, roughness:.78, metalness:0, polygonOffset:true, polygonOffsetFactor:-2, polygonOffsetUnits:-2 }));
    mesh.name = 'bridge-scars'; mesh.receiveShadow = true; mesh.frustumCulled = false; mesh.renderOrder = 1;
    scene.add(mesh);
  }
  function write() {
    dirty = false;
    if (!marks.length) { if (mesh) mesh.visible = false; return; }
    if (!mesh) build();
    mesh.visible = true;
    const { position, uv, color } = mesh.geometry.attributes;
    marks.forEach((mark,m) => {
      const kind = scarKinds.indexOf(mark.kind), cos = Math.cos(mark.turn), sin = Math.sin(mark.turn), wide = mark.size*(.72+.28*mark.seen);
      for (let j = 0; j < grid; j++) for (let i = 0; i < grid; i++) {
        const at = m*grid*grid+j*grid+i, u = i/(grid-1), w = j/(grid-1), a = (u-.5)*wide, b = (w-.5)*wide, x = mark.x+a*cos-b*sin, z = mark.z+a*sin+b*cos;
        position.setXYZ(at,x,heightAt(x,z)+.026+m*.0004,z);
        uv.setXY(at,(kind%3+.004+u*.992)/3,1-(Math.floor(kind/3)+.004+w*.992)/2);
        color.setW(at,mark.seen*.94);
      }
    });
    mesh.geometry.setDrawRange(0,marks.length*(grid-1)**2*6);
    position.needsUpdate = uv.needsUpdate = color.needsUpdate = true;
  }
  return {
    add({ kind, lane, x, z, size = 1.2, turn = 0, still = false }) {
      if (!scarKinds.includes(kind)) return;
      const here = marks.filter(mark => mark.lane === lane);
      if (here.length >= mostOnBridge) marks.splice(marks.indexOf(here[0]),1);
      if (marks.length >= mostScars) marks.shift();
      marks.push({ kind, lane, x, z, size, turn, seen:still ? 1 : 0 }); dirty = true;
    },
    // A fresh mark opens over a moment. After that nothing is written again until the next one.
    update(seconds) { for (const mark of marks) if (mark.seen < 1) { mark.seen = Math.min(1,mark.seen+seconds/.32); dirty = true; } if (dirty) write(); },
    lay() { dirty = true; },
    keep: () => marks.map(mark => ({ ...mark })),
    restore(saved = []) { marks = saved.map(mark => ({ ...mark })); dirty = true; },
    clear() { if (marks.length) { marks = []; dirty = true; } },
    warm() { if (!mesh) build(); },
    get count() { return marks.length; },
  };
}
