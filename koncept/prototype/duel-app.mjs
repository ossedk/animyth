import { createDuelWorld } from './duel-world.mjs';

const {
  legends, create, other, canUse, apply, reply,
} = globalThis.AnimythDuel;
const { soundscape, cards } = globalThis.Animyth;
const get = id => document.getElementById(id);
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#mark-${name}"/></svg>`;
const buttons = [...document.querySelectorAll('#commands [data-action]')];
const picks = [...document.querySelectorAll('[data-pick]')];
let world;
let game = create();
let started = false;
let busy = false;
let available = true;
let battleStatus = '';
let generation = 0;
const note = get('impactNote');
const stage = get('stage');
try {
  world = createDuelWorld(get('world'));
  stage.dataset.renderer = 'ready';
} catch (error) {
  available = false;
  get('unsupported').hidden = false;
  console.warn('3D-duellen kunne ikke startes.', error);
}
get('world').addEventListener('arena-unavailable', () => {
  available = false;
  get('unsupported').hidden = false;
  stage.dataset.renderer = 'interrupted';
  render();
});
get('world').addEventListener('arena-restored', () => {
  available = true;
  get('unsupported').hidden = true;
  stage.dataset.renderer = 'ready';
  reset();
});

function announce(message, visual = false) {
  get('announcement').textContent = message;
  if (visual) note.textContent = message;
}

for (const id of Object.keys(legends)) {
  const name = legends[id].name;
  get(id + 'Hud').innerHTML = `<div class="hud-title">
    <button class="fighter-name" type="button" data-card="${id}" aria-label="Se ${name}s kort">${name} ${icon('card')}</button>
    <span class="fighter-role" data-role></span>
  </div>
  <div class="health-track" role="meter" aria-label="${name}s liv" aria-valuemin="0"><div class="health-fill"></div></div>
  <div class="hud-stats"><span data-health></span><strong data-status></strong></div>`;
}

function render() {
  const { player, units } = game;
  for (const id of Object.keys(legends)) {
    const { life, maximum, awake, shield, counter } = units[id];
    const hud = get(id + 'Hud');
    hud.querySelector('[data-role]').textContent = id === player ? 'Dig' : 'Modstander';
    hud.querySelector('[data-health]').textContent = `${life} / ${maximum} liv`;
    const status = [awake ? 'Opvågnet' : '', shield ? 'Skjold' : '', counter ? 'Modslag +2' : ''].filter(Boolean).join(' · ');
    hud.querySelector('[data-status]').textContent = status;
    const meter = hud.querySelector('.health-track');
    meter.setAttribute('aria-valuenow', String(life));
    meter.setAttribute('aria-valuemax', String(maximum));
    meter.style.setProperty('--life', 100 * life / maximum + '%');
  }
  get('intro').hidden = started;
  get('play').hidden = !started;
  get('reset').hidden = !started;
  get('reset').disabled = busy;
  get('enter').disabled = busy || !available;
  get('turn').textContent = game.winner ? 'Afsluttet' : `Runde ${game.turn}`;
  get('actionPrompt').textContent = battleStatus || (busy ? 'Duellen er i gang.' : `Hvad gør ${legends[player].name}?`);
  const actor = legends[player];
  for (const button of buttons) {
    const action = button.dataset.action;
    button.querySelector('strong').textContent = actor[action === 'attack' ? 'strike' : action];
    button.disabled = !available || !started || busy || !canUse(game, player, action);
    if (action === 'attack') button.title = `Angreb med ${actor.attack + (units[player].awake ? 2 : 0) + (units[player].counter ? 2 : 0)} kraft`;
    if (action === 'guard') button.title = `Modstå op til ${actor.defense} skade, og få +2 på dit næste angreb`;
    if (action === 'wake') button.title = 'Få +3 liv og +2 angreb resten af duellen';
  }
  get('wakeLabel').textContent = units[player].awake ? 'Opvågnet' : game.turn < 2 ? 'Fra runde 2' : 'Opvågning';
  for (const pick of picks) pick.setAttribute('aria-pressed', String(pick.dataset.pick === player));
}

function reset() {
  generation += 1;
  world?.reset();
  game = create(game.player);
  busy = false;
  started = false;
  battleStatus = '';
  note.textContent = '';
  get('resultCover').hidden = true;
  render();
  get('enter').focus({ preventScroll: true });
  announce('Vælg en legende og start en ny duel.');
}

