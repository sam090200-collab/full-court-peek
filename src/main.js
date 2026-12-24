// Full-Court Peek: rules and flow.
// A match has many rounds, alternating offense and defense. Each round starts by calling a play (left, middle, or right), then the players run it.
// Peek at the opposing coach's clipboard to learn the correct answer; getting caught is a technical foul.
import { CUTIN_IDS, clearCutin, cutIn, preloadCutins } from './cutin.js';
import { call, preloadCalls, stopCall } from './announcer.js';
import { snapshotCanvases } from './canvas-guard.js';
import * as THREE from 'three';
import { World, loadProto } from './world.js';
import { Coach, UserCoach } from './coach.js';
import * as ui from './ui.js';
import { audioRunning, sfx, unlock, setMuted, setMusicTrack, setMusicMuted, musicMuted, setSoundMuted, soundMuted, ambience, swell } from './audio.js';
import { qualityFromSearch, SustainedLowFpsMonitor } from './postprocessing.js';
import { demoPassLane, demoShootDecision, SHOT_WINDOW, shotPoints, shotResult } from './offense.js';
import { defensePlayResult } from './defense.js';
import { DeferredStart } from './startup.js';
import { PauseController, blockSpaceWhilePaused, handleVisibilityChange } from './pause.js';
import { DuelClient } from './net.js';
import { OnlineMenuFlow, resolveDuelUrl, sanitizeRoomCode } from './online-menu.js';
import { applyOnlineMessage, canPickOnlineCard, completeOnlineRoundAnimation, createOnlineGame, onlineEnergy, onlinePlayAssignments, onlineReadRate, onlineRemainingPower, onlineTacticOptions, queueOnlineRoundResult, routeOnlineOffenseAction, setOnlineIntent } from './online-game.js';
import { ONLINE_TEAM_NUMBERS, onlineTeamForSeat } from './online-teams.js';
import { advanceGameClocks, createSeededRandom, pickSpecial, specialSeed } from './special.js';

window.__fcpBooted = true;   // index.html uses this to check whether the script has started.
const bootStartedAt = performance.timeOrigin || Date.now();
const Q = new URLSearchParams(location.search);
const TRACE_ONLINE = Q.has('onlineTrace');
const traceOnline = (...args) => { if (TRACE_ONLINE) console.info(...args); };
const DUEL_URL = 'wss://fcp-duel.sam090200.workers.dev';
const ONLINE_URL = resolveDuelUrl(DUEL_URL, location.search);
const ONLINE_NICKNAME_KEY = 'fcp_duel_nickname_v1';
const QUALITY = qualityFromSearch(location.search);
const KEYART = Q.has('keyart');
// Appearance: in the match version, list the sponsors as text on the sideline boards (no logos); add ?plain to remove all branding (for later use in Havenby).
const PLAIN = Q.has('plain');
const TH = { us: 'HOME', them: 'RIVALS', usColor: 0x2f7bff, themColor: 0xff5a1f, boardFg: '#ffffff', boardBg: '#0a2540',
  boards: PLAIN ? ['FULL-COURT PEEK', 'PEEK  ·  CALL  ·  SCORE', "DON'T GET CAUGHT"] : ['CLOUD9', 'FULL-COURT PEEK', 'JETBRAINS', "SKY'S THE LIMIT"] };
// Opponent scouting: their tendencies across three lanes (which lane they attack and which they leave open on defense).
// Use scouting.local.js, with real pro-team percentages calculated from GRID's official esports data by tools/grid-scout.mjs; otherwise use the fictional sets below.
const SAMPLE = [{ att: [0.5, 0.2, 0.3], def: [0.25, 0.3, 0.45] }, { att: [0.3, 0.25, 0.45], def: [0.45, 0.2, 0.35] }, { att: [0.25, 0.45, 0.3], def: [0.3, 0.5, 0.2] }, { att: [0.4, 0.35, 0.25], def: [0.2, 0.35, 0.45] }];
function pickScout() {
  const S = window.FCP_SCOUT, real = !PLAIN && S && S.profiles && S.profiles.length > 0, list = real ? S.profiles : SAMPLE, p = list[Math.floor(Math.random() * list.length)];
  return { att: p.att, def: p.def, n: p.n || 0, real: !!real };
}
const draw = (pr) => { let r = Math.random(); for (let i = 0; i < 3; i++) { r -= pr[i]; if (r < 0) return i; } return 2; };
const dist = (type) => (type === 'def' ? G.scout.att : G.scout.def);   // For opponent offense, use att; for our offense, use the lane they leave open on defense.
const CFG = {
  secs: Math.max(20, Math.min(180, +Q.get('secs') || 150)),   // Match length in seconds (booths can set ?secs=120–180).
  call: 5.6, call0: 7.5,     // Time to pick a card each round (peek + decide); first round is longer. 12/13 playtest: 3.4 seconds was too short, so it was extended.
  play: 5.3,                 // Duration of one offense/defense sequence (pass, shot, and result).
  reveal: 0.9, revealNext: 1.3,   // Hold to reveal one play; peeking greedily at the next one takes longer. 12/24 playtest: 1.5 seconds was not enough to finish reading.
  forget: 0.35,              // If you release before finishing, how much is forgotten per second.
  grace: 0.18,               // How long you can keep holding after he turns back before being caught.
  lock: 2.6,                 // How long peeking is locked after being caught.
  attract: 14,               // How long to wait on the title screen before starting the demo automatically.
  // Both teams and both coaches use different Havenby characters.
  usModels: ['m3d-npc-class6-44423d1616', 'm3d-npc-class1-9858ece88e', 'm3d-npc-class3-27f73bc069'],
  themModels: ['m3d-npc-class4-008a909b78', 'm3d-npc-class5-0bce4a1a26', 'm3d-npc-class2-cf754f6a80'],
  modelHeightMultipliers: { 'm3d-npc-class3-27f73bc069': 1.08 },
  coach: 'm3d-npc-teacher-2a6ac1f2c1', me: 'm3d-npc-neighbor1-a15a5249b2',
};
const DEMO_RATE = 5.5;
const LANES = ['LEFT', 'MIDDLE', 'RIGHT'], US = 'var(--us)', THEM = 'var(--them)';
const rint = (n) => Math.floor(Math.random() * n);
const hex = (n) => '#' + n.toString(16).padStart(6, '0');

const G = { mode: 'load', paused: false };
G.specialPause = false; G.specialShot = null;
let world = null, coach = null, me = null, peekK = 0, lastT = 0, saved = null, idleT = 0;
let onlineNickname = '', onlineProName = '', pendingOnlineMessages = [];
let assetsReady = false, onlineReadyKey = null;
try { onlineNickname = localStorage.getItem(ONLINE_NICKNAME_KEY) || ''; } catch (_) { /* Ignore storage errors in private mode. */ }
if (!/^[A-Za-z]{3}$/.test(onlineNickname)) onlineNickname = '';
let onlineNickLetters = [...(onlineNickname || 'AAA')], onlineNickIndex = 0, onlineClient = null, onlineMenuOpen = false;
const lowFpsMonitor = new SustainedLowFpsMonitor();
const startGate = new DeferredStart(enterTitle);
/** After LOAD, the user's first input reveals the already-rendered characters and plays the opening sound (browsers require a user gesture before audio). */
function enterTitle() {
  document.body.classList.remove('boot-ready'); document.body.classList.add('booted');
  if (G.online || G.mode !== 'load') return;
  G.mode = 'attract'; idleT = 0; sfx.opening();
}
const pauseController = new PauseController({
  onPause() { G.paused = true; G.hold = false; document.body.classList.add('paused'); ui.setPaused(true); },
  onResume() { G.paused = false; G.hold = false; document.body.classList.remove('paused'); ui.setPaused(false); lastT = performance.now(); },
  onTimeout() { toAttract(); },
});
const onlineFlow = new OnlineMenuFlow({
  onCountdown(seconds) {
    ui.setOnlineWaiting(true);
    ui.setOnlineMatchNote(false);
    ui.setOnlineStatus(`Waiting for opponent… ${seconds}s`);
  },
  onFallbackMessage() {
    ui.setOnlineWaiting(false);
    ui.setOnlineMatchNote(false);
    ui.setOnlineStatus('No opponent yet — playing the AI');
    onlineClient?.cancelQueue();
  },
  onFallback() { startSinglePlayerFallback(); },
  onMatched() {},
  onReturn() { closeOnlinePanel(); },
});

function closeOnlineClient() {
  onlineClient?.close();
  onlineClient = null;
}
function closeOnlinePanel() {
  if (onlineFlow.waiting) onlineClient?.cancelQueue();
  onlineFlow.close();
  onlineMenuOpen = false;
  ui.setOnlineWaiting(false);
  ui.setOnlineMatchNote(false);
  ui.setOnlineStatus('');
  ui.setOnlinePanelOpen(false);
  closeOnlineClient();
}
function hideOnlinePanelForMatch() {
  onlineFlow.close();
  onlineMenuOpen = false;
  ui.setOnlineWaiting(false);
  ui.setOnlineMatchNote(false);
  ui.setOnlineStatus('');
  ui.setOnlinePanelOpen(false);
}
function showOnlineLoading(message = 'LOADING… WAITING FOR PLAYERS') {
  G.mode = 'load';
  ui.el.attract.hidden = true; ui.el.over.hidden = true; ui.el.hud.hidden = true;
  ui.el.loading.hidden = false; ui.el.progress.hidden = true;
  ui.el.loading.textContent = message;
}
function sendOnlineReady() {
  const online = G.online;
  if (!assetsReady || !online || online.ready?.[online.seat]) return false;
  const key = `${online.code}:${online.matchId ?? ''}`;
  if (onlineReadyKey === key) return false;
  if (!onlineClient?.ready()) return false;
  onlineReadyKey = key;
  traceOnline('[online:main] client assets ready', { round: online.round, seat: online.seat, phase: online.phase });
  return true;
}
function startSinglePlayerFallback() {
  closeOnlinePanel();
  anyKeyStart();
}
function ensureOnlineClient() {
  if (!ONLINE_URL) return null;
  if (onlineClient && !onlineClient.closed) return onlineClient;
  try {
    onlineClient = new DuelClient({ url: ONLINE_URL });
  } catch (error) {
    ui.setOnlineStatus(`Connection error: ${error.message}`);
    return null;
  }
  onlineClient.on('matched', (match) => beginOnlineMatch(match));
  onlineClient.on('fallback_ai', () => onlineFlow.fallback());
  onlineClient.on('queue_position', ({ position }) => {
    ui.setOnlineStatus(`You are #${position} in line`);
  });
  onlineClient.on('room_code', ({ code, kind }) => {
    ui.setOnlineShareCode(code);
    ui.setOnlineStatus(kind === 'pro' ? `Your pro room ${code} · 0 waiting` : 'Room created');
  });
  onlineClient.on('state', (message) => handleOnlineMessage(message));
  onlineClient.on('reconnecting', () => {
    if (G.online && G.online.phase !== 'ended') ui.setConnectionNotice('Reconnecting…');
  });
  onlineClient.on('pro_rooms', ({ rooms }) => {
    ui.renderProRooms(rooms, joinProRoom);
  });
  onlineClient.on('error', (error) => {
    if (G.online && G.mode === 'play') {
      if (error.code === 'energy_not_full') ui.bumpPower();
      else if (error.code === 'cannot_huddle') {
        setOnlineIntent(G.online, 'huddle', false);
        syncOnlineHud();
        ui.pop('CARD LOCKED', 'release HUDDLE before changing cards', 'var(--warn)');
      } else if (error.code === 'fake_turn_unavailable') {
        setOnlineIntent(G.online, 'fake', false);
        syncOnlineHud();
        ui.pop('FAKE UNAVAILABLE', '3 turns per game', 'var(--warn)');
      } else if (error.code === 'huddle_locked') ui.pop('CARD LOCKED', 'release HUDDLE before changing cards', 'var(--warn)');
      else if (error.code === 'socket_error') ui.setConnectionNotice('Reconnecting…');
      else if (error.code !== 'game_ended') ui.setConnectionNotice(`Connection issue: ${error.code || 'unknown error'}`);
    } else ui.setOnlineStatus(`Connection error: ${error.code || 'unknown error'}`);
  });
  return onlineClient;
}
function openOnlinePanel() {
  if (!ONLINE_URL || KEYART || Q.has('board') || (G.mode !== 'load' && G.mode !== 'attract')) return;
  idleT = 0;
  const view = onlineFlow.open(onlineNickname);
  onlineMenuOpen = true;
  onlineNickLetters = [...(onlineNickname || 'AAA')];
  onlineNickIndex = 0;
  ui.setOnlineStatus('');
  ui.setOnlineMatchNote(false);
  ui.setOnlineWaiting(false);
  ui.setOnlineShareCode('');
  ui.setOnlineNickname(onlineNickLetters, onlineNickIndex);
  ui.setOnlinePanelOpen(true);
  ui.setOnlineNicknameView(view === 'nickname');
  if (view === 'menu') ensureOnlineClient()?.listProRooms();
}
function changeOnlineNickname() {
  onlineNickLetters = [...(onlineNickname || 'AAA')];
  onlineNickIndex = 0;
  onlineFlow.view = 'nickname';
  ui.setOnlineNickname(onlineNickLetters, onlineNickIndex);
  ui.setOnlineNicknameView(true);
}
function saveOnlineNickname() {
  onlineNickname = onlineNickLetters.join('');
  try { localStorage.setItem(ONLINE_NICKNAME_KEY, onlineNickname); } catch (_) { /* Ignore storage errors in private mode. */ }
  onlineFlow.view = 'menu';
  ui.setOnlineNickname(onlineNickLetters, onlineNickIndex);
  ui.setOnlineNicknameView(false);
  ensureOnlineClient()?.listProRooms();
}
function cycleOnlineNicknameLetter(index) {
  onlineNickIndex = index;
  const current = onlineNickLetters[index].charCodeAt(0) - 65;
  onlineNickLetters[index] = String.fromCharCode(65 + ((current + 1) % 26));
  ui.setOnlineNickname(onlineNickLetters, onlineNickIndex);
}
function handleOnlineKeydown(event) {
  if (event.key === 'Escape') {
    event.preventDefault();
    closeOnlinePanel();
    return;
  }
  if (event.key === 'Tab') {
    const focusable = [...ui.el.onlineOverlay.querySelectorAll('button:not([disabled]), input:not([disabled])')]
      .filter((element) => !element.closest('[hidden]'));
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    return;
  }
  if (onlineFlow.view === 'nickname') {
    if (/^[a-z]$/i.test(event.key)) {
      onlineNickLetters[onlineNickIndex] = event.key.toUpperCase();
      onlineNickIndex = Math.min(2, onlineNickIndex + 1);
    } else if (event.key === 'Backspace') {
      onlineNickIndex = Math.max(0, onlineNickIndex - 1);
      onlineNickLetters[onlineNickIndex] = 'A';
    } else if (event.key === 'ArrowLeft') onlineNickIndex = Math.max(0, onlineNickIndex - 1);
    else if (event.key === 'ArrowRight') onlineNickIndex = Math.min(2, onlineNickIndex + 1);
    else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      const current = onlineNickLetters[onlineNickIndex].charCodeAt(0) - 65;
      onlineNickLetters[onlineNickIndex] = String.fromCharCode(65 + ((current + (event.key === 'ArrowUp' ? 1 : 25)) % 26));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      saveOnlineNickname();
      return;
    } else return;
    event.preventDefault();
    ui.setOnlineNickname(onlineNickLetters, onlineNickIndex);
  }
}
function leaveOnlineQueue() {
  clearOnlineQueue();
  ui.setOnlineStatus('Queue cancelled');
}
function clearOnlineQueue() {
  onlineFlow.cancelQueue();
  onlineClient?.cancelQueue();
  ui.setOnlineWaiting(false);
}
function joinProRoom(room) {
  clearOnlineQueue();
  ui.setOnlineMatchNote(false);
  ui.setOnlineStatus(`Joining ${room.playerName}…`);
  ensureOnlineClient()?.joinProQueue(room.code, onlineNickname);
}
function startQuickMatch() {
  const client = ensureOnlineClient();
  if (!client) return;
  clearOnlineQueue();
  if (!onlineFlow.startQueue()) return;
  if (!client.quickMatch(onlineNickname)) {
    onlineFlow.cancelQueue();
    ui.setOnlineWaiting(false);
  }
}
function createOnlineRoom() {
  clearOnlineQueue();
  ui.setOnlineStatus('Creating room…');
  ui.setOnlineShareCode('');
  ensureOnlineClient()?.createRoom(onlineNickname);
}
function joinOnlineRoom() {
  clearOnlineQueue();
  const code = sanitizeRoomCode(ui.el.joinRoomCode.value);
  ui.el.joinRoomCode.value = code;
  ui.setOnlineStatus('Joining room…');
  ensureOnlineClient()?.joinRoom(code, onlineNickname);
}
function hostOnlineProRoom() {
  clearOnlineQueue();
  const name = ui.el.hostPlayerName.value.trim();
  const adminCode = ui.el.hostAdminCode.value;
  onlineProName = name;
  ui.setOnlineStatus('Opening pro room…');
  ensureOnlineClient()?.hostProRoom(name, adminCode, onlineNickname);
  ui.el.hostAdminCode.value = '';
}

