import * as T from '../showcase/vendor/three/build/three.module.min.js';
import { overview, referenceCamera } from './arena-overview.mjs';

const camera = referenceCamera();
const referenceView = new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
const up = new T.Vector3(0,1,0);

function wall(origin,along,normal) {
  const transform = new T.Matrix4().makeBasis(along,up,normal).setPosition(origin);
  const plane = new T.Plane().setFromNormalAndCoplanarPoint(normal,origin);
  return {
    transform,
    point([x,y]) {
      const cursor = new T.Vector3(x/overview.width*2-1,1-y/overview.height*2,.4).unproject(camera);
      const direction = cursor.sub(camera.position).normalize();
      const p = new T.Ray(camera.position,direction).intersectPlane(plane,new T.Vector3()).sub(origin);
      return [p.dot(along),p.y];
    },
  };
}

function frontWall(z) {
  return wall(new T.Vector3(0,0,z),new T.Vector3(1,0,0),new T.Vector3(0,0,1));
}

function frontPoint(x,y,z) {
  const plane = frontWall(z);
  return new T.Vector3(...plane.point([x,y]),0).applyMatrix4(plane.transform);
}

function eastWall(x) {
  return wall(new T.Vector3(x,0,0),new T.Vector3(0,0,1),new T.Vector3(-1,0,0));
}

function referenceStone(base,decoration) {
  const material = base.clone();
  material.onBeforeCompile = shader => {
    base.onBeforeCompile(shader);
    shader.uniforms.ruinSurface = { value:decoration };
    shader.uniforms.referenceView = { value:referenceView };
    shader.uniforms.referenceEye = { value:camera.position };
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>',`#include <common>
uniform sampler2D ruinSurface;
uniform mat4 referenceView;
uniform vec3 referenceEye;`)
      .replace('#include <opaque_fragment>',`vec4 surveyed = referenceView*vec4(vStonePosition,1.0);
vec2 original = surveyed.xy/max(surveyed.w,.001)*.5+.5;
vec4 stoneInk = texture2D(ruinSurface,clamp(original,0.0,1.0));
float inside = step(0.0,original.x)*step(original.x,1.0)*step(0.0,original.y)*step(original.y,1.0);
float straightOn = 1.0-smoothstep(.22,4.2,distance(cameraPosition,referenceEye));
outgoingLight = mix(outgoingLight,stoneInk.rgb*1.04,stoneInk.a*inside*straightOn*.90);
#include <opaque_fragment>`);
  };
  material.customProgramCacheKey = () => 'reference-masonry-v1';
  return material;
}

function buildStone(parent,material,plane,outline,depth,bevel=.024) {
  const shape = new T.Shape(outline.map(pixel=>new T.Vector2(...plane.point(pixel))));
  const profile = new T.ExtrudeGeometry(shape,{
    depth,bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel*.63,bevelSegments:2,
  });
  profile.translate(0,0,-depth);
  profile.applyMatrix4(plane.transform);
  const stone = new T.Mesh(profile,material);
  stone.castShadow = true;
  stone.receiveShadow = true;
  parent.add(stone);
  return stone;
}

