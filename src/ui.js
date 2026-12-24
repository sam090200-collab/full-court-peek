// On-screen elements: score, play cards, peek button, clipboard that slides out while peeking, and leaderboard.
import { onlineButtonLabels } from './online-controls.js';

const $ = (id) => document.getElementById(id);
const LANES = ['LEFT', 'MIDDLE', 'RIGHT'];
const LB_KEY = 'fcp_leaderboard_v1';

/** Devices primarily operated by touch (phones and tablets). */
export const TOUCH = !!globalThis.matchMedia?.('(hover: none) and (pointer: coarse)').matches;
export const el = {
  music: $('music'), sound: $('sound'), pause: $('pause'), pauseOverlay: $('pauseOverlay'), resume: $('resume'), pauseMusic: $('pauseMusic'), pauseSound: $('pauseSound'), pauseQuit: $('pauseQuit'), hud: $('hud'), sUs: $('sUs'), sThem: $('sThem'), clock: $('clock'), techs: [...$('techs').children],
  call: $('call'), callT: $('callT'), callS: $('callS'), bar: $('bar').firstElementChild,
  cards: $('cards'), card: [...document.querySelectorAll('.card[data-lane]')], pw: $('pw'), pwT: $('pwT'), pwN: $('pwN'), pwS: $('pwS'), pct: [...document.querySelectorAll('.card .pct')], scout: $('scout'), peek: $('peek'), pop: $('pop'),
  clip: $('clip'), clipC: $('clipC'), vig: $('vig'), pip: $('pip'), pipT: $('pipT'),
  timing: $('timing'), timingNeedle: $('timingNeedle'), timingTitle: $('timingTitle'), timingLabels: [...document.querySelectorAll('#timing span')],
  attract: $('attract'), start: $('start'), loading: $('loading'), progress: $('loadProgress'), bootLabel: $('bootLabel'), lbMini: $('lbMini'),
  onlineEntry: $('onlineEntry'), onlineOverlay: $('onlineOverlay'), onlineStatus: $('onlineStatus'), onlineMatchNote: $('onlineMatchNote'), onlineNicknamePane: $('onlineNicknamePane'), onlineName: [...document.querySelectorAll('.online-letter')], onlineNickContinue: $('onlineNickContinue'), onlineOptions: $('onlineOptions'), onlineChangeNickname: $('onlineChangeNickname'), onlineNicknameLabel: $('onlineNicknameLabel'), quickMatch: $('quickMatch'), cancelQueue: $('cancelQueue'), createRoom: $('createRoom'), shareRoomCode: $('shareRoomCode'), roomCodeValue: $('roomCodeValue'), copyRoomCode: $('copyRoomCode'), joinRoomCode: $('joinRoomCode'), joinRoom: $('joinRoom'), refreshProRooms: $('refreshProRooms'), proRooms: $('proRooms'), hostPlayerName: $('hostPlayerName'), hostAdminCode: $('hostAdminCode'), hostProRoom: $('hostProRoom'), onlineBack: $('onlineBack'),
  onlineHow: $('onlineHow'), onlineButtons: $('onlineButtons'), huddle: $('huddle'), fake: $('fake'), energy: $('energy'), energyFill: $('energyFill'), energyPct: $('energyPct'), connectionNotice: $('connectionNotice'),
  introCaption: $('introCaption'), introTitle: $('introTitle'), introNumbers: $('introNumbers'), introSkip: $('introSkip'),
  over: $('over'), ovT: $('ovT'), ovS: $('ovS'), ovR: $('ovR'), ovK: $('ovK'), nmUs: $('nmUs'), nmThem: $('nmThem'), demoTag: $('demoTag'), entry: $('entry'), nameHelp: $('nameHelp'), saveName: $('saveName'), name: [...$('name').children], lbFull: $('lbFull'), again: $('again'), onlineRematch: $('onlineRematch'), onlineBackTitle: $('onlineBackTitle'),
};
let specialFlash = null, specialFlashTimer = 0;