function beginOnlineMatch(match, owner = false) {
  const isPro = match.type === 'challenge_matched' || match.type === 'challenge_opponent' || !!match.playerName;
  const isOwner = owner || match.type === 'challenge_opponent';
  const seat = isOwner ? 0 : (match.seat === 0 || match.seat === 1 ? match.seat : 0);
  const nickname = isOwner ? onlineNickname : (match.nickname || onlineNickname);
  const opponent = isOwner ? (match.nickname || 'opponent') : (match.opponent || 'opponent');
  const playerName = isPro ? (match.playerName || (seat === 1 ? opponent : onlineProName)) : '';
  if (G.online?.code === match.code && G.online.seat === seat && G.online.matchId === (match.matchId ?? null)) return;
  G.online = createOnlineGame({ seat, nickname, opponent, kind: isPro ? 'pro' : 'match', playerName });
  G.online.code = match.code;
  G.online.matchId = match.matchId ?? null;
  onlineReadyKey = null;
  hideOnlinePanelForMatch();
  if (assetsReady) showOnlineLoading();
}

function showOnlineRoundResult(message, play) {
  if (!G.online || G.onlinePlay !== play || play.round !== message.round || play.resultShown) return false;
  play.resultShown = true;
  G.phase = 'result'; G.onlineResultRound = message.round;
  G.onlineLastResult = { round: message.round, passLane: message.passLane };
  renderOnlineScore();
  traceOnline('[online:main] result applied after shot animation', {
    round: message.round, serverScores: message.scores, displayedHomeAway: G.online.scores,
    points: message.points, passLane: message.passLane, passOpen: message.passOpen, outcome: message.outcome,
  });
  const ownSeat = G.online.seat;
  const resultLabel = message.outcome === 'score' ? (message.shotTiming === 'perfect' ? 'PERFECT' : 'SCORE')
    : message.outcome === 'miss' ? 'MISS' : message.outcome === 'stuffed' ? 'STUFFED!'
      : message.outcome === 'foul' ? 'FOUL' : 'GOOD D';
  ui.pop(resultLabel,
    `PASS ${message.passLane ? LANES[message.passLane - 1] : 'CLOSED'} · YOU +${message.points?.[ownSeat] || 0} · OPPONENT +${message.points?.[1 - ownSeat] || 0}`,
    message.points?.[ownSeat] > 0 ? US : THEM);
  // Keep the result banner for 1.2 seconds before acknowledging completion; the next round replaces it with its ROUND banner.
  setTimeout(() => {
    if (play.acknowledged) return;
    const sent = onlineClient?.roundAnimationDone(message.round) || false;
    if (sent) play.acknowledged = true;
    traceOnline('[online:main] animation acknowledgement sent', { round: message.round, sent });
  }, 1200);
  return true;
}

function finishOnlineShot(play) {
  const result = completeOnlineRoundAnimation(play, play?.round);
  if (result) showOnlineRoundResult(result, play);
}

function handleOnlineRoundResult(message) {
  const play = G.onlinePlay;
  if (!play || play.round !== message.round) {
    traceOnline('[online:main] result has no active possession', { round: message.round, activeRound: play?.round });
    return;
  }
  const shotTiming = message.shotTiming ?? message.timing ?? null;
  play.special = pickSpecial({ three: message.powers?.offense ?? play.offensePower, timing: shotTiming, made: message.outcome === 'score',
    lane: (Number.isInteger(message.passLane) ? message.passLane - 1 : null) ?? play.passLane ?? play.offenseLane });
  G.specialShot = play.special ? { name: play.special, timing: shotTiming, points: message.points?.[play.roles.offense] || 0 } : null;
  world.setShotOutcome(message.outcome, play.special);
  renderOnlineScore();   // The server score is authoritative; update as soon as the result arrives instead of waiting for the animation.
  // Animations advance with rAF; acknowledge within 4.5 seconds even if the window is hidden or throttled, so the server does not hit its 6-second timeout.
  setTimeout(() => showOnlineRoundResult(message, play), 4500);
  const readyResult = queueOnlineRoundResult(play, message);
  traceOnline('[online:main] server round judgment', {
    round: message.round, roles: message.roles, picks: message.picks, correct: message.correct,
    passLane: message.passLane, passOpen: message.passOpen, openLane: message.openLane,
    outcome: message.outcome, points: message.points, serverScores: message.scores,
  });
  G.phase = 'play'; G.timingStage = null; G.offenseStage = 'result';
  ui.setOffenseMode(null); ui.setShotTiming(0, false);
  if (readyResult) { showOnlineRoundResult(readyResult, play); return; }
  if (play.shotAnimationStarted) return;
  play.passLane = Number.isInteger(message.passLane) ? message.passLane - 1 : play.passLane;
  const lane = play.passLane ?? play.offenseLane;
  traceOnline('[online:main] ensuring authoritative shot animation', { round: message.round, lane, passLane: play.passLane, outcome: message.outcome });
  play.shotRequested = true;
  world.ensureShotAnimation(lane, message.outcome === 'score', G.finishPlay, play.special === 'flame3' || play.offensePower, {
    team: play.team, round: play.round, trace: TRACE_ONLINE, authoritativeOutcome: message.outcome,
    special: play.special, shotTiming,
    seed: specialSeed(message.round, lane, `seat-${play.roles.offense}`),
    celebrationSeed: play.playSeed,
    onSpecialEvent: (event) => handleSpecialEvent(event, message.points?.[play.roles.offense] || 0),
    onComplete: () => finishOnlineShot(play),
  });
}

function handleOnlineMessage(message) {
  if (message.type === 'challenge_waiting') {
    ui.setOnlineStatus(`Your pro room ${message.code} · 0 waiting`);
    return;
  }
  if (message.type === 'challenge_opponent') {
    beginOnlineMatch({ ...message, type: 'challenge_opponent' }, true);
    return;
  }
  if (message.type === 'challenge_closed') {
    ui.setOnlineStatus('This pro room closed because its host disconnected');
    ensureOnlineClient()?.listProRooms();
    return;
  }
  if (!G.online) return;
  if (!world || !coach || !me) { pendingOnlineMessages.push(message); return; }
  const ownSeat = G.online.seat;
  if (['round_call', 'round_play', 'offense_action', 'round_result'].includes(message.type)) {
    traceOnline('[online:main] received', {
      type: message.type, round: message.round, seat: ownSeat, phase: G.online.phase,
      roles: message.roles, openLane: message.openLane, openWindow: message.openWindow,
      kind: message.kind, lane: message.lane, passTime: message.passTime,
      timing: message.timing, passLane: message.passLane, outcome: message.outcome, scores: message.scores,
    });
  }
  applyOnlineMessage(G.online, message, Date.now());
  switch (message.type) {
    case 'waiting':
      if (assetsReady) {
        showOnlineLoading('LOADING… WAITING FOR OPPONENT');
        sendOnlineReady();
      }
      break;
    case 'loading':
    case 'ready_status': {
      if (assetsReady) {
        const ready = G.online.ready.filter(Boolean).length;
        showOnlineLoading(`LOADING… ${ready}/2 PLAYERS READY`);
        sendOnlineReady();
      }
      break;
    }
    case 'countdown':
      G.phase = 'countdown';
      if (assetsReady) showOnlineLoading('TIP-OFF IN 3…');
      break;
    case 'game_start':
      G.phase = 'call';
      ui.setConnectionNotice('');
      newOnlineGame();
      ui.pop('TIP-OFF!', '1 / 2 / 3 call · H HUDDLE · F FAKE TURN', 'var(--us)');
      break;
    case 'choice_result': {
      traceOnline('[online:main] choice result', message);
      if (message.pending) ui.setConnectionNotice(`CHOICE SENT · ROUND ${message.round} · WAITING FOR SERVER`);
      else if (message.accepted) ui.setConnectionNotice(`CHOICE SENT · ROUND ${message.round}`);
      else {
        const reasons = {
          stale_round: 'A NEW ROUND STARTED', future_round: 'ROUND NOT OPEN YET', window_closed: 'ROUND WINDOW CLOSED',
          card_locked: 'YOUR CARD IS LOCKED', huddle_locked: 'RELEASE HUDDLE FIRST', round_not_ready: 'WAIT FOR THE NEXT ROUND', not_sent: 'NETWORK NOT READY',
        };
        ui.setConnectionNotice(`CHOICE EXPIRED · ${reasons[message.reason] || message.reason || 'NOT ACCEPTED'}`);
      }
      break;
    }
    case 'loading_timeout':
      ui.setConnectionNotice('LOADING TIMEOUT · A PLAYER DID NOT FINISH LOADING');
      break;
    case 'round_call':
      startOnlineCall(message);
      break;
    case 'round_play':
      startOnlinePlay(message);
      break;
    case 'offense_action':
      playRemoteOffenseAction(message);
      break;
    case 'round_result':
      handleOnlineRoundResult(message);
      break;
    case 'technical_foul':
      renderOnlineScore();
      ui.flashBad(); sfx.whistle(); call('caught');
      if (message.offender === ownSeat) cutIn([['coach', 'them'], ['me', 'us']], { word: 'CAUGHT!', tone: 'bad', urgent: true });
      ui.pop(message.offender === ownSeat ? 'TECHNICAL FOUL' : 'TECHNICAL FOUL', message.offender === ownSeat ? 'opponent +2' : `${G.online.players[ownSeat].displayName} +2`, 'var(--bad)');
      break;
    case 'disconnected':
      if (message.seat !== ownSeat) ui.setConnectionNotice('Opponent disconnected — AI takes over in 10s');
      break;
    case 'reconnected':
      if (message.seat === ownSeat) {
        ui.setConnectionNotice('');
        ui.pop('RECONNECTED', 'Match state restored');
      } else ui.setConnectionNotice('');
      break;
    case 'ai_takeover':
      if (message.seat !== ownSeat) ui.setConnectionNotice(`AI is coaching for ${G.online.players[message.seat].displayName}`);
      break;
    case 'snapshot':
      restoreOnlineSnapshot();
      break;
    case 'game_end':
      renderOnlineScore();
      endOnlineMatch(message);
      break;
    case 'challenge_next':
      ui.setConnectionNotice('Waiting for the next challenger…');
      break;
    default:
      if (message.type === 'energy' || message.type === 'power' || message.type === 'turn' || message.type === 'card' || message.type === 'peek_result') {
        syncOnlineHud();
      }
      break;
  }
}