// These outlines are traced at the agreed desktop composition. Separate courses
// and bevels carry the form when the player looks along the walls or behind them.
const westStones = [
  [-2.77,1.48,[[-24,79],[13,71],[41,75],[52,96],[28,132],[-24,153]]],
  [-2.84,1.46,[[49,75],[80,67],[112,71],[119,87],[104,109],[63,117],[46,107]]],
  [-2.95,1.62,[[105,72],[143,68],[174,76],[188,92],[170,110],[121,114],[115,94]]],
  [-2.91,1.46,[[165,78],[210,88],[236,99],[232,123],[208,124],[181,110]]],
  [-2.92,1.42,[[226,92],[254,92],[275,109],[279,134],[250,132],[230,121]]],
  [-3.06,1.42,[[276,111],[300,116],[310,140],[313,185],[284,176],[271,146]]],
  [-3.18,1.72,[[302,134],[329,140],[338,161],[335,200],[307,204],[299,181]]],
  [-3.35,1.68,[[330,146],[360,153],[372,174],[377,219],[350,235],[332,205]]],
  [-3.42,1.40,[[369,179],[381,185],[387,213],[392,235],[382,251],[360,250],[364,219]]],
  [-2.61,1.60,[[-24,148],[25,130],[51,137],[57,174],[40,194],[-24,208]]],
  [-2.54,1.53,[[43,123],[75,113],[106,113],[119,129],[116,163],[81,170],[61,160]]],
  [-2.55,1.44,[[70,166],[110,156],[126,174],[122,211],[106,225],[75,226],[62,203]]],
  [-2.49,1.55,[[-24,209],[32,194],[61,207],[68,243],[41,272],[-24,273]]],
  [-2.46,1.56,[[52,233],[72,219],[113,221],[125,247],[113,281],[76,290],[48,275]]],
  [-2.47,1.45,[[-28,272],[35,258],[61,278],[53,314],[24,344],[-28,349]]],
  [-2.38,1.45,[[39,294],[71,285],[106,288],[113,313],[105,350],[65,376],[33,356]]],
  [-2.40,1.56,[[-29,352],[34,331],[57,346],[66,380],[41,402],[3,407],[-28,417]]],
  [-2.35,1.54,[[49,371],[75,350],[115,352],[135,374],[134,402],[111,418],[62,423]]],
  [-2.31,1.40,[[106,347],[150,335],[180,353],[176,376],[153,393],[115,386]]],
  [-2.67,1.25,[[141,103],[167,106],[189,125],[174,153],[158,178],[132,178],[127,140]]],
  [-2.67,1.25,[[137,172],[174,168],[181,191],[178,222],[161,243],[133,234],[125,209]]],
  [-2.65,1.25,[[137,229],[175,221],[182,254],[174,286],[160,308],[128,300],[124,262]]],
  [-2.62,1.20,[[134,285],[175,278],[185,300],[201,312],[174,338],[151,350],[125,328]]],
  [-2.79,1.36,[[272,163],[297,157],[312,185],[318,208],[293,222],[270,205]]],
  [-2.71,1.32,[[276,204],[302,199],[318,221],[319,246],[301,264],[273,252]]],
  [-2.68,1.23,[[273,247],[302,241],[318,258],[316,281],[305,297],[273,292],[259,272]]],
  [-2.66,1.20,[[273,284],[305,278],[321,296],[303,321],[267,331],[243,314],[253,292]]],
  [-1.33,1.19,[[-29,449],[22,419],[69,413],[91,439],[78,473],[35,490],[-29,481]]],
  [-.63,1.03,[[-24,512],[36,484],[82,485],[109,511],[91,532],[45,559],[-27,564]]],
  [.25,1.03,[[48,529],[79,513],[105,511],[145,528],[152,551],[132,573],[91,579],[59,562]]],
  [.91,1.11,[[106,572],[141,557],[167,568],[184,590],[165,607],[127,616],[102,600]]],
  [1.32,1.10,[[-25,579],[27,557],[68,568],[79,602],[53,633],[-27,637]]],
  [2.91,1.40,[[-31,610],[-8,575],[27,570],[60,579],[75,593],[92,633],[74,670],[34,700],[-30,709]]],
  [3.91,1.30,[[-11,699],[35,668],[82,650],[123,640],[166,642],[201,659],[214,680],[191,703],[140,718],[71,727],[21,719]]],
  [4.23,1.10,[[189,672],[216,651],[253,651],[281,660],[304,684],[303,707],[273,724],[223,721],[195,705]]],
];

function spline(points) {
  return new T.CatmullRomCurve3(points.map(([x,y])=>new T.Vector3(x,y,0)));
}

function archRing(parent,material,plane,outside,inside,count,depth) {
  const outer = spline(outside);
  const inner = spline(inside);
  for (let i=0;i<count;i++) {
    const a = i/count+.003;
    const b = (i+1)/count-.003;
    const m = (a+b)*.5;
    const rim = [outer.getPoint(a),outer.getPoint(m),outer.getPoint(b)];
    const passage = [inner.getPoint(b),inner.getPoint(m),inner.getPoint(a)];
    buildStone(parent,material,plane,[...rim,...passage].map(point=>[point.x,point.y]),depth,.021);
  }
}