export function setStartWarming(warming) { el.start.textContent = warming ? 'Warming up…' : TOUCH ? 'TAP TO START' : 'PRESS SPACE TO START'; }
/** Phones and tablets have no keyboard: replace key instructions with touch instructions. */
function touchWords() {
  if (!TOUCH) return;
  document.body.classList.add('touch'); el.demoTag.textContent = 'DEMO · TAP TO PLAY';
  el.nameHelp.textContent = 'tap the top or bottom of a letter to change it';
}
touchWords();
export function setOnlineAvailable(available) {
  el.onlineEntry.hidden = !available;
  el.onlineHow.hidden = !available;
  document.body.classList.toggle('online-available', available);
}
export function setOnlinePanelOpen(open) {
  el.onlineOverlay.hidden = !open;
  if (open) (el.onlineNicknamePane.hidden ? el.quickMatch : el.onlineName[0]).focus();
  else el.onlineEntry.focus();
}
export function setOnlineNicknameView(show) {
  el.onlineNicknamePane.hidden = !show;
  el.onlineOptions.hidden = show;
  if (show) el.onlineName[0].focus();
  else el.quickMatch.focus();
}
export function setOnlineNickname(letters, current) {
  el.onlineName.forEach((button, index) => {
    button.textContent = letters[index];
    button.classList.toggle('cur', index === current);
  });
  el.onlineNicknameLabel.textContent = letters.join('');
}
export function setOnlineStatus(message) {
  el.onlineStatus.textContent = message;
  el.onlineStatus.hidden = !message;
}
export function setOnlineMatchNote(visible) { el.onlineMatchNote.hidden = !visible; }
export function setOnlineWaiting(waiting) {
  el.quickMatch.hidden = waiting;
  el.cancelQueue.hidden = !waiting;
}
export function setOnlineShareCode(code) {
  el.shareRoomCode.hidden = !code;
  el.roomCodeValue.textContent = code || '';
}
export function renderProRooms(rooms, onJoin) {
  el.proRooms.replaceChildren();
  if (!rooms.length) {
    const empty = document.createElement('p');
    empty.className = 'online-empty';
    empty.textContent = 'No pro rooms yet';
    el.proRooms.append(empty);
    return;
  }
  for (const room of rooms) {
    const item = document.createElement('article');
    item.className = 'pro-room';
    const name = document.createElement('b');
    name.textContent = room.playerName;
    const count = document.createElement('span');
    count.textContent = `${room.queued} waiting · ${room.status}`;
    const ranking = document.createElement('ol');
    for (const player of (room.leaderboard || []).slice(0, 3)) {
      const row = document.createElement('li');
      row.textContent = `${player.nickname} · ${player.wins} W`;
      ranking.append(row);
    }
    const join = document.createElement('button');
    join.type = 'button';
    join.textContent = 'JOIN QUEUE';
    join.addEventListener('click', () => onJoin(room));
    item.append(name, count, ranking, join);
    el.proRooms.append(item);
  }
}
export function setLoadingProgress(done, total, label = 'Loading…') {
  const text = `${label} ${done}/${total}`;
  el.progress.max = total; el.progress.value = done;
  el.loading.textContent = text;
  el.bootLabel.textContent = text;
  document.documentElement.style.setProperty('--boot', String(total ? done / total : 0));
}