function newOnlineGame() {
  if (!G.online || KEYART) return;
  world.finishIntro(false); ui.setIntro(false); introSideline(true);
  ui.setSpecialPresentation(false);
  pauseController.resume();
  if (world.keyartActive) { world.setKeyart(false); coach.setKeyart(false); me.actor.root.visible = true; }
  const online = G.online;
  Object.assign(G, {
    mode: 'play', demo: false, paused: false, t: 0, us: 0, them: 0, r: 0, phase: 'call', pt: 0,
    plays: [], intel: [], pick: -1, techs: 0, peeks: 0, good: 0, rounds: 0, reads: 0, perfects: 0,
    power: { off: 2, def: 2 }, pw: false, pwUsed: 0, lockT: 0, hold: false, watchT: 0, ejected: false, clutch: false,
    endT: 0, lastBeat: 0, peekCounted: false, hints: 0, tellAt: -1, react: [], offenseStage: null,
    timingStage: null, shotStart: -1, shotResult: null, shotLane: -1, finishPlay: null,
    bot: { on: 0, off: 0, shotDecision: null, blockDecision: null }, online, onlinePlay: null,
    onlineLastResult: null, onlineDisplayedScores: null,
  });
  G.specialPause = false; G.specialShot = null;
  G.scout = null;
  ui.el.loading.hidden = true; ui.el.progress.hidden = true;
  ui.el.attract.hidden = true; ui.el.over.hidden = true; ui.el.hud.hidden = false; ui.el.demoTag.hidden = true;
  ui.setOnlineControls(true); ui.setPauseAvailable(false);
  ui.setClock(CFG.secs);
  ui.setCall(online.roles.offense === online.seat ? 'off' : 'def', 'call', false, online.round || 1);
  ui.setOffenseMode(null); ui.setShotTiming(0, false);
  world.setOnlinePerspective(online.seat); me.setBoard(true);
  renderOnlineScore();
  world.formation(onlineTeamForSeat(online.roles.offense), 0); coach.reset();
  setMuted(false); setMusicTrack('match'); ambience(true); sfx.start(); call('tipoff');
  syncOnlineHud();
}

function renderOnlineScore() {
  const online = G.online;
  if (!online) return;
  const scores = online.scores;
  const previous = G.onlineDisplayedScores;
  const changedSeat = previous?.findIndex((score, seat) => score !== scores[seat]) ?? -1;
  ui.setOnlinePlayers(online.players[0].displayName, online.players[1].displayName, online.seat);
  ui.setScore(scores[0], scores[1], changedSeat === 0 ? 'us' : changedSeat === 1 ? 'them' : undefined);
  ui.setTechs(online.techFouls[online.seat]);
  G.onlineDisplayedScores = [...scores];
  G.us = scores[0]; G.them = scores[1];
  G.techs = online.techFouls[online.seat];
  traceOnline('[online:main] scoreboard', { round: online.round, serverScores: [...scores], home: scores[0], away: scores[1], seat: online.seat });
}

function syncOnlineHud() {
  const online = G.online;
  if (!online) return;
  const own = online.players[online.seat], opponent = online.players[1 - online.seat];
  const role = online.roles.offense === online.seat ? 'off' : 'def';
  const powerRole = role === 'off' ? 'offense' : 'defense';
  ui.setCards(own.lane == null ? -1 : own.lane - 1, online.peek.valid ? online.peek.lane - 1 : -1, null);
  ui.setOnlineHuddle(online.huddleIntent || own.huddle);
  ui.setOnlineFakeTurns(own.fakeTurns);
  const powerLeft = onlineRemainingPower(online, powerRole);
  ui.setOnlineEnergy(onlineEnergy(online), powerLeft > 0);
  ui.setPower(role, powerLeft, online.ownPowerActive, online.phase === 'play' ? 'play' : online.phase === 'call' ? 'call' : 'result');
  ui.el.cards.classList.toggle('locked', online.phase !== 'call' || !canPickOnlineCard(online));
  const coachState = opponent.turned ? 'away' : 'watch';
  ui.setPeek(coachState, G.hold, !!own.peekGraceUntil, false);
  world.setPeek(G.hold && online.peek.valid && opponent.turned ? 1 : 0);
}

function traceOnlineRoundControls(message, stage) {
  if (!TRACE_ONLINE || !G.online || !message?.roles) return;
  const expectedRole = message.roles.offense === G.online.seat ? 'off' : 'def';
  const displayedRole = ui.el.cards.classList.contains('def') ? 'def' : 'off';
  traceOnline('[online:main] round controls', {
    round: message.round,
    seat: G.online.seat,
    roles: message.roles,
    expectedRole,
    displayedRole,
    stage,
    displayedButtons: {
      lanes: ui.el.card.map((card) => card.querySelector('span').textContent),
      power: ui.el.pwT.textContent,
      online: ui.el.onlineButtons.hidden ? [] : [...ui.el.onlineButtons.querySelectorAll('button')].map((button) => button.textContent.trim()),
    },
  });
}

function renderOnlinePeek() {
  const online = G.online;
  if (!online || !G.hold || !online.peek.valid || !online.players[1 - online.seat].turned) {
    ui.el.clip.classList.remove('on');
    return;
  }
  const role = online.roles.offense === 1 - online.seat ? 'def' : 'off';
  ui.drawClipboard([{ type: role, lane: online.peek.lane - 1, k: 1 }]);
  ui.el.clip.classList.add('on');
}

function startOnlineCall(message) {
  const online = G.online;
  if (!online) return;
  G.r = message.round - 1; G.rounds = Math.max(G.rounds, message.round - 1); G.phase = 'call'; G.pt = 0;
  G.pick = -1; G.pw = false; G.hold = false; G.timingStage = null; G.shotStart = -1; G.shotResult = null; G.shotLane = -1; G.offenseStage = null; G.finishPlay = null;
  G.onlinePassLane = null; G.onlinePassTime = null; G.onlineReported = false; G.onlinePlay = null;
  G.onlineReplay = false; G.autoPowerRound = 0;
  if (message.callMs) online.callMs = message.callMs;
  const role = message.roles.offense === online.seat ? 'off' : 'def';
  ui.setConnectionNotice('');
  ui.setCall(role, 'call', false, message.round);
  world.setOnlinePerspective(online.seat);
  world.setOpenLane(-1);
  const formationTeam = onlineTeamForSeat(message.roles.offense);
  world.formation(formationTeam, 0.65, message.round, true);
  G.onlineLastResult = null;
  G.specialShot = null; G.specialPause = false;
  ui.setSpecialPresentation(false);
  ui.setOffenseMode(null); ui.setShotTiming(0, false);
  syncOnlineHud();
  traceOnlineRoundControls(message, 'call');
  if (online.phase === 'call') ui.pop(`ROUND ${message.round}`, role === 'off' ? 'YOU ATTACK' : 'YOU DEFEND', US);
  G.onlineResultRound = null;
}

function reportOnlineTiming(result) {
  const online = G.online, play = G.onlinePlay;
  if (!online || !play || online.phase !== 'play' || online.round !== play.round || G.onlineReported) return;
  const offenseReport = Object.hasOwn(result, 'passLane') || Object.hasOwn(result, 'passTime') || Object.hasOwn(result, 'shotProgress')
    || Object.hasOwn(result, 'shotTimedOut') || Object.hasOwn(result, 'shotTiming');
  if (offenseReport !== (play.roles.offense === online.seat)) return;
  if (onlineClient?.reportTiming({ ...result, round: play.round })) G.onlineReported = true;
}

function showFlameThreeCard(points = 0) {
  if (G.specialShot?.name !== 'flame3') return;
  const perfect = G.specialShot.timing === 'perfect';
  ui.popSpecial('FLAME THREE!', `${perfect ? 'PERFECT · ' : ''}+${points} POINTS`);
}
function handleFlameEvent(event, points = 0) {
  if (event === 'ignite') { ui.setSpecialPresentation(true); sfx.flameIgnite(); }
  else if (event === 'impact') { sfx.flameImpact(); sfx.cheer(0.55); swell(1); ui.flashSpecial(); showFlameThreeCard(points); }
}
function showDunk360Card(points = 2) {
  if (G.specialShot?.name !== 'dunk360') return;
  ui.popSpecial('360 SLAM!', `PERFECT · +${points} POINTS`);
}
function handleDunk360Event(event, points = 2) {
  if (event === 'charge') ui.setSpecialPresentation(true);
  else if (event === 'ankle') { sfx.squeak(); sfx.cheer(0.3); ui.pop('ANKLE BREAKER!', '', 'var(--warn)'); }
  else if (event === 'flight') sfx.dunkWhoosh();
  else if (event === 'impact') { sfx.dunkImpact(); sfx.dunkRim(); sfx.cheer(0.65); swell(1); ui.flashSpecial(); showDunk360Card(points); }
}
/** Whether our team is on offense for this play. */
function attacking() { return G.online ? G.onlinePlay?.roles?.offense === G.online.seat : play(G.r).type === 'off'; }
const STARS = ['n4', 'n7', 'n11'];   // Close-ups for the blue team's left, middle, and right lanes.
/** Special-move close-ups and calls: show the blue star's eyes when a move starts, then the opponent spinning after being faked out. */
function presentSpecial(event) {
  if (G.demo) return;
  const blue = G.online ? G.onlinePlay?.team !== 'them' : attacking();
  if (event === 'charge' && blue) cutIn(['n7']);
  else if (event === 'ignite' && blue) cutIn([STARS[(G.online ? G.onlinePlay?.passLane : G.shotLane) === 0 ? 0 : 2]]);
  else if (event === 'ankle') { if (blue) cutIn(['n8'], { tone: 'them' }); call('ankles'); }
  else if (event === 'impact') call(G.specialShot?.name === 'dunk360' ? 'dunk' : 'three');
}
/** Perfect block: the right lane has a two-player collision clip, the middle splits left and right, and the left shows only the blocker. */
function presentBlock(lane) {
  if (G.demo) return;
  call('block');
  if (G.online && G.onlinePlay?.team !== 'them') return;   // When the orange team defends online, there is no clip of them blocking a shot.
  if (lane === 2) cutIn(['block']); else if (lane === 1) cutIn([['n7', 'us'], ['n8', 'them']]); else cutIn(['n4']);
}
function handleSpecialEvent(event, points = 0) {
  presentSpecial(event);
  if (G.specialShot?.name === 'dunk360') handleDunk360Event(event, points || G.specialShot.points || 2);
  else handleFlameEvent(event, points);
}

