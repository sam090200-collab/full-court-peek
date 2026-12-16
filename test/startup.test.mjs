import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { DeferredStart } from '../src/startup.js';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('start control stays available during loading and queues one start until warmup finishes', () => {
  assert.match(html, /<button id="start" class="big">/);
  assert.doesNotMatch(html.match(/<button id="start"[^>]*>/)[0], /disabled/);
  assert.match(main, /Warming up/);

  const starts = [];
  const start = new DeferredStart(() => starts.push('game'));
  assert.equal(start.request(), false, 'a request during loading waits for readiness');
  assert.equal(start.request(), false, 'repeated early requests remain queued once');
  assert.deepEqual(starts, []);
  assert.equal(start.markReady(), true, 'readiness flushes the remembered request');
  assert.deepEqual(starts, ['game']);
  assert.equal(start.markReady(), false);
  assert.equal(start.request(), false, 'a started game cannot be started a second time');
  assert.deepEqual(starts, ['game']);
});

test('online readiness waits for loaded models and prepared scene, then TIP-OFF waits for game_start', () => {
  const modelLoad = main.indexOf('const [usP, themP, cp, mp] = await Promise.all');
  const readyAfterLoad = main.indexOf('assetsReady = true;', modelLoad);
  const readySend = main.indexOf('sendOnlineReady();', readyAfterLoad);
  const beginMatch = main.slice(main.indexOf('function beginOnlineMatch'), main.indexOf('\nfunction handleOnlineMessage'));
  const gameStart = main.slice(main.indexOf("case 'game_start':"), main.indexOf("case 'choice_result':"));

  assert.ok(modelLoad >= 0, 'all player and coach models are awaited together');
  assert.ok(readyAfterLoad > modelLoad, 'the client is marked ready only after model and scene warmup');
  assert.ok(readySend > readyAfterLoad, 'online ready is sent after asset readiness');
  assert.doesNotMatch(beginMatch, /newOnlineGame\(\)/, 'matching does not bypass the server countdown');
  assert.match(gameStart, /newOnlineGame\(\)/, 'TIP-OFF starts only on the server game_start event');
  assert.match(main, /new DeferredStart\(\(\) => \{ if \(!G\.online\) newGame\(false\); \}\)/, 'queued single-player starts cannot interrupt an online match');
  assert.match(main, /LOADING TIMEOUT · A PLAYER DID NOT FINISH LOADING/);
});