// 對手教練：面向球場時會看到你；轉身跟球員講話、跟裁判吵架時才能偷看他的戰術板。
// 轉回來之前會先「起疑」一下，有時只是假動作。
// 讓人一眼看懂的訊號：地上的視線範圍（紅＝在看、綠＝背對）、右手拿的戰術板會發綠光、頭上的眼睛／驚嘆號。
import { ctx2d } from './canvas-guard.js';
import * as THREE from 'three';
import { Actor, aimBone } from './world.js';
import { BLOOM_LAYER } from './postprocessing.js';
import { KEYART_COACH_POSITION, KEYART_PLAYER_POSITIONS } from './keyart.js';

export const AWAY = Object.freeze([1.9, 3.4]);   // 轉身幾秒：最短也要夠看完一個戰術
const rnd = (a, b) => a + Math.random() * (b - a);
export const POS = new THREE.Vector3(7.9, 0, -7.0);
const YAW_WATCH = Math.atan2(-7.5, 3.5), YAW_AWAY = Math.PI / 2;
const UP = new THREE.Vector3(0, 1, 0), ZERO = new THREE.Vector3();
// 右手臂的姿勢（教練自己的座標：+Z 前、+X 左、-X 右）。up/fore：上臂、前臂的方向；n：板子正面朝哪裡
// 板子一定有一邊貼在手上：面向球場時手握下緣、板子立在面前像在看平板；轉身時手握上緣、板子垂在身後，正面朝外
const POSE_WATCH = { up: new THREE.Vector3(-0.35, -0.8, 0.45), fore: new THREE.Vector3(0.12, 0.3, 0.95), n: new THREE.Vector3(0, 0.5, -0.87) };
const POSE_AWAY = { up: new THREE.Vector3(-0.45, -0.82, -0.32), fore: new THREE.Vector3(-0.18, 0.05, -0.98), n: new THREE.Vector3(-0.72, 0.22, -0.66) };
const BOARD_H = 0.8;

function sprite(draw, size = 128) {
  const c = document.createElement('canvas'); c.width = c.height = size; draw(ctx2d(c), size);
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false })); s.renderOrder = 10; return s;
}

/** 戰術板的模型：正面是紙，背面是木板 */
function makeBoard() {
  // 板子正面：從遠處看不清楚，所以只畫一個大問號（真正的戰術要按住偷看才會放大顯示）
  const c = document.createElement('canvas'); c.width = 128; c.height = 160; const x = ctx2d(c);
  x.fillStyle = '#f6efdc'; x.fillRect(0, 0, 128, 160); x.strokeStyle = 'rgba(48,64,94,.35)'; x.lineWidth = 3; x.strokeRect(14, 18, 100, 124);
  x.beginPath(); x.arc(64, 30, 26, 0, Math.PI); x.stroke();
  x.fillStyle = '#d6332a'; x.font = '900 104px system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', 64, 92);
  const paper = new THREE.CanvasTexture(c); paper.encoding = THREE.sRGBEncoding;
  const brown = new THREE.MeshLambertMaterial({ color: 0x8a5a2b }), edge = new THREE.MeshLambertMaterial({ color: 0x5c3b1c });
  return new THREE.Mesh(new THREE.BoxGeometry(0.62, BOARD_H, 0.035), [edge, edge, edge, edge, new THREE.MeshBasicMaterial({ map: paper }), brown]);
}

