// Test-only harness. Loopback and an empty disposable directory are mandatory.
import { realpathSync, mkdtempSync, writeFileSync, readFileSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve, join } from 'node:path';
import { createServer } from 'node:net';
import { execFileSync, fork } from 'node:child_process';
import { once } from 'node:events';
import { createHash } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';

const project = resolve(import.meta.dirname, '..');
const files = ['battle.js', 'cards.js', 'collection.js', 'tools/rival-server.mjs', 'tools/rival-live.mjs', 'tools/rival-coop.mjs'];
const git = args => execFileSync('git', args, { cwd: project, maxBuffer: 8e6 });

export function isolatedArena(rollback = false) {
  const dir = mkdtempSync(join(realpathSync(tmpdir()), 'animyth-local-arena-')), database = join(dir, 'rival.sqlite');
  // Pin the pre-migration binary, even after the candidate has become HEAD.
  const rollbackCommit = rollback ? git(['rev-parse', '--verify', '7168f05dadb3478322753aef4cc5d6ecdae67d44^{commit}']).toString().trim() : null;
  const digest = createHash('sha256');
  for (const edition of rollback ? ['candidate', 'previous'] : ['candidate']) {
    mkdirSync(join(dir, edition, 'tools'), { recursive: true });
    for (const file of edition === 'candidate' ? files.concat('tools/activity.mjs','tools/profile-stats.mjs','tools/cohorts.mjs','tools/live-pool.mjs','tools/live-opponents.mjs') : files) {
      const buffer = edition === 'candidate' ? readFileSync(join(project, file)) : git(['show', rollbackCommit + ':koncept/prototype/' + file]);
      if (edition === 'candidate') digest.update(buffer);
      writeFileSync(join(dir, edition, file), buffer);
    }
  }
  writeFileSync(join(dir, 'meter.mjs'), `
    import {monitorEventLoopDelay} from 'node:perf_hooks';
    const meter = monitorEventLoopDelay({resolution:10}); meter.enable();
    setInterval(() => process.send({cpu:process.cpuUsage(), rss:process.memoryUsage().rss,
      seconds:process.uptime(), maxLoopMs:meter.max/1e6, p99LoopMs:meter.percentile(99)/1e6}), 1000).unref();
  `);
  let child;
  async function stop() {
    if (!child || child.exitCode !== null || child.signalCode !== null) return;
    const finished = once(child, 'exit');
    child.kill('SIGTERM'); await finished; child = undefined;
  }
  function inspect(fn) {
    const db = new DatabaseSync(database, { readOnly: true });
    try { return fn(db); } finally { db.close(); }
  }
  async function start(edition = 'candidate') {
    await stop();
    const probe = createServer().listen(0, '127.0.0.1');
    await once(probe, 'listening'); const { port } = probe.address();
    await new Promise(done => probe.close(done));
    const cwd = join(dir, edition);
    child = fork(join(cwd, 'tools/rival-server.mjs'), [], {
      cwd, env: { ANIMYTH_WAY_HOME: '0', RIVAL_PORT: String(port), RIVAL_DB: database, RIVAL_MAIL: 'off', RIVAL_SITE: 'http://127.0.0.1' },
      stdio: ['ignore', 'pipe', 'inherit', 'ipc'], execArgv: ['--disable-warning=ExperimentalWarning', '--import', join(dir, 'meter.mjs')],
    });
    let metrics = {};
    child.on('message', data => { metrics = data; });
    await new Promise((ok, fail) => {
      child.stdout.on('data', data => { if (data.toString().includes('Rival server ready')) ok(); });
      child.once('exit', code => fail(new Error('Local server exited ' + code)));
    });
    return { origin: 'http://127.0.0.1:' + port, meter: () => metrics };
  }
  return { start, stop, inspect, rollbackCommit, digest: digest.digest('hex'),
    async close() { await stop(); rmSync(dir, { recursive: true }); } };
}

// Defense in depth for WebKit as well as --mute-audio in Chromium. Tests never change system volume.
export async function mutePage(page) {
  await page.addInitScript(() => {
    window.addEventListener('animyth:boot', () => {
      if (window.Animyth?.soundscape?.on()) Animyth.soundscape.muteToggle();
    });
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function() { this.muted = true; return play.call(this); };
    if (window.AudioNode) {
      const connect = AudioNode.prototype.connect;
      AudioNode.prototype.connect = function(target, ...rest) {
        if (target === this.context.destination) return target;
        return connect.call(this,target,...rest);
      };
    }
  });
}