export function setMusicMuted(m) {
  el.music.textContent = m ? '♪ OFF' : '♪ ON';
  el.music.setAttribute('aria-pressed', String(!m));
  el.music.setAttribute('aria-label', m ? 'Turn music on' : 'Turn music off');
  el.pauseMusic.textContent = m ? 'MUSIC OFF' : 'MUSIC ON';
  el.pauseMusic.setAttribute('aria-pressed', String(!m));
}
export function setSoundMuted(m) {
  el.sound.textContent = m ? '🔇 OFF' : '🔊 ON';
  el.sound.setAttribute('aria-pressed', String(!m));
  el.sound.setAttribute('aria-label', m ? 'Turn sound effects on' : 'Turn sound effects off');
  el.pauseSound.textContent = m ? 'SOUND OFF' : 'SOUND ON';
  el.pauseSound.setAttribute('aria-pressed', String(!m));
}
export function setPauseAvailable(available) {
  el.pause.hidden = !available;
}
export function setIntro(active) {
  document.body.classList.toggle('intro', !!active);
  el.introSkip.hidden = !active;
  if (!active) el.introCaption.classList.remove('show', 'us', 'them');
}
export function setIntroShot(shot, numbers) {
  if (shot >= 2) { el.introCaption.classList.remove('show'); return; }
  el.introTitle.textContent = shot === 0 ? 'HOME' : 'RIVALS';
  el.introNumbers.textContent = numbers.map((number) => `#${number}`).join(' · ');
  el.introCaption.classList.toggle('us', shot === 0);
  el.introCaption.classList.toggle('them', shot === 1);
  el.introCaption.classList.add('show');
}
export function setPaused(paused) {
  el.pauseOverlay.hidden = !paused;
  el.pause.setAttribute('aria-pressed', String(paused));
  el.hud.inert = paused;
  if (paused) el.resume.focus();
  else if (!el.hud.hidden) el.pause.focus();
}

