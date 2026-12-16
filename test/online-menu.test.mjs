import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { OnlineMenuFlow, resolveDuelUrl, sanitizeRoomCode } from '../src/online-menu.js';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

class FakeClock {
  now = 0;
  nextId = 0;
  timers = [];

  setTimeout(callback, delay) {
    const timer = { id: ++this.nextId, at: this.now + delay, callback };
    this.timers.push(timer);
    return timer.id;
  }

  clearTimeout(id) {
    this.timers = this.timers.filter((timer) => timer.id !== id);
  }

  advance(delay) {
    const target = this.now + delay;
    while (true) {
      this.timers.sort((a, b) => a.at - b.at || a.id - b.id);
      const timer = this.timers.find((entry) => entry.at <= target);
      if (!timer) break;
      this.timers = this.timers.filter((entry) => entry !== timer);
      this.now = timer.at;
      timer.callback();
    }
    this.now = target;
  }
}

test('online entry stays disabled without DUEL_URL and the URL parameter can enable it', () => {
  assert.equal(resolveDuelUrl('', ''), '');
  assert.equal(resolveDuelUrl('wss://default.example', '?duel=wss%3A%2F%2Fmatch.example'), 'wss://match.example');
  assert.equal(resolveDuelUrl('https://not-a-websocket.example', ''), '');
  assert.match(main, /const DUEL_URL = '';/);
  assert.match(html, /id="onlineEntry"[^>]*hidden/);
  assert.match(main, /if \(!PLAIN && !ONLINE_URL\)[\s\S]*scouting\.local\.js/);
  assert.match(main, /if \(G\.online\) return endOnlineMatch/);
  assert.match(main, /if \(saved \|\| G\.online\) return/);
});

test('online menu switches between nickname and menu views and can close back to title', () => {
  const flow = new OnlineMenuFlow();

  assert.equal(flow.open(''), 'nickname');
  assert.equal(flow.opened, true);
  assert.equal(flow.open('JRD'), 'menu');
  flow.close();
  assert.equal(flow.opened, false);
  assert.equal(flow.view, 'closed');
  assert.match(main, /ui\.el\.onlineEntry\.addEventListener\('click', openOnlinePanel\)/);
  assert.match(main, /e\.code === 'KeyO'.*openOnlinePanel/);
});

test('quick match shows the 15-second fallback message and then starts the local game', () => {
  const clock = new FakeClock();
  const countdowns = [];
  let fallbackMessage = false;
  let startedOffline = false;
  const flow = new OnlineMenuFlow({
    setTimeout: clock.setTimeout.bind(clock),
    clearTimeout: clock.clearTimeout.bind(clock),
    onCountdown: (seconds) => countdowns.push(seconds),
    onFallbackMessage: () => { fallbackMessage = true; },
    onFallback: () => { startedOffline = true; },
  });
  flow.open('JRD');
  assert.equal(flow.startQueue(), true);
  clock.advance(14_999);
  assert.equal(fallbackMessage, false);
  assert.equal(countdowns.at(-1), 14);
  clock.advance(1);
  assert.equal(fallbackMessage, true);
  assert.equal(startedOffline, false);
  clock.advance(1_100);
  assert.equal(startedOffline, true);
});

test('room code input removes ambiguous characters and limits valid letters to four', () => {
  assert.equal(sanitizeRoomCode('a0o1i-bcdef'), 'ABCD');
  assert.equal(sanitizeRoomCode('x y!'), 'XY');
});

test('pro room host and queue events display their current lobby status', () => {
  assert.match(main, /Your pro room \$\{code\} · 0 waiting/);
  assert.match(main, /You are #\$\{position\} in line/);
  assert.match(main, /challenge_waiting/);
  assert.match(main, /onlineClient\.on\('room_code',[\s\S]*?setOnlineShareCode\(code\)/);
});

test('cancelled online flow leaves the existing single-player start path intact', () => {
  const start = main.match(/function anyKeyStart\(\) \{[\s\S]*?\n\}/)?.[0];
  assert.ok(start);
  assert.match(start, /if \(G\.mode === 'attract'.*newGame\(false\)/);
});