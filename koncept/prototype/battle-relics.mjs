// The small solid things legends fight with: an acorn, a key, a kettle, a crescent moon. Built from a few plain
// shapes the first time a legend needs one, coloured by vertex, and shared by everybody who uses the same thing.
import * as T from '../showcase/vendor/three/build/three.module.min.js';

const brass = 0xe2a63a, iron = 0x7b8794, dark = 0x343b45, stone = 0x9aa1a8, slate = 0x5f6c7a, wood = 0x94602f, bark = 0x5d3b20, cream = 0xf4e3c0, ivory = 0xf6ead0,
  leaf = 0x7cbb3c, moss = 0x4f8a34, rose = 0xf28cb4, ember = 0xff6a1f, gold = 0xffd257, sea = 0x4fd0ee, foam = 0xdcf8ff, coral = 0xff8d78, night = 0x3b2a68, violet = 0xa77bf2, moonlight = 0xe9e2ff, red = 0xc23a2c;

const ball = (r = .5,detail = 1) => new T.IcosahedronGeometry(r,detail), box = (x,y,z) => new T.BoxGeometry(x,y,z);
const rod = (top,foot,high,sides = 10) => new T.CylinderGeometry(top,foot,high,sides), cone = (r,high,sides = 8) => new T.ConeGeometry(r,high,sides);
const hoop = (r,thick,part = Math.PI*2) => new T.TorusGeometry(r,thick,6,22,part), turned = points => new T.LatheGeometry(points.map(([x,y]) => new T.Vector2(x,y)),12);
// A flat outline given a little thickness. `round` draws it as a smooth curve through the points.
function cut(points, thick = .09, round = false) {
  const shape = new T.Shape(), spots = points.map(([x,y]) => new T.Vector2(x,y));
  if (round) shape.setFromPoints(new T.SplineCurve([...spots,spots[0]]).getPoints(points.length*5)); else shape.setFromPoints(spots);
  const body = new T.ExtrudeGeometry(shape,{ depth:thick, bevelEnabled:true, bevelThickness:thick*.3, bevelSize:thick*.28, bevelSegments:1, curveSegments:4 });
  return body.translate(0,0,-thick/2);
}
const bent = (points,r,sides = 6) => new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p => new T.Vector3(...p))),18,r,sides,false);
const star = (tips,far,near) => Array.from({ length:tips*2 },(_,i) => { const a = i/tips*Math.PI+Math.PI/2, r = i%2 ? near : far; return [Math.cos(a)*r,Math.sin(a)*r]; });
const spiral = (turns,r,thick) => bent(Array.from({ length:16 },(_,i) => { const u = i/15, a = u*turns*6.283; return [Math.cos(a)*r*(1-u*.85),Math.sin(a)*r*(1-u*.85),u*.08]; }),thick);
const half = Math.PI/2;