export class Coach {
  constructor(world, proto, subProtos) {
    this.world = world;
    const a = this.actor = new Actor(proto, { height: 2.4, idle: 'direct' });
    a.pos.copy(POS); a.yaw = a.tyaw = YAW_WATCH; world.scene.add(a.root);
    const B = (n) => a.model.getObjectByName(proto.R.bones[n].name);
    this.arm = B('RightArm'); this.fore = B('RightForeArm'); this.hand = B('RightHand'); this.handRig = a.hands.find((hand) => hand.side === 'Right');
    this.handRest = this.hand.quaternion.clone(); this.armRest = this.arm.quaternion.clone(); this.foreRest = this.fore.quaternion.clone();

    // 戰術板（拿在右手）：正面是紙，背面是木板
    const board = this.board = makeBoard();
    this.glow = new THREE.Group(); this.glow.visible = false;
    this.glowMaterial = new THREE.MeshBasicMaterial({ color: 0x39d98a, transparent: true, opacity: 0.8, depthWrite: false, toneMapped: false });
    const frameWidth = 0.66, frameHeight = BOARD_H + 0.04, frameThickness = 0.009, frameDepth = 0.012;
    const frameBars = [
      [frameWidth, frameThickness, frameDepth, 0, frameHeight * 0.5],
      [frameWidth, frameThickness, frameDepth, 0, -frameHeight * 0.5],
      [frameThickness, frameHeight, frameDepth, -frameWidth * 0.5, 0],
      [frameThickness, frameHeight, frameDepth, frameWidth * 0.5, 0],
    ];
    for (const [width, height, depth, x, y] of frameBars) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), this.glowMaterial);
      bar.position.set(x, y, -0.024); bar.layers.enable(BLOOM_LAYER); this.glow.add(bar);
    }
    board.add(this.glow); a.root.add(board);
    this.bk = 0; this.qa = new THREE.Quaternion(); this.qb = new THREE.Quaternion();
    const m = new THREE.Matrix4();
    this.qa.setFromRotationMatrix(m.lookAt(POSE_WATCH.n, ZERO, UP)); this.qb.setFromRotationMatrix(m.lookAt(POSE_AWAY.n, ZERO, UP));

    // 地上的視線範圍
    this.cone = new THREE.Mesh(new THREE.CircleGeometry(9, 24, -Math.PI / 2 - 0.42, 0.84), new THREE.MeshBasicMaterial({ color: 0xff4d5e, transparent: true, opacity: 0.25, depthWrite: false }));
    this.cone.rotation.x = -Math.PI / 2; this.cone.position.y = 0.03; a.root.add(this.cone);

    // 頭上的標記：起疑＝黃色驚嘆號；背對＝綠色眼睛
    this.mark = sprite((y, S) => { y.fillStyle = '#ffd23a'; y.beginPath(); y.arc(S / 2, S / 2, S * 0.46, 0, 7); y.fill(); y.fillStyle = '#231a00'; y.font = `900 ${S * 0.8}px system-ui,sans-serif`; y.textAlign = 'center'; y.fillText('!', S / 2, S * 0.78); });
    this.eye = sprite((y, S) => {
      y.fillStyle = '#39d98a'; y.beginPath(); y.arc(S / 2, S / 2, S * 0.46, 0, 7); y.fill();
      y.fillStyle = '#fff'; y.beginPath(); y.ellipse(S / 2, S / 2, S * 0.32, S * 0.2, 0, 0, 7); y.fill();
      y.fillStyle = '#03200f'; y.beginPath(); y.arc(S / 2, S / 2, S * 0.13, 0, 7); y.fill();
    });
    for (const s of [this.mark, this.eye]) { s.position.set(0, 3.15, 0); s.scale.setScalar(0.01); a.root.add(s); }

    // 板凳球員（他轉身講話的對象）
    this.subs = subProtos.map((p, i) => { const s = new Actor(p, { height: 1.85, idle: 'clap' }); s.pos.set(9.6, 0, -8.7 + i * 3.4); s.yaw = s.tyaw = -Math.PI / 2; world.scene.add(s.root); return s; });
    this._a = new THREE.Vector3(); this._b = new THREE.Vector3(); this._d = new THREE.Vector3();
    this._handAnchor = new THREE.Vector3(); this._fingerCenter = new THREE.Vector3();
    this._q = new THREE.Quaternion(); this._w = new THREE.Quaternion(); this._p = new THREE.Quaternion();
    this.reset();
  }
  reset() { this.state = 'watch'; this.t = rnd(2.5, 3.5); this.feints = 0; this.actor.play('direct', { force: true }); }
  setKeyart(active, fixed = false) {
    this.keyart = active;
    this.keyartFixed = active && fixed;
    this.keyartT = 0;
    if (active) {
      this.state = this.keyartFixed ? 'away' : 'watch';
      this.actor.pos.fromArray(KEYART_COACH_POSITION); this.actor.mv = null; this.actor.faceTo(null);
      const focusX = KEYART_PLAYER_POSITIONS.reduce((sum, p) => sum + p[0], 0) / KEYART_PLAYER_POSITIONS.length;
      const focusZ = KEYART_PLAYER_POSITIONS.reduce((sum, p) => sum + p[2], 0) / KEYART_PLAYER_POSITIONS.length;
      this.keyartYaw = Math.atan2(focusX - this.actor.pos.x, focusZ - this.actor.pos.z);
      this.actor.yaw = this.actor.tyaw = this.keyartYaw; this.actor.root.visible = true; this.cone.visible = false;
      this.subs.forEach((s) => { s.root.visible = false; }); this.actor.play('direct', { force: true });
    } else {
      this.actor.pos.copy(POS); this.actor.mv = null; this.actor.faceTo(null); this.actor.yaw = this.actor.tyaw = YAW_WATCH;
      this.actor.root.visible = true; this.cone.visible = true; this.subs.forEach((s) => { s.root.visible = true; }); this.reset();
    }
  }
  /** 現在偷看安不安全（轉身中、背對、起疑中都還不會被抓） */
  get away() { return this.state !== 'watch'; }
  get sus() { return this.state === 'sus'; }
  /** 新的一回合：正盯著你的話，最多再盯 sec 秒就轉身，每回合都有機會偷看 */
  turnSoon(sec) { if (this.state === 'watch') this.t = Math.min(this.t, sec); }
  /** 被抓之後：轉回來盯著你一陣子 */
  glare(sec) { this.state = 'watch'; this.t = sec; this.actor.play('direct', { force: true }); }

  /** 把骨頭轉到讓「骨頭 → 子骨頭」指向 dir（世界座標） */
  aim(bone, child, dir) {
    bone.getWorldPosition(this._a); child.getWorldPosition(this._b);
    this._q.setFromUnitVectors(this._b.sub(this._a).normalize(), dir);
    bone.getWorldQuaternion(this._w).premultiply(this._q);
    bone.parent.getWorldQuaternion(this._p).invert();
    bone.quaternion.copy(this._p.multiply(this._w)); bone.updateMatrixWorld(true);
  }

  /** prog：比賽進度 0～1，越後面轉身越短、假動作越多。回傳 'tell'（開始起疑）、'turn'（轉身了）、'back'（轉回來了）或 null */
  update(dt, prog, authoritative = null) {
    const a = this.actor; let ev = null;
    if (this.keyart) {
      if (this.keyartFixed) this.state = 'away';
      else {
        this.keyartT += dt;
        const phase = this.keyartT % 5.2, turned = phase >= 1.15 && phase < 3.55;
        this.state = phase >= 2.1 && phase < 2.8 ? 'sus' : turned ? 'away' : 'watch';
      }
    } else if (authoritative) {
      const state = authoritative.turned ? 'away' : 'watch';
      if (state !== this.state) {
        this.state = state;
        a.play(state === 'watch' ? 'direct' : authoritative.turnKind === 'fake' ? 'argue' : 'talk', { force: true, fade: 0.2 });
      }
    } else {
      this.t -= dt;
      if (this.t <= 0) {
        if (this.state === 'watch') { this.state = 'away'; this.t = rnd(...AWAY) * (1 - 0.25 * prog); a.play(Math.random() < 0.5 ? 'talk' : 'argue', { fade: 0.3 }); a.cur.time = rnd(0, 6); ev = 'turn'; }
        else if (this.state === 'away') { this.state = 'sus'; this.t = 0.5 - 0.14 * prog; ev = 'tell'; }
        else if (this.state === 'sus') {
          if (this.feints < 2 && Math.random() < 0.22 + 0.25 * prog) { this.feints++; this.state = 'away'; this.t = rnd(1.0, 2.2); }
          else { this.feints = 0; this.state = 'watch'; this.t = rnd(2.4, 4.4); a.play('direct', { fade: 0.2 }); ev = 'back'; }
        }
      }
    }
    const st = this.state, now = performance.now();
    a.tyaw = this.keyart ? this.keyartYaw + (st === 'watch' ? 0 : Math.PI) : st === 'watch' ? YAW_WATCH : st === 'sus' ? YAW_AWAY + (YAW_WATCH - YAW_AWAY) * 0.3 : YAW_AWAY;
    this.bk += ((st === 'watch' ? 0 : 1) - this.bk) * Math.min(1, dt * 8);
    a.update(dt); for (const s of this.subs) s.update(dt);

    // 右手：面向球場時把板子舉在胸前看；轉身時垂在身側，板子正面朝外
    const k = this.bk, d = this._d;
    // 右手臂每格從靜止姿勢重新瞄，不疊在講話動作上（不然手臂會跟著動作扭來扭去、看起來一直抖）
    this.arm.quaternion.copy(this.armRest); this.fore.quaternion.copy(this.foreRest); this.hand.quaternion.copy(this.handRest);
    a.root.updateMatrixWorld(true);
    this.aim(this.arm, this.fore, d.copy(POSE_WATCH.up).lerp(POSE_AWAY.up, k).normalize().applyAxisAngle(UP, a.yaw));
    this.aim(this.fore, this.hand, d.copy(POSE_WATCH.fore).lerp(POSE_AWAY.fore, k).normalize().applyAxisAngle(UP, a.yaw));
    // 拿板子的手：手腕固定（不跟著講話動作亂揮），手指握緊一點
    this.hand.quaternion.copy(this.handRest); this.hand.updateMatrixWorld(true); a.curlFingers(1.5);
    this.board.quaternion.copy(this.qa).slerp(this.qb, k);
    this.hand.getWorldPosition(this._handAnchor); a.root.worldToLocal(this._handAnchor);
    if (this.handRig?.ch.length) {
      this._fingerCenter.set(0, 0, 0);
      for (const finger of this.handRig.ch) {
        finger[0].getWorldPosition(this._b); a.root.worldToLocal(this._b); this._fingerCenter.add(this._b);
      }
      this._fingerCenter.multiplyScalar(1 / this.handRig.ch.length);
      this._handAnchor.lerp(this._fingerCenter, 0.55);
    }
    // 板緣卡在掌心與指根之間，板面在手掌前方；背對時由彎曲手指扣住上緣。
    const boardUp = this._a.set(0, 1, 0).applyQuaternion(this.board.quaternion);
    const boardNormal = this._b.set(0, 0, 1).applyQuaternion(this.board.quaternion);
    this.board.position.copy(this._handAnchor).addScaledVector(boardUp, BOARD_H * 0.5 * (1 - 2 * k))
      .addScaledVector(boardNormal, 0.04);

    // 訊號
    const cm = this.cone.material, pulse = 0.5 + 0.5 * Math.sin(now / 90);
    if (st === 'watch') { cm.color.setHex(0xff4d5e); cm.opacity = 0.26; } else if (st === 'sus') { cm.color.setHex(0xffd23a); cm.opacity = 0.25 + 0.3 * pulse; } else { cm.color.setHex(0x39d98a); cm.opacity = 0.12; }
    this.glow.visible = st === 'away';
    this.glowMaterial.opacity = 0.55 + 0.35 * Math.sin(now / 160);
    this.glowMaterial.color.setHex(0x39d98a);
    const grow = (s, target) => { const v = s.scale.x + (target - s.scale.x) * Math.min(1, dt * 14); s.scale.setScalar(v); s.visible = v > 0.05; };
    grow(this.mark, st === 'sus' ? 0.9 + pulse * 0.12 : 0.01);
    grow(this.eye, !this.keyart && st === 'away' ? 0.8 + 0.08 * Math.sin(now / 200) : 0.01);
    return ev;
  }
}

