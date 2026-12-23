import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { defensePlayResult } from '../src/defense.js';
import { demoShootDecision, SHOT_WINDOW, shotResult } from '../src/offense.js';
import { onlineButtonLabels } from '../src/online-controls.js';

const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const world = readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');
const ui = readFileSync(new URL('../src/ui.js', import.meta.url), 'utf8');
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const css = readFileSync(new URL('../style.css', import.meta.url), 'utf8');

test('a correct normal defense waits for the timing result, then awards only a green block or red foul', () => {
  const noPress = defensePlayResult(true, false, shotResult(1, true));
  assert.deepEqual(noPress, { timing: true, outcome: 'contest', us: 0, them: 0 });
  assert.deepEqual(defensePlayResult(true, false, shotResult(0.5)), { timing: true, outcome: 'stuffed', us: 1, them: 0 });
  assert.deepEqual(defensePlayResult(true, false, shotResult(0.1)), { timing: true, outcome: 'foul', us: 0, them: 1 });
  assert.equal(SHOT_WINDOW, 1.0);

  assert.match(main, /G\.timingStage = 'block'; G\.shotStart = G\.pt/);
  assert.match(main, /world\.resolveDefenseTiming\(outcome\.outcome\)/);
  assert.match(main, /if \(outcome\.outcome === 'stuffed'\) G\.perfects\+\+/);
  assert.match(main, /ev === 'foul'\) \{\s*if \(!online\) \{ G\.them\+\+; ui\.setScore\(G\.us, G\.them, 'them'\); ui\.pop\('FOUL! \+1'/);
  assert.match(main, /how === 'stuffed'\) \{\s*if \(!online\) \{ G\.us\+\+; ui\.setScore\(G\.us, G\.them, 'us'\); ui\.popSpecial\('REJECTED! \+1', 'PERFECT BLOCK'\)/);
  assert.match(main, /ui\.clearStopHint\(\); ui\.setOffenseMode\('block'\); ui\.setShotTiming\(0, true, true\)/);
  assert.match(world, /timedShot\(tRel/);
  assert.equal((world.match(/if \(timed\) \{\s*this\.at\([^;]+;\s*timedShot\(tRel/g) || []).length, 2);
  assert.match(world, /if \(this\.playing\) \{ if \(!this\.defenseTiming\) this\.playT \+= dt;/);
});

test('the old block hint is cleared at the timing window, defense labels switch by zone, and BLOCK stays visible after input', () => {
  assert.match(ui, /export function clearStopHint\(\)[\s\S]*headline !== 'BLOCKED!' \|\| detail !== 'they were waiting there'[\s\S]*el\.pop\.textContent = ''/);
  assert.match(ui, /const labels = defense \? \['FOUL', 'CONTEST', 'STUFF', 'CONTEST', 'FOUL'\] : \['NO GOOD', 'GOOD', 'PERFECT', 'GOOD', 'NO GOOD'\]/);
  assert.match(main, /ui\.setOffenseMode\('blocked'\); ui\.setShotTiming\(progress, false, true\)/);
  assert.match(ui, /block = stage === 'block' \|\| stage === 'blocked'/);
  assert.match(ui, /block \? 'BLOCK' : LANES\[i\]/);
  assert.match(css, /#cards\.blocking\.locked \.card:not\(\.power\)\{opacity:1\}/);
});

test('a wrong call keeps the rival score and exposes no timing; DOUBLE TEAM keeps both original outcomes', () => {
  assert.deepEqual(defensePlayResult(false, false), { timing: false, outcome: 'score', us: 0, them: 2 });
  assert.deepEqual(defensePlayResult(false, true), { timing: false, outcome: 'score', us: 0, them: 3 });
  assert.deepEqual(defensePlayResult(true, true), { timing: false, outcome: 'double-team', us: 2, them: 0 });
  assert.match(main, /world\.runPlay\('them', p\.lane, !ok, finish, pw && !ok, undefined, defense\.timing, false, createSeededRandom\(specialSeed\(G\.r, p\.lane, 'ai-dunk360'\)\)\)/);
  assert.match(world, /timedDefense && off === 'them' && !scored && \(!three \|\| timedThree\)/);
  assert.match(main, /else if \(online \? G\.onlinePlay\?\.defensePower : pw\) \{\s*if \(!online\) \{ G\.us \+= 2;/);
  assert.match(main, /G\.them \+= pts/);
});

test('defensive timing accepts lane taps and SPACE stops the gauge while remaining assigned to peek outside it', () => {
  assert.match(main, /G\.timingStage === 'block'\) block\(\)/);
  assert.match(main, /if \(G\.phase === 'play' && G\.timingStage === 'block'\) \{ block\(\); return; \}/);
  assert.match(main, /e\.code === 'Space' && G\.mode === 'play' && G\.phase === 'play' && !G\.demo[\s\S]*G\.timingStage === 'block'\) \{ block\(\); return; \}/);
  assert.match(main, /if \(e\.code === 'Space'\) \{ if \(!anyKeyStart\(\)\) setHold\(true\); \}/);
  assert.match(ui, /block \? 'BLOCK' : LANES\[i\]/);
  assert.match(html, /PASS to the open man · tap on time for PERFECT · BLOCK on time on defense/);
});

test('online defense keeps selected lane icons and labels while adding only an outline', () => {
  assert.deepEqual(onlineButtonLabels('def', 'block'), ['LEFT', 'MIDDLE', 'RIGHT']);
  assert.match(ui, /onlineButtonLabels\(el\.cards\.classList\.contains\('def'\) \? 'def' : 'off', stage\)/);
  assert.match(css, /body\.online-game #cards\.def \.card\.sel:not\(\.power\)\{background:#fff;color:#06203d;outline:.4vh solid var\(--them\)/);
});

test('online call hints fit within two lines and BACK TO TITLE uses the secondary result-button style', () => {
  assert.match(ui, /ROUND \$\{round\} · \$\{type === 'off' \? 'ATTACK A LANE' : 'GUARD A LANE'\} · ENTER LOCK · H HUDDLE · F FAKE TURN/);
  assert.match(css, /body\.online-game #call span\{[^}]*-webkit-line-clamp:2/);
  assert.match(html, /id="onlineBackTitle" class="online-result-button"/);
  assert.match(css, /#onlineRematch,#onlineBackTitle\{width:min\(360px,76vw\)\}/);
  assert.match(css, /#onlineBackTitle\{[^}]*border-radius:10vh[^}]*background:#0b1020;color:#fff/);
});

test('demo defense sometimes hits green and sometimes lets the timing window expire while a full game clock advances', () => {
  assert.equal(demoShootDecision(0.5, () => 0.2), 'perfect');
  assert.equal(demoShootDecision(0.5, () => 0.8), 'wait');
  assert.match(main, /G\.timingStage === 'block' && b\.blockDecision == null/);
  assert.match(main, /if \(decision === 'perfect'\) \{ b\.blockDecision = decision; block\(\); \}/);
  assert.match(main, /else if \(G\.phase === 'play' && G\.timingStage === 'block' && G\.pt - G\.shotStart >= SHOT_WINDOW\) block\(true\)/);

  let elapsed = 0, rounds = 0, defensiveWindows = 0;
  while (elapsed < 150 && rounds < 100) {
    const type = rounds % 2 ? 'def' : 'off';
    if (type === 'def') {
      defensiveWindows++;
      const decision = demoShootDecision(0.5, () => rounds % 4 === 1 ? 0.2 : 0.8);
      assert.ok(decision === 'perfect' || decision === 'wait');
    }
    elapsed += (rounds === 0 ? 7.5 : 5.6) + 5.3;
    rounds++;
  }
  assert.equal(rounds, 14);
  assert.equal(defensiveWindows, 7);
  assert.ok(elapsed >= 150);
});