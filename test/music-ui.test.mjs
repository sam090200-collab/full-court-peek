import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const css = readFileSync(new URL('../style.css', import.meta.url), 'utf8');
const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const index = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const dev = readFileSync(new URL('../dev.html', import.meta.url), 'utf8');

test('music control stays in the lower-left and is hidden on the leaderboard display', () => {
  const musicRule = css.match(/#music\s*\{([^}]*)\}/)?.[1];
  assert.ok(musicRule, 'music control has a positioning rule');
  assert.match(musicRule, /position\s*:\s*fixed/);
  assert.match(musicRule, /left\s*:/);
  assert.match(musicRule, /bottom\s*:/);
  assert.doesNotMatch(musicRule, /(?:^|;)\s*(?:top|right)\s*:/);
  assert.match(css, /body\.board\s+#music\s*\{\s*display\s*:\s*none\s*\}/);
  assert.match(css, /--music-clearance\s*:\s*clamp\(/);
  assert.ok(css.includes('#cards{position:absolute;bottom:calc(3vh + var(--music-clearance))'));
  assert.ok(css.includes('#peek{position:absolute;right:2.4vw;bottom:calc(3vh + var(--music-clearance))'));
  assert.ok(css.includes('#cards{bottom:calc(5vh + clamp(110px,22vh,210px) + var(--music-clearance))}'));
  assert.ok(css.includes('#peek{right:50%;bottom:calc(3vh + var(--music-clearance))'));
});

test('M is handled as name input before it can toggle music on the result screen', () => {
  const keydown = main.match(/addEventListener\('keydown',[\s\S]*?\n\}\);/)?.[0];
  assert.ok(keydown, 'keydown handler exists');
  const nameInput = keydown.indexOf("if (G.mode === 'over' && !saved)");
  const musicShortcut = keydown.indexOf("if (e.code === 'KeyM') { toggleMusic();");
  assert.ok(nameInput >= 0, 'result-name input branch exists');
  assert.ok(musicShortcut > nameInput, 'music shortcut follows result-name input');
  assert.match(keydown, /G\.name\[G\.ni\] = e\.key\.toUpperCase\(\)/);
});

test('sound and pause controls are present in both game pages', () => {
  for (const html of [index, dev]) {
    assert.match(html, /id="sound"[^>]*Toggle sound effects \(N\)/);
    assert.match(html, /<div id="score">[\s\S]*?<button id="pause"/);
    assert.match(html, /id="pauseOverlay"[^>]*aria-modal="true"/);
    assert.match(html, /id="resume"[^>]*>RESUME<\/button>/);
    assert.match(html, /id="pauseMusic"/);
    assert.match(html, /id="pauseSound"/);
    assert.match(html, /id="pauseQuit"[^>]*>QUIT TO TITLE<\/button>/);
  }
  assert.match(css, /#sound\s*\{[^}]*position\s*:\s*fixed[^}]*left\s*:[^}]*bottom\s*:/);
  assert.match(main, /if \(e\.code === 'KeyN'\) \{ toggleSound\(\); return; \}/);
});