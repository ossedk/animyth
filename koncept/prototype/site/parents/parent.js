// A parent's e-mail for a save code. Typed here by a grown-up, never in the game.
// The address is sent to our server only to deliver the mail; the server keeps a scrambled form of it, not the address.
(() => {
  const box = document.querySelector('.parent-mail');
  if (!box) return;
  const api = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? 'http://127.0.0.1:8766/rival' : box.dataset.api;
  const note = box.querySelector('.parent-note');
  const say = (text, kind = '') => { note.textContent = text; note.dataset.kind = kind; if (text) note.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
  async function ask(path, body) {
    const response = await fetch(api + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    return { status: response.status, answer: await response.json().catch(() => ({})) };
  }
  const trouble = status => status === 429 ? 'That was several tries in a short while. Please wait an hour and try again.'
    : status === 503 ? 'Mail is not available right now. Nothing was stored. Please try again later.'
    : 'We could not reach the server. Nothing was stored. Please try again in a moment.';
  const done = {
    add: 'Check your inbox. We sent a link to that address; open it within 24 hours to finish. Nothing is kept until you do. If no mail comes, look in the spam folder.',
    lost: 'If that address is connected to a save, a new save code is on its way to it. Look in the spam folder too.',
    remove: 'If that address is connected to a save, a mail with a removal link is on its way to it.',
  };
  box.addEventListener('submit', async event => {
    event.preventDefault();
    const form = event.target, kind = form.dataset.kind, button = form.querySelector('button'), data = Object.fromEntries(new FormData(form));
    button.disabled = true; say('');
    try {
      const { status, answer } = await ask('/parent/' + kind, data);
      if (status === 200) { say(done[kind], 'good'); form.reset(); }
      else if (kind === 'add' && status === 404) say('That save code is not known. Check the twelve characters in the game under Save, and try again.', 'bad');
      else if (status === 400) say(kind === 'add' ? 'Please type the whole save code (twelve characters) and a full e-mail address.' : 'Please type a full e-mail address.', 'bad');
      else say(trouble(status), 'bad');
      void answer;
    } catch { say(trouble(0), 'bad'); }
    button.disabled = false;
  });
  // The link from a mail lands here.
  const token = new URLSearchParams(location.search).get('confirm');
  if (token) {
    history.replaceState(null, '', location.pathname + '#save');
    say('One moment…');
    ask('/parent/confirm', { token }).then(({ status, answer }) => {
      if (status === 200 && answer.removed) say('Your e-mail is removed. We no longer hold anything about it. The saved game itself is untouched.', 'good');
      else if (status === 200) say('Your e-mail is connected. If the save code is ever lost, choose "The code is lost" below and a new one is sent to you.', 'good');
      else if (status === 404) say('This link is used or more than 24 hours old. Fill in the form again to get a new one.', 'bad');
      else say(trouble(status), 'bad');
    }, () => say(trouble(0), 'bad'));
  }
})();
