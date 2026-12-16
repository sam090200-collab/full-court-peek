import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const coach = readFileSync(new URL('../src/coach.js', import.meta.url), 'utf8');

test('coach board uses a pulsing green edge frame only while turned away', () => {
  assert.match(coach, /this\.glow = new THREE\.Group\(\)/);
  assert.match(coach, /const frameBars = \[/);
  assert.match(coach, /bar\.layers\.enable\(BLOOM_LAYER\)/);
  assert.match(coach, /this\.glow\.visible = st === 'away'/);
  assert.match(coach, /this\.glowMaterial\.opacity = 0\.55 \+ 0\.35 \* Math\.sin\(now \/ 160\)/);
  assert.doesNotMatch(coach, /new THREE\.PlaneGeometry\(0\.84, 1\.02\)/);
});

test('coach grips the board between the palm and curled fingers in gameplay and keyart', () => {
  assert.match(coach, /this\.handRig = a\.hands\.find\(\(hand\) => hand\.side === 'Right'\)/);
  assert.match(coach, /this\._handAnchor\.lerp\(this\._fingerCenter, 0\.55\)/);
  assert.match(coach, /a\.curlFingers\(1\.5\)/);
  assert.match(coach, /addScaledVector\(boardUp, BOARD_H \* 0\.5 \* \(1 - 2 \* k\)\)/);
  assert.match(coach, /addScaledVector\(boardNormal, 0\.04\)/);
  assert.match(coach, /setKeyart\(active, fixed = false\)/);
});