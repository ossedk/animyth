// The Awakener painter. A small service the game calls to paint one portrait from menu choices.
//   node tools/awakener-server.mjs        (from prototype/; listens on 127.0.0.1:8766)
// Hosted, it runs the same way behind the web server at /painter/, with PAINTER_HOSTED=1: then only the game's
// own pages may call it and each visitor gets a few new paintings a day. It only ever listens on this machine.
// It accepts only the fixed choices in awakener-prompt.mjs: no photo, no free text ever reaches the image model.
// Portraits are cached on disk by their choices, so the same look is painted once. The key never leaves this process.
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { existsSync, readFileSync, mkdirSync } from 'node:fs';
import { open } from 'node:fs/promises';
import { join as joinPath, dirname as dirOf } from 'node:path';
import { fileURLToPath as pathOf } from 'node:url';
// Where the game's own files are: beside this tool at home, the site's folder on the server.
const SITE = ['/home/forge/animyth.gg/current/koncept/prototype', '/home/forge/animyth.wecode.dev/current/koncept/prototype'].find(folder => existsSync(folder)) ?? '';
const ART = process.env.ART_DIR ?? (SITE ? SITE : joinPath(dirOf(pathOf(import.meta.url)), '..'));
import { options, valid, keyOf, prompt } from './awakener-prompt.mjs';
import sharp from 'sharp';
import { layers } from './living-layers.mjs';
import { awakened } from './awakened.mjs';
import { dressedTrue, outfits } from './outfits.mjs';

const PORT = Number(process.env.PAINTER_PORT) || 8766, CACHE = 'assets/awakener/cache', DAILY_LIMIT = 200, EACH_LIMIT = 8, HOSTED = Boolean(process.env.PAINTER_HOSTED);
const art = { ombi: 'assets/duel-ombi-art.webp', mossum: 'assets/mossum.webp', rillik: 'assets/rillik.webp' };
const allowed = origin => (HOSTED ? /^https:\/\/((play\.)?animyth\.gg|animyth\.wecode\.dev)$/ : /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/).test(origin ?? '');
// Only the anonymous game API. No mail, recovery, cross-device saves, admin or portrait generation.
const portalRoute = /^\/rival\/(?:trail|count|account|collection|deck|me|packs\/(?:seal|open)|board|friends|friend\/(?:add|remove|match)|match|round|pick|hide|forget|live\/(?:room|room-ready|join|enter|leave|poll|plan|invites|presence|emote|replay))$/;
// Only on technical failures, estimate the affected platform from the HTTP
// header that arrived with the request. No device API, UA storage or linkage
// to the counters. Ignore the old client-supplied device object entirely.
function faultPlatform(header = '') {
  if (/iPad|Tablet|Android(?!.*Mobile)/i.test(header)) return 'tablet';
  if (/Mobile|iPhone|iPod|Android/i.test(header)) return 'mobile';
  return /Windows|Macintosh|Linux|CrOS|X11/i.test(header) ? 'desktop' : 'unknown';
}
const visits = new Map();
mkdirSync(CACHE, { recursive: true });
const running = new Map();
let painted = 0, day = new Date().toDateString();
const run = (command, args) => new Promise(done => spawn(command, args, { stdio: 'ignore' }).on('close', code => done(code === 0)));

async function paint(choice, variant, who) {
  const key = `${keyOf(choice)}-${variant}`, file = `${CACHE}/${key}.webp`;
  if (existsSync(file)) return file;
  if (running.has(key)) return running.get(key);
  if (new Date().toDateString() !== day) { day = new Date().toDateString(); painted = 0; visits.clear(); }
  if (painted >= DAILY_LIMIT || (HOSTED && (visits.get(who) ?? 0) >= EACH_LIMIT)) return null;
  painted++; visits.set(who, (visits.get(who) ?? 0) + 1);
  const job = (async () => {
    const raw = `${CACHE}/${key}.png`;
    const ok = await run('node', ['tools/paint.mjs', raw, '2:3', art[choice.companion], prompt(choice)])
      && await sharp(raw).resize(640, 960, { fit: 'cover' }).webp({ quality: 84 }).toFile(file).then(() => true, () => false);
    await run('rm', ['-f', raw]);
    return ok && existsSync(file) ? file : null;
  })();
  running.set(key, job);
  try { return await job; } finally { running.delete(key); }
}