function aimLane(online) { return online ? G.onlinePlay.passLane ?? G.onlinePlay.offenseLane : play(G.r).lane; }
function makeFinishHandler(mine, pw, pts, defense, online = false, round = null) {
  return (ev, how, passTime, validPass) => {
    const activeOnlineRound = !online || (G.onlinePlay?.round === round && G.online?.round === round && G.online.phase === 'play');
    if (online && !activeOnlineRound) {
      if (ev === 'score') {
        if (!['flame3', 'dunk360'].includes(G.specialShot?.name)) sfx.swish();
        if (mine) { if (!['flame3', 'dunk360'].includes(G.specialShot?.name)) { sfx.cheer(pw ? 0.3 : 0.22); swell(pw ? 0.45 : 0.34); } me.react('cheer', 2.6); }
        else if (!['flame3', 'dunk360'].includes(G.specialShot?.name)) sfx.groan();
      } else if (ev === 'stop') sfx.block();
      else if (ev === 'foul') sfx.whistle();
      return;
    }
    if (online) traceOnline('[online:main] world event', { round: G.onlinePlay?.round ?? G.onlineResultRound, event: ev, detail: how, passTime, validPass });
    if (ev === 'dunk360-charge') { G.specialShot = { name: 'dunk360', timing: 'perfect', points: mine ? shotPoints(pw, G.shotResult || 'perfect') : pts }; if (!online) G.specialPause = true; ui.setSpecialPresentation(true); sfx.dunkWhoosh(); presentSpecial('charge'); }
    else if (ev === 'juke') sfx.squeak();
    else if (ev === 'dunk360-ankle') { presentSpecial('ankle'); sfx.squeak(); sfx.cheer(0.3); ui.pop('ANKLE BREAKER!', '', 'var(--warn)'); }
    else if (ev === 'dunk360-flight') sfx.dunkWhoosh();
    else if (ev === 'dunk360-impact') { presentSpecial('impact'); sfx.dunkImpact(); sfx.dunkRim(); sfx.cheer(0.65); swell(1); ui.flashSpecial(); showDunk360Card(mine ? shotPoints(pw, G.shotResult || 'perfect') : pts); }
    else if (ev === 'stop-charge') { if (!online) G.specialPause = true; ui.setOffenseMode(null); ui.setSpecialPresentation(true); sfx.dunkWhoosh(); }
    else if (ev === 'flame-ignite') { presentSpecial('ignite'); if (!online) G.specialPause = true; ui.setSpecialPresentation(true); sfx.flameIgnite(); }
    else if (ev === 'flame-three') { presentSpecial('impact'); sfx.flameImpact(); sfx.cheer(0.55); swell(1); ui.flashSpecial(); showFlameThreeCard(mine ? shotPoints(pw, G.shotResult || 'normal') : pts); }
    else if (ev === 'block-window' && (online ? !mine : defense?.timing)) {
      G.timingStage = 'block'; G.shotStart = G.pt; G.shotResult = null; G.bot.blockDecision = null;
      ui.clearStopHint(); ui.setOffenseMode('block'); ui.setShotTiming(0, true, true);
      if (!G.demo) world.aimAt('block', aimLane(online), online ? G.onlinePlay.team : 'them');
    } else if (ev === 'open' && mine) ui.setOffenseMode('pass', how);
    else if (ev === 'closed' && mine && G.offenseStage === 'pass') ui.setOffenseMode('pass');
    else if (ev === 'pass') {
      sfx.pass();
      if (online && mine) {
        G.onlinePassLane = how + 1; G.onlinePassTime = passTime;
        G.onlinePlay.passLane = how;
        if (!G.onlineReplay) onlineClient?.offenseAction({ round: G.onlinePlay.round, kind: 'pass', lane: how + 1, passTime });
        if (!validPass) reportOnlineTiming({ passLane: how + 1, passTime, shotProgress: 0.5, shotTimedOut: true });
      }
      if (mine) { G.offenseStage = 'travel'; ui.setOffenseMode('travel'); }
      const move = validPass && mine && world.offensePlay?.move;
      if (move && how !== 1 && !G.demo) world.aimAt(move === 'backdoor' ? 'pass' : 'shoot', how, online ? G.onlinePlay.team : 'us');   // Follow the play so we can see the defender get faked out and the pass.
      if (move) ui.pop(move === 'backdoor' ? 'BACKDOOR CUT!' : move === 'stepback' ? 'STEP BACK!' : 'CROSSOVER!', '', US);
    } else if (ev === 'catch') {
      if (mine) {
        const guarded = online && G.onlinePlay?.guarded;
        G.offenseStage = 'shoot'; G.timingStage = guarded ? null : 'shoot'; G.shotStart = G.pt; G.shotLane = how; G.bot.shotDecision = null;
        ui.setOffenseMode('shoot'); ui.setShotTiming(0, !guarded);
        if (!guarded && !G.demo) world.aimAt('shoot', how, online ? G.onlinePlay.team : 'us');
        if (guarded) shoot(true);
      }
    } else if (ev === 'score') {
      if (!['flame3', 'dunk360'].includes(G.specialShot?.name)) sfx.swish();
      if (mine) {
        const earned = shotPoints(pw, G.shotResult || 'normal');
        if (!online) { G.us += earned; ui.setScore(G.us, G.them, 'us'); if (!['flame3', 'dunk360'].includes(G.specialShot?.name)) ui.pop('+' + earned, pw ? 'SPLASH! from downtown' : 'wide open!', US); }
        if (!['flame3', 'dunk360'].includes(G.specialShot?.name)) { sfx.cheer(pw ? 0.3 : 0.22); swell(pw ? 0.45 : 0.34); }
        me.react('cheer', 2.6);
        if (!['flame3', 'dunk360'].includes(G.specialShot?.name)) call('good');
      } else {
        if (!online) { G.them += pts; ui.setScore(G.us, G.them, 'them'); if (!['flame3', 'dunk360'].includes(G.specialShot?.name)) ui.pop('+' + pts + ' ' + TH.them, pw ? 'the double team left a shooter open' : 'wrong lane…', THEM); }
        if (!['flame3', 'dunk360'].includes(G.specialShot?.name)) sfx.groan();
      }
    } else if (ev === 'foul') {
      if (!online) { G.them++; ui.setScore(G.us, G.them, 'them'); ui.pop('FOUL! +1', 'late or early on the block', THEM); world.crowdCheer('them', 0.5); }
      sfx.whistle(); if (!mine) call('foul');
    } else if (ev === 'stop') {
      if (mine && G.shotResult === 'bad') { sfx.block(); world.crowdCheer('them', 0.32); call('miss'); return; }
      sfx.block();
      if (!mine && how === 'stuffed') presentBlock(online ? G.onlinePlay?.passLane ?? G.onlinePlay?.offenseLane : play(G.r).lane);
      else if (!mine && (online ? G.onlinePlay?.defensePower : pw)) { call('trap'); if (!G.demo && !online) cutIn(['n23'], { tone: 'them' }); }
      else call(how === 'steal' ? 'steal' : how === 'block' ? 'block' : 'miss');
      if (how === 'stuffed' || how === 'block' || how === 'steal') { sfx.smack(); ui.flashSpecial(); }
      if (!mine && (online ? G.onlinePlay?.defensePower : pw)) world.crowdCheer('us', 0.95);
      else if (how === 'steal' || how === 'block') world.crowdCheer(mine ? 'them' : 'us', 0.32);
      if (mine) { if (!online) ui.pop(how === 'steal' ? 'STOLEN!' : how === 'miss' ? 'NO GOOD!' : 'BLOCKED!', pw ? 'the three was covered' : 'they were waiting there', THEM); sfx.groan(); }
      else if (online ? G.onlinePlay?.defensePower : pw) {
        if (!online) { G.us += 2; ui.setScore(G.us, G.them, 'us'); ui.pop('DOUBLE TEAM!', 'trapped · fast break +2', 'var(--ok)'); }
        sfx.cheer(0.3); swell(0.4); me.react('cheer', 2.6);
      } else if (how === 'stuffed') {
        if (!online) { G.us++; ui.setScore(G.us, G.them, 'us'); ui.popSpecial('REJECTED! +1', 'PERFECT BLOCK'); }
        world.crowdCheer('us', 0.95); sfx.cheer(0.3); swell(0.4); me.react('cheer', 2.6);
      } else { if (!online) { if (how === 'miss') ui.pop('FORCED MISS!', 'you read the play', 'var(--ok)'); else ui.popSpecial(how === 'steal' ? 'STEAL!' : 'BLOCK!', 'you read the play'); } sfx.cheer(0.16); swell(0.24); }
    }
  };
}

function startOnlinePlay(message, reported = false) {
  const online = G.online;
  if (!online) return;
  const assignments = onlinePlayAssignments(message);
  const guarded = message.guarded === true;
  const validOpen = guarded
    ? message.openLane === null && message.openWindow === null
    : Number.isInteger(message.openLane) && message.openLane === assignments?.offensePick
      && message.openWindow && Number.isFinite(message.openWindow.start) && Number.isFinite(message.openWindow.end);
  if (!assignments || typeof message.guarded !== 'boolean' || guarded !== (assignments.offenseLane === assignments.defenseLane) || !validOpen) {
    traceOnline('[online:main] invalid server possession data', { round: message.round, roles: message.roles, picks: message.picks, openLane: message.openLane, openWindow: message.openWindow });
    ui.setConnectionNotice('ROUND DATA INVALID · WAITING FOR SERVER UPDATE');
    return;
  }
  G.r = message.round - 1; G.rounds = Math.max(G.rounds, message.round); G.phase = 'play'; G.pt = 0;
  G.timingStage = null; G.offenseStage = null; G.shotStart = -1; G.onlineReported = reported; G.onlinePassLane = null; G.onlinePassTime = null;
  G.onlinePlay = {
    round: message.round, roles: { ...message.roles }, picks: assignments.picks, team: assignments.team,
    guarded, playSeed: message.playSeed,
    animationDone: !!message.animationDone?.[online.seat], pendingResult: null, shotAnimationStarted: false, shotRequested: false,
  };
  const { offenseSeat, defenseSeat, offenseLane, defenseLane } = assignments;
  const ownOffense = offenseSeat === online.seat;
  const offensePower = !!message.powers.offense, defensePower = !!message.powers.defense;
  const correct = guarded;
  const finish = makeFinishHandler(ownOffense, offensePower, offensePower ? 3 : 2, ownOffense ? null : { timing: correct && !defensePower }, true, message.round);
  G.finishPlay = finish;
  G.onlinePlay.offenseLane = offenseLane; G.onlinePlay.defenseLane = defenseLane;
  G.onlinePlay.offensePower = offensePower; G.onlinePlay.defensePower = defensePower; G.onlinePlay.correct = correct;
  traceOnline('[online:main] round choices and possession', {
    round: message.round, seat: online.seat, roles: message.roles, picks: assignments.picks,
    offenseSeat, offenseChoice: assignments.offensePick, defenseSeat, defenseChoice: assignments.defensePick,
    team: assignments.team, carrierNumber: ONLINE_TEAM_NUMBERS[assignments.team][1],
    offenseLane, openLane: message.openLane, openWindow: message.openWindow, playSeed: message.playSeed,
    offensePower, defensePower,
  });
  ui.setCall(ownOffense ? 'off' : 'def', 'play', ownOffense ? offensePower : defensePower, message.round);
  ui.setOffenseMode(null); ui.setShotTiming(0, false);
  if (ownOffense) {
    G.offenseStage = guarded ? 'travel' : 'pass';
    ui.setOffenseMode(guarded ? 'travel' : 'pass', guarded ? offenseLane : message.openLane - 1);
  } else if (!correct || defensePower) reportOnlineTiming({ defenseTiming: 'normal' });
  world.runOffense(offenseLane, guarded ? offenseLane : message.openLane - 1, finish, offensePower, {
    ...onlineTacticOptions(message, ownOffense), autoPass: message.result ? false : ownOffense, trace: TRACE_ONLINE,
  });
  if (!ownOffense) {
    ui.setOffenseMode(null);
  }
  const passAction = message.offenseActions?.find((action) => action.kind === 'pass');
  const shotAction = message.offenseActions?.find((action) => action.kind === 'shot');
  if (passAction) {
    const activePlay = G.onlinePlay;
    G.onlineReplay = true;
    activePlay.passLane = passAction.lane - 1;
    world.passOffense(passAction.lane - 1, passAction.passTime);
    G.onlineReplay = false;
    if (shotAction) world.at(world.playT + (passAction.lane === 2 ? 0.2 : 0.65), () => playRemoteShot(shotAction, activePlay, true));
  }
  syncOnlineHud();
  traceOnlineRoundControls(message, ownOffense ? 'pass' : 'defense');
}

function playRemoteOffenseAction(message) {
  const online = G.online, play = G.onlinePlay;
  if (!online || !play) return;
  const handled = routeOnlineOffenseAction(world, message, play, online.seat, (action, activePlay) => playRemoteShot(action, activePlay));
  traceOnline('[online:main] offense action processed', { round: message.round, kind: message.kind, lane: message.lane, passTime: message.passTime, handled, worldStage: world.offensePlay?.stage });
}

function playRemoteShot(message, play, replay = false) {
  const online = G.online;
  if (!online || !play || G.onlinePlay !== play || online.round !== play.round || play.shotAnimationStarted) return;
  play.shotRequested = true;
  const shotLane = play.passLane ?? play.offenseLane;
  if (world.offensePlay?.stage !== 'shoot') {
    world.at(world.playT + (shotLane === 1 ? 0.2 : 0.65), () => playRemoteShot(message, play, replay));
    return;
  }
  let made = message.timing !== 'bad';
  if (play.defensePower) made = !play.correct;
  if (replay && play.roles.offense === online.seat) {
    G.shotResult = message.timing; G.offenseStage = 'shot'; G.timingStage = null;
    if (!G.onlineReported) {
      const progress = message.timing === 'perfect' ? 0.5 : message.timing === 'normal' ? 0.3 : 0.1;
      reportOnlineTiming({ passLane: G.onlinePassLane, passTime: G.onlinePassTime, shotProgress: progress, shotTimedOut: false });
    }
  }
  traceOnline('[online:main] remote shot scheduled', { round: play.round, timing: message.timing, made, offenseLane: shotLane });
  if (play.offensePower && !play.guarded) return;
  play.shotAnimationStarted = world.shootOffense(shotLane, made, G.finishPlay, pickSpecial({ three: play.offensePower, timing: message.timing, made: true, lane: shotLane }) === 'flame3', {
    timedDefense: play.guarded && !play.defensePower,
    waitForOutcome: play.guarded,
    celebrationSeed: play.playSeed,
    onSpecialEvent: (event) => handleSpecialEvent(event, shotPoints(play.offensePower, message.timing)),
    onComplete: () => finishOnlineShot(play),
  });
}

