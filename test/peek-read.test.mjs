import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const coach = readFileSync(new URL('../src/coach.js', import.meta.url), 'utf8');
const number = (source, pattern) => Number(source.match(pattern)[1]);

test('even the shortest turn late in the game leaves time to read one play', () => {
  const reveal = number(main, /reveal: ([\d.]+),/), next = number(main, /revealNext: ([\d.]+),/);
  const shortest = number(coach, /AWAY = Object\.freeze\(\[([\d.]+),/) * (1 - 0.25);
  assert.ok(shortest >= reveal + 0.5, `${shortest}s turn, ${reveal}s read plus half a second to react`);
  assert.ok(next > reveal, 'reading one play further stays the greedy choice');
});

test('every new call gives a chance to peek soon', () => {
  assert.match(main, /'call', false\); coach\.turnSoon\(1\.2\);/);
  const turnSoon = new Function('sec', coach.match(/turnSoon\(sec\) \{(.*)\}/)[1]);
  const watching = { state: 'watch', t: 4 }, away = { state: 'away', t: 4 };
  turnSoon.call(watching, 1.2); turnSoon.call(away, 1.2);
  assert.equal(watching.t, 1.2); assert.equal(away.t, 4, 'a turn already under way is not cut short');
});