createServer(async (request, response) => {
  const origin = request.headers.origin;
  const portal = HOSTED && /^https:\/\/(?:[a-z0-9-]+\.)*crazygames\.com$/i.test(origin ?? '') && portalRoute.test(request.url);
  const headers = { 'access-control-allow-origin': allowed(origin) || portal ? origin : 'http://localhost:8765', 'access-control-allow-headers': 'content-type, authorization', vary: 'origin' };
  if (portal) Object.assign(headers, { 'access-control-allow-methods': 'POST, OPTIONS', 'access-control-max-age': '600' });
  if (request.method === 'OPTIONS') { response.writeHead(204, headers).end(); return; }
  // Read-only public art for the portal. No generated private portraits, application
  // files, user input, credentials or write requests share this cross-origin policy.
  if ((request.method === 'GET' || request.method === 'HEAD') && request.url.startsWith('/art/')) {
    const name = request.url.split('?',1)[0].slice('/art/'.length);
    const wardrobe = /^assets\/awakener\/(?:forge\/[a-z-]+\.webp|ready\/[a-z-]+-o-[a-z-]+\.webp|tripo\/(?:[a-z-]+\.glb|hero-[a-z-]+-views\.webp))$/;
    const creature = /^assets\/[a-z]+-(?:tripo|full)(?:\.k1)?\.glb$/;
    if (!wardrobe.test(name) && !creature.test(name)) { response.writeHead(404).end(); return; }
    let file;
    try {
      file = await open(joinPath(ART, name), 'r');
      const {size} = await file.stat();
      const type = name.endsWith('.glb') ? 'model/gltf-binary' : 'image/webp';
      response.writeHead(200, {
        'content-type': type, 'access-control-allow-origin': '*', 'cross-origin-resource-policy': 'cross-origin',
        'cache-control': 'public, max-age=2592000', 'content-length': size, 'x-content-type-options': 'nosniff'
      });
      if (request.method === 'HEAD') { await file.close(); response.end(); return; }
      const stream = file.createReadStream();
      response.once('close', () => stream.destroy());
      stream.on('error', () => response.destroy()).pipe(response);
    } catch {
      await file?.close().catch(()=>{});
      if (response.headersSent) response.destroy();
      else response.writeHead(404).end();
    }
    return;
  }
  if (request.method === 'GET' && request.url === '/health') { response.writeHead(200, { ...headers, 'content-type': 'application/json' }).end('{"ok":true}'); return; }
  // Rival matches live in their own small service (tools/rival-server.mjs); this door passes them through.
  if (request.method === 'POST' && request.url.startsWith('/rival/')) {
    // No open collector. Only a playtester on our standalone game can
    // submit counters. The separate portal still has its game endpoints.
    const counting = request.url.split('?')[0]==='/rival/count';
    if (counting && HOSTED && !portal && origin!=='https://play.animyth.gg') {
      response.writeHead(403,headers).end();return;
    }
    if (!portal && (HOSTED ? !allowed(origin) : origin && !allowed(origin))) { response.writeHead(404, headers).end(); return; }
    let sent = '';
    for await (const chunk of request) { sent += chunk; if (sent.length > (request.url.startsWith('/rival/save/put') ? 1_810_000 : 20000)) { response.writeHead(413, headers).end(); return; } }
    try {
      // Acknowledge and drop outstanding receipts so a cached game stops
      // retrying them. Never pass these bodies on or record their contents.
      if (counting) {
        let retired;
        try { retired = JSON.parse(sent)?.cohort?.events; } catch {}
        if (Array.isArray(retired) && retired.length) {
          response.writeHead(200,{...headers,'content-type':'application/json','cache-control':'no-store'})
            .end(JSON.stringify({accepted:retired.length,counted:0}));
          return;
        }
        if (portal) {response.writeHead(403,headers).end();return;}
      }
      const answer = await fetch(`http://127.0.0.1:${process.env.RIVAL_PORT ?? 8767}${request.url.slice(6)}`, { method: 'POST', body: sent || '{}',
        headers: { 'content-type': 'application/json', authorization: request.headers.authorization ?? '', 'x-forwarded-for': String(request.headers['x-real-ip'] ?? request.headers['x-forwarded-for'] ?? request.socket.remoteAddress).split(',')[0].trim(),
          ...(request.url === '/rival/trail' ? {'x-fault-platform': faultPlatform(request.headers['user-agent'])} : {}),
          'x-animyth-source': portal ? 'portal' : 'site' } });
      response.writeHead(answer.status, { ...headers, 'content-type': 'application/json', 'cache-control': 'no-store' }).end(await answer.text());
    } catch { response.writeHead(503, { ...headers, 'content-type': 'application/json' }).end('{"error":"asleep"}'); }
    return;
  }
  if (request.method !== 'POST' || !['/paint', '/living', '/awaken', '/outfit'].includes(request.url) || (HOSTED ? !allowed(origin) : origin && !allowed(origin))) { response.writeHead(404, headers).end(); return; }
  let body = '';
  for await (const chunk of request) { body += chunk; if (body.length > 2000) { response.writeHead(413, headers).end(); return; } }
  let choice; try { choice = JSON.parse(body); } catch { choice = null; }
  const variant = Number.isInteger(choice?.variant) && choice.variant >= 0 && choice.variant < 20 ? choice.variant : 0;
  const clean = choice && Object.fromEntries(Object.keys(options).map(key => [key, choice[key]]));
  if (!clean || !valid(clean)) { response.writeHead(400, headers).end(); return; }
  const who = String(request.headers['x-real-ip'] ?? request.socket.remoteAddress);
  const file = await paint(clean, variant, who);
  if (!file) { response.writeHead(503, headers).end(); return; }
  if (request.url === '/outfit') {
    // This very portrait in another outfit: painted once and kept, with its own living layers.
    const outfit = choice.outfit;
    if (!Object.hasOwn(outfits, outfit) || outfit === clean.realm) { response.writeHead(400, headers).end(); return; }
    const out = file.replace(/\.webp$/, `-o-${outfit}.webp`), prefix = out.slice(0, -5), key = `${prefix}-job`;
    if (!existsSync(`${prefix}-blink.webp`) && !running.has(key) && painted >= DAILY_LIMIT) { response.writeHead(503, headers).end(); return; }
    if (!running.has(key)) { if (!existsSync(out)) painted++; running.set(key, dressedTrue(file, outfit, out, clean.hair === 'scarf').finally(() => running.delete(key))); }
    // 422: painted, but never true enough to the child to be shown.
    if (!await running.get(key)) { response.writeHead(422, headers).end(); return; }
    const data = name => `data:image/webp;base64,${readFileSync(name).toString('base64')}`;
    response.writeHead(200, { ...headers, 'content-type': 'application/json', 'cache-control': 'no-store' }).end(JSON.stringify({ portrait: data(out), depth: data(`${prefix}-depth.webp`), blink: data(`${prefix}-blink.webp`) }));
    return;
  }
  if (request.url === '/awaken') {
    // The Awakened form of this very portrait: painted once, kept beside it, with its own living layers.
    const out = file.replace(/\.webp$/, '-awake.webp'), prefix = out.slice(0, -5), key = `${prefix}-job`;
    if (!existsSync(`${prefix}-blink.webp`) && !running.has(key) && painted >= DAILY_LIMIT) { response.writeHead(503, headers).end(); return; }
    if (!running.has(key)) { if (!existsSync(out)) painted++; running.set(key, awakened(file, out, clean.realm, clean.hair === 'scarf').finally(() => running.delete(key))); }
    if (!await running.get(key)) { response.writeHead(503, headers).end(); return; }
    const data = name => `data:image/webp;base64,${readFileSync(name).toString('base64')}`;
    response.writeHead(200, { ...headers, 'content-type': 'application/json', 'cache-control': 'no-store' }).end(JSON.stringify({ awake: data(out), awakeDepth: data(`${prefix}-depth.webp`), awakeBlink: data(`${prefix}-blink.webp`) }));
    return;
  }
  if (request.url === '/living') {
    // The layers that make the card alive: a depth map and a closed-eyes layer, made once per portrait.
    const prefix = file.slice(0, -5), key = `${prefix}-living`;
    if (!existsSync(`${prefix}-blink.webp`) && !running.has(key) && painted >= DAILY_LIMIT) { response.writeHead(503, headers).end(); return; }
    if (!running.has(key)) running.set(key, layers(file, prefix).finally(() => running.delete(key)));
    if (!await running.get(key)) { response.writeHead(503, headers).end(); return; }
    const data = kind => `data:image/webp;base64,${readFileSync(`${prefix}-${kind}.webp`).toString('base64')}`;
    response.writeHead(200, { ...headers, 'content-type': 'application/json', 'cache-control': 'no-store' }).end(JSON.stringify({ depth: data('depth'), blink: data('blink') }));
    return;
  }
  response.writeHead(200, { ...headers, 'content-type': 'image/webp', 'cache-control': 'no-store' }).end(readFileSync(file));
}).listen(PORT, '127.0.0.1', () => console.log(`Awakener painter ready on http://127.0.0.1:${PORT}`));