function restoreOnlineSnapshot() {
  const online = G.online;
  if (!online) return;
  const opponent = online.players[1 - online.seat];
  if (online.phase !== 'result') renderOnlineScore();
  if (online.phase === 'waiting' || online.phase === 'loading') {
    G.phase = 'waiting';
    if (assetsReady) {
      showOnlineLoading(online.phase === 'loading' ? `LOADING… ${online.ready.filter(Boolean).length}/2 PLAYERS READY` : 'LOADING… WAITING FOR OPPONENT');
      sendOnlineReady();
    }
  } else if (online.phase === 'countdown') {
    G.phase = 'countdown';
    if (assetsReady) showOnlineLoading('TIP-OFF IN 3…');
  } else if (online.phase === 'call') {
    startOnlineCall({ round: online.round, roles: online.roles, deadline: online.deadline, callMs: online.callMs || (online.round === 1 ? CFG.call0 * 1000 : CFG.call * 1000) });
  } else if (online.phase === 'play') {
    const picks = online.players.map((player) => player.lane);
    startOnlinePlay({
      round: online.round, roles: online.roles, picks, powers: online.powers, deadline: online.deadline,
      ...online.roundData,
    }, !!online.snapshotReportsReceived?.[online.seat]);
  } else if (online.phase === 'result') {
    const roundMessage = {
      round: online.round, roles: online.roles, picks: online.players.map((player) => player.lane),
      powers: online.powers, ...online.roundData,
    };
    const result = online.roundData?.result || online.lastResult;
    if (online.roundData?.animationDone?.[online.seat] && result) {
      const assignments = onlinePlayAssignments(roundMessage);
      if (assignments) {
        G.onlinePlay = { ...assignments, round: online.round, roles: online.roles, animationDone: true, acknowledged: true, pendingResult: result };
        G.phase = 'result';
        world.formation(assignments.team, 0, online.round, true);
        ui.setCall(online.roles.offense === online.seat ? 'off' : 'def', 'play', false, online.round);
        showOnlineRoundResult(result, G.onlinePlay);
      }
    } else {
      startOnlinePlay(roundMessage, !!online.snapshotReportsReceived?.[online.seat]);
      if (result) handleOnlineRoundResult(result);
    }
  } else if (online.phase === 'ended') endOnlineMatch(online.result || {});
  if (opponent.ai) ui.setConnectionNotice(`AI is coaching for ${opponent.displayName}`);
  else if (!opponent.connected) ui.setConnectionNotice('Opponent disconnected — AI takes over in 10s');
  else if (online.phase === 'call' || online.phase === 'play') ui.setConnectionNotice('');
  syncOnlineHud();
}

function endOnlineMatch(result) {
  const online = G.online;
  if (!online) return;
  const own = online.seat, other = 1 - own;
  const winner = result.winner == null ? null : result.winner;
  const loadingTimeout = result.reason === 'loading_timeout';
  clearCutin(); if (!loadingTimeout && winner != null) call(winner === own ? 'win' : 'lose');
  const unready = (result.unready || []).map((seat) => seat === own ? 'YOU' : online.players[seat]?.displayName || 'OPPONENT').join(' & ');
  ui.el.hud.hidden = true; ui.el.attract.hidden = true; ui.el.over.hidden = false;
  ui.el.entry.hidden = true; ui.el.lbFull.hidden = true; ui.el.again.hidden = true;
  ui.el.onlineRematch.hidden = false; ui.el.onlineBackTitle.hidden = false;
  ui.setOnlineControls(false); ui.setConnectionNotice('');
  ui.el.ovT.textContent = loadingTimeout ? 'LOADING TIMEOUT' : winner == null ? 'TIE GAME' : winner === own ? 'YOU WIN!' : `${online.players[other].displayName} WINS`;
  ui.el.ovS.innerHTML = `<span class="u">${online.scores[0]}</span> – <span class="t">${online.scores[1]}</span>`;
  ui.setStats(loadingTimeout ? 'MATCH CANCELLED · LOADING DID NOT COMPLETE' : 'ONLINE FINAL', [
    ['TECHNICAL FOULS', `${online.techFouls[0]} – ${online.techFouls[1]}`, 'HOME – RIVALS'],
    ['READ RATE', `${onlineReadRate(online)}%`, `${online.correctReads} / ${online.readAttempts} accurate peeks`],
    ['ROUNDS', result.rounds ?? online.round, loadingTimeout ? `NOT READY: ${unready || 'UNKNOWN'}` : 'server result'],
  ]);
  ui.setOnlinePlayers(online.players[0].displayName, online.players[1].displayName, own);
  G.mode = 'over'; G.endT = 0;
  setMusicTrack(null); ambience(false);
}

function backToOnlineTitle() {
  closeOnlineClient();
  G.online = null;
  ui.setConnectionNotice('');
  ui.setOnlineControls(false);
  toAttract();
}

function beginOnlineRematch() {
  G.online = null;
  ui.el.over.hidden = true;
  G.mode = 'attract';
  openOnlinePanel();
  startQuickMatch();
}

function lockOnlineCard() {
  if (!G.online) return;
  if (canPickOnlineCard(G.online)) onlineClient?.lock(G.online.round);
  else ui.setConnectionNotice(G.online.phase === 'call' ? 'CHOICE EXPIRED · YOUR CARD IS LOCKED' : 'CHOICE EXPIRED · ROUND WINDOW CLOSED');
}

function setOnlineHuddle(held) {
  const online = G.online;
  if (!online) return;
  const own = online.players[online.seat];
  if (held) {
    if (online.phase !== 'call' || own.locked || online.fakeTurnIntent || own.turned) return;
    setOnlineIntent(online, 'huddle', true);
    ui.setOnlineHuddle(true);
    onlineClient?.huddle(true);
  } else if (online.huddleIntent || own.huddle) {
    setOnlineIntent(online, 'huddle', false);
    ui.setOnlineHuddle(false);
    onlineClient?.huddle(false);
  }
}

function fakeOnlineTurn() {
  const online = G.online, own = G.online?.players[G.online.seat];
  if (!online || online.phase !== 'call' || own.locked || own.turned || own.fakeTurns <= 0 || online.huddleIntent) return;
  setOnlineIntent(online, 'fake', true);
  onlineClient?.fakeTurn();
}

// ---------- Match state ----------
function newGame(demo) {
  if (KEYART) return;
  world.finishIntro(false); ui.setIntro(false); introSideline(true);
  document.body.classList.add('booted');
  ui.setSpecialPresentation(false);
  G.online = null;
  ui.setOnlineControls(false); ui.setOnlinePlayers('HOME', 'RIVAL'); ui.setConnectionNotice('');
  ui.el.onlineRematch.hidden = true; ui.el.onlineBackTitle.hidden = true;
  ui.el.entry.hidden = false; ui.el.lbFull.hidden = false; ui.el.again.hidden = true;
  pauseController.resume();
  world.setOnlinePerspective(null); me.setBoard(false);
  if (world.keyartActive) { world.setKeyart(false); coach.setKeyart(false); me.actor.root.visible = true; }
  Object.assign(G, { mode: 'play', demo: !!demo, paused: false, t: 0, us: 0, them: 0, r: 0, phase: 'call', pt: 0, plays: [], intel: [], pick: -1, techs: 0, peeks: 0, good: 0, rounds: 0, reads: 0, perfects: 0,
    power: { off: 2, def: 2 }, pw: false, pwUsed: 0, lockT: 0, hold: false, watchT: 0, ejected: false, clutch: false, endT: 0, lastBeat: 0, peekCounted: false, hints: 0, tellAt: -1, react: [], offenseStage: null, timingStage: null, shotStart: -1, shotResult: null, shotLane: -1, finishPlay: null, bot: { on: 0, off: 0, shotDecision: null, blockDecision: null } });
  G.specialPause = false; G.specialShot = null;
  G.scout = pickScout(); play(0); play(1);
  ui.el.attract.hidden = true; ui.el.over.hidden = true; ui.el.hud.hidden = false; ui.el.demoTag.hidden = !demo;
  ui.setScore(0, 0); ui.setTechs(0); ui.setClock(CFG.secs);
  ui.setOffenseMode(null); ui.setShotTiming(0, false);
  world.formation(play(0).type === 'off' ? 'us' : 'them', 0); coach.reset();
  ui.setCall(play(0).type, 'call', false);
  ui.setPauseAvailable(!demo);
  setMuted(!!demo); setMusicTrack(demo ? null : 'match'); ambience(!demo);
  if (!demo && !G.online && !KEYART && !Q.has('board') && !Q.has('test')) {
    const offense = play(0).type === 'off' ? 'us' : 'them';
    G.phase = 'intro';
    ui.setIntro(true);
    world.runIntro(offense, (shot) => { introSideline(shot >= 2); ui.setIntroShot(shot, shot === 1 ? ONLINE_TEAM_NUMBERS.them : ONLINE_TEAM_NUMBERS.us); }, () => {
      G.phase = 'call'; G.pt = 0;
      ui.setIntro(false); introSideline(true); ui.pop('TIP-OFF!', 'peek · call · score'); sfx.start(); call('tipoff');
    });
  } else if (!demo) { ui.pop('TIP-OFF!', 'peek · call · score'); sfx.start(); call('tipoff'); }
}
function play(r) { if (G.plays[r]) return G.plays[r]; const type = r % 2 ? 'def' : 'off'; return (G.plays[r] = { type, lane: draw(dist(type)) }); }
const upcoming = () => (G.phase === 'call' ? G.r : G.r + 1);

