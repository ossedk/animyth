// The original Kalyra painting is 2:1. These are points on it in a 2048 × 1024
// reference frame. Each group answers a campaign step, including the story.
// Keep the road markers independent: a victory can bring light far from the road.
export const islands = {
  ember: { centre:[245,515], tint:'#c0410d', sites:[
    [354,596],[308,543],[230,512],[196,602],[253,456],[328,393],[152,471]] },
  grove: { centre:[921,542], tint:'#53ae26', sites:[
    [1021,631],[942,599],[990,548],[913,559],[818,427],[803,656],[849,567]] },
  bastion: { centre:[1240,509], tint:'#3985b8', sites:[
    [1314,566],[1269,575],[1290,484],[1222,574],[1153,615],[1162,515],[1242,446]] },
  lumen: { centre:[1498,517], tint:'#ca780d', sites:[
    [1431,596],[1492,624],[1567,606],[1530,550],[1423,522],[1463,462],[1593,483]] },
  veil: { centre:[1831,526], tint:'#8528c6', sites:[
    [1742,561],[1737,440],[1806,415],[1893,476],[1965,514],[1860,602],[1838,543]] },
  tide: { centre:[627,525], tint:'#089c94', sites:[
    [610,639],[704,590],[701,478],[654,424],[660,548],[541,509],[565,574]] },
};
export const reached=(saved,id)=>Number.isInteger(saved[id]) ? Math.min(7,Math.max(0,saved[id])) : 0;
export function locations(id,saved) {
  const sites=islands[id].sites.slice();
  if(id==='tide' && saved.tideRoute==='channel')sites[1]=[623,569];
  return sites;
}
// Both routes to the Warden are possible. A pre-route save gets no invented path.
export function crossing(saved,id,count) {
  const route=saved.routes?.[id];
  return count===7 && (route==='bridges'||route==='card') ? route : '';
}

function pool(g,x,y,r,tint,alpha) {
  const fill=g.createRadialGradient(x,y,0,x,y,r);
  fill.addColorStop(0,tint); fill.addColorStop(.4,tint+'e0'); fill.addColorStop(1,tint+'00');
  g.globalAlpha=alpha; g.fillStyle=fill; g.fillRect(x-r,y-r,2*r,2*r); g.globalAlpha=1;
}
function trace(g,points,width,colour) {
  g.strokeStyle=colour; g.lineWidth=width; g.beginPath();
  for(const [x,y] of points)g.lineTo(x,y);
  g.stroke();
}
function mark(g,id,tint,index) {
  const ink='#ffd683', white='#fffbee';
  pool(g,0,0,23,tint,.9);
  // Fire veins, leaf lamps, watchtowers, crystal rays, moon pools and boat wakes.
  switch(id) {
    case 'ember':
      g.rotate(index*1.72);
      for(let arm=0;arm<3;arm++) {
        const path=[[0,0],[7,10],[4,21],[14,27],[9+index,36]];
        trace(g,path,6,'#fc5412'); trace(g,path,2.5,ink);
        g.rotate(2.1);
      }
      break;
    case 'grove':
      g.rotate(index*.73);
      for(let i=0;i<3;i++) {
        g.rotate(2.094);
        g.beginPath(); g.moveTo(0,0); g.quadraticCurveTo(-16,14,6,25); g.quadraticCurveTo(14,9,0,0);
        g.fillStyle=i%2?'#72fd79':'#c3ff58'; g.fill();
        trace(g,[[0,0],[2,11],[4,16]],2,'#357957');
      }
      break;
    case 'bastion':
      for(let i=-1;i<=1;i++) {
        const y=i===0?-10:0;
        g.fillStyle='#194977';g.fillRect(i*12-5,y,10,16);
        g.fillStyle=ink;g.fillRect(i*12-2,y+2,4,11);
        trace(g,[[i*12-5,y],[i*12+5,y]],3,white);
      }
      break;
    case 'lumen':
      g.rotate(index*.15-.36);
      for(const [x,y,tone] of [[-12,-14,'#5fffee'],[12,-8,'#ff8366'],[0,-26,'#c5b4ff']]){
        g.beginPath();g.moveTo(x, y);g.lineTo(x-7,y+11);g.lineTo(0,10);g.lineTo(x+7,y+10);g.closePath();
        g.fillStyle=tone;g.fill();
        trace(g,[[x,y],[x,y+11],[0,10]],2,white);
      }
      break;
    case 'veil':
      for(const r of [10,18,26]) {
        g.strokeStyle=r===12?white:'#efbeff';g.lineWidth=r===31?1:3;
        g.beginPath();g.ellipse(0,0,r,r*.62,-.25,index*.6,index*.6+5.4);g.stroke();
      }
      break;
    case 'tide':
      for(const [y,w] of [[11,16],[18,10],[24,4]])trace(g,[[-w,y],[0,y+2],[w,y]],2,'#91ffff');
      // The third stop is a memory, so only six boats launch.
      if(index!==2){
        g.fillStyle='#ffae48';g.beginPath();g.moveTo(-14,-2);g.lineTo(14,-2);g.lineTo(7,6);g.lineTo(-7,6);g.fill();
        trace(g,[[0,-2],[0,-19],[8,-6],[0,-6]],3,ink);
      }
  }
  pool(g,0,0,9,white,1);
}
// One narrow texture wrapped around the existing sphere. Painted only on a
// campaign change or a deliberate rewind. No model loads or extra draw calls.
export function paint(g,saved,visit='',shown=0) {
  g.save();
  const scale=g.canvas.width/2048;
  g.setTransform(scale,0,0,scale,0,-256*scale);
  g.clearRect(0,256,2048,512);
  g.lineJoin=g.lineCap='round';
  for(const [id,{centre,tint}] of Object.entries(islands)){
    const count=id===visit?Math.min(shown,reached(saved,id)):reached(saved,id);
    if(!count)continue;
    const points=locations(id,saved).slice(0,count);
    g.save();
    // Clip the light along the shared mountain pass and the edge of each sea.
    const [left,right]=({ember:[30,452],tide:[452,744],grove:[744,1090],bastion:[1090,1383],lumen:[1383,1660],veil:[1660,2036]})[id];
    g.beginPath();g.rect(left,256,right-left,512);g.clip();
    if(count===7)pool(g,...centre,235,tint,.89);
    for(const [x,y] of points)pool(g,x,y,102,tint,.88);
    const route=crossing(saved,id,count);
    if(route){
      const [[x,y],[a,b]]=points.slice(-2);
      const offsets=route==='bridges'?[-39,39]:[0];
      for(const offset of offsets){
        const line=[[x,y],[(x+a)/2+offset,(y+b)/2-offset*.7],[a,b]];
        trace(g,line,7,tint); trace(g,line,2,'#ffec92');
      }
    }
    points.forEach(([x,y],i)=>{
      g.save();g.translate(x,y);
      const size=.71+(i%3)*.10;
      g.scale(size,size);
      mark(g,id,tint,i);
      // Fixed pinpricks of light along the neighbouring shore or the roofs.
      for(let k=1;k<=13;k++){
        const a=i*1.7+k*2.4,r=12+k*2;
        pool(g,Math.cos(a)*r,Math.sin(a)*r*.77,2+k%3,'#fff5b4',.96);
      }
      g.restore();
    });
    g.restore();
  }
  g.restore();
}
