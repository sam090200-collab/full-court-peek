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