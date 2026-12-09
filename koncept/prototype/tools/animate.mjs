// Turn one painted key frame into a short film clip. Usage: node tools/animate.mjs <frame.webp|png|jpg> <out.mp4> <direction…>
// Run from a folder at or below the one holding .env (GEMINI_API_KEY). The key is never printed.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const env = ['.env', '../.env', '../../.env'].find(existsSync);
const key = readFileSync(env, 'utf8').split('\n').find(r => /^\s*GEMINI_API_KEY\s*=/.test(r)).split('=').slice(1).join('=').trim().replace(/^["']|["']$/g, '');
const [,, image, out, ...words] = process.argv;
const mime = image.endsWith('.png') ? 'image/png' : image.endsWith('.webp') ? 'image/webp' : 'image/jpeg';
const api = 'https://generativelanguage.googleapis.com/v1beta/interactions';
const name = out.split('/').pop();
for (let attempt = 1; attempt <= 3; attempt++) {
  let r = await fetch(api, { method: 'POST', headers: { 'x-goog-api-key': key, 'content-type': 'application/json' },
    body: JSON.stringify({ model: 'gemini-omni-1.2-flash', input: [{ type: 'text', text: words.join(' ') }, { type: 'image', mime_type: mime, data: readFileSync(image).toString('base64') }], response_modalities: ['video'] }) });
  let j = await r.json();
  for (let i = 0; r.ok && i < 80 && j.status && !['completed', 'failed', 'cancelled'].includes(j.status); i++) { await new Promise(w => setTimeout(w, 6000)); r = await fetch(`${api}/${j.id}`, { headers: { 'x-goog-api-key': key } }); j = await r.json(); }
  const video = (j.steps ?? []).flatMap(s => s.content ?? []).find(c => c.type === 'video');
  if (video?.data) { writeFileSync(out, Buffer.from(video.data, 'base64')); console.log(name, 'ok'); process.exit(0); }
  console.log(name, 'attempt', attempt, 'failed', (j.error?.message ?? j.status ?? '').toString().slice(0, 200));
}
process.exit(1);