function addWestGate(scene,stone,iron) {
  const gate = new T.Group();
  scene.add(gate);
  for (const [z,depth,outline] of westStones) {
    // Keep the exposed courses shallow and staggered above the heavier footings.
    const setback = outline[0][1] < 252 ? .44 : .66;
    buildStone(gate,stone,frontWall(z),outline,depth*setback,.036);
  }

  const doorway = frontWall(-2.51);
  archRing(gate,stone,doorway,
    [[158,207],[158,177],[169,147],[192,129],[224,125],[250,135],[271,153],[283,182],[287,237]],
    [[177,207],[178,183],[188,161],[206,149],[225,147],[245,153],[257,170],[265,191],[269,237]],
    13,.89);

  const gatePanel = frontWall(-2.84);
  for (const [i,x] of [182,196,211,226,240,254].entries()) {
    const first = [176,157,150,149,157,169][i];
    buildStone(gate,iron,gatePanel,[[x-3,first],[x+2,first-1],[x+2,231],[x-1,248-i*1.35],[x-5,229]],.077,.009);
  }
  for (const y of [177,200,224]) {
    buildStone(gate,iron,gatePanel,[[179,y],[258,y+1],[260,y+7],[177,y+8]],.098,.010);
  }

  const fissures = [
    [[9,522,.27],[43,499,.13],[60,474,-.12],[77,448,-.57],[90,433,-.67],[108,413,-1.14],[112,395,-1.29]],
    [[74,453,-.53],[68,434,-.85],[68,418,-1.04],[76,409,-1.29]],
    [[58,477,-.04],[87,470,.02],[111,454,-.19],[132,426,-.68],[161,411,-1.02]],
    [[10,553,.68],[40,537,.61],[58,533,.56],[95,525,.43],[123,510,.28]],
  ];
  const crust = new T.MeshStandardMaterial({ color:0x391b10,emissive:0xfd430e,emissiveIntensity:1.75,roughness:.83 });
  const ember = new T.MeshBasicMaterial({ color:0xffae26,toneMapped:false });
  for (const path of fissures) {
    const vein = new T.CatmullRomCurve3(path.map(pixel=>frontPoint(...pixel)));
    gate.add(new T.Mesh(new T.TubeGeometry(vein,22,.031,5,false),crust));
    gate.add(new T.Mesh(new T.TubeGeometry(vein,22,.010,5,false),ember));
  }
}

const eastPillars = [
  { top:[[1380,177],[1404,170],[1413,182],[1411,190],[1380,200],[1375,192]],
    shaft:[[1381,198],[1407,187],[1404,234],[1397,259],[1380,265],[1378,247]],
    foot:[[1375,257],[1402,248],[1410,259],[1408,277],[1371,282],[1367,268]] },
  { top:[[1427,182],[1460,177],[1467,185],[1465,195],[1428,204],[1421,195]],
    shaft:[[1430,200],[1460,194],[1457,232],[1447,291],[1421,298],[1424,249]],
    foot:[[1416,286],[1451,282],[1463,292],[1457,311],[1418,317],[1409,303]] },
  { top:[[1495,180],[1541,170],[1553,179],[1550,192],[1517,201],[1489,198],[1487,188]],
    shaft:[[1496,194],[1537,191],[1531,247],[1525,280],[1514,320],[1484,335],[1481,311],[1489,254]],
    foot:[[1474,320],[1511,313],[1523,321],[1516,343],[1478,351],[1468,339]] },
  { top:[[1608,142],[1660,132],[1682,134],[1688,147],[1662,163],[1604,167],[1601,156]],
    shaft:[[1607,162],[1663,154],[1662,214],[1658,253],[1649,315],[1639,366],[1608,397],[1591,381],[1598,325],[1602,253]],
    foot:[[1580,371],[1633,362],[1648,371],[1649,393],[1634,411],[1591,416],[1576,402]] },
];

