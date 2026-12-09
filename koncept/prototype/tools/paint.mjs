// Paint one picture with the image model. Usage: node tools/paint.mjs <out.png> <aspect> <ref1,ref2|-> <prompt…>
// Run from the folder that holds .env (GEMINI_API_KEY). The key is never printed.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const env = ['.env', '../.env', '../../.env'].find(existsSync);
const key = readFileSync(env, 'utf8').split('\n').find(r => /^\s*GEMINI_API_KEY\s*=/.test(r)).split('=').slice(1).join('=').trim().replace(/^["']|["']$/g, '');
const [,, out, aspect, refs, ...words] = process.argv;
const mime = f => f.endsWith('.png') ? 'image/png' : f.endsWith('.webp') ? 'image/webp' : 'image/jpeg';
const parts = [{ text: words.join(' ') }, ...(refs === '-' ? [] : refs.split(',').map(f => ({ inline_data: { mime_type: mime(f), data: readFileSync(f).toString('base64') } })))];
for (let attempt = 1; attempt <= 3; attempt++) {
  const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3-pro-image:generateContent', { method: 'POST', headers: { 'x-goog-api-key': key, 'content-type': 'application/json' },
    body: JSON.stringify({ contents: [{ parts }], generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: aspect, imageSize: '2K' } } }) });
  const j = await r.json(); const p = j.candidates?.[0]?.content?.parts?.find(x => x.inlineData ?? x.inline_data);
  if (p) { writeFileSync(out, Buffer.from((p.inlineData ?? p.inline_data).data, 'base64')); console.log(out.split('/').pop(), 'ok'); process.exit(0); }
  console.log(out.split('/').pop(), 'attempt', attempt, 'failed', (j.error?.message ?? JSON.stringify(j)).slice(0, 160));
}
process.exit(1);