function pick(lane) {
  if (G.mode !== 'play' || pauseController.paused || G.phase === 'intro') return;
  if (G.online) {
    if (G.phase === 'call' && canPickOnlineCard(G.online)) {
      G.pick = lane; sfx.pick(); onlineClient?.pick(lane + 1, G.online.round);
    } else if (G.phase === 'call') {
      ui.setConnectionNotice(G.online.phase === 'call' ? 'CHOICE EXPIRED · YOUR CARD IS LOCKED' : 'CHOICE EXPIRED · WAIT FOR ROUND UPDATE');
    } else if (G.phase === 'play' && G.timingStage === 'block') block();
    else if (G.phase === 'play' && G.online.roles.offense === G.online.seat && G.offenseStage === 'pass') world.passOffense(lane);
    else if (G.phase === 'play' && G.online.roles.offense === G.online.seat && G.offenseStage === 'shoot') shoot();
    else if (G.online.phase !== 'call') ui.setConnectionNotice('CHOICE EXPIRED · WAIT FOR ROUND UPDATE');
    return;
  }
  if (G.phase === 'call') {
    if (G.pick === lane) return;
    G.pick = lane; sfx.pick();
  } else if (G.phase === 'play' && G.timingStage === 'block') block();
  else if (G.phase === 'play' && play(G.r).type === 'off') {
    if (G.offenseStage === 'pass') world.passOffense(lane);
    else if (G.offenseStage === 'shoot') shoot();
  }
}
/** Online: automatically spend full energy on our offense (+1 point on a score); the player does not need to press the card. */
function autoOnlinePower() {
  const online = G.online, own = online?.players[online.seat];
  if (!own || online.phase !== 'call' || online.roles.offense !== online.seat || online.ownPowerActive) return;
  if (own.locked || own.turned || own.huddle || online.huddleIntent || online.fakeTurnIntent) return;
  if (G.autoPowerRound === online.round || onlineEnergy(online) < 100 || onlineRemainingPower(online, 'offense') <= 0) return;
  G.autoPowerRound = online.round;
  onlineClient?.usePower();
}
function togglePower() {
  if (G.mode !== 'play' || pauseController.paused || G.phase !== 'call') return;
  if (G.online) {
    if (!canPickOnlineCard(G.online)) return;
    if (onlineEnergy(G.online) < 100 || onlineRemainingPower(G.online, G.online.roles.offense === G.online.seat ? 'offense' : 'defense') <= 0) { ui.bumpPower(); return; }
    onlineClient?.usePower();
    return;
  }
  const t = play(G.r).type;
  if (!G.pw && G.power[t] <= 0) { ui.bumpPower(); return; }
  G.pw = !G.pw; sfx.power(G.pw); ui.setCall(t, 'call', G.pw);
}
function resolve() {
  ui.clearPeekHint();
  const p = play(G.r), pw = G.pw; let auto = false;
  if (G.pick < 0) { G.pick = rint(3); auto = true; }
  const ok = G.pick === p.lane, mine = p.type === 'off', defense = mine ? null : defensePlayResult(ok, pw);
  if (pw) { G.power[p.type]--; G.pwUsed++; }
  G.rounds++; if (ok) G.good++;
  G.phase = 'play'; G.pt = 0; ui.setCall(p.type, 'play', pw);
  if (auto) call('slow');
  if (auto) ui.pop('TOO SLOW!', 'your team guessed ' + LANES[G.pick], 'var(--warn)');
  const pts = pw ? 3 : 2;   // Three points for an open shot after the opponent's double-team fails.
  const finish = makeFinishHandler(mine, pw, pts, defense);
  const special = pickSpecial({ three: !mine && pw && !ok, made: !mine && !ok });
  G.specialShot = special ? { name: special, timing: null } : null;
  G.specialPause = false;
  G.finishPlay = finish;
  if (mine) {
    G.offenseStage = 'pass'; G.timingStage = null; G.shotStart = -1; G.shotResult = null; G.shotLane = -1;
    ui.setOffenseMode('pass'); ui.setShotTiming(0, false);
    world.runOffense(G.pick, p.lane, finish, pw);
  } else world.runPlay('them', p.lane, !ok, finish, pw && !ok, undefined, defense.timing, false, createSeededRandom(specialSeed(G.r, p.lane, 'ai-dunk360')));
}
function shoot(timeout = false) {
  if (G.mode !== 'play' || pauseController.paused || G.phase !== 'play' || G.offenseStage !== 'shoot') return;
  const progress = Math.max(0, Math.min(1, (G.pt - G.shotStart) / SHOT_WINDOW)), result = shotResult(progress, timeout), lane = G.shotLane;
  sfx.gaugeStop(result); ui.freezeTiming(progress, result); world.endAim();
  if (G.online) {
    G.shotResult = result; G.offenseStage = 'shot'; G.timingStage = null;
    const activePlay = G.onlinePlay;
    activePlay.shotRequested = true;
    onlineClient?.offenseAction({ round: G.onlinePlay.round, kind: 'shot', timing: result });
    reportOnlineTiming({ passLane: G.onlinePassLane, passTime: G.onlinePassTime, shotProgress: progress, shotTimedOut: timeout });
    ui.setOffenseMode('shot'); ui.setShotTiming(progress, false);
    if (result === 'perfect') ui.pop('PERFECT!', 'timing report sent', US);
    else if (result === 'bad') ui.pop('NO GOOD!', 'timing report sent', 'var(--bad)');
    if (!activePlay.offensePower || activePlay.guarded) {
      const timedDefense = activePlay.guarded && !activePlay.defensePower;
      activePlay.shotAnimationStarted = world.shootOffense(lane, result !== 'bad', G.finishPlay, pickSpecial({ three: activePlay.offensePower, timing: result, made: true, lane }) === 'flame3', {
        timedDefense,
        waitForOutcome: activePlay.guarded,
        celebrationSeed: activePlay.playSeed,
        onSpecialEvent: (event) => handleSpecialEvent(event, shotPoints(activePlay.offensePower, result)),
        onComplete: () => finishOnlineShot(activePlay),
      });
    }
    return;
  }
  G.shotResult = result; G.offenseStage = 'shot'; G.timingStage = null;
  ui.setOffenseMode('shot'); ui.setShotTiming(progress, false);
  if (result === 'perfect') { G.perfects++; ui.pop('PERFECT!', '+1 point', US); }
  else if (result === 'bad') ui.pop('NO GOOD!', 'bad timing · 0 points', 'var(--bad)');
  const special = pickSpecial({ three: G.pw, timing: result, made: result !== 'bad', lane });
  G.specialShot = special ? { name: special, timing: result } : null;
  G.specialPause = !!G.specialShot;
  world.shootOffense(lane, result !== 'bad', G.finishPlay, special === 'flame3', {
    special, shotTiming: result, round: G.r,
    onSpecialEvent: (event) => handleSpecialEvent(event, shotPoints(G.pw, result)),
  });
}
function block(timeout = false) {
  if (G.mode !== 'play' || pauseController.paused || G.phase !== 'play' || G.timingStage !== 'block') return;
  const progress = (G.pt - G.shotStart) / SHOT_WINDOW, result = shotResult(progress, timeout), outcome = defensePlayResult(true, false, result);
  sfx.gaugeStop(result); ui.freezeTiming(progress, result); world.endAim();
  if (G.online) {
    G.shotResult = result; G.timingStage = null;
    reportOnlineTiming({ defenseTiming: result });
    ui.setOffenseMode('blocked'); ui.setShotTiming(progress, false, true);
    return;
  }
  G.shotResult = result; G.timingStage = null;
  ui.setOffenseMode('blocked'); ui.setShotTiming(progress, false, true);
  if (outcome.outcome === 'stuffed') G.perfects++;
  world.resolveDefenseTiming(outcome.outcome);
}
function nextRound() {
  if (G.t >= CFG.secs || G.ejected) return end();
  if (!G.clutch && CFG.secs - G.t < 20 && Math.abs(G.us - G.them) <= 3) { G.clutch = true; call('clutch'); }
  G.r++; G.phase = 'call'; G.pt = 0; G.pick = -1; G.pw = false; G.offenseStage = null; G.timingStage = null; G.shotStart = -1; G.shotResult = null; G.finishPlay = null; play(G.r); play(G.r + 1);
  ui.setOffenseMode(null); ui.setShotTiming(0, false);
  ui.setCall(play(G.r).type, 'call', false); coach.turnSoon(1.2);
  world.formation(play(G.r).type === 'off' ? 'us' : 'them', 1.15);
}
function caught() {
  G.techs++; G.them += 2; G.hold = false; G.watchT = 0; G.lockT = CFG.lock; G.tellAt = -1;
  world.crowdCheer('them', 0.9);
  // He caught us: replace every unplayed tactic and discard anything learned by peeking.
  for (let r = upcoming(); r < G.plays.length; r++) { G.plays[r].lane = draw(dist(G.plays[r].type)); G.intel[r] = 0; }
  cutIn([['coach', 'them'], ['me', 'us']], { word: G.techs >= 2 ? 'EJECTED!' : 'CAUGHT!', tone: 'bad', urgent: true });
  call(G.techs >= 2 ? 'ejected' : 'caught');
  ui.setScore(G.us, G.them, 'them'); ui.setTechs(G.techs); ui.flashBad(); world.shake = 0.5;
  sfx.whistle(); coach.glare(3.2); me.react('defeated', 3);
  if (G.techs >= 2) { G.ejected = true; G.endT = 1.8; ui.pop('EJECTED!', 'second technical foul', 'var(--bad)'); }
  else ui.pop('TECHNICAL FOUL', '+2 ' + TH.them.toLowerCase() + ' · he changed his plays', 'var(--bad)');
}
/** Results title and stats: this game trains spotting openings and timing, the same skill as peeking in a shooter. */
function report() {
  const n = G.react.length, avg = n ? G.react.reduce((a, b) => a + b, 0) / n : 0, best = n ? Math.min(...G.react) : 0, ms = (v) => Math.round(v * 1000) + ' ms';
  const title = G.ejected ? 'CAUGHT RED-HANDED' : G.peeks === 0 ? 'THE HONEST COACH' : G.techs === 0 && G.reads >= G.rounds * 0.6 && n && avg <= 0.28 ? "PEEKER'S ADVANTAGE"
    : G.techs === 0 && G.reads >= G.rounds * 0.4 ? 'SILENT SCOUT' : G.techs > 0 ? 'RISK TAKER' : 'ROOKIE SCOUT';
  const grade = (v) => (v <= 0.2 ? 'pro reflexes' : v <= 0.28 ? 'sharp' : v <= 0.4 ? 'solid' : 'cutting it close');
  ui.setStats(title, [
    ['REACTION', n ? ms(avg) : '—', n ? grade(avg) : 'never tested'],
    ['FASTEST', n ? ms(best) : '—', n && best <= 0.18 ? 'lightning!' : ''],
    ['PLAYS READ', G.reads + '/' + G.rounds, G.peeks + ' peeks'],
    ['RIGHT CALLS', G.good + '/' + G.rounds, G.techs ? G.techs + ' technical' + (G.techs > 1 ? 's' : '') : G.pwUsed ? G.pwUsed + ' power card' + (G.pwUsed > 1 ? 's' : '') : 'clean game'],
    ['PERFECTS', G.perfects, 'green-zone shots & blocks'],
  ]);
}
function end() {
  if (G.online) return endOnlineMatch(G.online.result || {});
  if (G.demo) return toAttract();
  pauseController.resume(); ui.setPauseAvailable(false);
  G.mode = 'over'; G.hold = false; idleT = 0; saved = null; sfx.buzzer(); ambience(false); setMusicTrack('result');
  ui.el.hud.hidden = true; ui.el.over.hidden = false; ui.el.entry.hidden = false; ui.el.again.hidden = true;
  ui.el.onlineRematch.hidden = true; ui.el.onlineBackTitle.hidden = true;
  const m = G.us - G.them;
  clearCutin(); if (!G.ejected && m) call(m > 0 ? 'win' : 'lose');
  ui.el.ovT.textContent = G.ejected ? 'EJECTED!' : m > 0 ? 'YOU WIN!' : m < 0 ? TH.them + ' WIN' : 'TIE GAME';
  ui.el.ovS.innerHTML = `<span class="u">${G.us}</span> – <span class="t">${G.them}</span>`;
  report();
  G.name = ['A', 'A', 'A']; G.ni = 0; drawName();
  ui.renderBoard(ui.el.lbFull, ui.loadBoard(), null, 5);
}
function drawName() { ui.el.name.forEach((b, i) => { b.textContent = G.name[i]; b.classList.toggle('cur', i === G.ni && !saved); }); }
function saveName() {
  if (saved || G.online) return;
  saved = { n: G.name.join(''), us: G.us, them: G.them, t: Date.now() };
  ui.renderBoard(ui.el.lbFull, ui.saveScore(saved), saved, 8);
  ui.el.entry.hidden = true; ui.el.again.hidden = false; idleT = 0; sfx.reveal();
}
function toAttract() {
  world.finishIntro(false); ui.setIntro(false); introSideline(true); G.phase = 'call'; clearCutin(); stopCall(); me.setBoard(false);
  pauseController.resume(); ui.setPauseAvailable(false);
  ui.setSpecialPresentation(false);
  ui.setOnlineControls(false); ui.setConnectionNotice('');
  G.mode = 'attract'; G.demo = false; idleT = 0; setMuted(false); setMusicTrack('title'); ambience(false);
  world.setOnlinePerspective(null);
  world.setKeyart(true, KEYART); coach.setKeyart(true, KEYART); me.actor.root.visible = false;
  ui.el.over.hidden = true; ui.el.hud.hidden = true; ui.el.attract.hidden = false;
  ui.renderBoard(ui.el.lbMini, ui.loadBoard(), null, 5);
}
/** Demo player: has a reaction time, picks correctly only after peeking, and sometimes gets greedy and is caught. */
function bot(dt) {
  const b = G.bot, away = coach.state === 'away';
  b.on = away ? b.on + dt : 0; b.off = away ? 0 : b.off + dt;
  G.hold = G.demo ? away && b.on > 0.35 : (away && b.on > 0.35) || (!away && G.hold && b.off < 0.26);
  if (G.phase === 'call' && G.pick < 0 && G.pt > 1.6) { const p = play(G.r); const d = dist(p.type), sure = (G.intel[G.r] || 0) >= 1; G.pick = sure ? p.lane : d.indexOf(Math.max(...d)); }
  else if (G.phase === 'play') {
    if (play(G.r).type === 'off' && G.offenseStage === 'pass') {
      const p = play(G.r), lane = demoPassLane(world.playT, G.pick, p.lane, { start: world.openStart, end: world.openEnd });
      if (lane != null) world.passOffense(lane);
    } else if (play(G.r).type === 'off' && G.offenseStage === 'shoot' && b.shotDecision == null) {
      const decision = demoShootDecision((G.pt - G.shotStart) / SHOT_WINDOW);
      if (decision === 'perfect') { b.shotDecision = decision; shoot(); }
      else if (decision === 'wait') b.shotDecision = decision;
    } else if (G.timingStage === 'block' && b.blockDecision == null) {
      const decision = demoShootDecision((G.pt - G.shotStart) / SHOT_WINDOW);
      if (decision === 'perfect') { b.blockDecision = decision; block(); }
      else if (decision === 'wait') b.blockDecision = decision;
    }
  }
}

