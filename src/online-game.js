import { onlineTeamForSeat } from './online-teams.js';

const validLane = (lane) => Number.isInteger(lane) && lane >= 1 && lane <= 3;

function makePlayer(nickname, displayName) {
  return {
    nickname: nickname || '',
    displayName: displayName || nickname || 'opponent',
    score: 0,
    techFouls: 0,
    connected: true,
    ai: false,
    disconnectAt: null,
    lane: null,
    locked: false,
    huddle: false,
    turned: false,
    turnKind: null,
    fakeTurns: 3,
    energy: null,
    energyUpdatedAt: null,
    powerActive: false,
    powerUses: null,
    peekGraceUntil: null,
  };
}

export function createOnlineGame({ seat, nickname, opponent, kind = 'match', playerName = '' }) {
  if (seat !== 0 && seat !== 1) throw new TypeError('seat must be 0 or 1');
  const nicknames = seat === 0 ? [nickname, opponent] : [opponent, nickname];
  const names = [...nicknames];
  if (kind === 'pro' && playerName) names[0] = playerName;
  return {
    active: true,
    seat,
    kind,
    players: nicknames.map((name, index) => makePlayer(name, names[index])),
    phase: 'waiting',
    ready: [false, false],
    loadingDeadline: null,
    round: 0,
    roles: { offense: 0, defense: 1 },
    deadline: null,
    callMs: null,
    gameEndAt: null,
    gameEndPending: false,
    startedAt: null,
    serverOffset: 0,
    serverOffsetSyncedAt: null,
    scores: [0, 0],
    techFouls: [0, 0],
    powers: { offense: false, defense: false },
    roundData: null,
    powerLeft: { offense: 2, defense: 2 },
    energyRate: 25,
    ownPowerActive: false,
    peek: { valid: false, lane: null },
    peekReadLane: null,
    peekReadRound: null,
    readAttempts: 0,
    correctReads: 0,
    result: null,
    lastResult: null,
    choiceFeedback: null,
    disconnectedAt: null,
    aiTakeover: null,
    huddleIntent: false,
    fakeTurnIntent: false,
  };
}

function syncScores(state, scores) {
  if (!Array.isArray(scores) || scores.length !== 2 || !scores.every(Number.isFinite)) return;
  state.scores = [...scores];
  state.players.forEach((player, seat) => { player.score = scores[seat]; });
}

function setFallbackServerOffset(state, serverAt, now) {
  if (!Number.isFinite(state.serverOffsetSyncedAt) && Number.isFinite(serverAt)) state.serverOffset = serverAt - now;
}

function applySnapshot(state, snapshot, now) {
  if (!snapshot || typeof snapshot !== 'object') return;
  state.phase = snapshot.phase || state.phase;
  state.ready = snapshot.players?.map((player) => !!player?.ready) || state.ready;
  state.loadingDeadline = snapshot.phase === 'loading' ? snapshot.deadline : null;
  state.round = snapshot.roundIndex ?? state.round;
  state.roles = snapshot.roles || state.roles;
  state.deadline = snapshot.deadline ?? null;
  state.callMs = snapshot.callMs ?? state.callMs;
  state.gameEndAt = snapshot.gameEndAt ?? state.gameEndAt;
  state.gameEndPending = !!snapshot.gameEndPending;
  state.startedAt = snapshot.startedAt ?? state.startedAt;
  setFallbackServerOffset(state, snapshot.at, now);
  syncScores(state, snapshot.scores);
  if (Array.isArray(snapshot.techFouls)) {
    state.techFouls = [...snapshot.techFouls];
    state.players.forEach((player, seat) => { player.techFouls = snapshot.techFouls[seat] || 0; });
  }
  snapshot.players?.forEach((source, seat) => {
    const player = state.players[seat];
    if (!player || !source) return;
    for (const key of ['nickname', 'connected', 'ready', 'ai', 'disconnectAt', 'lane', 'locked', 'huddle', 'turned', 'turnKind', 'fakeTurnEndsAt', 'fakeTurns', 'energy', 'energyUpdatedAt', 'powerActive', 'powerUses', 'techFouls', 'peekGraceUntil']) {
      if (source[key] !== undefined && source[key] !== null) player[key] = source[key];
    }
  });
  const round = snapshot.round;
  state.snapshotReportsReceived = round?.reportsReceived || null;
  if (round) {
    state.powers = round.powers || state.powers;
    state.roundData = {
      round: state.round,
      guarded: round.guarded === true,
      openLane: round.openLane ?? null,
      openWindow: round.openWindow ? { ...round.openWindow } : null,
      playSeed: round.playSeed ?? null,
      offenseActions: Array.isArray(round.offenseActions) ? round.offenseActions.map((action) => ({ ...action })) : [],
      result: round.result ? { ...round.result } : null,
      animationDone: Array.isArray(round.animationDone) ? [...round.animationDone] : null,
    };
    state.lastResult = round.result ? { ...round.result } : null;
    if (Array.isArray(round.picks)) round.picks.forEach((lane, seat) => {
      if (validLane(lane)) state.players[seat].lane = lane;
    });
    round.locked?.forEach((locked, seat) => { state.players[seat].locked = !!locked; });
  }
  const ownUses = snapshot.players?.[state.seat]?.powerUses;
  if (ownUses) {
    state.powerLeft.offense = Math.max(0, 2 - (ownUses.offense || 0));
    state.powerLeft.defense = Math.max(0, 2 - (ownUses.defense || 0));
  }
  state.ownPowerActive = !!snapshot.players?.[state.seat]?.powerActive;
  state.huddleIntent = false;
  state.fakeTurnIntent = false;
  if (state.phase === 'ended') {
    state.result = {
      reason: snapshot.endReason,
      winner: state.scores[0] === state.scores[1] ? null : state.scores[0] > state.scores[1] ? 0 : 1,
      scores: [...state.scores],
      techFouls: [...state.techFouls],
      rounds: state.round,
      endedAt: snapshot.endedAt,
    };
  }
}

