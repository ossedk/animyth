// The Awakener painter. A small local service the game calls to paint one portrait from menu choices.
//   node tools/awakener-server.mjs        (from prototype/; listens on 127.0.0.1:8766)
// It accepts only the fixed choices in awakener-prompt.mjs: no photo, no free text ever reaches the image model.
// Portraits are cached on disk by their choices, so the same look is painted once. The key never leaves this process.
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { existsSync, readFileSync, mkdirSync } from 'node:fs';
import { options, valid, keyOf, prompt } from './awakener-prompt.mjs';
import { layers } from './living-layers.mjs';

const PORT = 8766, CACHE = 'assets/awakener/cache', DAILY_LIMIT = 200;
const art = { ombi: 'assets/duel-ombi-art.webp', mossum: 'assets/mossum.webp', rillik: 'assets/rillik.webp' };
const allowed = origin => /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin ?? '');
mkdirSync(CACHE, { recursive: true });
const running = new Map();
let painted = 0, day = new Date().toDateString();
const run = (command, args) => new Promise(done => spawn(command, args, { stdio: 'ignore' }).on('close', code => done(code === 0)));

async function paint(choice, variant) {
  const key = `${keyOf(choice)}-${variant}`, file = `${CACHE}/${key}.webp`;
  if (existsSync(file)) return file;
  if (running.has(key)) return running.get(key);
  if (new Date().toDateString() !== day) { day = new Date().toDateString(); painted = 0; }
  if (painted >= DAILY_LIMIT) return null;
  painted++;
  const job = (async () => {
    const raw = `${CACHE}/${key}.png`;
    const ok = await run('node', ['tools/paint.mjs', raw, '2:3', art[choice.companion], prompt(choice)])
      && await run('magick', [raw, '-resize', '640x960^', '-gravity', 'center', '-extent', '640x960', '-quality', '84', file]);
    await run('rm', ['-f', raw]);
    return ok && existsSync(file) ? file : null;
  })();
  running.set(key, job);
  try { return await job; } finally { running.delete(key); }
}

createServer(async (request, response) => {
  const origin = request.headers.origin;
  const headers = { 'access-control-allow-origin': allowed(origin) ? origin : 'http://localhost:8765', 'access-control-allow-headers': 'content-type', vary: 'origin' };
  if (request.method === 'OPTIONS') { response.writeHead(204, headers).end(); return; }
  if (request.method === 'GET' && request.url === '/health') { response.writeHead(200, { ...headers, 'content-type': 'application/json' }).end('{"ok":true}'); return; }
  if (request.method !== 'POST' || !['/paint', '/living'].includes(request.url) || (origin && !allowed(origin))) { response.writeHead(404, headers).end(); return; }
  let body = '';
  for await (const chunk of request) { body += chunk; if (body.length > 2000) { response.writeHead(413, headers).end(); return; } }
  let choice; try { choice = JSON.parse(body); } catch { choice = null; }
  const variant = Number.isInteger(choice?.variant) && choice.variant >= 0 && choice.variant < 20 ? choice.variant : 0;
  const clean = choice && Object.fromEntries(Object.keys(options).map(key => [key, choice[key]]));
  if (!clean || !valid(clean)) { response.writeHead(400, headers).end(); return; }
  const file = await paint(clean, variant);
  if (!file) { response.writeHead(503, headers).end(); return; }
  if (request.url === '/living') {
    // The layers that make the card alive: a depth map and a closed-eyes layer, made once per portrait.
    const prefix = file.slice(0, -5), key = `${prefix}-living`;
    if (!running.has(key)) running.set(key, layers(file, prefix).finally(() => running.delete(key)));
    if (!await running.get(key)) { response.writeHead(503, headers).end(); return; }
    const data = kind => `data:image/webp;base64,${readFileSync(`${prefix}-${kind}.webp`).toString('base64')}`;
    response.writeHead(200, { ...headers, 'content-type': 'application/json', 'cache-control': 'no-store' }).end(JSON.stringify({ depth: data('depth'), blink: data('blink') }));
    return;
  }
  response.writeHead(200, { ...headers, 'content-type': 'image/webp', 'cache-control': 'no-store' }).end(readFileSync(file));
}).listen(PORT, '127.0.0.1', () => console.log(`Awakener painter ready on http://127.0.0.1:${PORT}`));