// ---------- Each frame ----------
function tick(dt) { pauseController.run(dt, tickActive); }
/** Timing-bar sound: the pitch rises with the needle and chimes when it enters the green zone. */
let gaugeStep = -1;
function gaugeSound() {
  const active = G.mode === 'play' && G.phase === 'play' && (G.timingStage === 'shoot' || G.timingStage === 'block');
  if (!active) { gaugeStep = -1; return; }
  const k = (G.pt - G.shotStart) / SHOT_WINDOW, step = Math.floor(k * 12);
  if (step === gaugeStep || k > 1) return;
  if (gaugeStep < 5 && step >= 5 && k >= 0.41) sfx.gaugePerfect(); else sfx.gaugeTick(k);
  gaugeStep = step;
}
function tickActive(dt) {
  const prog = G.mode === 'play' ? Math.min(1, G.t / CFG.secs) : 0.2;
  const online = G.online, own = online?.players[online.seat], opponent = online?.players[1 - online.seat];
  const intro = G.phase === 'intro';
  const ev = intro ? null : coach.update(dt, prog, online ? opponent : null);
  const peeking = online ? G.hold && !!online.peek.valid && !!opponent.turned : !intro && G.mode === 'play' && G.hold && G.lockT <= 0;
  me.update(dt, peeking, !!(online && (own.turned || online.huddleIntent || online.fakeTurnIntent)));
  if (G.mode === 'play') {
    if (online) {
      const serverNow = Date.now() + online.serverOffset;
      if (Number.isFinite(online.startedAt)) G.t = Math.max(0, (serverNow - online.startedAt) / 1000);
      if ((online.phase === 'call' || online.phase === 'play') && Number.isFinite(online.deadline)) {
        const duration = online.phase === 'call' ? (online.callMs || (online.round === 1 ? CFG.call0 : CFG.call) * 1000) : CFG.play * 1000;
        G.pt = Math.max(0, duration - Math.max(0, online.deadline - serverNow) / 1000);
      }
      if (G.phase === 'play' && G.timingStage === 'shoot' && G.pt - G.shotStart >= SHOT_WINDOW) shoot(true);
      else if (G.phase === 'play' && G.timingStage === 'block' && G.pt - G.shotStart >= SHOT_WINDOW) block(true);
      peekK += ((peeking ? 1 : 0) - peekK) * Math.min(1, dt * 7);
      // During a play call, the ball always belongs to the server-designated offense's #7/#8; reclaim it immediately if another animation takes it.
      if (online.phase === 'call' && world.holdCarrier(onlineTeamForSeat(online.roles.offense))) {
        traceOnline('[online:main] carrier corrected during call', { round: online.round, offense: online.roles.offense });
      }
      autoOnlinePower();
      syncOnlineHud();
    } else if (intro) {
      G.hold = false; G.watchT = 0; G.peekCounted = false; G.tellAt = -1; peekK = 0;
    } else {
      const rate = G.demo ? DEMO_RATE : 1;
      const clocks = advanceGameClocks({ matchTime: G.t, roundTime: G.pt, phase: G.phase, specialPaused: G.specialPause }, dt, rate, world.ts);
      G.t = clocks.matchTime; G.pt = clocks.roundTime;
      if (G.lockT > 0) G.lockT -= dt;
      if (G.demo) bot(dt);
      const peeking = !G.specialPause && G.hold && G.lockT <= 0 && !G.ejected;
      if (peeking) {
        if (!G.peekCounted) { G.peekCounted = true; G.peeks++; }
        if (!coach.away) { G.watchT += dt; if (G.watchT > CFG.grace) caught(); }
        else {
          G.watchT = 0; if (!coach.sus) G.tellAt = -1;   // Once the feint ends, do not count it as reaction time.
          const r = upcoming(), was = G.intel[r] || 0;
          if (was < 1) { G.intel[r] = Math.min(1, was + dt / CFG.reveal); if (G.intel[r] >= 1) { G.reads++; sfx.reveal(); } }
          else { const w2 = G.intel[r + 1] || 0; play(r + 1); G.intel[r + 1] = Math.min(1, w2 + dt / CFG.revealNext); if (w2 < 1 && G.intel[r + 1] >= 1) { G.reads++; sfx.reveal(); } }
          if (coach.sus && G.t - G.lastBeat > 0.3) { G.lastBeat = G.t; sfx.heart(); }
        }
      } else {
        // Just released: if the coach became suspicious, record the reaction time for the results.
        if (G.peekCounted && G.tellAt >= 0 && G.t - G.tellAt < 0.9 && G.lockT <= 0) G.react.push(G.t - G.tellAt);
        if (G.peekCounted) G.tellAt = -1;
        G.watchT = 0; G.peekCounted = false;
        // Release before finishing: gradually forget what has not been fully revealed (keep what was fully seen).
        for (const r of [upcoming(), upcoming() + 1]) if (G.intel[r] > 0 && G.intel[r] < 1) G.intel[r] = Math.max(0, G.intel[r] - dt * CFG.forget);
      }
      if (ev === 'tell') { sfx.alert(); G.tellAt = peeking ? G.t : -1; }
      if (ev === 'turn') { sfx.chime(); if (G.hints < 2 && !G.hold && G.phase === 'call' && !G.demo) { G.hints++; ui.pop('PEEK NOW!', ui.TOUCH ? 'his back is turned — hold PEEK' : 'his back is turned — hold SPACE', 'var(--ok)'); call('peek'); } }
      if (!G.specialPause) {
        if (G.phase === 'play' && G.timingStage === 'shoot' && G.pt - G.shotStart >= SHOT_WINDOW) shoot(true);
        else if (G.phase === 'play' && G.timingStage === 'block' && G.pt - G.shotStart >= SHOT_WINDOW) block(true);
        if (G.ejected) { G.endT -= dt; if (G.endT <= 0) end(); }
        else if (G.phase === 'call') {
          // Once a card is picked and the player is not peeking, fast-forward the countdown (the pick can still be changed) instead of waiting.
          if (G.pick >= 0 && !G.hold && !G.demo) G.pt += dt * 3;
          G.celT = 0;
          if (G.pt >= (G.r === 0 ? CFG.call0 : CFG.call)) resolve();
        } else {
          // Move to the next round after the 1.9-second celebration close-up.
          if (world.camMode === 'celebrate') G.celT = (G.celT || 0) + dt;
          if (G.pt >= CFG.play || G.celT >= 1.9) nextRound();
        }
      }
      peekK += ((peeking ? 1 : 0) - peekK) * Math.min(1, dt * 7);
    }
  } else {
    peekK += (0 - peekK) * Math.min(1, dt * 7);
    if (!onlineMenuOpen) idleT += dt;
    if (!online && G.mode === 'over' && idleT > (saved ? 14 : 30)) { if (!saved) saveName(); toAttract(); }
    else if (G.mode === 'attract' && idleT > CFG.attract && Q.has('demo') && !KEYART) newGame(true);
  }
  gaugeSound();
  world.setPeek(peekK); world.update(dt * world.ts * (G.demo ? DEMO_RATE : 1), dt, coach.state);
}
/** Title demo video: play only while the title screen is visible. */
function syncTitleVideo() {
  const v = document.getElementById('howto'); if (!v) return;
  const on = G.mode === 'attract' && !ui.el.attract.hidden && document.body.classList.contains('booted') && document.visibilityState !== 'hidden';
  if (on && v.paused) v.play()?.catch?.(() => {}); else if (!on && !v.paused) v.pause();
}
function paint() {
  syncTitleVideo();
  if (G.mode === 'play') {
    if (G.online) {
      const online = G.online, serverNow = Date.now() + online.serverOffset;
      ui.setClock(Number.isFinite(online.gameEndAt) ? (online.gameEndAt - serverNow) / 1000 : CFG.secs);
      const duration = online.phase === 'call' ? (online.callMs || (online.round === 1 ? CFG.call0 : CFG.call) * 1000) : CFG.play * 1000;
      ui.setBar((online.phase === 'call' || online.phase === 'play') && Number.isFinite(online.deadline) ? (online.deadline - serverNow) / duration : 0);
      ui.setShotTiming((G.pt - G.shotStart) / SHOT_WINDOW, G.phase === 'play' && (G.timingStage === 'shoot' || G.timingStage === 'block'), G.timingStage === 'block');
      syncOnlineHud(); renderOnlinePeek();
      const pr = ui.el.pip.getBoundingClientRect(); world.pipRect = { x: pr.left, y: pr.top, w: pr.width, h: pr.height };
    } else {
      ui.setClock(CFG.secs - G.t);
      const p = play(G.r), callDur = G.r === 0 ? CFG.call0 : CFG.call;
      ui.setBar(G.phase === 'call' ? 1 - G.pt / callDur : 0);
      ui.setShotTiming((G.pt - G.shotStart) / SHOT_WINDOW, G.phase === 'play' && (G.timingStage === 'shoot' || G.timingStage === 'block'), G.timingStage === 'block');
      // Show the answer only after it is fully revealed; while peeking at opponent defense, one lane can be ruled out halfway through.
      const k = G.intel[G.r] || 0; let out = null;
      if (G.phase === 'call' && p.type === 'off' && k >= 0.35 && k < 1) { out = [0, 0, 0]; out[[0, 1, 2].filter((i) => i !== p.lane)[0]] = 1; }
      ui.setCards(G.pick, G.phase === 'call' && k >= 1 ? p.lane : -1, out);
      ui.setPower(p.type, G.power[p.type], G.pw, G.phase);
      ui.setScout(dist(p.type), (p.type === 'def' ? 'SCOUTING · where they attack' : 'SCOUTING · the lane they leave open') + (G.scout.real ? ' · real pro data, ' + G.scout.n + ' plays' : ' · sample data'));
      ui.setPeek(coach.sus ? 'sus' : coach.away ? 'away' : 'watch', G.hold && G.lockT <= 0, G.lockT > 0, G.phase === 'call');
      const show = peekK > 0.25; ui.el.clip.classList.toggle('on', show);
      const pr = ui.el.pip.getBoundingClientRect(); world.pipRect = G.phase === 'intro' ? null : { x: pr.left, y: pr.top, w: pr.width, h: pr.height };
      if (show) { const r = upcoming(); ui.drawClipboard([{ ...play(r), k: G.intel[r] || 0 }, { ...play(r + 1), k: G.intel[r + 1] || 0 }]); }
    }
  } else world.pipRect = null;
  const cine = !!world.aim || world.camMode === 'special';
  document.body.classList.toggle('cine', cine); if (cine) world.pipRect = null;
  world.render();
}
function frame(now) {
  if (lowFpsMonitor.update(now, G.mode === 'play' && !G.demo && !G.paused, document.visibilityState === 'visible')) world.setQuality('low');
  const dt = Math.min(0.05, (now - lastT) / 1000 || 0.016); lastT = now;
  tick(dt); paint(); requestAnimationFrame(frame);
}

