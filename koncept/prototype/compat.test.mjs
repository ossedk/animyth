import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';

const script = readFileSync(new URL('./compat.js', import.meta.url), 'utf8');
const old = createContext({});
runInContext(`for (const [owner, names] of [[Array.prototype, ['at','findLast','findLastIndex','toReversed','toSorted']],
  [String.prototype, ['at','replaceAll']], [Object, ['hasOwn']]]) for (const name of names) delete owner[name];
  delete globalThis.structuredClone;`, old);
assert.equal(runInContext('[].toReversed', old), undefined);
runInContext(script, old);
const run = code => JSON.parse(runInContext(`JSON.stringify((() => { ${code} })())`, old));

test('an older browser gets the functions the game uses, with the same answers', () => {
  assert.deepEqual(run('const a=[3,1,2]; return [a.toReversed(), a.toSorted((x,y)=>x-y), a, a.at(-1), a.at(0), "abc".at(-1)]'),
    [[2, 1, 3], [1, 2, 3], [3, 1, 2], 2, 3, 'c']);
  assert.deepEqual(run('const a=[1,4,6,7]; return [a.findLast(x=>x%2===0), a.findLastIndex(x=>x%2===0), a.findLastIndex(x=>x>9)]'), [6, 2, -1]);
  assert.deepEqual(run('return ["a-b-c".replaceAll("-"," "), Object.hasOwn({a:1},"a"), Object.hasOwn({},"toString")]'), ['a b c', true, false]);
});
test('a copied match state shares nothing with the original', () => {
  assert.deepEqual(run(`const s={sides:[{hand:['ombi']}],n:Infinity,none:undefined}; s.self=s; const c=structuredClone(s);
    c.sides[0].hand.push('tovo'); return [s.sides[0].hand, c.sides[0].hand, c.n===Infinity, 'none' in c, c.self===c]`),
  [['ombi'], ['ombi', 'tovo'], true, true, true]);
});
test('nothing extra turns up when a list is looped over, and a modern browser keeps its own functions', () => {
  assert.deepEqual(run('const seen=[]; for (const key in [1]) seen.push(key); return seen'), ['0']);
  const modern = createContext({});
  assert.equal(runInContext('const mine=Array.prototype.toReversed;' + script + ';mine===Array.prototype.toReversed', modern), true);
});
test('the game loads it before every other script', () => {
  const page = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
  assert.match(page.match(/data-game-script href="([^"]+)/)[1], /^compat\.js/);
});