/** 我方教練（就是玩家）：站在左邊線。偷看時會轉向對手教練、手搭在眉毛上張望 */
export class UserCoach {
  constructor(world, proto) {
    const a = this.actor = new Actor(proto, { height: 2.35, idle: 'direct' });
    a.pos.set(-6.4, 0, -4.9); this.home = Math.atan2(6.4, -2.2); a.yaw = a.tyaw = this.home; world.scene.add(a.root);
    const B = (n) => a.model.getObjectByName(proto.R.bones[n].name);
    this.arm = B('RightArm'); this.fore = B('RightForeArm'); this.hand = B('RightHand'); this.k = 0; this.busy = 0;
    // 連線時左手也拿戰術板（對手要偷看的就是這塊）；單人模式空手
    this.left = { arm: B('LeftArm'), fore: B('LeftForeArm'), hand: B('LeftHand') };
    this.leftRest = [this.left.arm, this.left.fore, this.left.hand].map((b) => b.quaternion.clone());
    this.board = makeBoard(); this.board.visible = false; a.root.add(this.board); this.bk = 0;
    const m = new THREE.Matrix4(), flip = (v) => new THREE.Vector3(-v.x, v.y, v.z);
    this.boardPose = [POSE_WATCH, POSE_AWAY].map((p) => ({ up: flip(p.up), fore: flip(p.fore), q: new THREE.Quaternion().setFromRotationMatrix(m.lookAt(flip(p.n), ZERO, UP)) }));
    this._h = new THREE.Vector3();
    const tag = sprite((y, S) => { y.fillStyle = '#fff'; y.beginPath(); y.roundRect(S * 0.08, S * 0.3, S * 0.84, S * 0.4, S * 0.12); y.fill(); y.fillStyle = '#0b1020'; y.font = `900 ${S * 0.3}px system-ui,sans-serif`; y.textAlign = 'center'; y.fillText('YOU', S / 2, S * 0.61); });
    tag.position.set(0, 3.0, 0); tag.scale.setScalar(0.95); a.root.add(tag);
    this._d = new THREE.Vector3();
  }
  setBoard(on) { this.board.visible = !!on; this.bk = 0; }
  /** 平常把板子舉在胸前看；HUDDLE 轉身講戰術時垂在身側、正面朝外，這時候對手看得到 */
  holdBoard(dt, huddling) {
    const a = this.actor, { arm, fore, hand } = this.left, [watch, away] = this.boardPose, d = this._d;
    this.bk += ((huddling ? 1 : 0) - this.bk) * Math.min(1, dt * 8);
    [arm, fore, hand].forEach((bone, i) => bone.quaternion.copy(this.leftRest[i]));
    a.root.updateMatrixWorld(true);
    aimBone(arm, fore, d.copy(watch.up).lerp(away.up, this.bk).normalize().applyAxisAngle(UP, a.yaw), 1);
    aimBone(fore, hand, d.copy(watch.fore).lerp(away.fore, this.bk).normalize().applyAxisAngle(UP, a.yaw), 1);
    a.root.updateMatrixWorld(true);
    this.board.quaternion.copy(watch.q).slerp(away.q, this.bk);
    hand.getWorldPosition(this._h); a.root.worldToLocal(this._h);
    this.board.position.copy(this._h).addScaledVector(d.set(0, 1, 0).applyQuaternion(this.board.quaternion), BOARD_H * 0.5 * (1 - 2 * this.bk))
      .addScaledVector(d.set(0, 0, 1).applyQuaternion(this.board.quaternion), 0.06);
  }
  /** 得分歡呼、被抓懊惱：播一次，之後回到平常的指揮動作 */
  react(name, sec) { this.actor.play(name, { once: true, ts: name === 'defeated' ? 1.6 : 1 }); this.busy = sec; }
  update(dt, peeking, huddling = false) {
    const a = this.actor;
    if (this.busy > 0) { this.busy -= dt; if (this.busy <= 0) a.play('direct', { force: true }); }
    const playersYaw = Math.atan2(-a.pos.x, -8.0 - a.pos.z);
    a.tyaw = peeking ? Math.atan2(POS.x - a.pos.x, POS.z - a.pos.z) : huddling ? playersYaw : this.home;
    this.k += ((peeking ? 1 : 0) - this.k) * Math.min(1, dt * 10);
    a.update(dt);
    if (this.board.visible) this.holdBoard(dt, huddling);
    if (this.k > 0.02) {
      a.root.updateMatrixWorld(true);
      aimBone(this.arm, this.fore, this._d.set(-0.3, 0.35, 0.88).normalize().applyAxisAngle(UP, a.yaw), this.k);
      aimBone(this.fore, this.hand, this._d.set(0.62, 0.72, -0.3).normalize().applyAxisAngle(UP, a.yaw), this.k);
    }
  }
}
