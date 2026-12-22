import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import esbuild from '../tools/node_modules/esbuild/lib/main.js';
import * as THREE from '../vendor/three.module.js';
import { createCoverPoseState, updateCoverPoseState, KEYART_CAMERA, KEYART_COACH_POSITION, KEYART_PLAYER_POSITIONS } from '../src/keyart.js';

const worldBundle = await esbuild.build({
  entryPoints: [fileURLToPath(new URL('../src/world.js', import.meta.url))],
  bundle: true, format: 'esm', platform: 'browser', write: false,
  alias: { three: fileURLToPath(new URL('../vendor/three.module.js', import.meta.url)) },
});
const { World, coverRig } = await import('data:text/javascript;base64,' + Buffer.from(worldBundle.outputFiles[0].text).toString('base64'));
const worldSource = readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');
const coachSource = readFileSync(new URL('../src/coach.js', import.meta.url), 'utf8');
const mainSource = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const css = readFileSync(new URL('../style.css', import.meta.url), 'utf8');

function keyartProjection() {
  const camera = new THREE.PerspectiveCamera(KEYART_CAMERA.fov, 16 / 9, 0.1, 100);
  camera.position.fromArray(KEYART_CAMERA.position);
  camera.lookAt(new THREE.Vector3().fromArray(KEYART_CAMERA.target));
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld(true);
  const project = (point) => new THREE.Vector3(...point).project(camera);
  return { camera, project };
}

function coverActor() {
  const model = new THREE.Group(), bones = {};
  const addBone = (name, parent, position = [0, 0.1, 0]) => {
    const bone = new THREE.Bone(); bone.name = name; bone.position.fromArray(position);
    (parent || model).add(bone); bones[name] = { name }; return bone;
  };
  const spine = addBone('Spine2', null, [0, 1, 0]);
  const neck = addBone('Neck', spine); addBone('Head', neck);
  const hands = [];
  for (const [side, sign] of [['Left', 1], ['Right', -1]]) {
    const arm = addBone(`${side}Arm`, spine, [sign * 0.2, 0.1, 0]);
    const forearm = addBone(`${side}ForeArm`, arm, [sign * 0.2, 0, 0]);
    const hand = addBone(`${side}Hand`, forearm, [sign * 0.15, 0, 0]);
    const proximal = addBone(`${side}IndexProximal`, hand, [sign * 0.04, 0, 0]);
    const intermediate = addBone(`${side}IndexIntermediate`, proximal, [sign * 0.04, 0, 0]);
    const distal = addBone(`${side}IndexDistal`, intermediate, [sign * 0.04, 0, 0]);
    hands.push({ side, ch: [[proximal, intermediate, distal]] });
  }
  model.updateMatrixWorld(true);
  return { model, proto: { R: { bones } }, hands, yaw: 0 };
}

test('keyart projection makes all three players large, lower-framed, and right of the title column', () => {
  assert.match(worldSource, /KEYART_CAMERA/);
  assert.match(worldSource, /KEYART_PLAYER_POSITIONS/);
  const { project } = keyartProjection();
  const projected = KEYART_PLAYER_POSITIONS.map((position) => ({
    foot: project(position),
    head: project([position[0], position[1] + 1.95, position[2]]),
  }));
  const heights = projected.map(({ foot, head }) => (head.y - foot.y) / 2);
  for (const [i, height] of heights.entries()) {
    assert.ok(height >= 0.58 && height <= 0.75, `player ${i} occupies ${Math.round(height * 100)}% of frame height`);
    assert.ok(projected[i].foot.y < -0.75 && projected[i].foot.y > -1, `player ${i}'s feet stay near the lower frame edge`);
  }
  const leftEdge = project([KEYART_PLAYER_POSITIONS[0][0] - 0.45, 0.95, KEYART_PLAYER_POSITIONS[0][2]]).x;
  assert.ok(leftEdge > -0.21, 'the left player silhouette clears the title column and dark gradient');
  assert.ok(projected.reduce((sum, player) => sum + player.foot.x, 0) / 3 > 0.18, 'the lineup is centered to the right');
  assert.ok(KEYART_PLAYER_POSITIONS[1][2] > KEYART_PLAYER_POSITIONS[0][2], 'number 7 stands in front');
  assert.ok(KEYART_PLAYER_POSITIONS[1][2] > KEYART_PLAYER_POSITIONS[2][2], 'number 7 stands in front');
});

