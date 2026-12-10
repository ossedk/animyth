// Builds a creature story film from a shots.json: key frames with Nano Banana 3, then motion with Gemini Omni.
//   node tools/story-film.mjs frames ../story-films/kazrith [shot-id…]   paint key frames (skips existing)
//   node tools/story-film.mjs clips  ../story-films/kazrith [shot-id…]   animate frames into clips (skips existing)
// Reads GEMINI_API_KEY from .env in this folder or above; the key is never printed.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const env = ['.env', '../.env', '../../.env', '../../../.env'].find(existsSync);
const key = readFileSync(env, 'utf8').split('\n').find(r => /^\s*GEMINI_API_KEY\s*=/.test(r)).split('=').slice(1).join('=').trim().replace(/^["']|["']$/g, '');
const [,, mode, dir, ...only] = process.argv;
const film = JSON.parse(readFileSync(join(dir, 'shots.json'), 'utf8'));
const shots = film.shots.filter(s => !only.length || only.includes(s.id));
const base = 'https://generativelanguage.googleapis.com/v1beta';
const imageModel = process.env.IMAGE_MODEL ?? 'gemini-nano-banana-3';
const videoModel = process.env.VIDEO_MODEL ?? 'gemini-omni-1.2-flash';
const mime = f => f.endsWith('.png') ? 'image/png' : f.endsWith('.webp') ? 'image/webp' : 'image/jpeg';
const file = ref => ref.includes('/') ? join(dir, ref) : join(dir, 'refs', ref);
const headers = { 'x-goog-api-key': key, 'content-type': 'application/json' };

async function paint(shot) {
  const out = join(dir, 'frames', `${shot.id}.png`);
  if (existsSync(out)) return console.log(shot.id, 'frame exists');
  const parts = [{ text: `${shot.frame}\n\n${film.style}\nThe attached images are character and style references: match the characters' design and the painted look, not their framing.` },
    ...shot.refs.map(file).filter(existsSync).map(f => ({ inline_data: { mime_type: mime(f), data: readFileSync(f).toString('base64') } }))];
  for (let attempt = 1; attempt <= 3; attempt++) {
    const r = await fetch(`${base}/models/${imageModel}:generateContent`, { method: 'POST', headers,
      body: JSON.stringify({ contents: [{ parts }], generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: '16:9', imageSize: '2K' } } }) });
    const j = await r.json().catch(() => ({}));
    const p = j.candidates?.[0]?.content?.parts?.find(x => x.inlineData ?? x.inline_data);
    if (p) { writeFileSync(out, Buffer.from((p.inlineData ?? p.inline_data).data, 'base64')); return console.log(shot.id, 'frame ok'); }
    console.log(shot.id, 'frame attempt', attempt, 'failed', (j.error?.message ?? JSON.stringify(j)).slice(0, 200));
  }
}

async function animate(shot) {
  const frame = join(dir, 'frames', `${shot.id}.png`), out = join(dir, 'clips', `${shot.id}.mp4`);
  if (existsSync(out)) return console.log(shot.id, 'clip exists');
  if (!existsSync(frame)) return console.log(shot.id, 'no frame yet');
  const text = `${shot.motion} Start exactly from this image and keep its painted 3D animated-feature style and the exact character designs. Smooth cinematic camera, no cuts, no text, no subtitles, no people talking.`;
  const api = `${base}/interactions`;
  for (let attempt = 1; attempt <= 3; attempt++) {
    let r = await fetch(api, { method: 'POST', headers, body: JSON.stringify({ model: videoModel,
      input: [{ type: 'text', text }, { type: 'image', mime_type: 'image/png', data: readFileSync(frame).toString('base64') }], response_modalities: ['video'] }) });
    let j = await r.json().catch(() => ({}));
    for (let i = 0; r.ok && i < 100 && j.status && !['completed', 'failed', 'cancelled'].includes(j.status); i++) {
      await new Promise(w => setTimeout(w, 6000)); r = await fetch(`${api}/${j.id}`, { headers }); j = await r.json().catch(() => ({}));
    }
    const video = (j.steps ?? []).flatMap(s => s.content ?? []).find(c => c.type === 'video');
    if (video?.data) { writeFileSync(out, Buffer.from(video.data, 'base64')); return console.log(shot.id, 'clip ok'); }
    console.log(shot.id, 'clip attempt', attempt, 'failed', (j.error?.message ?? j.status ?? '').toString().slice(0, 200));
  }
}

const pool = async (work, width) => { const queue = [...shots]; await Promise.all(Array.from({ length: width }, async () => { while (queue.length) await work(queue.shift()); })); };
// Frames run in order unless PARALLEL is set: a shot may use an earlier frame as a reference.
if (mode === 'frames') await pool(paint, process.env.PARALLEL ? 4 : 1);
else if (mode === 'clips') await pool(animate, 4);
else console.log('usage: frames|clips <dir> [shot-id…]');