export function applyOnlineMessage(state, message, now = Date.now()) {
  if (!state?.active || !message || typeof message.type !== 'string') return state;
  const own = state.players[state.seat];
  const other = state.players[1 - state.seat];
  switch (message.type) {
    case 'player_joined':
      state.players[message.seat].nickname = message.nickname || state.players[message.seat].nickname;
      state.players[message.seat].connected = true;
      break;
    case 'waiting':
      state.phase = 'waiting';
      break;
    case 'loading':
      state.phase = 'loading';
      state.loadingDeadline = message.deadline;
      if (Array.isArray(message.ready)) state.ready = [...message.ready];
      break;
    case 'ready_status':
      if (Array.isArray(message.ready)) state.ready = [...message.ready];
      if (message.phase) state.phase = message.phase;
      if (message.phase === 'waiting' || message.phase === 'countdown') state.loadingDeadline = null;
      else if (Number.isFinite(message.deadline)) state.loadingDeadline = message.deadline;
      break;
    case 'countdown':
      state.phase = 'countdown';
      state.ready = [true, true];
      state.loadingDeadline = null;
      state.deadline = message.endsAt;
      setFallbackServerOffset(state, message.startsAt, now);
      if (Array.isArray(message.players)) message.players.forEach((nickname, seat) => { state.players[seat].nickname = nickname; });
      break;
    case 'game_start':
      state.phase = 'call';
      state.startedAt = message.startedAt;
      state.gameEndAt = message.endsAt;
      state.gameEndPending = false;
      setFallbackServerOffset(state, message.startedAt, now);
      state.deadline = message.endsAt;
      break;
    case 'time_sync':
      if (Number.isFinite(message.sentAt) && Number.isFinite(message.serverNow)) {
        state.serverOffset = message.serverNow - (message.sentAt + now) / 2;
        state.serverOffsetSyncedAt = now;
      }
      break;
    case 'round_call':
      state.phase = 'call';
      state.round = message.round;
      state.roles = message.roles;
      state.deadline = message.deadline;
      state.callMs = message.callMs ?? state.callMs;
      if (Number.isFinite(message.callMs)) setFallbackServerOffset(state, message.deadline - message.callMs, now);
      state.players.forEach((player) => { player.lane = null; player.locked = false; player.powerActive = false; });
      state.ownPowerActive = false;
      state.powers = { offense: false, defense: false };
      state.roundData = null;
      state.lastResult = null;
      state.choiceFeedback = null;
      state.ownPowerActive = false;
      state.peek = { valid: false, lane: null };
      state.peekReadLane = null;
      state.peekReadRound = null;
      state.huddleIntent = false;
      state.fakeTurnIntent = false;
      break;
    case 'card':
      own.lane = validLane(message.lane) ? message.lane : null;
      own.locked = !!message.locked;
      break;
    case 'card_locked':
      if (message.seat === state.seat) own.locked = true;
      break;
    case 'choice_result':
      state.choiceFeedback = {
        kind: message.kind,
        round: message.round,
        accepted: message.accepted,
        pending: !!message.pending,
        reason: message.reason || null,
        lane: message.lane ?? null,
      };
      break;
    case 'round_play':
      state.phase = 'play';
      state.round = message.round;
      state.roles = message.roles;
      state.deadline = message.deadline;
      if (Number.isFinite(message.deadline)) setFallbackServerOffset(state, message.deadline - 5300, now);
      state.powers = message.powers || state.powers;
      state.roundData = {
        guarded: message.guarded === true,
        openLane: validLane(message.openLane) ? message.openLane : null,
        openWindow: message.openWindow && Number.isFinite(message.openWindow.start) && Number.isFinite(message.openWindow.end)
          ? { start: message.openWindow.start, end: message.openWindow.end } : null,
        playSeed: Number.isInteger(message.playSeed) ? message.playSeed : null,
        offenseActions: [],
        result: null,
        animationDone: [false, false],
      };
      state.lastResult = null;
      const ownRole = state.roles.offense === state.seat ? 'offense' : 'defense';
      state.ownPowerActive = !!state.powers[ownRole];
      if (message.powers && !state.powerAccountedForRound?.[message.round]) {
        const role = state.roles.offense === state.seat ? 'offense' : 'defense';
        if (message.powers[role]) state.powerLeft[role] = Math.max(0, state.powerLeft[role] - 1);
        (state.powerAccountedForRound ||= {})[message.round] = true;
      }
      if (Array.isArray(message.picks)) message.picks.forEach((lane, seat) => {
        state.players[seat].lane = validLane(lane) ? lane : null;
        state.players[seat].locked = true;
      });
      break;
    case 'offense_action':
      if (state.phase === 'play' && message.round === state.round && state.roundData) state.roundData.offenseActions.push({ ...message });
      break;
    case 'round_result':
      state.phase = 'result';
      state.round = message.round;
      state.roles = message.roles || state.roles;
      syncScores(state, message.scores);
      if (state.peekReadRound === message.round && validLane(state.peekReadLane)) {
        state.readAttempts++;
        const readCorrect = state.roles.offense === state.seat ? message.correct === false : message.correct === true;
        if (readCorrect) state.correctReads++;
      }
      state.lastResult = { ...message };
      if (state.roundData && state.round === message.round) state.roundData.result = { ...message };
      break;
    case 'turn': {
      const player = state.players[message.seat];
      if (!player) break;
      player.turned = !!message.turned;
      player.huddle = !!message.turned && message.kind === 'huddle';
      player.turnKind = message.turned ? message.kind : null;
      if (message.seat === state.seat && message.kind === 'huddle' && message.turned && player.energy == null) player.energy = 0;
      if (message.seat === state.seat) player.energyUpdatedAt = Number.isFinite(message.at) ? message.at : now + state.serverOffset;
      if (message.remaining !== undefined && message.seat === state.seat) player.fakeTurns = message.remaining;
      if (message.seat === state.seat) {
        state.huddleIntent = false;
        state.fakeTurnIntent = false;
      }
      if (message.seat !== state.seat && !message.turned) state.peek = { valid: false, lane: null };
      if (!message.turned && message.seat === state.seat) own.peekGraceUntil = null;
      break;
    }
    case 'energy':
      own.energy = Number.isFinite(message.value) ? message.value : own.energy;
      if (Number.isFinite(message.ratePerSecond)) state.energyRate = message.ratePerSecond;
      own.energyUpdatedAt = Number.isFinite(message.at) ? message.at : now + state.serverOffset;
      break;
    case 'power':
      state.ownPowerActive = !!message.active;
      own.powerActive = !!message.active;
      break;
    case 'peek_result':
      setFallbackServerOffset(state, message.at, now);
      state.peek = { valid: message.valid === true && validLane(message.lane), lane: message.valid === true && validLane(message.lane) ? message.lane : null };
      if (state.peek.valid) {
        state.peekReadLane = state.peek.lane;
        state.peekReadRound = state.round;
      }
      break;
    case 'peek_ended':
      state.peek = { valid: false, lane: null };
      break;
    case 'peek_grace':
      own.peekGraceUntil = message.endsAt;
      break;
    case 'technical_foul':
      if (Array.isArray(message.scores)) syncScores(state, message.scores);
      if (Number.isInteger(message.offender)) state.techFouls[message.offender] = message.techFouls;
      state.players.forEach((player, seat) => { player.techFouls = state.techFouls[seat] || 0; });
      state.lastTechnicalFoul = { ...message };
      break;
    case 'disconnected':
      if (message.seat === state.seat) break;
      other.connected = false;
      other.disconnectAt = message.aiAt;
      state.disconnectedAt = message.aiAt;
      break;
    case 'reconnected':
      state.players[message.seat].connected = true;
      state.players[message.seat].disconnectAt = null;
      if (message.seat !== state.seat) state.disconnectedAt = null;
      break;
    case 'ai_takeover':
      state.players[message.seat].ai = true;
      state.players[message.seat].connected = false;
      state.players[message.seat].disconnectAt = null;
      state.aiTakeover = message.seat;
      break;
    case 'snapshot':
      applySnapshot(state, message, now);
      state.disconnectedAt = other.connected ? null : other.disconnectAt;
      if (other.ai) state.aiTakeover = state.seat === 0 ? 1 : 0;
      break;
    case 'game_end':
      state.phase = 'ended';
      state.deadline = null;
      if (Array.isArray(message.scores)) syncScores(state, message.scores);
      if (Array.isArray(message.techFouls)) {
        state.techFouls = [...message.techFouls];
        state.players.forEach((player, seat) => { player.techFouls = message.techFouls[seat] || 0; });
      }
      state.result = { ...message };
      break;
    case 'loading_timeout':
      state.phase = 'ended';
      state.deadline = null;
      state.result = { reason: 'loading_timeout', unready: message.unready || [] };
      break;
    default:
      break;
  }
  return state;
}

