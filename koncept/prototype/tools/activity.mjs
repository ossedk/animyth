// Fixed dimensions only. Nothing here identifies an account, device, match or
// network. One row per UTC hour, place and counter. No raw request log.
const pages = new Map(['legends','awakener','arena','privacy','parents','terms'].map(k=>['/'+k+'/','page_'+k]));
pages.set('/','page_home');
const sources = new Set(['crazygames','playmint','slowden','x']);
const tester = /^(?:solo_(?:start|round|active|win|loss|draw|leave)|legends|awakening|pack|story|campaign_(?:ember|grove|bastion|veil|lumen|tide)_[1-7]_(?:start|win|loss|draw))$/;
const hour = at => new Date(at).toISOString().slice(0,13);
const retention = 60*86400000;
const deckChoice = /^\?deck=[a-z]{4,10}(?:\.[a-z]{4,10}){11}(?:&call=(?:guard|twin|restore|gale|crest))?$/;
const challengeChoice = /^\?challenge=wave-[12]$/;

export function activity(db, now, cards) {
  db.exec(`CREATE TABLE IF NOT EXISTS activity_counts (
    hour TEXT NOT NULL, source TEXT NOT NULL, key TEXT NOT NULL, n INTEGER NOT NULL,
    PRIMARY KEY(hour,source,key)) WITHOUT ROWID;
    CREATE TABLE IF NOT EXISTS activity_meta (id INTEGER PRIMARY KEY CHECK(id=1), since TEXT NOT NULL);`);
  db.prepare('INSERT OR IGNORE INTO activity_meta VALUES(1,?)').run(new Date(now()).toISOString());
  const since=db.prepare('SELECT since FROM activity_meta WHERE id=1').get().since;
  const add=db.prepare('INSERT INTO activity_counts VALUES (?,?,?,?) ON CONFLICT(hour,source,key) DO UPDATE SET n=n+excluded.n');
  const rows=db.prepare('SELECT hour,source,key,n FROM activity_counts WHERE hour >= ? ORDER BY hour,source,key');
  const cleanup=db.prepare('DELETE FROM activity_counts WHERE hour < ?');
  // Fold busy periods (including consecutive card plays) before touching WAL.
  // Flush on report and orderly shutdown, and retry after a transient busy DB.
  const buffer=new Map();
  let timer;
  function flush() {
    clearTimeout(timer);
    timer=null;
    if(!buffer.size) return;
    let began=false;
    try {
      db.exec('BEGIN IMMEDIATE'); began=true;
      for(const row of buffer.values())add.run(row.hour,row.source,row.key,row.n);
      db.exec('COMMIT');
      buffer.clear();
    } catch {
      if(began) db.exec('ROLLBACK');
      timer=setTimeout(flush,2000);timer.unref();
    }
  }
  function bump(source,key,n=1) {
    if(!Number.isSafeInteger(n)||n<0||!/^\w{1,72}$/.test(key))return;
    const h=hour(now()), id=h+' '+source+' '+key;
    const row=buffer.get(id);
    if(row)row.n+=n;
    else if(buffer.size<4096)buffer.set(id,{hour:h,source,key,n});
    if(!timer){timer=setTimeout(flush,500);timer.unref();}
  }
  // Internal nginx mirror. Only a fixed public path (without query), public
  // source category and site are supplied. Not proxied by the public API.
  function page(headers) {
    const site=headers['x-count-site'], path=headers['x-count-path'], from=headers['x-count-from'];
    if(typeof path!=='string'||path.length>80||path.includes('?'))return false;
    const route=path.replace(/\/index\.html$/,'/');
    if(site==='site') {
      const id=/^\/legends\/([a-z]+)\/$/.exec(route)?.[1];
      const key=id && Object.hasOwn(cards,id)?'page_legend_'+id:pages.get(route);
      if(!key)return false;
      bump('site',key);
    }else if(site==='game'){
      if(route==='/arena.bundle.js'){bump('game','ready');return true;}
      if(route==='/assets/askebroen-tripo.glb'){bump('game','arena');return true;}
      if(route!=='/')return false;
      bump('game','open');
      if(from==='site')bump('site','play');
    }else return false;
    if(sources.has(from))bump('site','source_'+from);
    return true;
  }
  // The navigation itself performs the count. No client-side handlers,
  // tracking tokens or per-click records. Only the kind of game is counted.
  function play(choice) {
    const type=typeof choice==='string' && choice.length < 168 &&
      (challengeChoice.test(choice) ? 'challenge' : deckChoice.test(choice) ? 'deck' : '');
    bump('site','play_click');
    if (type) bump('site','play_'+type);
    return 'https://play.animyth.gg/'+(type ? choice : '');
  }
  function playtest(body) {
    if(!body || Object.keys(body).length!==1 || !Array.isArray(body.events) || !body.events.length ||
      body.events.length>12 || body.events.some(k=>typeof k!=='string'||!tester.test(k)))return 0;
    for(const key of body.events) bump('game',key);
    return body.events.length;
  }
  return {
    page,play,playtest,flush,
    metric:(key,n)=>bump('server',key,n),
    prune:()=>cleanup.run(hour(now()-retention)),
    report(live){flush();return {since,hourly:rows.all(hour(now()-retention)),live};}
  };
}