// Parts: [shape, colour, place, turn, stretch]. `glow` marks things that shine by themselves.
const recipes = {
  coal: () => [[ball(.5,0),0x2b1d1c],[ball(.42,0),ember,[.07,.05,.05],[.5,.4,.2]]],
  flame: () => [[turned([[0,-.5],[.3,-.3],[.34,-.05],[.2,.25],[.05,.55],[0,.7]]),ember],[turned([[0,-.4],[.2,-.25],[.2,0],[0,.38]]),gold,[.05,-.02,.12]]],
  spark: () => [[new T.OctahedronGeometry(.5),gold,[0,0,0],[0,0,0],[.35,1,.35]],[new T.OctahedronGeometry(.5),0xfff4cc,[0,0,0],[0,0,half],[.3,.62,.3]]],
  acorn: () => [[turned([[0,-.55],[.12,-.46],[.32,-.1],[.34,.12],[0,.14]]),0xb87a34],[turned([[.42,.08],[.4,.26],[.22,.42],[0,.46]]),bark],[rod(.04,.05,.18,6),bark,[0,.52,0]]],
  feather: () => [[cut([[0,-.7],[.16,-.3],[.2,.2],[.03,.72],[-.13,.25],[-.14,-.25]],.04,true),cream],[rod(.014,.024,1.5,5),wood,[0,-.08,.04]]],
  plume: () => [[cut([[0,-.7],[.18,-.2],[.12,.35],[0,.75],[-.18,.2],[-.13,-.3]],.04,true),night],[cut([[0,.2],[.1,.32],[0,.72],[-.12,.34]],.06,true),moonlight],[rod(.014,.024,1.5,5),violet,[0,-.08,.05]]],
  leaf: () => [[cut([[0,-.6],[.3,-.2],[.27,.2],[0,.66],[-.27,.2],[-.3,-.2]],.045,true),leaf],[rod(.018,.03,1.35,5),moss,[0,-.08,.04]]],
  horn: () => [[bent([[-.42,-.3,0],[-.1,-.36,0],[.25,-.12,0],[.32,.28,0],[.05,.5,0]],.12,7),0xe4c79c],[cone(.11,.3,7),ember,[-.06,.54,0],[0,0,1.2]]],
  tusk: () => [[bent([[-.45,-.32,0],[-.05,-.34,0],[.28,-.05,0],[.36,.36,0]],.1,7),ivory],[cone(.1,.36,7),ivory,[.36,.5,0],[0,0,-.06]]],
  rivet: () => [[new T.SphereGeometry(.36,10,5,0,6.283,0,half),iron,[0,.08,0]],[rod(.16,.16,.52,8),dark,[0,-.18,0]]],
  plate: () => [[box(.95,.95,.12),iron],...[[-.36,-.36],[.36,-.36],[-.36,.36],[.36,.36]].map(([x,y]) => [ball(.075,1),brass,[x,y,.08]])],
  shard: () => [[new T.OctahedronGeometry(.5),0x2a2433,[0,0,0],[.2,.3,.1],[.42,1.15,.3]],[new T.OctahedronGeometry(.3),violet,[.14,-.1,.08],[.1,.6,.3],[.3,.9,.25]]],
  crystal: () => [[new T.CylinderGeometry(.2,.24,.75,6),0xbfe9ff],[cone(.2,.34,6),0xffffff,[0,.54,0]],[cone(.24,.3,6),0x7ec8ee,[0,-.52,0],[Math.PI,0,0]]],
  cobble: () => [[ball(.46,1),stone,[0,0,0],[0,.4,0],[1.1,.78,.95]],[ball(.2,0),slate,[.3,.2,.12]]],
  slab: () => [[box(1,.68,.18),slate],[box(.62,.035,.03),cream,[0,.1,.1]],[box(.4,.035,.03),cream,[-.1,-.06,.1]]],
  brick: () => [[box(1,.42,.48),0xb0583a],[box(1.02,.07,.5),cream,[0,.22,0]]],
  drop: () => [[turned([[0,-.46],[.26,-.38],[.36,-.12],[.22,.2],[.05,.52],[0,.62]]),sea],[ball(.08,1),0xffffff,[-.14,-.06,.26]]],
  ink: () => [[turned([[0,-.46],[.26,-.38],[.36,-.12],[.22,.2],[.05,.52],[0,.62]]),0x1b1233],[ball(.09,1),violet,[-.14,-.06,.26]]],
  bubble: () => [[new T.SphereGeometry(.46,14,10),0x9fe8ff],[ball(.1,1),0xffffff,[-.18,.2,.34]],[ball(.05,1),0xffffff,[-.05,.32,.33]]],
  pearl: () => [[new T.SphereGeometry(.42,14,10),0xf4eefc],[ball(.1,1),0xffffff,[-.15,.18,.33]]],
  shell: () => [[spiral(2.3,.4,.15),0xf3c9a4],[cone(.16,.42,8),coral,[.46,-.06,0],[0,0,-half]]],
  starfish: () => [[cut(star(5,.62,.27),.14,true),0x3cc9c4],...[0,1,2,3,4].map(i => [ball(.05,0),foam,[Math.cos(i*1.257+half)*.3,Math.sin(i*1.257+half)*.3,.11]])],
  coral: () => [[bent([[0,-.5,0],[.02,-.1,0],[-.06,.5,0]],.1),coral],[bent([[0,-.12,0],[.24,.06,0],[.34,.42,0]],.075),coral],[bent([[-.02,-.2,0],[-.26,-.02,.04],[-.32,.24,.06]],.07),0xffb39e]],
  fin: () => [[cut([[-.5,-.4],[.42,-.4],[.2,0],[.34,.62],[-.1,.32]],.08,true),0x3a95d8],[cut([[-.5,-.4],[.42,-.4],[.3,-.24],[-.36,-.24]],.12),foam]],
  bell: () => [[turned([[.5,-.42],[.4,-.32],[.32,.1],[.2,.36],[0,.42]]),0xc98f3a],[ball(.12,1),dark,[0,-.44,0]],[hoop(.1,.035),brass,[0,.5,0]]],
  shield: () => [[cut([[0,-.64],[.42,-.24],[.46,.42],[0,.56],[-.46,.42],[-.42,-.24]],.12),iron],[cut([[0,-.42],[.26,-.14],[.28,.26],[0,.36],[-.28,.26],[-.26,-.14]],.17),brass]],
  star: () => [[cut(star(5,.62,.27),.14),gold]],
  glint: () => [[cut(star(4,.66,.14),.08),0xfff3c4]],
  rope: () => [[new T.TorusKnotGeometry(.3,.085,40,6,2,3),0xc7a26a]],
  anchor: () => [[rod(.05,.05,.95,6),iron,[0,.02,0]],[hoop(.36,.06,Math.PI),iron,[0,-.1,0],[0,0,Math.PI]],[hoop(.11,.04),iron,[0,.58,0]],[box(.44,.07,.07),iron,[0,.3,0]]],
  petal: () => [[cut([[0,-.5],[.3,-.05],[.22,.42],[0,.34],[-.22,.42],[-.3,-.05]],.05,true),rose],[cut([[0,-.48],[.1,-.1],[0,.12],[-.1,-.1]],.08,true),0xffe2ee]],
  flower: () => [...[0,1,2,3,4].map(i => [cut([[0,0],[.16,.24],[0,.56],[-.16,.24]],.05,true),rose,[0,0,0],[.25,0,i*1.257]]),[ball(.15,1),gold,[0,0,.06]]],
  bud: () => [[turned([[0,-.4],[.24,-.24],[.28,.04],[.12,.38],[0,.5]]),rose],[cone(.3,.4,5),moss,[0,-.28,0],[Math.PI,0,0]]],
  thorn: () => [[cone(.17,1.1,6),0x7a3b46],[cone(.09,.42,6),rose,[0,.42,0]]],
  mushroom: () => [[rod(.13,.18,.5,8),cream,[0,-.22,0]],[new T.SphereGeometry(.44,12,6,0,6.283,0,half),red,[0,.02,0]],...[[.2,.28,.24],[-.24,.24,.18],[0,.42,-.05]].map(p => [ball(.07,1),cream,p])],
  lantern: () => [[rod(.26,.26,.5,6),gold],[rod(.1,.34,.18,6),dark,[0,.34,0]],[rod(.34,.3,.1,6),dark,[0,-.3,0]],[hoop(.14,.03),brass,[0,.5,0]]],
  curl: () => [[spiral(1.5,.44,.1),0xcda572],[spiral(1.3,.36,.06),cream,[.02,.02,.05]]],
  seed: () => [[turned([[0,-.6],[.11,-.5],[.13,-.2],[.03,0],[.02,.24],[0,.26]]),wood],...[0,1,2,3,4,5].map(i => [rod(.01,.01,.5,4),0xffffff,[Math.sin(i*1.05)*.18,.42,Math.cos(i*1.05)*.18],[Math.cos(i*1.05)*.7,0,-Math.sin(i*1.05)*.7]])],
  root: () => [[bent([[-.1,-.6,0],[.14,-.2,0],[-.1,.2,0],[.12,.66,0]],.1),bark],[bent([[.08,-.1,0],[.34,.04,0],[.4,.3,0]],.055),wood],[bent([[-.04,.1,0],[-.3,.2,.04],[-.34,.44,.06]],.05),moss]],
  moon: () => [[cut([[.2,.6],[-.2,.5],[-.46,.14],[-.44,-.26],[-.16,-.55],[.22,-.6],[-.02,-.36],[-.14,0],[-.04,.36]],.13,true),moonlight]],
  paw: () => [[ball(.3,1),night,[0,-.12,0],[0,0,0],[1.1,.85,.5]],...[[-.3,.16],[-.1,.32],[.12,.32],[.32,.16]].map(([x,y]) => [ball(.115,1),violet,[x,y,.03]])],
  silk: () => { const wave = new T.PlaneGeometry(1.5,.34,16,1), at = wave.attributes.position; for (let i = 0; i < at.count; i++) { const x = at.getX(i); at.setXYZ(i,x*.86,at.getY(i)*(1-.35*Math.abs(x))+Math.sin(x*5.2)*.17,Math.cos(x*4.4)*.16); } wave.computeVertexNormals(); return [[wave,0xcdb2ff],[box(.1,.3,.05),0xffd7f4,[0,0,.17]]]; },
  parasol: () => [[cone(.58,.36,8),0x7a4bc4,[0,.3,0]],[cone(.4,.26,8),0xe4c8ff,[0,.42,0]],[rod(.028,.028,1,6),brass,[0,-.1,0]],[hoop(.1,.03,Math.PI),brass,[.1,-.6,0],[0,0,Math.PI]]],
  mask: () => [[cut([[0,-.62],[.34,-.2],[.4,.3],[0,.52],[-.4,.3],[-.34,-.2]],.12,true),moonlight],[ball(.1,1),0x1b1233,[-.16,.1,.1],[0,0,0],[1.2,.6,.5]],[ball(.1,1),0x1b1233,[.16,.1,.1],[0,0,0],[1.2,.6,.5]]],
  sun: () => [[rod(.32,.32,.1,20),gold,[0,0,0],[half,0,0]],...Array.from({ length:8 },(_,i) => [cone(.09,.26,4),0xffb52e,[Math.cos(i*.785)*.47,Math.sin(i*.785)*.47,0],[0,0,i*.785-half]])],
  darksun: () => [[rod(.34,.34,.12,20),0x0d0818,[0,0,0],[half,0,0]],[hoop(.42,.06),0xffb060]],
  wrench: () => [[box(.16,.95,.1),iron,[0,-.1,0]],[hoop(.2,.08,4.5),iron,[0,.48,0],[0,0,2.3]],[hoop(.11,.06),brass,[0,-.6,0]]],
  key: () => [[hoop(.22,.07),brass,[0,.42,0]],[rod(.055,.055,.8,8),brass,[0,-.18,0]],[box(.26,.09,.07),brass,[.13,-.5,0]],[box(.18,.09,.07),brass,[.1,-.32,0]]],
  gear: () => [[hoop(.32,.11),brass],...Array.from({ length:8 },(_,i) => [box(.15,.17,.17),brass,[Math.cos(i*.785)*.47,Math.sin(i*.785)*.47,0],[0,0,i*.785]]),[ball(.1,1),iron]],
  gate: () => [...[-.36,-.12,.12,.36].map(x => [box(.07,1.1,.07),dark,[x,0,0]]),...[-.3,.08,.42].map(y => [box(.92,.07,.09),iron,[0,y,0]]),...[-.36,-.12,.12,.36].map(x => [cone(.07,.2,4),iron,[x,-.64,0],[Math.PI,0,0]])],
  anvil: () => [[box(.9,.24,.36),iron,[0,.24,0]],[cone(.17,.42,8),iron,[.6,.24,0],[0,0,-half]],[box(.36,.3,.26),dark,[0,-.02,0]],[box(.66,.16,.4),dark,[0,-.24,0]]],
  hammer: () => [[box(.78,.36,.36),iron,[0,.34,0]],[rod(.055,.065,.95,7),wood,[0,-.24,0]],[box(.1,.4,.4),brass,[-.34,.34,0]]],
  tower: () => [[rod(.26,.34,.9,8),stone,[0,-.1,0]],[rod(.4,.3,.2,8),slate,[0,.4,0]],...[0,1,2,3].map(i => [box(.14,.18,.14),slate,[Math.cos(i*half)*.3,.58,Math.sin(i*half)*.3]])],
  arch: () => [[hoop(.42,.13,Math.PI),stone,[0,.02,0]],[box(.24,.56,.26),stone,[-.42,-.24,0]],[box(.24,.56,.26),stone,[.42,-.24,0]],[box(.18,.24,.3),gold,[0,.46,0]]],
  buttress: () => [[cut([[-.5,-.55],[.5,-.55],[.5,-.3],[.05,.1],[-.12,.6],[-.5,.6]],.28),stone],[box(.34,.12,.36),slate,[-.32,.62,0]]],
  banner: () => [[rod(.035,.035,1.3,6),wood,[-.3,0,0]],[cut([[-.28,.55],[.46,.48],[.28,.24],[.46,0],[-.28,-.06]],.05),0x2a5fb0],[ball(.07,1),brass,[-.3,.68,0]]],
  candle: () => [[rod(.17,.2,.6,10),cream,[0,-.2,0]],[turned([[0,.12],[.12,.24],[.1,.42],[0,.68]]),gold],[rod(.34,.3,.07,12),brass,[0,-.52,0]]],
  prism: () => [[new T.CylinderGeometry(.34,.34,.9,3),0xeafcff,[0,0,0],[0,0,.35]],[new T.CylinderGeometry(.1,.1,.95,3),0xff8ad0,[.12,.02,.1],[0,0,.35]],[new T.CylinderGeometry(.1,.1,.95,3),0x7fe0ff,[-.12,-.03,.1],[0,0,.35]]],
  halo: () => [[hoop(.44,.07),0xffe9a4],[hoop(.44,.03),0xffffff,[0,0,.05]]],
  bolt: () => [[cut([[.1,.7],[-.3,.02],[-.04,.02],[-.16,-.7],[.32,.14],[.06,.14]],.1),0xffe95c]],
  drum: () => [[rod(.42,.42,.5,14),red],[rod(.44,.44,.09,14),cream,[0,.27,0]],[rod(.44,.44,.09,14),cream,[0,-.27,0]],[hoop(.43,.03),brass,[0,0,0],[half,0,0]]],
  button: () => [[rod(.44,.44,.12,20),0xdfe6ee,[0,0,0],[half,0,0]],[hoop(.4,.06),0xffffff,[0,0,.04]],...[[-.12,-.12],[.12,-.12],[-.12,.12],[.12,.12]].map(([x,y]) => [ball(.06,1),night,[x,y,.06]])],
  letter: () => [[box(.95,.62,.07),cream],[cut([[-.46,.3],[.46,.3],[0,-.08]],.05),0xe5cfa4,[0,0,.04]],[ball(.1,1),0x9b3fd0,[0,-.04,.08],[0,0,0],[1,1,.5]]],
  quill: () => [[cut([[-.02,-.3],[.18,.1],[.12,.55],[.02,.78],[-.13,.4],[-.12,0]],.04,true),0xdfe4f6],[rod(.02,.03,1.3,5),night,[0,-.1,.04]],[cone(.05,.2,5),brass,[0,-.8,.04],[Math.PI,0,0]]],
  coin: () => [[rod(.42,.42,.1,20),brass,[0,0,0],[half,0,0]],[hoop(.36,.045),0xffdc86,[0,0,.05]],[new T.OctahedronGeometry(.17),0xffdc86,[0,0,.05],[0,0,0],[1,1,.35]]],
  cork: () => [[cut([[-.5,-.24],[.5,-.24],[.5,.34]],.4),0xcf9c63],[box(.2,.05,.43),wood,[.1,-.12,0]]],
  plumb: () => [[turned([[0,-.66],[.24,-.1],[.27,.12],[.1,.26],[0,.28]]),0xc88b3c],[rod(.012,.012,.6,4),cream,[0,.56,0]],[ball(.07,1),iron,[0,.3,0]]],
  scales: () => [[new T.SphereGeometry(.36,12,5,0,6.283,half,half),brass,[0,-.2,0]],...[0,1,2].map(i => [rod(.012,.012,.72,4),brass,[Math.cos(i*2.09)*.17,.13,Math.sin(i*2.09)*.17],[Math.sin(i*2.09)*.5,0,-Math.cos(i*2.09)*-.5]]),[hoop(.07,.025),brass,[0,.5,0]]],
  kettle: () => [[ball(.38,2),0xc8693d,[0,-.06,0],[0,0,0],[1,.86,1]],[bent([[.3,-.08,0],[.5,.04,0],[.58,.28,0]],.07),0xc8693d],[hoop(.3,.045,Math.PI),dark,[0,.2,0]],[ball(.07,1),brass,[0,.32,0]]],
  bellows: () => [[cut([[0,-.5],[.34,-.05],[.3,.42],[-.3,.42],[-.34,-.05]],.13,true),wood,[0,0,.16]],[cut([[0,-.5],[.34,-.05],[.3,.42],[-.3,.42],[-.34,-.05]],.13,true),wood,[0,0,-.16]],[cut([[0,-.46],[.28,-.05],[.25,.36],[-.25,.36],[-.28,-.05]],.2,true),red],[cone(.09,.34,7),brass,[0,-.66,0],[Math.PI,0,0]]],
  tongs: () => [[bent([[-.05,-.65,0],[-.2,-.1,0],[.02,.18,0],[-.16,.4,0],[-.02,.64,0]],.055),iron],[bent([[.05,-.65,.02],[.2,-.1,.02],[-.02,.18,.02],[.16,.4,.02],[.02,.64,.02]],.055),iron],[ball(.11,0),ember,[0,.6,.01]]],
  needle: () => [[cone(.05,1.35,6),0xe9eef5],[hoop(.075,.025),gold,[0,-.7,0]],[bent([[0,-.72,0],[.2,-.6,.05],[.12,-.3,.1],[.28,-.05,0]],.022,4),gold]],
  berry: () => [...[[0,-.2,0],[.17,-.02,.08],[-.17,-.02,.08],[0,.02,-.16],[0,-.02,.2],[.1,.2,-.05],[-.1,.2,.02]].map(p => [ball(.18,1),0x5a1d5c,p]),[cone(.22,.12,5),leaf,[0,.38,0]]],
  fern: () => [[spiral(1.9,.38,.075),leaf,[0,.1,0]],[bent([[.36,.08,0],[.34,-.3,0],[.2,-.7,0]],.07),moss]],
  pea: () => [[cut([[-.6,.12],[-.2,-.2],[.25,-.2],[.62,.14],[.2,.06],[-.2,.06]],.2,true),leaf],...[-.27,0,.27].map(x => [ball(.13,1),0xb6e06a,[x,.04,.05]])],
  paddle: () => [[cut([[-.15,.02],[.15,.02],[.24,.4],[0,.7],[-.24,.4]],.08,true),0xb57e47],[rod(.045,.045,.86,7),wood,[0,-.36,0]]],
  boot: () => [[rod(.25,.23,.62,12),0x8a5631,[-.12,.18,0]],[hoop(.25,.05),0xb87a46,[-.12,.49,0],[half,0,0]],[ball(.27,2),0x8a5631,[.24,-.24,0],[0,0,0],[1.25,.72,.9]],[ball(.25,2),0x7a4a29,[-.13,-.2,0],[0,0,0],[1,.95,.95]],[box(.82,.09,.44),bark,[.09,-.45,0]],[box(.24,.10,.42),bark,[-.20,-.53,0]],...[.34,.2,.06].map(y => [box(.05,.035,.3),cream,[.13,y,0],[.35,0,0]])],
  whistle: () => [[rod(.26,.26,.26,14),brass,[-.16,-.05,0],[half,0,0]],[box(.6,.17,.22),brass,[.24,.12,0]],[hoop(.09,.03),iron,[-.4,.2,0]]],
  thimble: () => [[turned([[.36,-.42],[.38,-.34],[.32,-.3],[.27,.2],[.16,.4],[0,.44]]),0xcfd8e2],...Array.from({ length:7 },(_,i) => [ball(.035,0),slate,[Math.cos(i*.9)*.29,.02+.1*(i%2),Math.sin(i*.9)*.29]])],
  lens: () => [[hoop(.38,.06),brass],[rod(.36,.36,.05,20),0xcff2ff,[0,0,0],[half,0,0]],[rod(.04,.05,.5,6),brass,[.36,-.5,0],[0,0,.62]]],
  fork: () => [[bent([[-.18,.66,0],[-.18,.1,0],[0,-.1,0],[.18,.1,0],[.18,.66,0]],.055),gold],[rod(.05,.05,.6,7),gold,[0,-.38,0]],[ball(.09,1),gold,[0,-.7,0]]],
  spool: () => [[rod(.2,.2,.56,12),0xfff0a8],[rod(.36,.36,.1,14),wood,[0,.32,0]],[rod(.36,.36,.1,14),wood,[0,-.32,0]],[hoop(.21,.04),gold,[0,.08,0],[half,0,0]],[hoop(.21,.04),gold,[0,-.1,0],[half,0,0]]],
  note: () => [[ball(.2,1),gold,[-.16,-.42,0],[0,0,.4],[1.2,.85,.6]],[rod(.035,.035,.95,6),gold,[.04,.04,0]],[bent([[.04,.5,0],[.26,.34,0],[.28,.08,0]],.05),gold]],
  curtain: () => [...[-.3,-.1,.1,.3].map((x,i) => [rod(.1,.13,1,7),i%2 ? 0x7d3fa8 : 0x5b2b86,[x,-.06,i%2*.05]]),[box(.92,.09,.14),brass,[0,.5,0]]],
  antler: () => [[bent([[0,-.6,0],[.12,-.1,0],[.02,.3,0],[.2,.68,0]],.065),0xd8b27c],[bent([[.1,-.12,0],[.36,.04,0],[.42,.34,0]],.05),0xd8b27c],[bent([[.05,.22,0],[-.2,.36,0],[-.24,.62,0]],.045),0xd8b27c]],
  timber: () => [[rod(.46,.46,.2,16),bark,[0,0,0],[half,0,0]],[rod(.4,.4,.23,16),0xe0b57a,[0,0,0],[half,0,0]],[hoop(.28,.022),wood,[0,0,.11]],[hoop(.16,.022),wood,[0,0,.11]]],
  flint: () => [[new T.TetrahedronGeometry(.55),0x23272f,[0,0,0],[.3,.2,.6],[.7,1.25,.55]],[new T.TetrahedronGeometry(.2),0xffc46a,[0,.4,.1]]],
  scale: () => [[cut([[0,-.6],[.38,-.08],[.3,.4],[0,.52],[-.3,.4],[-.38,-.08]],.1,true),0xff7f45],[cut([[0,-.4],[.2,-.02],[.16,.26],[0,.32],[-.16,.26],[-.2,-.02]],.14,true),0x5d1a10]],
  wax: () => [[cut([[0,-.5],[.42,-.14],[.3,.4],[-.3,.4],[-.42,-.14]],.1,true),0x5a6f3a],[ball(.14,1),0xffd9f0,[0,.02,.08]]],
  tooth: () => [[cone(.2,.9,5),0xf2ede0,[0,0,0],[Math.PI,0,0]],[ball(.22,0),slate,[0,.42,0]]],
  ticket: () => [[box(.95,.5,.04),0xf0d9a0],[box(.05,.5,.05),sea,[.24,0,0]],[ball(.07,1),sea,[-.18,.02,.03],[0,0,0],[1,1,.4]]],
  orb: () => [[ball(.32,2),0xd8ff9c],[hoop(.42,.03),leaf,[0,0,0],[.6,.4,0]]],
};
const shining = new Set(['flame','spark','star','glint','moon','sun','lantern','candle','halo','bolt','orb','darksun','fork','note','coal']);
// See-through things: only their rims and glints are bright.
const glassy = new Set(['bubble','crystal','prism','lens','pearl']);

