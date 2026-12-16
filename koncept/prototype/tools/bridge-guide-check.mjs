// Muted, local-only walkthrough of all puzzle paths with the actual game engine.
import { createRequire } from 'node:module';
import { existsSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';
import { launch, freshPage } from './isolated-game.mjs';
const { webkit } = createRequire(import.meta.url)('playwright');
const shots = process.env.SHOTS;
const exercises = [
  ['trap', ['bulo','2 – 2'], ['emberhorn','2 – 0']],
  ['spark', ['pyrrit','0 – 3'], ['mirrow','3 – 3'], ['cindrel','6 – 3']],
  ['rescue', ['pebblo','3 – 0'], ['swashle','6 – 0']],
  ['draw', ['halowl','Leviarch costs 6'], ['flarrow','Leviarch costs 5']],
  ['read', ['leviarch','Try again'], ['gloamer','Exactly']],
];
function checkModes(copy) {
  for (const label of ['Live match','Rival deck','Play a friend → Play each other','Classic','Overtime']) {
    assert.ok(copy.includes(label), 'Missing guidance for '+label);
  }
  assert.doesNotMatch(copy,/bridge trials?/i);
  assert.match(copy,/live match(?:es)?, (?:a )?friendly duel(?:s)? (?:or|and) (?:a )?battle(?:s)? against (?:a )?saved deck/i);
}
async function walkthrough(browser,width,height) {
  const { page, errors } = await freshPage(browser,width,height,{ember:6},true,'',p =>
    p.addInitScript(() => {
      localStorage.setItem('animyth.collection.v3',JSON.stringify({starterOpened:6,matches:32,wins:52,cards:{pyrrit:{copies:1,finish:'foil'},mirrow:{copies:1,finish:'standard'}}}));
    }));
  page.setDefaultTimeout(7500);
  const click = selector => width < 500 ? page.locator(selector).tap() : page.locator(selector).click();
  const shot = async name => {
    if (shots) await page.screenshot({path:shots+'/'+name+'-'+width+'.png'});
  };
  await page.evaluate(()=>document.querySelector('#rulesDialog').showModal());
  await click('#rulesTab2');
  await click('[data-bridge-guide]');
  await page.waitForSelector('#guide-bridges');
  checkModes(await page.locator('#guide-bridges').textContent());
  const progress = () => page.evaluate(()=>JSON.stringify(Animyth.collection.read()));
  const before = await progress();
  assert.equal(await page.locator('.bridge-pairs summary').count(),8);
  for (const [topic,...answers] of exercises) {
    await click('[data-drill='+topic+']');
    for (const [id,score] of answers) {
      await click('[data-answer='+id+']');
      const actual = await page.locator('.bridge-feedback b').textContent();
      assert(actual.includes(score), topic+' '+id+' returned '+actual);
      assert.equal(await page.locator('.bridge-feedback[data-solved]').count(),id === answers.at(-1)[0] ? 1 : 0);
    }
    if (topic === 'spark') await shot('chain');
    if (topic === 'draw') await shot('delivery');
    assert.deepEqual(await page.locator('.bridge-workshop button, .bridge-puzzle').evaluateAll(elements =>
      elements.filter(el => el.scrollWidth > el.clientWidth+1 || el.getBoundingClientRect().right > innerWidth+1 || el.clientHeight<43).map(el=>el.textContent)),[]);
  }
  await click('.bridge-pairs details:first-child summary');
  await page.locator('.bridge-pairs details[open] p').last().scrollIntoViewIfNeeded();
  await shot('pairs');
  assert.equal(await progress(),before);
  await page.evaluate(()=>Animyth.ui.inspectLegend('pyrrit'));
  await page.locator('.bridge-note').waitFor();
  assert.match(await page.locator('.bridge-note').textContent(),/Solo & Rivals · 2 Power[\s\S]*Spark Trail[\s\S]*Classic · 3 Power · No ability/);
  await page.locator('[data-practice]').scrollIntoViewIfNeeded();
  await shot('legend');
  await click('[data-practice]');
  assert.equal(await page.locator('[data-drill][aria-pressed=true]').getAttribute('data-drill'),'spark');
  await click('[data-return-legend]');
  await page.locator('.bridge-note').waitFor();
  await page.evaluate(()=>{
    document.querySelector('#archiveDialog').close();
    document.querySelector('#rulesDialog').showModal();
  });
  await click('#rulesTab3');
  assert.match(await page.locator('#rulesBody .rules-chips').textContent(),/Tied in Rivals/);
  assert.match(await page.locator('#rulesBody .rules-fine').textContent(),/Solo, co-op and Classic battles have no overtime/);
  await click('[data-bridge-guide]');
  await page.waitForFunction(()=>{ const box = document.querySelector('#bridgeOvertime').getBoundingClientRect(); return box.top>0 && box.bottom<innerHeight; });
  await shot('overtime');
  await page.evaluate(()=>Animyth.book.show('deck'));
  const spark = page.locator('.deck-add[data-deck-card=pyrrit]');
  assert.match(await spark.getAttribute('aria-label'), /2 Power/);
  assert.match(await spark.getAttribute('aria-description'), /Spark Trail.*Classic · 3 Power/);
  assert.equal(await spark.locator('.card-ability-text b').textContent(), 'Spark Trail');
  assert.equal(await spark.locator('.stat-piece').first().textContent(), '2');
  const mirror = page.locator('.deck-add[data-deck-card=mirrow]');
  assert.match(await mirror.getAttribute('aria-description'), /Afterglow.*Classic.*Reflection/);
  assert.equal(await mirror.locator('.card-ability-text b').textContent(), 'Afterglow');
  assert.deepEqual(errors,[]);
  await page.close();
  console.log(browser.browserType().name(),width,height,'ok');
}
async function siteWalkthrough(browser,width,height) {
  const errors = [], root = fileURLToPath(new URL('../',import.meta.url));
  const page = await browser.newPage({viewport:{width,height},isMobile:width<500,hasTouch:width<500,reducedMotion:'reduce',serviceWorkers:'block'});
  const origin = 'http://127.0.0.1:8653';
  page.setDefaultTimeout(7500);
  page.on('pageerror',err=>errors.push(err.message));
  await page.context().route('**/*',route=>{
    const url = new URL(route.request().url());
    if(url.protocol==='blob:' && url.origin===origin) return route.continue();
    const path = resolve(root,'.'+url.pathname+(url.pathname.endsWith('/')?'index.html':''));
    if(url.origin!==origin || !path.startsWith(root) || route.request().method()!=='GET' || url.pathname.includes('/audio/')) return route.abort();
    return existsSync(path)&&statSync(path).isFile()?route.fulfill({path}):route.abort();
  });
  await page.addInitScript(()=>{
    globalThis.AudioContext = globalThis.webkitAudioContext = undefined;
    HTMLMediaElement.prototype.play = async function(){ this.muted = true; };
  });
  const check = async(selector,label) => {
    const loc = page.locator(selector).first();
    await loc.scrollIntoViewIfNeeded();
    await page.waitForFunction(sel=>getComputedStyle(document.querySelector(sel)).opacity==='1',selector);
    await page.evaluate(()=>document.fonts.ready);
    // Let the website's cross-document fade finish before following the next
    // internal link. Otherwise the browser can cancel an in-progress transition.
    await page.waitForTimeout(460);
    assert.deepEqual(await page.locator(selector).evaluateAll(nodes=>nodes.filter(el=>el.getBoundingClientRect().right>innerWidth+1 || el.scrollWidth>el.clientWidth+1).map(el=>el.textContent)),[]);
    if(shots) await page.screenshot({path:shots+'/'+label+'-'+width+'.png'});
  };
  await page.goto(origin+'/site/arena/#how',{waitUntil:'domcontentloaded'});
  await check('.arena-how .grow-rival li:first-child','arena');
  checkModes(await page.locator('#how').textContent());
  await page.locator('#how a[href="../legends/pyrrit/"]').click();
  await check('.power','spark');
  assert.match(await page.locator('.power').textContent(),/Solo & Rivals[\s\S]*Spark Trail[\s\S]*Classic · 3 Power · No ability/);
  await page.locator('.power a').click();
  await page.waitForURL(origin+'/site/arena/#how');
  await check('.arena-how .grow-rival li:nth-child(2)','overtimeSite');
  await page.locator('#how a[href="../legends/mirrow/"]').click();
  await check('.power','mirrow');
  assert.deepEqual(await page.locator('.power h3').allTextContents(),['Afterglow','Reflection']);
  await page.goto(origin+'/site/legends/halowl/',{waitUntil:'domcontentloaded'});
  await check('.power','halowl');
  assert.match(await page.locator('.power').textContent(),/draw 1 extra card/i);
  assert.deepEqual(errors,[]);
  await page.close();
  console.log(browser.browserType().name(),'site',width,height,'ok');
}
const safari = process.argv.includes('--webkit');
const browser = safari ? await webkit.launch() : await launch();
try {
  for (const [width,height] of safari ? [[390,740],[320,568]] : [[1440,900],[390,740],[320,568],[844,390]]) {
    if (process.argv.includes('--site')) await siteWalkthrough(browser,width,height);
    else await walkthrough(browser,width,height);
  }
} finally {
  await browser.close();
}
