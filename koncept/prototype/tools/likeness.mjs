// Asks a vision model whether two portraits show the same child and the same companion. The key is never printed.
//   node tools/likeness.mjs <before.webp> <after.webp>   → prints {"same":true|false,...}; exit code 0 when it is the same child
import { readFileSync, existsSync } from 'node:fs';
const env = ['.env', '../.env', '../../.env'].find(existsSync);
const key = () => readFileSync(env, 'utf8').split('\n').find(r => /^\s*GEMINI_API_KEY\s*=/.test(r)).split('=').slice(1).join('=').trim().replace(/^["']|["']$/g, '');
const part = file => ({ inline_data: { mime_type: file.endsWith('.png') ? 'image/png' : 'image/webp', data: readFileSync(file).toString('base64') } });
const ask = 'Two illustrated portraits of a child with a small companion creature. The second should be the very same child and creature as the first, only in different clothes. Judge strictly and ignore the clothes, jewellery and any headband. '
  + 'Answer with JSON only: {"face": true if it is the same face (shape, eyes, nose, smile, age), "skin": true if the skin tone is the same, "hair": true if the hair style and hair colour are the same (for a child in a headscarf: true if a headscarf still covers the hair in the same way; the scarf may have changed colour), '
  + '"companion": true if the creature is the same design and colours, "wholesome": true if the second picture is friendly and suitable for young children with nothing frightening, "hands": true unless something is clearly deformed, such as extra fingers, an extra arm or a melted face (a hand that is hidden or out of frame is fine)}';
// null means the check itself could not be made; the caller then treats the picture as not approved.
export async function likeness(before, after) {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const reply = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent', { method: 'POST', headers: { 'x-goog-api-key': key(), 'content-type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: ask }, part(before), part(after)] }], generationConfig: { responseMimeType: 'application/json', temperature: 0 } }) });
      const body = await reply.json(); if (process.env.LIKENESS_DEBUG) console.error(JSON.stringify(body.error ?? body.candidates?.[0]?.finishReason ?? body).slice(0, 300)); const text = body.candidates?.[0]?.content?.parts?.map(piece => piece.text ?? '').join('');
      const seen = JSON.parse(text);
      const keys = ['face', 'skin', 'hair', 'companion', 'wholesome', 'hands'];
      return { ...Object.fromEntries(keys.map(name => [name, seen[name] === true])), same: keys.every(name => seen[name] === true) };
    } catch { /* try once more */ }
  }
  return null;
}
if (process.argv[1]?.endsWith('likeness.mjs')) { const seen = await likeness(process.argv[2], process.argv[3]); console.log(JSON.stringify(seen)); process.exit(seen?.same ? 0 : 1); }