async function start() {
  if (busy || started || !world) return;
  const token = generation;
  soundscape.start();
  busy = true;
  started = true;
  battleStatus = 'Legenderne træder ud af kortene.';
  render();
  announce(battleStatus, true);
  await world.run('intro', undefined, { notify: soundscape.duelCue });
  if (generation !== token) return;
  note.textContent = '';
  busy = false;
  battleStatus = '';
  render();
  buttons[0].focus({ preventScroll: true });
  announce(`${legends[game.player].name} er klar. Vælg et angreb eller forsvar.`);
}

async function animateAction(id, type) {
  const { next, damage, guarded } = apply(game, id, type);
  const title = legends[id];
  const move = title[type === 'attack' ? 'strike' : type];
  battleStatus = title.name + ' · ' + move;
  render();
  announce(battleStatus, true);
  let updated = false;
  const update = () => {
    if (updated) return;
    updated = true;
    game = next;
    render();
    let message = '';
    if (type === 'attack') {
      message = `${legends[other(id)].name} tager ${damage} skade${guarded ? ' gennem skjoldet' : ''}.`;
    } else if (type === 'wake') {
      message = `${title.name} vågner · +3 liv og +2 angreb.`;
    } else message = `${title.name} er klar til at tage imod næste træf.`;
    announce(message, true);
  };
  await world.run(type, id, { guarded, notify(kind, actor) {
    soundscape.duelCue?.(kind, actor);
    if (kind === 'impact' || kind === 'awake' || kind === 'guard') update();
  } });
  update();
}

async function act(type) {
  if (!started || busy || !canUse(game, game.player, type)) return;
  const player = game.player;
  const opponent = other(player);
  busy = true;
  await animateAction(player, type);
  if (!game.winner) await animateAction(opponent, reply(game, opponent));
  if (game.winner) {
    await world.run('result', other(game.winner), { notify: soundscape.duelCue });
    const text = game.winner === player ? 'Du vandt duellen' : legends[game.winner].name + ' vandt duellen';
    get('winner').textContent = text;
    get('resultCover').hidden = false;
    soundscape.finish(game.winner === player ? 1 : -1);
    note.textContent = '';
    battleStatus = text;
    busy = false;
    render();
    get('replay').focus({ preventScroll: true });
    announce(text);
    return;
  }
  game = { ...game, turn: game.turn + 1 };
  busy = false;
  battleStatus = '';
  note.textContent = '';
  render();
  const active = buttons.find(button => button.dataset.action === type && !button.disabled) ?? buttons[0];
  active.focus({ preventScroll: true });
}

function inspect(id) {
  const card = cards[id];
  const profile = legends[id];
  const faction = id === 'ombi' ? 'ember' : 'bastion';
  get('cardDisplay').innerHTML = `<div class="card-view"><article class="collection-card ${faction}">
    <img class="frame" src="assets/duel-frame-${id}.webp" alt="">
    <div class="portrait"><img src="assets/${id === 'ombi' ? 'duel-ombi-art.webp' : card.art}" alt=""></div>
    <header class="crest"><b aria-label="Pris ${card.cost}">${card.cost}</b><span>${card.name}</span>${icon(faction)}</header>
    <div class="effect"><span>${profile.faction} · ${profile.trigger}</span><h2>${profile.ability}</h2><p>${card.ability.text}</p><b aria-label="Kraft ${card.power}">${card.power}</b></div>
  </article><p class="card-lore">“${profile.lore}”</p></div>`;
  get('cardDialog').showModal();
}

get('enter').addEventListener('click', start);
get('replay').addEventListener('click', reset);
get('reset').addEventListener('click', reset);
get('audio').disabled = !soundscape.supported;
get('audio').addEventListener('click', () => {
  const enabled = soundscape.muteToggle();
  get('audio').setAttribute('aria-pressed', String(enabled));
  get('audio').innerHTML = icon(enabled ? 'volume' : 'muted');
});
for (const button of picks) {
  button.addEventListener('click', () => {
    if (started || busy) return;
    game = create(button.dataset.pick);
    render();
  });
}
for (const button of buttons) button.addEventListener('click', () => act(button.dataset.action));
get('duelHud').addEventListener('click', event => {
  const button = event.target.closest('[data-card]');
  if (button) inspect(button.dataset.card);
});
get('cardDisplay').addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const card = event.target.closest('.collection-card');
  if (!card) return;
  const bounds = card.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - .5;
  const y = (event.clientY - bounds.top) / bounds.height - .5;
  card.style.setProperty('--card-y', x * 10 + 'deg');
  card.style.setProperty('--card-x', y * -8 + 'deg');
});
get('cardDisplay').addEventListener('pointerout', event => {
  const card = event.target.closest('.collection-card');
  if (!card || card.contains(event.relatedTarget)) return;
  card.style.removeProperty('--card-y');
  card.style.removeProperty('--card-x');
});
render();