test('keyart coach is framed behind the right player with his upper body visible', () => {
  assert.match(coachSource, /KEYART_COACH_POSITION/);
  assert.deepEqual(KEYART_PLAYER_POSITIONS[2], [0.85, 0, -2.15]);
  assert.deepEqual(KEYART_COACH_POSITION, [3.55, 0, -5.4]);
  const { project } = keyartProjection();
  const rightPlayer = KEYART_PLAYER_POSITIONS[2];
  const rightPlayerX = project(rightPlayer).x;
  const coachX = project(KEYART_COACH_POSITION).x;
  assert.ok(KEYART_COACH_POSITION[2] < rightPlayer[2], 'coach stands behind number 11');
  assert.ok(coachX > rightPlayerX + 0.12 && coachX < 0.95, 'coach projects clearly to number 11\'s right without leaving the frame');
  const head = project([KEYART_COACH_POSITION[0], 2.4, KEYART_COACH_POSITION[2]]);
  const shoulders = project([KEYART_COACH_POSITION[0], 1.75, KEYART_COACH_POSITION[2]]);
  assert.ok(head.y > -0.2 && head.y < 0.8, 'coach head is inside the upper frame');
  assert.ok(shoulders.y > -0.55 && shoulders.y < head.y, 'coach shoulders and torso are visible');
  assert.ok(project([KEYART_COACH_POSITION[0] + 0.35, 1.4, KEYART_COACH_POSITION[2]]).x < 1, 'tactical board area stays inside the right frame edge');
});

