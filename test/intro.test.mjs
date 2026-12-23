import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import esbuild from '../tools/node_modules/esbuild/lib/main.js';
import * as THREE from '../vendor/three.module.js';
import { advanceGameClocks } from '../src/special.js';

const worldBundle = await esbuild.build({
  entryPoints: [fileURLToPath(new URL('../src/world.js', import.meta.url))],
  bundle: true, format: 'esm', platform: 'browser', write: false,
  alias: { three: fileURLToPath(new URL('../vendor/three.module.js', import.meta.url)) },
});
const { World } = await import('data:text/javascript;base64,' + Buffer.from(worldBundle.outputFiles[0].text).toString('base64'));
const mainSource = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const css = readFileSync(new URL('../style.css', import.meta.url), 'utf8');
const uiSource = readFileSync(new URL('../src/ui.js', import.meta.url), 'utf8');

function actor(number, team) {
  const marker = () => ({ visible: true });
  return {
    number, team, idle: 'ready', armsT: 0, pos: new THREE.Vector3(), mv: null,
    homeMark: team === 0 ? marker() : null, teamMark: team === 1 ? marker() : null,
    openMark: { visible: false }, openRing: { visible: false },
    clearPassPose() {}, faceTo(point) { this.look = point; },
    play(name) { this.curName = name; },
    moveTo(x, z, dur, options = {}) { this.mv = { x, z, dur, then: options.then }; },
  };
}

function makeWorld(offense = 'us') {
  const world = Object.create(World.prototype);
  world.us = [0, 1, 2].map((i) => actor([4, 7, 11][i], 0));
  world.them = [0, 1, 2].map((i) => actor([3, 8, 23][i], 1));
  world.actors = [...world.us, ...world.them];
  world._introFace = new THREE.Vector3();
  world.specialMarkerVisibility = null;
  world.camMode = 'wide';
  world.events = []; world.playing = false; world.offensePlay = null; world.defenseTiming = null;
  world.ball = { hold(actor) { this.owner = actor; this.mode = 'held'; } };
  world.clearSpecialEffects = () => {};
  world.setOpenLane = (lane) => world.actors.forEach((a) => { a.openMark.visible = lane >= 0; a.openRing.visible = lane >= 0; });
  world.formation(offense, 0);
  return world;
}

test('intro changes shots in order, finishes at the tip-off formation, and restores markers', () => {
  const world = makeWorld(), shots = [];
  let done = 0;
  world.runIntro('us', (shot) => shots.push(shot), () => done++);
  assert.ok(world.actors.every((a) => Math.abs(a.pos.x) < 7.5), 'all players start inside the sidelines');
  assert.ok(world.actors.every((a) => !a.homeMark?.visible && !a.teamMark?.visible && !a.openMark.visible && !a.openRing.visible));

  world.updateIntro(0.1);
  assert.deepEqual(shots, [0]);
  assert.equal(world.us[2].introPlan.started, true);
  world.updateIntro(1.8);
  assert.deepEqual(shots, [0, 1]);
  world.updateIntro(1.6);
  assert.deepEqual(shots, [0, 1, 2]);
  assert.equal(world.camMode, 'intro');
  assert.ok(world.actors.every((a) => !a.homeMark?.visible && !a.teamMark?.visible && !a.openMark.visible && !a.openRing.visible));
  world.updateIntro(1.5);

  assert.equal(done, 1);
  assert.equal(world.intro, null);
  assert.equal(world.camMode, 'wide');
  for (const [team, offense] of [[world.us, true], [world.them, false]]) {
    team.forEach((a, i) => {
      assert.deepEqual([a.pos.x, a.pos.z], world.spots(offense)[i]);
      assert.equal(a.mv, null);
    });
  }
  assert.ok(world.actors.every((a) => (a.homeMark || a.teamMark).visible && !a.openMark.visible && !a.openRing.visible));
});