const made = new Map();
function build(kind) {
  const parts = recipes[kind](), positions = [], normals = [], colours = [], tint = new T.Color(), matrix = new T.Matrix4(), turn = new T.Quaternion();
  for (const [shape,colour,place = [0,0,0],angle = [0,0,0],stretch = [1,1,1]] of parts) {
    matrix.compose(new T.Vector3(...place),turn.setFromEuler(new T.Euler(...angle)),new T.Vector3(...stretch));
    const piece = shape.index ? shape.toNonIndexed() : shape;
    piece.applyMatrix4(matrix);
    positions.push(...piece.attributes.position.array); normals.push(...piece.attributes.normal.array);
    tint.set(colour);
    for (let i = 0; i < piece.attributes.position.count; i++) colours.push(tint.r,tint.g,tint.b);
    piece.dispose(); shape.dispose();
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geometry.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
  geometry.setAttribute('color',new T.Float32BufferAttribute(colours,3));
  // Every thing is the same size in the hand, whatever it was drawn at.
  geometry.computeBoundingSphere();
  const { center, radius } = geometry.boundingSphere;
  geometry.translate(-center.x,-center.y,-center.z).scale(.5/radius,.5/radius,.5/radius);
  return geometry;
}
// Two finishes, one program: matter that takes the arena's light, and things that carry their own.
const finish = (glow,clear = 0) => {
  const material = new T.MeshStandardMaterial({ vertexColors:true, roughness:.56, metalness:.12, side:T.DoubleSide, ...(clear && { transparent:true, roughness:.12, metalness:0, depthWrite:false }) });
  material.onBeforeCompile = shader => {
    shader.uniforms.ownLight = { value:glow };
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>','#include <common>\nuniform float ownLight;')
      .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance += vColor.rgb*ownLight;'+(clear ? '\nfloat rim = pow(1.-abs(dot(normalize(vViewPosition),normal)),2.2); totalEmissiveRadiance *= .25+rim*1.6; diffuseColor.a = clamp(.16+rim*.95+smoothstep(.9,1.,min(vColor.r,vColor.b))*.55,0.,1.);' : ''));
  };
  material.customProgramCacheKey = () => 'animyth-relic'+clear;
  return material;
};
const matter = finish(.16), radiant = finish(.85), glass = finish(.75,1);

export const relicKinds = Object.keys(recipes);
export const glowing = kind => shining.has(kind);
export function relic(kind, count) {
  if (!made.has(kind)) made.set(kind,build(kind));
  const object = new T.InstancedMesh(made.get(kind),glassy.has(kind) ? glass : shining.has(kind) ? radiant : matter,count);
  object.frustumCulled = false;
  return object;
}