export function setOnlineIntent(state, type, active) {
  if (!state) return;
  if (type === 'huddle') state.huddleIntent = !!active;
  if (type === 'fake') state.fakeTurnIntent = !!active;
}

export function canPickOnlineCard(state) {
  const player = state?.players?.[state.seat];
  return !!state?.active && state.phase === 'call' && !!player && !player.locked
    && !player.turned && !state.huddleIntent && !state.fakeTurnIntent;
}

export function onlineEnergy(state, now = Date.now()) {
  const player = state?.players?.[state.seat];
  if (!player || !Number.isFinite(player.energy)) return 0;
  const serverNow = now + (state.serverOffset || 0);
  const elapsed = player.huddle && Number.isFinite(player.energyUpdatedAt) ? Math.max(0, serverNow - player.energyUpdatedAt) / 1000 : 0;
  return Math.min(100, player.energy + elapsed * state.energyRate);
}

export function onlineRemainingPower(state, role) {
  if (state?.powerLeft && Number.isFinite(state.powerLeft[role])) return state.powerLeft[role];
  const uses = state?.players?.[state.seat]?.powerUses;
  return uses && Number.isFinite(uses[role]) ? Math.max(0, 2 - uses[role]) : 2;
}

export function onlinePlayAssignments(message) {
  const offenseSeat = message?.roles?.offense, defenseSeat = message?.roles?.defense;
  const picks = message?.picks;
  if ((offenseSeat !== 0 && offenseSeat !== 1) || defenseSeat !== 1 - offenseSeat
    || !Array.isArray(picks) || picks.length !== 2 || !validLane(picks[offenseSeat]) || !validLane(picks[defenseSeat])) return null;
  return {
    offenseSeat,
    defenseSeat,
    offensePick: picks[offenseSeat],
    defensePick: picks[defenseSeat],
    offenseLane: picks[offenseSeat] - 1,
    defenseLane: picks[defenseSeat] - 1,
    team: onlineTeamForSeat(offenseSeat),
    picks: [...picks],
  };
}

export function queueOnlineRoundResult(play, result) {
  if (!play || !result || !Number.isInteger(result.round) || result.round !== play.round) return null;
  play.pendingResult = result;
  return play.animationDone ? result : null;
}

export function completeOnlineRoundAnimation(play, round) {
  if (!play || play.round !== round) return null;
  play.animationDone = true;
  return play.pendingResult || null;
}

export function onlineTacticOptions(message, ownOffense) {
  return {
    team: onlineTeamForSeat(message.roles.offense),
    guarded: message.guarded === true,
    window: message.openWindow,
    seed: message.playSeed,
    tolerance: 0.15,
    autoPass: ownOffense,
    online: true,
    round: message.round,
  };
}

export function routeOnlineOffenseAction(world, message, play, seat, onShot) {
  if (!world || !message || !play || message.round !== play.round || play.roles.offense === seat) return false;
  if (message.kind === 'pass') {
    play.passLane = message.lane - 1;
    return world.passOffense(play.passLane, message.passTime);
  }
  if (message.kind === 'shot') {
    onShot?.(message, play);
    return true;
  }
  return false;
}

export function onlineReadRate(state) {
  return state?.readAttempts ? Math.round((state.correctReads / state.readAttempts) * 100) : 0;
}