test('keyart holds the ball at number 7\'s side and restores game formations on play', () => {
  assert.match(worldSource, /a\.setPassPose\(null, 'side', 0\)/);
  assert.match(worldSource, /pose\.kind === 'side'[\s\S]*?addScaledVector\(side, -0\.36\)[\s\S]*?add\(this\._passDown\)/);
  assert.match(worldSource, /this\.ball\.hold\(this\.us\[1\], false\); this\.ball\.mesh\.visible = this\.ball\.blob\.visible = false/);
  assert.match(worldSource, /this\.ball\.mesh\.visible = this\.ball\.blob\.visible = true/);
  assert.match(worldSource, /p\.copy\(a\.hand\.getWorldPosition\(this\._v\)\); a\.hand\.getWorldQuaternion\(this\._q\)/);
  assert.match(worldSource, /this\.ball\.hold\(this\.us\[1\], true\)/, 'ordinary tipoff keeps the gameplay dribble');
  assert.match(mainSource, /world\.setKeyart\(false\)[\s\S]*?world\.formation\(/);
  const actor = (team) => ({
    team, pos: new THREE.Vector3(), root: { visible: true }, shadow: { visible: true },
    groundRing: { visible: true }, homeMark: { visible: true }, teamMark: { visible: true },
    openMark: { visible: true }, openRing: { visible: true }, mv: null, yaw: 0, tyaw: 0, armsT: 0,
    clearPassPose() {}, faceTo() {}, play() {}, setPassPose() {},
  });
  const us = Array.from({ length: 3 }, () => actor(0)), them = Array.from({ length: 3 }, () => actor(1));
  const world = Object.create(World.prototype), ball = {
    mesh: { visible: true }, blob: { visible: true }, owner: us[1],
    hold(owner) { this.owner = owner; },
  };
  Object.assign(world, {
    keyartActive: false, keyartFixed: false, coverPoseState: {}, clearSpecialEffects() {}, finishIntro() {},
    events: [], playing: false, offensePlay: null, star: null, peekK: 0, setPeek() {}, setOpenLane() {},
    actors: [...us, ...them], us, them, ball, coverPoses: [], keyartCamera: { pos: new THREE.Vector3(1, 2, 3), at: new THREE.Vector3(), fov: 40 },
    camMode: 'wide', pipRect: null, dPos: new THREE.Vector3(), dAt: new THREE.Vector3(), cam: {
      position: new THREE.Vector3(), lookAt() {}, updateProjectionMatrix() {}, fov: 0,
    },
  });
  world.setKeyart(true, true);
  assert.equal(ball.mesh.visible, false, 'the basketball is hidden in keyart');
  assert.equal(ball.blob.visible, false, 'the basketball shadow is hidden in keyart');
  assert.ok(world.actors.every((player) => !player.shadow.visible), 'player shadows are hidden in keyart');
  world.setKeyart(false);
  world.formation('us', 0);
  assert.equal(ball.mesh.visible, true, 'the basketball returns for play');
  assert.equal(ball.blob.visible, true, 'the basketball shadow returns for play');
  assert.ok(world.actors.every((player) => player.shadow.visible), 'player shadows return for play');
  assert.match(coachSource, /focusX - this\.actor\.pos\.x, focusZ - this\.actor\.pos\.z/);
  assert.match(coachSource, /if \(this\.keyartFixed\) this\.state = 'away'/);
  assert.match(coachSource, /const phase = this\.keyartT % 5\.2, turned = phase >= 1\.15 && phase < 3\.55/);
});

test('cover players react to the coach turn and clear the pose on game start', () => {
  const pose = createCoverPoseState();
  assert.equal(updateCoverPoseState(pose, 'away', 0.3, true), 0.5, 'players ease into the sneak over 0.6 seconds');
  assert.equal(updateCoverPoseState(pose, 'away', 0.3, true), 1, 'players finish sneaking while the coach faces away');
  assert.ok(updateCoverPoseState(pose, 'watch', 0.075, true) > 0, 'players start acting innocent as the coach turns');
  assert.equal(updateCoverPoseState(pose, 'watch', 0.075, true), 0, 'innocent pose is reached within 0.15 seconds');
  assert.equal(updateCoverPoseState(pose, 'away', 0.3, true), 0.5, 'sneaking returns smoothly over 0.6 seconds');
  assert.equal(updateCoverPoseState(pose, 'away', 0.3, true), 1);
  assert.equal(updateCoverPoseState(pose, 'away', 0.016, false), 0, 'gameplay immediately clears the cover pose');
  assert.equal(pose.target, 0);
  assert.match(worldSource, /const cover = this\.keyartActive && !this\.playing/);
  assert.match(worldSource, /a\.update\(motionDt\);\s*if \(cover && a\.team === 0\) this\.applyCoverPose/);
  assert.match(worldSource, /Object\.assign\(this\.coverPoseState, \{ weight: fixed \? 1 : 0/);
  assert.match(mainSource, /world\.update\([\s\S]*coach\.state/);
});

test('cover comedy poses use readable silhouettes and only show innocence icons while acting innocent', () => {
  assert.match(worldSource, /Left: \{ innocent: \[\[0\.28, -0\.9, -0\.33\], \[-0\.5, -0\.5, -0\.7\]\] \}/);
  assert.match(worldSource, /Right: \{ innocent: \[\[-0\.28, -0\.9, -0\.33\], \[0\.5, -0\.5, -0\.7\]\] \}/);
  assert.match(worldSource, /4: \{[\s\S]*?Left: \{ sneak: \[\[0\.62, 0\.48, 0\.62\], \[0\.58, 0\.55, 0\.6\]\][\s\S]*?Right: \{ sneak: \[\[-0\.62, 0\.48, 0\.62\], \[-0\.58, 0\.55, 0\.6\]\]/);
  assert.match(worldSource, /7: \{\s*torso: \[\[-0\.342, 0\.94, 0\]/);
  assert.match(worldSource, /11: \{\s*torso: \[\[-0\.38, 0\.906, -0\.18\]/);
  assert.match(worldSource, /4: \{[\s\S]*?head: \[\[0, 0\.61, 0\], \[-Math\.PI \/ 9, 0, 0\]\]/);
  assert.match(worldSource, /icon = coverIcon\(a, i === 1 \? 'sweat' : 'music'\)/);
  assert.match(worldSource, /rig\.icon\.material\.opacity = 1 - weight/);
  assert.match(worldSource, /rig\.icon\.visible = rig\.icon\.material\.opacity > 0\.02/);
  assert.match(worldSource, /if \(!cover\) this\.coverPoses\.forEach\(\(rig\) => \{ if \(rig\.icon\) rig\.icon\.visible = false; \}\)/);
  assert.match(worldSource, /Left: \{ sneak: \[\[0\.62, 0\.48, 0\.62\], \[0\.58, 0\.55, 0\.6\]\]/);
  assert.match(worldSource, /Right: \{ sneak: \[\[-0\.62, 0\.48, 0\.62\], \[-0\.58, 0\.55, 0\.6\]\]/);
  assert.match(worldSource, /innocent: COVER_BACK\.Left\.innocent/);
  assert.match(worldSource, /innocent: COVER_BACK\.Right\.innocent/);
  assert.match(worldSource, /pose: COVER_POSES\[number\]/);
  assert.match(worldSource, /const actor = rig\.actor, pose = rig\.pose/);
  assert.doesNotMatch(worldSource, /keyartPose|keyartHeadSneak|keyartHeadInnocent/);
});

test('fixed keyart applies the complete cover pose to all three players without throwing', () => {
  const world = Object.create(World.prototype);
  world.keyartActive = true; world.keyartFixed = true;
  for (const number of [4, 7, 11]) {
    const actor = coverActor(), rig = coverRig(actor, number);
    assert.ok(rig.pose.torso && rig.pose.arms && rig.pose.head, `number ${number} has all base pose fields`);
    assert.doesNotThrow(() => world.applyCoverPose(rig, 1), `number ${number} pose update succeeds in fixed keyart`);
    if (number === 4) {
      assert.ok(rig.head.quaternion.angleTo(rig.headSneak) < 1e-8, 'number 4 keeps the updated side-facing sneak head pose');
      for (const side of ['Left', 'Right']) {
        const [arm, forearm] = rig.arms[side];
        const actual = forearm.getWorldPosition(new THREE.Vector3()).sub(arm.getWorldPosition(new THREE.Vector3())).normalize();
        const expected = new THREE.Vector3().fromArray(rig.pose.arms[side].sneak[0]).normalize();
        assert.ok(actual.distanceTo(expected) < 1e-6, `number 4 ${side.toLowerCase()} arm uses the updated face-clearing pose`);
      }
    }
  }
});

test('cover restores the four gameplay tips without extending over the player art', () => {
  const sheet = html.match(/<div class="sheet">([\s\S]*?)<\/div>\s*<div id="lbMini"/);
  assert.ok(sheet, 'the start sheet ends before the separate leaderboard');
  const how = sheet[1].match(/<ol class="how">([\s\S]*?)<\/ol>/);
  assert.ok(how, 'the gameplay guide is present');
  assert.equal((how[1].match(/<li>/g) || []).length, 4);
  for (const label of ['PEEK', 'CALL', "DON'T GET CAUGHT", 'PASS + SHOOT']) assert.match(how[1], new RegExp(`<b>${label.replace(/[+]/g, '\\+')}</b>`));
  assert.match(css, /#attract \.sheet\{[^}]*display:flex/);
  assert.match(css, /#attract \.how\{[^}]*max-width:none/);
  assert.match(css, /body\.keyart #attract \.how/);
});

test('cover tips, start button, leaderboard, and loading status use the paper sheet layout', () => {
  assert.match(css, /#attract \.how\{[^}]*display:flex[^}]*flex-direction:column[^}]*gap:/);
  const viewports = [[1280, 720], [1366, 768], [1920, 1080]];
  for (const [width, height] of viewports) {
    assert.ok(width / height > 1, `${width}x${height} uses the wide cover layout`);
    assert.match(css, /#attract \.sheet\{[^}]*position:absolute[^}]*width:min\(39vw,600px\)[^}]*display:flex/);
    assert.match(css, /#attract \.lb\{[^}]*position:absolute[^}]*right:2\.6vw[^}]*width:min\(25vw,360px\)/);
    assert.match(css, /#attract #loading\{[^}]*color:#55514a/);
    assert.match(css, /#attract \.big\{[^}]*align-self:stretch/);
    assert.match(css, /#attract>\*:not\(\.sr-only\):not\(\.sheet\):not\(\.lb\)/);
  }
});

test('cover and keyart show the title logo while preserving a screen-reader heading', () => {
  assert.match(html, /<h1 class="sr-only">FULL-COURT PEEK<\/h1>/);
  assert.match(html, /<img class="title-logo" src="assets\/title-logo\.svg" alt="" aria-hidden="true">/);
  assert.match(css, /\.sr-only\{[^}]*clip:rect\(0,0,0,0\)/);
  assert.match(css, /#attract \.sheet>\.sr-only\{position:absolute/);
  assert.match(css, /#attract \.title-logo\{[^}]*width:86%[^}]*filter:drop-shadow\(/);
  assert.match(css, /body\.keyart #attract \.sheet\{[^}]*background:none/);
});

test('loading denominator includes the model loads and both scene preparation stages', () => {
  assert.match(mainSource, /const total = CFG\.usModels\.length \+ CFG\.themModels\.length \+ 4/);
  assert.match(mainSource, /setLoadingProgress\(\+\+done, total, 'Preparing scene…'\)/);
  assert.match(mainSource, /setLoadingProgress\(\+\+done, total, 'Warming up…'\)/);
});

class TestElement {
  constructor() { this.children = []; this.style = {}; this.classList = { add() {}, remove() {}, toggle() {} }; this._text = ''; this._html = ''; }
  set textContent(value) { this._text = String(value); this.children = []; }
  get textContent() { return this._text + this.children.map((child) => child.textContent).join(''); }
  set innerHTML(value) { this._html = value; this.children = []; this._text = ''; }
  get innerHTML() { return this._html; }
  append(...children) { this.children.push(...children); }
  setAttribute() {}
}

const uiElements = new Map(), bootVariables = new Map();
globalThis.document = {
  documentElement: { style: { setProperty(name, value) { bootVariables.set(name, value); } } },
  getElementById: (id) => {
    if (!uiElements.has(id)) uiElements.set(id, new TestElement());
    return uiElements.get(id);
  },
  querySelectorAll: () => [],
  createElement: () => new TestElement(),
};
const ui = await import('../src/ui.js');

test('loading progress updates the start status, boot label, and CSS progress value', () => {
  ui.setLoadingProgress(4, 10, 'Loading models…');
  assert.equal(ui.el.loading.textContent, 'Loading models… 4/10');
  assert.equal(ui.el.bootLabel.textContent, 'Loading models… 4/10');
  assert.equal(ui.el.progress.max, 10);
  assert.equal(ui.el.progress.value, 4);
  assert.equal(bootVariables.get('--boot'), '0.4');
  ui.setLoadingProgress(0, 0, 'Loading…');
  assert.equal(bootVariables.get('--boot'), '0');
});

test('empty leaderboard explicitly invites the first score', () => {
  const box = new TestElement();
  ui.renderBoard(box, [], null, 5);
  assert.equal(box.textContent, 'No scores yet — be the first!');
});