export function setScore(us, them, bump) {
  el.sUs.textContent = us; el.sThem.textContent = them;
  if (bump) { const b = bump === 'us' ? el.sUs : el.sThem; b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
}
export function setClock(sec) {
  const s = Math.max(0, Math.ceil(sec)); el.clock.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  el.clock.classList.toggle('low', s <= 15);
}
export function setTechs(n) { el.techs.forEach((t, i) => t.classList.toggle('on', i < n)); }
/** Prompt above each round. type: 'off' = our offense, 'def' = opponent offense. */
export function setCall(type, phase, power, round = 0) {
  el.call.classList.toggle('def', type === 'def'); el.call.classList.toggle('three', !!power); el.cards.className = type + (phase === 'play' ? ' locked' : '');
  el.card.forEach((card, i) => {
    card.querySelector('span').textContent = LANES[i];
    card.classList.remove('open', 'sel', 'intel', 'no');
  });
  setOffenseMode(null);
  el.callT.textContent = (type === 'off' ? 'YOUR BALL' : 'DEFENSE') + (power && type === 'off' ? ' · ON FIRE +1' : '');
  el.callS.textContent = round
    ? `ROUND ${round} · ${type === 'off' ? 'ATTACK A LANE' : 'GUARD A LANE'} · ENTER LOCK · H HUDDLE · F FAKE TURN`
    : type === 'off' ? 'Attack the lane they left OPEN' : 'Guard the lane they will ATTACK';
}
export function setOffenseMode(stage, openLane = -1) {
  const pass = stage === 'pass' || stage === 'travel', shoot = stage === 'shoot', block = stage === 'block' || stage === 'blocked';
  el.cards.classList.toggle('passing', pass); el.cards.classList.toggle('shooting', shoot); el.cards.classList.toggle('blocking', block);
  if (stage === 'pass' || stage === 'shoot' || stage === 'block') el.cards.classList.remove('locked');
  if (stage === 'travel' || stage === 'shot' || stage === 'blocked') el.cards.classList.add('locked');
  const online = document.body.classList.contains('online-game');
  const labels = online ? onlineButtonLabels(el.cards.classList.contains('def') ? 'def' : 'off', stage) : null;
  el.card.forEach((c, i) => {
    const unavailable = (stage === 'pass' || stage === 'travel') && openLane >= 0 && i !== openLane;
    c.querySelector('span').textContent = online ? labels[i] : pass ? 'PASS' : shoot ? 'SHOOT' : block ? 'BLOCK' : LANES[i];
    c.classList.toggle('open', stage === 'pass' && i === openLane);
    c.classList.toggle('no', unavailable);
    c.disabled = unavailable;
  });
}
/** After pressing, freeze the timing bar at that point, flash it, then hide it. */
export function freezeTiming(progress, result) {
  const old = document.getElementById('timingGhost'); if (old) old.remove();
  const ghost = el.timing.cloneNode(true); ghost.id = 'timingGhost'; ghost.hidden = false; ghost.className = 'frozen ' + result;
  ghost.querySelectorAll('[id]').forEach((n) => { n.className = n.id; n.removeAttribute('id'); });
  ghost.querySelector('.timingNeedle').style.left = Math.max(0, Math.min(1, progress)) * 100 + '%';
  el.timing.parentNode.append(ghost); setTimeout(() => ghost.remove(), 520);
}
export function setShotTiming(progress, visible, defense = false) {
  el.timing.hidden = !visible;
  const labels = defense ? ['FOUL', 'CONTEST', 'STUFF', 'CONTEST', 'FOUL'] : ['NO GOOD', 'GOOD', 'PERFECT', 'GOOD', 'NO GOOD'];
  const title = defense ? 'BLOCK! STOP IN THE GREEN' : 'SHOOT! STOP IN THE GREEN';
  if (el.timingTitle.textContent !== title) el.timingTitle.textContent = title;
  el.timingLabels.forEach((label, i) => { if (label.textContent !== labels[i]) label.textContent = labels[i]; });
  document.body.classList.toggle('aiming', !!visible);
  if (visible) { el.timing.dataset.kind = defense ? 'block' : 'shoot'; el.timing.classList.toggle('hot', progress >= 0.425 && progress <= 0.575); }
  if (visible) el.timingNeedle.style.left = Math.max(0, Math.min(1, progress)) * 100 + '%';
}
export function setBar(k) { el.bar.style.transform = `scaleX(${Math.max(0, Math.min(1, k))})`; }
/** sel: selected lane (-1 if none); intel: correct lane learned by peeking (-1 if unknown); ruledOut: lanes known to be incorrect. */
export function setCards(sel, intel, ruledOut) {
  el.card.forEach((c, i) => { c.classList.toggle('sel', i === sel); c.classList.toggle('intel', i === intel); c.classList.toggle('no', !!(ruledOut && ruledOut[i]) && i !== sel); });
}
export function setPeek(state, held, locked, showHint = true) {
  el.peek.className = (state === 'away' ? 'safe' : state === 'sus' ? 'sus' : '') + (held ? ' held' : '') + (locked ? ' lock' : '');
  el.peek.lastElementChild.textContent = locked ? 'ref is watching you' : state === 'away' ? 'coast is clear!' : state === 'sus' ? 'LET GO!' : "he's watching";
  el.vig.className = held && state === 'sus' ? 'sus' : '';
  el.pip.className = state === 'away' ? 'safe' : state === 'sus' ? 'sus' : '';
  el.pipT.textContent = state === 'away' ? (showHint ? 'BACK TURNED — PEEK NOW!' : 'BACK TURNED') : state === 'sus' ? 'TURNING BACK!' : 'WATCHING YOU';
}
export function setOnlinePlayers(home, away, seat = -1) {
  el.nmUs.textContent = `${home || 'HOME'}${seat === 0 ? ' · YOU' : ''}`;
  el.nmThem.textContent = `${away || 'RIVALS'}${seat === 1 ? ' · YOU' : ''}`;
}
export function setOnlineControls(visible) {
  el.onlineButtons.hidden = !visible;
  document.body.classList.toggle('online-game', visible);
}
export function setOnlineEnergy(value, usable = false) {
  const energy = Math.max(0, Math.min(100, Number.isFinite(value) ? value : 0));
  el.energyFill.style.transform = `scaleX(${energy / 100})`;
  el.energyFill.setAttribute('aria-valuenow', String(Math.round(energy)));
  el.energyPct.textContent = `${Math.round(energy)}%`;
  el.energy.classList.toggle('charging', energy >= 70 && energy < 100);
  el.energy.classList.toggle('full', energy >= 99.5);
  el.energy.classList.toggle('ready', usable && energy >= 99.5);
  el.energy.setAttribute('aria-label', `Huddle energy ${Math.round(energy)} percent${usable && energy >= 99.5 ? ', ready' : ''}`);
}
export function setOnlineFakeTurns(remaining) {
  el.fake.lastElementChild.textContent = `F · ${remaining} LEFT`;
  el.fake.disabled = remaining <= 0;
}
export function setOnlineHuddle(held) {
  el.huddle.classList.toggle('held', held);
  el.huddle.setAttribute('aria-pressed', String(held));
}
export function setConnectionNotice(message) {
  el.connectionNotice.textContent = message || '';
  el.connectionNotice.hidden = !message;
}
export function pop(text, sub, color) {
  el.pop.classList.remove('flame');
  el.pop.innerHTML = ''; el.pop.append(text); if (sub) { const s = document.createElement('small'); s.textContent = sub; el.pop.append(s); }
  el.pop.style.color = color || '#fff'; el.pop.classList.remove('show'); void el.pop.offsetWidth; el.pop.classList.add('show');
}
export function popSpecial(text, sub) {
  pop(text, sub, '#ffb52e');
  el.pop.classList.add('flame');
}
export function setSpecialPresentation(active) {
  document.body.classList.toggle('special-play', !!active);
}
export function flashSpecial() {
  if (!specialFlash) {
    specialFlash = document.createElement('div');
    specialFlash.className = 'special-flash';
    specialFlash.setAttribute('aria-hidden', 'true');
    document.body.append(specialFlash);
  }
  clearTimeout(specialFlashTimer);
  specialFlash.classList.remove('active'); void specialFlash.offsetWidth; specialFlash.classList.add('active');
  specialFlashTimer = setTimeout(() => specialFlash.classList.remove('active'), 120);
}
export function clearPeekHint() {
  if (!el.pop.textContent.startsWith('PEEK NOW!')) return;
  el.pop.classList.remove('show'); el.pop.textContent = '';
}
export function clearStopHint() {
  const headline = el.pop.firstChild?.textContent || '', detail = el.pop.querySelector('small')?.textContent || '';
  if (headline !== 'BLOCKED!' || detail !== 'they were waiting there') return;
  el.pop.classList.remove('show'); el.pop.textContent = '';
}
export function flashBad() { el.vig.className = 'bad'; setTimeout(() => { el.vig.className = ''; }, 600); }

/**
 * Draw the play on the clipboard. plays: [{type, lane, k}], where k is how clearly it has been seen, 0–1.
 * 'def' (opponent offense): draw an arrow toward a lane; 'off' (opponent defense): mark two guarded lanes, leaving one open.
 */
export function drawClipboard(plays) {
  const c = el.clipC, x = c.getContext('2d'), W = c.width, H = c.height;
  x.fillStyle = '#8a5a2b'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#f6efdc'; x.fillRect(22, 46, W - 44, H - 70);
  x.fillStyle = '#9aa3b8'; x.fillRect(W / 2 - 60, 14, 120, 44); x.fillStyle = '#6b7388'; x.fillRect(W / 2 - 40, 6, 80, 22);
  const hgt = (H - 110) / plays.length;
  plays.forEach((p, n) => {
    const top = 72 + n * hgt, h = hgt - 14, cx = W / 2, lx = [cx - 105, cx, cx + 105], k = p.k;
    x.save(); x.globalAlpha = n === 0 ? 1 : 0.92;
    x.fillStyle = '#30405e'; x.font = '800 17px system-ui,sans-serif'; x.textAlign = 'left';
    x.fillText((n === 0 ? 'NEXT PLAY' : 'THE ONE AFTER') + ' — ' + (p.type === 'def' ? 'RIVAL ATTACKS' : 'RIVAL DEFENDS'), 40, top + 6);
    // Mini court.
    x.strokeStyle = '#30405e'; x.lineWidth = 3; const y0 = top + 20, y1 = top + h;
    x.strokeRect(40, y0, W - 80, y1 - y0); x.beginPath(); x.arc(cx, y0 + 4, 16, 0, Math.PI); x.stroke(); x.strokeRect(cx - 48, y0, 96, (y1 - y0) * 0.38);
    const spot = (i) => [lx[i], i === 1 ? y1 - 26 : y0 + (y1 - y0) * 0.6];
    x.lineCap = 'round'; x.lineJoin = 'round';
    if (p.type === 'def') {
      // Three attackers (X), then a red arrow.
      x.strokeStyle = '#30405e'; x.lineWidth = 5;
      for (let i = 0; i < 3; i++) { const [sx, sy] = spot(i), a = Math.min(1, k / 0.2); if (a <= 0) continue; x.globalAlpha = a; x.beginPath(); x.moveTo(sx - 11, sy - 11); x.lineTo(sx + 11, sy + 11); x.moveTo(sx + 11, sy - 11); x.lineTo(sx - 11, sy + 11); x.stroke(); }
      x.globalAlpha = 1;
      const a = Math.max(0, Math.min(1, (k - 0.12) / 0.63));
      if (a > 0) {
        const [sx, sy] = spot(p.lane), ex = cx + (lx[p.lane] - cx) * 0.25, ey = y0 + 30, px = sx + (ex - sx) * a, py = sy - 16 + (ey - sy + 16) * a;
        x.strokeStyle = '#d6332a'; x.lineWidth = 9; x.beginPath(); x.moveTo(sx, sy - 16); x.lineTo(px, py); x.stroke();
        if (a >= 1) { const an = Math.atan2(ey - sy, ex - sx); x.beginPath(); x.moveTo(px, py); x.lineTo(px - 22 * Math.cos(an - 0.5), py - 22 * Math.sin(an - 0.5)); x.moveTo(px, py); x.lineTo(px - 22 * Math.cos(an + 0.5), py - 22 * Math.sin(an + 0.5)); x.stroke(); }
      }
    } else {
      // Quickly circle and cross out the two guarded lanes, then mark the open lane right away instead of waiting until the last moment.
      const closed = [0, 1, 2].filter((i) => i !== p.lane);
      closed.forEach((i, j) => {
        const a = Math.max(0, Math.min(1, (k - j * 0.2) / 0.35)); if (a <= 0) return;
        const sx = lx[i], sy = y0 + (y1 - y0) * 0.5;
        x.strokeStyle = '#30405e'; x.lineWidth = 6; x.beginPath(); x.arc(sx, sy, 20, -Math.PI / 2, -Math.PI / 2 + a * Math.PI * 2); x.stroke();
        if (a >= 1) { x.strokeStyle = '#d6332a'; x.lineWidth = 7; x.beginPath(); x.moveTo(sx - 34, sy + 34); x.lineTo(sx + 34, sy - 34); x.stroke(); }
      });
      const open = Math.max(0, Math.min(1, (k - 0.5) / 0.25));
      if (open > 0) {
        const sx = lx[p.lane], sy = y0 + (y1 - y0) * 0.5;
        x.strokeStyle = '#1f9d55'; x.lineWidth = 6; x.setLineDash([10, 9]); x.beginPath(); x.arc(sx, sy, 30, -Math.PI / 2, -Math.PI / 2 + open * Math.PI * 2); x.stroke(); x.setLineDash([]);
        x.fillStyle = '#1f9d55'; x.font = '900 18px system-ui,sans-serif'; x.textAlign = 'center'; x.fillText('OPEN', sx, sy + 56);
      }
    }
    if (k > 0 && k < 1) { x.fillStyle = 'rgba(48,64,94,.2)'; x.fillRect(40, y1 + 3, W - 80, 8); x.fillStyle = '#1f9d55'; x.fillRect(40, y1 + 3, (W - 80) * k, 8); }
    if (k >= 0.75) { x.fillStyle = '#1f9d55'; x.font = '900 22px system-ui,sans-serif'; x.textAlign = 'right'; x.fillText('→ GO ' + LANES[p.lane], W - 40, y1 - 10); }
    else if (k <= 0) { x.fillStyle = 'rgba(48,64,94,.45)'; x.font = '700 18px system-ui,sans-serif'; x.textAlign = 'center'; x.fillText('keep holding…', cx, (y0 + y1) / 2); }
    x.restore();
  });
}

// ---------- Leaderboard (stored in this computer's browser; no internet needed) ----------
export function loadBoard() { try { return JSON.parse(localStorage.getItem(LB_KEY)) || []; } catch (e) { return []; } }
export function saveScore(row) {
  const lb = loadBoard(); lb.push(row);
  lb.sort((a, b) => (b.us - b.them) - (a.us - a.them) || b.us - a.us || a.t - b.t); lb.length = Math.min(lb.length, 10);
  try { localStorage.setItem(LB_KEY, JSON.stringify(lb)); } catch (e) { /* Storage may be unavailable in private mode. */ }
  return lb;
}
export function renderBoard(box, lb, me, max) {
  box.innerHTML = '';
  if (!lb.length) { const empty = document.createElement('p'); empty.className = 'empty'; empty.textContent = 'No scores yet — be the first!'; box.append(empty); return; }
  const h = document.createElement('h3'); h.textContent = "TODAY'S TOP COACHES"; box.append(h);
  lb.slice(0, max || 10).forEach((r, i) => {
    const d = document.createElement('div'); if (me && r.t === me.t) d.className = 'me';
    const m = r.us - r.them;
    for (const t of [i + 1 + '.', r.n, r.us + '–' + r.them, (m > 0 ? '+' : '') + m]) { const s = document.createElement('span'); s.textContent = t; d.append(s); }
    box.append(d);
  });
}

/** Skill stats for the results screen. rows: [[label, value, small text], ...]. */
export function setStats(title, rows) {
  el.ovR.textContent = title; el.ovK.innerHTML = '';
  for (const [k, v, sub] of rows) { const d = document.createElement('div'), b = document.createElement('b'), s = document.createElement('span'), m = document.createElement('small'); b.textContent = v; s.textContent = k; m.textContent = sub || ''; d.append(b, s, m); el.ovK.append(d); }
}

/** Opponent scouting: show the share of plays using each lane on every card and mark the highest one. */
export function setScout(d, text) {
  const top = d.indexOf(Math.max(...d));
  el.pct.forEach((p, i) => { p.textContent = Math.round(d[i] * 100) + '%'; p.classList.toggle('top', i === top); });
  if (el.scout.textContent !== text) el.scout.textContent = text;
}

/** Power card: type selects 3-POINTER or DOUBLE TEAM; left is uses remaining; armed indicates whether it is active. */
export function setPower(type, left, armed, phase) {
  const name = type === 'off' ? '3-POINTER' : 'DOUBLE TEAM', sub = type === 'off' ? 'open lane = +3' : 'right = steal +2';
  if (el.pwT.textContent !== name) { el.pwT.textContent = name; el.pwS.textContent = sub; }
  el.pwN.textContent = left + ' LEFT';
  const ready = left > 0 && phase === 'call';
  el.pw.className = 'card power' + (armed ? ' armed' : '') + (left <= 0 && !armed ? ' empty' : '') + (phase === 'play' && !armed ? ' dim' : '') + (ready && !armed ? ' ready' : '');
}
export function bumpPower() { el.pw.classList.remove('nope'); void el.pw.offsetWidth; el.pw.classList.add('nope'); }