test('finishIntro skips immediately, clears moving actors, and notifies only once', () => {
  const world = makeWorld('them');
  let done = 0;
  world.runIntro('them', null, () => done++);
  world.updateIntro(3.6);
  assert.ok(world.actors.some((a) => a.mv));

  assert.equal(world.finishIntro(true), true);
  assert.equal(world.finishIntro(true), false);
  assert.equal(done, 1);
  assert.equal(world.camMode, 'wide');
  for (const [team, offense] of [[world.them, true], [world.us, false]]) {
    team.forEach((a, i) => {
      assert.deepEqual([a.pos.x, a.pos.z], world.spots(offense)[i]);
      assert.equal(a.mv, null);
    });
  }
});

test('intro pauses both game clocks', () => {
  assert.deepEqual(advanceGameClocks({ matchTime: 0, roundTime: 1.25, phase: 'intro' }, 4), { matchTime: 0, roundTime: 1.25 });
});

test('main isolates intro from picks, peek, coach penalties, and non-single-player modes', () => {
  assert.match(mainSource, /function pick\(lane\) \{\s*if \(G\.mode !== 'play' \|\| pauseController\.paused \|\| G\.phase === 'intro'\) return;/);
  assert.match(mainSource, /function skipIntro\(\) \{[\s\S]*?pauseController\.paused[\s\S]*?world\.finishIntro\(true\)/);
  assert.match(mainSource, /const intro = G\.phase === 'intro'/);
  assert.match(mainSource, /const ev = intro \? null : coach\.update/);
  assert.match(mainSource, /G\.phase !== 'intro' \|\| !on/);
  assert.match(mainSource, /world\.pipRect = G\.phase === 'intro' \? null/);
  assert.match(mainSource, /!demo && !G\.online && !KEYART && !Q\.has\('board'\) && !Q\.has\('test'\)/);
  assert.match(mainSource, /world\.runIntro\(offense, \(shot\) => \{ introSideline\(shot >= 2\); ui\.setIntroShot\(shot, shot === 1 \? ONLINE_TEAM_NUMBERS\.them : ONLINE_TEAM_NUMBERS\.us\); \},/);
  assert.match(mainSource, /function introSideline\(visible\) \{\s*if \(me\) me\.actor\.root\.visible = visible;\s*if \(coach\) \{ coach\.actor\.root\.visible = visible; coach\.subs\?\.forEach\(\(sub\) => \{ sub\.root\.visible = visible; \}\); \}\s*\}/);
  assert.equal([...mainSource.matchAll(/ui\.setIntro\(false\);\s*introSideline\(true\);/g)].length, 4);
  assert.match(mainSource, /if \(G\.phase === 'intro'\) \{\s*if \(\['Space', 'Enter', 'Digit1', 'Digit2', 'Digit3', 'Numpad1', 'Numpad2', 'Numpad3'\]\.includes\(e\.code\)\) \{ e\.preventDefault\(\); skipIntro\(\); \}\s*return;/);
  assert.match(mainSource, /function toAttract\(\) \{[\s\S]*?world\.finishIntro\(false\)/);
  assert.match(mainSource, /ui\.el\.introSkip\.addEventListener\('pointerdown'[\s\S]*?skipIntro\(\)/);
});

test('intro captions use existing team numbers and keep the scoreboard while hiding gameplay controls', () => {
  assert.match(uiSource, /setIntroShot\(shot, numbers\)/);
  assert.match(uiSource, /numbers\.map\(\(number\) => `#\$\{number\}`\)/);
  assert.match(html, /id="introCaption"[\s\S]*?id="introTitle"[\s\S]*?id="introNumbers"/);
  assert.match(html, /id="introSkip"[^>]*>SKIP ›/);
  assert.match(css, /body\.intro #cards[\s\S]*?body\.intro #call[\s\S]*?body\.intro #pip[\s\S]*?body\.intro #scout/);
  assert.match(css, /body\.intro #score/);
  assert.match(css, /#introCaption\{[^}]*bottom:6vh;min-width:min\(40vw,460px\);padding:\.6vh 2\.4vw \.9vh/);
  assert.match(css, /#introTitle\{[^}]*font-size:clamp\(22px,4\.4vh,44px\)/);
  assert.match(css, /@media \(max-aspect-ratio:1\/1\)\{#introCaption\{bottom:9vh;/);
});