// ---------- Controls ----------
/** On the title screen, during the demo, or after saving a results name, any key or click starts a new match. */
function anyKeyStart() {
  unlock();
  if (G.online) return false;
  if (KEYART) return false;
  if (G.mode === 'load') { startGate.request(); return true; }
  if (G.mode === 'attract' || (G.mode === 'play' && G.demo) || (G.mode === 'over' && saved)) { newGame(false); return true; }
  return false;
}
function skipIntro() {
  if (G.mode !== 'play' || G.phase !== 'intro' || pauseController.paused) return false;
  return world.finishIntro(true);
}
function introSideline(visible) {
  if (me) me.actor.root.visible = visible;
  if (coach) { coach.actor.root.visible = visible; coach.subs?.forEach((sub) => { sub.root.visible = visible; }); }
}
function toggleMusic() { pauseController.touch(); setMusicMuted(!musicMuted); ui.setMusicMuted(musicMuted); }
function toggleSound() { pauseController.touch(); setSoundMuted(!soundMuted); ui.setSoundMuted(soundMuted); }
function togglePause() { return pauseController.toggle(G.mode === 'play' && !G.demo && !G.online); }
function setHold(on) {
  if (G.online) {
    if (G.mode !== 'play' || pauseController.paused) return;
    if (on && G.online.phase !== 'call') return;
    if (G.hold === on) return;
    G.hold = on;
    onlineClient?.peek(on);
    if (!on) { G.online.peek.valid = false; G.online.peek.lane = null; }
    syncOnlineHud();
    return;
  }
  if (G.mode === 'play' && !G.demo && (G.phase !== 'intro' || !on) && (!pauseController.paused || !on)) G.hold = on;
}
function courtPress(e) {
  unlock(); idleT = 0;
  if (pauseController.paused) return;
  if (G.phase === 'intro') { skipIntro(); return; }
  if (G.mode === 'play' && G.demo) { anyKeyStart(); return; }
  if (G.mode !== 'play') { anyKeyStart(); return; }
  if (G.phase === 'play' && G.timingStage === 'block') { block(); return; }
  const offense = G.online ? G.online.roles.offense === G.online.seat : play(G.r).type === 'off';
  if (G.phase === 'play' && offense && G.offenseStage === 'shoot') { shoot(); return; }
  const team = G.online ? onlineTeamForSeat(G.phase === 'call' ? G.online.seat : G.online.roles.offense) : 'us';
  const lane = world.laneAtScreen(e.clientX, e.clientY, team);
  if (lane >= 0) pick(lane);
}
addEventListener('keydown', (e) => {
  if (e.repeat) { if (e.code === 'Space') e.preventDefault(); return; }
  unlock(); idleT = 0;
  if (onlineMenuOpen) { handleOnlineKeydown(e); return; }
  if (e.code === 'KeyO' && ONLINE_URL && !KEYART && !Q.has('board') && (G.mode === 'load' || G.mode === 'attract')) { e.preventDefault(); openOnlinePanel(); return; }
  if (G.mode === 'load' && anyKeyStart()) return;
  if (e.code === 'KeyF' && G.online && G.mode === 'play') { e.preventDefault(); fakeOnlineTurn(); return; }
  if (e.code === 'KeyF' && G.mode !== 'over' && G.phase !== 'intro') { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); return; }
  if (G.mode === 'over' && G.online) return;
  if (G.mode === 'over' && !saved) {
    if (/^[a-zA-Z0-9]$/.test(e.key)) { G.name[G.ni] = e.key.toUpperCase(); G.ni = Math.min(2, G.ni + 1); sfx.tick(); }
    else if (e.key === 'Backspace') { G.ni = Math.max(0, G.ni - 1); G.name[G.ni] = 'A'; }
    else if (e.key === 'ArrowLeft') G.ni = Math.max(0, G.ni - 1);
    else if (e.key === 'ArrowRight') G.ni = Math.min(2, G.ni + 1);
    else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { const c = G.name[G.ni].charCodeAt(0) - 65, d = e.key === 'ArrowUp' ? 1 : 25; G.name[G.ni] = String.fromCharCode(65 + (((c < 0 || c > 25 ? 0 : c) + d) % 26)); }
    else if (e.key === 'Enter') saveName();
    drawName(); e.preventDefault(); return;
  }
  if ((e.code === 'KeyP' || e.code === 'Escape') && G.mode === 'play' && !G.demo) { e.preventDefault(); togglePause(); return; }
  if (e.code === 'KeyM') { toggleMusic(); return; }
  if (e.code === 'KeyN') { toggleSound(); return; }
  if (pauseController.paused) { blockSpaceWhilePaused(e, true); return; }
  if (G.phase === 'intro') {
    if (['Space', 'Enter', 'Digit1', 'Digit2', 'Digit3', 'Numpad1', 'Numpad2', 'Numpad3'].includes(e.code)) { e.preventDefault(); skipIntro(); }
    return;
  }
  if (G.mode === 'play' && G.demo) { e.preventDefault(); anyKeyStart(); return; }
  if (e.code === 'KeyH' && G.online) { e.preventDefault(); setOnlineHuddle(true); return; }
  if (e.code === 'Space' || e.key === 'Enter') {
    e.preventDefault();
    if (e.code === 'Space' && G.mode === 'play' && G.phase === 'play' && !G.demo) {
      if (G.timingStage === 'shoot') { shoot(); return; }
      if (G.timingStage === 'block') { block(); return; }
    }
    if (e.code === 'Space') { if (!anyKeyStart()) setHold(true); }
    else if (G.online) lockOnlineCard();
    else anyKeyStart();
    return;
  }
  const lane = { Digit1: 0, Digit2: 1, Digit3: 2, Numpad1: 0, Numpad2: 1, Numpad3: 2 }[e.code];
  if (lane != null) { e.preventDefault(); pick(lane); }
});
addEventListener('keyup', (e) => { if (e.code === 'Space') setHold(false); if (e.code === 'KeyH') setOnlineHuddle(false); });
addEventListener('blur', () => { setHold(false); setOnlineHuddle(false); });
ui.el.card.forEach((c) => c.addEventListener('pointerdown', (e) => { e.preventDefault(); unlock(); if (G.demo) anyKeyStart(); else pick(+c.dataset.lane); }));
ui.el.peek.addEventListener('pointerdown', (e) => { e.preventDefault(); unlock(); idleT = 0; if (G.mode === 'play' && G.demo) { anyKeyStart(); return; } setHold(true); try { ui.el.peek.setPointerCapture(e.pointerId); } catch (_) { /* Ignore pointer-capture errors. */ } });
for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) ui.el.peek.addEventListener(n, () => setHold(false));
ui.el.huddle.addEventListener('pointerdown', (e) => { e.preventDefault(); unlock(); setOnlineHuddle(true); try { ui.el.huddle.setPointerCapture(e.pointerId); } catch (_) { /* Ignore pointer-capture errors. */ } });
for (const n of ['pointerup', 'pointercancel', 'lostpointercapture', 'pointerleave']) ui.el.huddle.addEventListener(n, () => setOnlineHuddle(false));
ui.el.fake.addEventListener('click', () => { unlock(); fakeOnlineTurn(); });
document.getElementById('gl').addEventListener('pointerdown', (e) => { e.preventDefault(); courtPress(e); });
ui.el.start.addEventListener('click', anyKeyStart);
document.getElementById('boot').addEventListener('pointerdown', (e) => { e.preventDefault(); if (G.mode === 'load') anyKeyStart(); });
ui.el.onlineEntry.addEventListener('click', openOnlinePanel);
ui.el.onlineName.forEach((button, index) => button.addEventListener('click', () => cycleOnlineNicknameLetter(index)));
ui.el.onlineNickContinue.addEventListener('click', saveOnlineNickname);
ui.el.onlineChangeNickname.addEventListener('click', changeOnlineNickname);
ui.el.quickMatch.addEventListener('click', startQuickMatch);
ui.el.cancelQueue.addEventListener('click', leaveOnlineQueue);
ui.el.createRoom.addEventListener('click', createOnlineRoom);
ui.el.copyRoomCode.addEventListener('click', () => {
  const code = ui.el.roomCodeValue.textContent;
  if (navigator.clipboard?.writeText) navigator.clipboard.writeText(code).then(() => ui.setOnlineStatus('Room code copied')).catch(() => {});
});
ui.el.joinRoomCode.addEventListener('input', () => {
  const code = sanitizeRoomCode(ui.el.joinRoomCode.value);
  if (ui.el.joinRoomCode.value !== code) ui.el.joinRoomCode.value = code;
});
ui.el.joinRoom.addEventListener('click', joinOnlineRoom);
ui.el.refreshProRooms.addEventListener('click', () => ensureOnlineClient()?.listProRooms());
ui.el.hostProRoom.addEventListener('click', hostOnlineProRoom);
ui.el.onlineBack.addEventListener('click', closeOnlinePanel);
ui.el.again.addEventListener('click', anyKeyStart);
ui.el.saveName.addEventListener('click', () => { if (G.mode === 'over' && !saved) { saveName(); drawName(); } });   // Phones have no Enter key, so provide a button.
ui.el.onlineRematch.addEventListener('click', beginOnlineRematch);
ui.el.onlineBackTitle.addEventListener('click', backToOnlineTitle);
ui.el.music.addEventListener('click', () => { unlock(); toggleMusic(); });
ui.el.sound.addEventListener('click', () => { unlock(); toggleSound(); });
ui.el.pause.addEventListener('click', togglePause);
ui.el.resume.addEventListener('click', () => pauseController.resume());
ui.el.pauseMusic.addEventListener('click', toggleMusic);
ui.el.pauseSound.addEventListener('click', toggleSound);
ui.el.pauseQuit.addEventListener('click', toAttract);
ui.el.introSkip.addEventListener('pointerdown', (e) => { e.preventDefault(); unlock(); skipIntro(); });
// Tap the top half of a letter to advance; tap the bottom half to go back.
ui.el.name.forEach((b, i) => b.addEventListener('click', (e) => { if (saved) return; G.ni = i; const c = G.name[i].charCodeAt(0) - 65, r = b.getBoundingClientRect(), d = e.clientY > r.top + r.height / 2 ? 25 : 1; G.name[i] = String.fromCharCode(65 + ((c < 0 || c > 25 ? 0 : c) + d) % 26); drawName(); }));
document.addEventListener('visibilitychange', () => {
  handleVisibilityChange(pauseController, document.visibilityState === 'hidden', G.mode === 'play' && !G.demo && !G.online);
});
addEventListener('contextmenu', (e) => e.preventDefault());

// ---------- Boot ----------
async function boot() {
  if (KEYART) document.body.classList.add('keyart');
  if (PLAIN) document.body.classList.add('plain');
  ui.setOnlineAvailable(!!ONLINE_URL && !KEYART && !Q.has('board'));
  document.documentElement.style.setProperty('--us', hex(TH.usColor)); document.documentElement.style.setProperty('--them', hex(TH.themColor));
  ui.setMusicMuted(musicMuted);
  ui.el.nmUs.textContent = TH.us; ui.el.nmThem.textContent = TH.them;
  if (Q.has('board')) {   // Second screen: show only the leaderboard and update automatically when someone sets a record on this computer.
    document.body.classList.add('board'); ui.el.loading.hidden = true; ui.el.progress.hidden = true;
    const draw = () => ui.renderBoard(ui.el.lbMini, ui.loadBoard(), null, 10); draw(); addEventListener('storage', draw); setInterval(draw, 3000); return;
  }
  ui.setStartWarming(false); ui.renderBoard(ui.el.lbMini, ui.loadBoard(), null, 5);
  ui.setMusicMuted(musicMuted); ui.setSoundMuted(soundMuted); ui.setPauseAvailable(false);
  world = new World(document.getElementById('gl'), QUALITY);
  world.onSpecialComplete = () => { G.specialPause = false; G.specialShot = null; ui.setSpecialPresentation(false); };
  const fit = () => world.resize(innerWidth, innerHeight); fit(); addEventListener('resize', fit);
  world.usColor = new THREE.Color(TH.usColor); world.themColor = new THREE.Color(TH.themColor);
  world.setBoards(TH.boards, TH.boardFg, TH.boardBg);
  let done = 0; const total = CFG.usModels.length + CFG.themModels.length + 4;
  ui.el.progress.hidden = false; ui.setLoadingProgress(done, total, 'Loading models…');
  const prog = (p) => p.then((x) => { ui.setLoadingProgress(++done, total, 'Loading models…'); return x; });
  // Opponent scouting file is optional (not checked into the repo); ignore it if missing.
  if (!PLAIN) await new Promise((ok) => { const s = document.createElement('script'); s.src = 'scouting.local.js'; s.onload = s.onerror = ok; document.head.append(s); });
  if (location.protocol === 'file:' || Q.has('embedded')) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'assets/embedded.js'; s.onload = ok; s.onerror = () => no(new Error('assets/embedded.js is missing')); document.head.append(s); });
  const L = (m) => prog(loadProto(m));
  const [usP, themP, cp, mp] = await Promise.all([Promise.all(CFG.usModels.map(L)), Promise.all(CFG.themModels.map(L)), L(CFG.coach), L(CFG.me)]);
  world.addTeams(usP, themP, TH.usColor, TH.themColor, CFG.modelHeightMultipliers);
  coach = new Coach(world, cp, [themP[0], themP[2]]);
  me = new UserCoach(world, mp);
  ui.setLoadingProgress(++done, total, 'Preparing scene…');
  await new Promise((ok) => requestAnimationFrame(ok));
  world.renderer.compile(world.scene, world.cam);
  ui.setLoadingProgress(++done, total, 'Warming up…');
  await new Promise((ok) => requestAnimationFrame(ok));
  assetsReady = true; preloadCutins(CUTIN_IDS); preloadCalls();
  if (G.online) {
    world.setKeyart(false); coach.setKeyart(false); me.actor.root.visible = true;
    showOnlineLoading();
    for (const message of pendingOnlineMessages.splice(0)) handleOnlineMessage(message);
    sendOnlineReady();
  } else {
    ui.el.loading.hidden = true; ui.el.progress.hidden = true;
    snapshotCanvases();
    // Render everyone once behind the LOAD screen to upload textures to the GPU, so the characters are already there when it opens.
    world.setKeyart(false); world.update(0.016, 0.016); world.render();
    await new Promise((ok) => requestAnimationFrame(ok));
    world.setKeyart(true, KEYART); coach.setKeyart(true, KEYART); me.actor.root.visible = false;
    for (let i = 0; i < 3; i++) { tick(0.03); paint(); await new Promise((ok) => requestAnimationFrame(ok)); }
  }
  window.__fcp = { cutIn, call, G, CFG, world, coach, me, startGate, pauseController, newGame, pick, shoot, togglePower, setHold, togglePause, tick, paint, step(dt, n) { for (let i = 0; i < (n || 1); i++) tick(dt); paint(); } };
  const remaining = 1000 - (Date.now() - bootStartedAt);
  if (!Q.has('test') && remaining > 0) await new Promise((resolve) => setTimeout(resolve, remaining));
  if (!Q.has('test')) { lastT = performance.now(); requestAnimationFrame(frame); }
  const startedEarly = startGate.markReady();
  if (!startedEarly) {
    if (Q.has('test') || Q.has('auto') || KEYART || G.online) startGate.request();
    else {
      document.body.classList.add('boot-ready');
      unlock(); setTimeout(() => { if (audioRunning()) startGate.request(); }, 150);   // Booth kiosk mode allows autoplay: go straight into the game.
      setTimeout(() => startGate.request(), 20000);                                       // If no one presses anything, go to the title screen automatically.
    }
  }
  if (Q.has('auto') && !KEYART && G.mode === 'attract') { unlock(); newGame(false); }
  document.title = 'Full-Court Peek';
  if (Q.has('test')) { tick(0.016); paint(); document.title = 'ready'; }
}
boot().catch((e) => { console.error(e); G.mode = 'error'; document.body.classList.add('boot-error'); ui.el.bootLabel.textContent = 'Could not load the game: ' + e.message; ui.el.start.disabled = true; ui.el.progress.hidden = true; ui.el.loading.hidden = false; ui.el.loading.textContent = 'Could not load the game: ' + e.message; });