function addEastArches(scene,stone) {
  const gallery = new T.Group();
  scene.add(gallery);
  const opening = eastWall(6.76);
  for (const pillar of eastPillars) {
    buildStone(gallery,stone,eastWall(6.65),pillar.top,.63,.029);
    buildStone(gallery,stone,eastWall(6.76),pillar.shaft,.57,.031);
    buildStone(gallery,stone,eastWall(6.53),pillar.foot,.73,.027);
  }
  archRing(gallery,stone,opening,
    [[1372,186],[1377,165],[1387,147],[1402,139],[1420,139],[1435,147],[1446,161],[1455,187]],
    [[1386,188],[1390,170],[1400,157],[1411,153],[1423,153],[1435,163],[1441,173],[1444,190]],
    9,.44);
  archRing(gallery,stone,opening,
    [[1422,195],[1426,165],[1441,137],[1457,121],[1476,116],[1491,124],[1504,144],[1517,182]],
    [[1438,196],[1442,173],[1451,153],[1464,140],[1476,136],[1488,145],[1499,163],[1504,188]],
    11,.54);
  archRing(gallery,stone,opening,
    [[1482,198],[1487,158],[1504,114],[1530,78],[1553,63],[1577,58],[1600,66],[1621,90],[1635,151]],
    [[1507,197],[1515,170],[1537,136],[1556,115],[1577,103],[1595,105],[1606,115],[1616,129],[1621,153]],
    15,.64);

  const layers = [
    [[1358,276],[1398,273],[1412,283],[1409,304],[1371,310],[1351,299]],
    [[1406,304],[1449,294],[1464,308],[1461,329],[1420,338],[1403,326]],
    [[1458,334],[1503,323],[1517,333],[1511,362],[1470,363],[1453,350]],
    [[1556,391],[1604,383],[1630,402],[1634,434],[1622,459],[1585,453],[1555,434]],
    [[1606,419],[1653,407],[1688,422],[1690,483],[1668,510],[1620,490],[1598,464]],
  ];
  for (const outline of layers) buildStone(gallery,stone,eastWall(6.47),outline,.78,.041);

  const plinth = [
    [[1518,348],[1535,340],[1571,338],[1592,348],[1597,363],[1576,372],[1530,372],[1515,363]],
    [[1515,367],[1544,372],[1576,368],[1590,375],[1583,395],[1568,406],[1531,400],[1514,387]],
    [[1507,393],[1537,396],[1567,404],[1574,428],[1545,439],[1512,425],[1500,409]],
  ];
  for (const outline of plinth) buildStone(gallery,stone,eastWall(6.04),outline,.86,.036);
}

function addAskebroenArch(scene,stone) {
  const arch = new T.Group();
  scene.add(arch);
  archRing(arch,stone,frontWall(3.61),
    [[536,688],[559,646],[594,606],[644,577],[706,556],[777,546],[845,548],[913,554],[973,575],[1020,603],[1064,651],[1080,685]],
    [[567,687],[588,650],[623,618],[662,600],[722,583],[784,574],[845,575],[907,578],[961,595],[1000,620],[1034,660],[1041,686]],
    20,.82);

  const pillars = [
    [[542,548],[551,528],[608,508],[627,522],[624,556],[606,576],[548,580]],
    [[547,574],[610,566],[616,588],[605,615],[554,622],[543,602]],
    [[551,610],[605,603],[608,631],[596,657],[551,659],[544,639]],
    [[1032,535],[1052,512],[1103,513],[1121,532],[1124,556],[1111,579],[1050,572]],
    [[1047,566],[1109,572],[1124,593],[1109,620],[1068,623],[1048,605]],
    [[1066,613],[1119,615],[1128,646],[1112,667],[1070,663],[1059,644]],
  ];
  for (const [i,outline] of pillars.entries()) buildStone(arch,stone,frontWall(3.48+(i%3)*.06),outline,.92,.037);
}

export function buildSurveyMasonry(scene,base,texture) {
  const stone = referenceStone(base,texture);
  const wroughtIron = new T.MeshStandardMaterial({ color:0x31271e,metalness:.61,roughness:.72 });
  addWestGate(scene,stone,wroughtIron);
  addEastArches(scene,stone);
  addAskebroenArch(scene,stone);
}
