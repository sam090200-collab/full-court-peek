import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (name) => readFileSync(new URL(`../${name}`, import.meta.url), 'utf8');
const html = read('index.html'), main = read('src/main.js'), ui = read('src/ui.js'), css = read('style.css');

test('a phone without a keyboard can save a name and leave the results screen', () => {
  assert.match(html, /<div id="entry">.*<button id="saveName" type="button">SAVE<\/button><\/div>/);
  assert.match(main, /ui\.el\.saveName\.addEventListener\('click', .*saveName\(\)/);
  assert.match(css, /#saveName\{[^}]*pointer-events:auto/);
});

test('touch devices are not told to press keys they do not have', () => {
  assert.match(ui, /TOUCH \? 'TAP TO START' : 'PRESS SPACE TO START'/);
  assert.match(ui, /DEMO · TAP TO PLAY/);
  assert.match(main, /ui\.TOUCH \? 'his back is turned — hold PEEK'/);
});
