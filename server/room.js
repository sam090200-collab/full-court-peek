import { openWindow, passIsOpen, shotPoints, shotResult } from '../src/offense.js';
import { defensePlayResult } from '../src/defense.js';

export const ROOM_RULES = Object.freeze({
  gameMs: 150_000,
  countdownMs: 3_000,
  readyTimeoutMs: 60_000,
  firstCallMs: 7_500,
  callMs: 5_600,
  playMs: 5_300,
  reportGraceMs: 1_500,
  resultAnimationMs: 6_000,
  peekGraceMs: 250,
  fakeTurnMs: 400,
  disconnectMs: 10_000,
  energyMax: 100,
  energyPerSecond: 25,
  powerLimit: 2,
});

const LANES = new Set([1, 2, 3]);
const SHOT_PROGRESS = new Set(['perfect', 'normal', 'bad']);
const DEFENSE_TIMING = new Set(['perfect', 'normal', 'bad']);
const PASS_TIME_TOLERANCE = 0.15;

function makePlayer(nickname = null, connected = false) {
  return {
    nickname,
    score: 0,
    connected,
    ready: false,
    ai: false,
    disconnectAt: null,
    lane: null,
    locked: false,
    huddle: false,
    turned: false,
    turnKind: null,
    fakeTurnEndsAt: null,
    fakeTurns: 3,
    energy: 0,
    energyUpdatedAt: 0,
    powerActive: false,
    powerUses: { offense: 0, defense: 0 },
    techFouls: 0,
    peeking: false,
    peekGraceUntil: null,
  };
}

function emit(events, type, data = {}, to = 'both') {
  events.push({ to, type, data });
}

function laneValue(value) {
  return Number.isInteger(value) && LANES.has(value);
}

function validNickname(value) {
  return typeof value === 'string' && /^[A-Za-z]{1,3}$/.test(value);
}

function allPlayersReady(room) {
  return room.players.every((player) => !!player?.nickname && player.ready);
}

function startCountdown(room, at, events) {
  if (!allPlayersReady(room)) return false;
  room.phase = 'countdown';
  room.deadline = at + ROOM_RULES.countdownMs;
  emit(events, 'countdown', {
    startsAt: at,
    endsAt: room.deadline,
    players: room.players.map((entry) => entry.nickname),
  });
  return true;
}

function startLoading(room, at, events) {
  room.phase = 'loading';
  room.deadline = at + ROOM_RULES.readyTimeoutMs;
  emit(events, 'loading', {
    deadline: room.deadline,
    ready: room.players.map((player) => !!player.ready),
  });
  if (allPlayersReady(room)) startCountdown(room, at, events);
}

function emitChoiceResult(events, seat, kind, round, accepted, reason = null, lane = null) {
  const data = { kind, round, accepted };
  if (lane !== null) data.lane = lane;
  if (reason) data.reason = reason;
  emit(events, 'choice_result', data, seat);
}

function roomSnapshot(room, seat) {
  const players = room.players.map((player, index) => ({
    nickname: player.nickname,
    score: player.score,
    connected: player.connected,
    ready: !!player.ready,
    ai: player.ai,
    disconnectAt: player.disconnectAt,
    lane: room.phase === 'call' && index !== seat ? null : player.lane,
    locked: player.locked,
    huddle: player.huddle,
    turned: player.turned,
    turnKind: player.turnKind,
    fakeTurnEndsAt: player.fakeTurnEndsAt,
    fakeTurns: player.fakeTurns,
    energy: index === seat ? player.energy : null,
    energyUpdatedAt: index === seat ? player.energyUpdatedAt : null,
    powerActive: index === seat ? player.powerActive : null,
    powerUses: index === seat ? { ...player.powerUses } : null,
    techFouls: player.techFouls,
    peeking: index === seat ? player.peeking : null,
    peekGraceUntil: index === seat ? player.peekGraceUntil : null,
  }));
  return {
    code: room.code,
    createdAt: room.createdAt,
    at: room.lastNow,
    gameDuration: room.gameDuration,
    phase: room.phase,
    deadline: room.deadline,
    reportDeadline: room.reportDeadline,
    startedAt: room.startedAt,
    gameEndAt: room.gameEndAt,
    gameEndPending: room.gameEndPending,
    endedAt: room.endedAt,
    endReason: room.endReason,
    roundIndex: room.roundIndex,
    roles: { ...room.roles },
    scores: room.players.map((player) => player.score),
    techFouls: room.players.map((player) => player.techFouls),
    players,
    round: room.round ? {
      picks: room.phase === 'call' ? room.players.map((player, index) => (index === seat ? player.lane : null)) : [...room.round.picks],
      powers: { ...room.round.powers },
      locked: room.players.map((player) => player.locked),
      reportsReceived: room.round.reports.map(Boolean),
      guarded: room.round.guarded,
      openLane: room.round.openLane,
      openWindow: room.round.openWindow ? { ...room.round.openWindow } : null,
      playSeed: room.round.playSeed,
      offenseActions: room.round.offenseActions.map((action) => ({ ...action })),
      result: room.round.result ? { ...room.round.result, points: [...room.round.result.points], scores: [...room.round.result.scores] } : null,
      animationDone: room.round.animationDone ? [...room.round.animationDone] : null,
    } : null,
  };
}

function randomLane(random) {
  return 1 + Math.min(2, Math.floor(random() * 3));
}

function turnedBack(room, seat, at, events) {
  const player = room.players[seat];
  if (!player?.turned) return;
  player.turned = false;
  player.huddle = false;
  player.turnKind = null;
  player.fakeTurnEndsAt = null;
  player.energyUpdatedAt = at;
  if (!events.some((event) => event.type === 'energy' && event.to === seat && event.data.value === player.energy)) {
    emit(events, 'energy', { value: player.energy, full: player.energy >= ROOM_RULES.energyMax }, seat);
  }
  const peekerSeat = 1 - seat;
  const peeker = room.players[peekerSeat];
  if (peeker?.peeking) {
    peeker.peekGraceUntil = at + ROOM_RULES.peekGraceMs;
    emit(events, 'peek_grace', { target: seat, endsAt: peeker.peekGraceUntil }, peekerSeat);
  }
  emit(events, 'turn', { seat, turned: false, kind: null }, 'both');
}

function accrueEnergy(room, at, events) {
  for (let seat = 0; seat < room.players.length; seat++) {
    const player = room.players[seat];
    if (!player) continue;
    if (player.huddle) {
      const before = player.energy;
      const elapsed = Math.max(0, at - player.energyUpdatedAt) / 1000;
      player.energy = Math.min(ROOM_RULES.energyMax, before + elapsed * ROOM_RULES.energyPerSecond);
      player.energyUpdatedAt = at;
      if (before < ROOM_RULES.energyMax && player.energy >= ROOM_RULES.energyMax) {
        emit(events, 'energy', { value: ROOM_RULES.energyMax, full: true }, seat);
      }
    } else player.energyUpdatedAt = at;
  }
}

function revealPeek(room, peekerSeat, events) {
  const peeker = room.players[peekerSeat];
  const targetSeat = 1 - peekerSeat;
  const target = room.players[targetSeat];
  const valid = !!target?.turned;
  emit(events, 'peek_result', {
    valid,
    target: targetSeat,
    lane: valid ? target.lane : null,
    at: room.lastNow,
  }, peekerSeat);
}

function startCall(room, at, events) {
  if (room.phase === 'ended') return;
  room.phase = 'call';
  room.roundIndex++;
  room.roles = { offense: (room.roundIndex - 1) % 2, defense: room.roundIndex % 2 };
  room.deadline = at + (room.roundIndex === 1 ? ROOM_RULES.firstCallMs : ROOM_RULES.callMs);
  room.reportDeadline = null;
  room.round = {
    picks: [null, null], reports: [null, null], powers: { offense: false, defense: false },
    guarded: null, openLane: null, openWindow: null, playSeed: null, passAction: null, shotAction: null, offenseActions: [],
    result: null, animationDone: null,
  };
  for (const player of room.players) {
    if (!player) continue;
    if (player.turned) turnedBack(room, room.players.indexOf(player), at, events);
    player.lane = null;
    player.locked = false;
    player.powerActive = false;
  }
  emit(events, 'round_call', {
    round: room.roundIndex,
    roles: room.roles,
    deadline: room.deadline,
    callMs: room.roundIndex === 1 ? ROOM_RULES.firstCallMs : ROOM_RULES.callMs,
  });
}

function startGame(room, at, events) {
  room.phase = 'call';
  room.startedAt = at;
  room.gameEndAt = at + room.gameDuration;
  emit(events, 'game_start', { startedAt: at, endsAt: room.gameEndAt, durationMs: room.gameDuration });
  startCall(room, at, events);
}

function playerPowerIsAvailable(player, role) {
  return player.powerActive && player.energy >= ROOM_RULES.energyMax && player.powerUses[role] < ROOM_RULES.powerLimit;
}

function startPlay(room, at, events, random = Math.random) {
  if (room.phase !== 'call') return;
  for (let seat = 0; seat < 2; seat++) {
    const player = room.players[seat];
    if (player.turned) turnedBack(room, seat, at, events);
  }
  room.phase = 'play';
  room.deadline = at + ROOM_RULES.playMs;
  room.reportDeadline = room.deadline + ROOM_RULES.reportGraceMs;
  room.round.picks = room.players.map((player) => player.lane);
  const offense = room.roles.offense;
  const defense = room.roles.defense;
  const offPower = playerPowerIsAvailable(room.players[offense], 'offense');
  const defPower = playerPowerIsAvailable(room.players[defense], 'defense');
  const offenseLane = room.players[offense].lane - 1;
  const defenseLane = room.players[defense].lane - 1;
  room.round.guarded = offenseLane === defenseLane;
  room.round.openLane = room.round.guarded ? null : offenseLane + 1;
  room.round.openWindow = room.round.guarded ? null : openWindow(offenseLane, offenseLane, random);
  room.round.playSeed = Math.floor(random() * 0x1_0000_0000);
  room.round.powers = { offense: offPower, defense: defPower };
  for (const [seat, role, enabled] of [[offense, 'offense', offPower], [defense, 'defense', defPower]]) {
    const player = room.players[seat];
    if (enabled) {
      player.energy = Math.max(0, player.energy - ROOM_RULES.energyMax);
      player.powerUses[role]++;
      emit(events, 'energy', { value: player.energy, full: false }, seat);
    }
    player.powerActive = false;
  }
  emit(events, 'round_play', {
    round: room.roundIndex,
    roles: room.roles,
    picks: [...room.round.picks],
    powers: { ...room.round.powers },
    guarded: room.round.guarded,
    openLane: room.round.openLane,
    openWindow: room.round.openWindow ? { ...room.round.openWindow } : null,
    playSeed: room.round.playSeed,
    deadline: room.deadline,
    reportDeadline: room.reportDeadline,
  });
}

function finishMatch(room, at, reason, events, extra = {}) {
  if (room.phase === 'ended') return;
  room.phase = 'ended';
  room.deadline = null;
  room.endedAt = at;
  room.endReason = reason;
  let winner = null;
  if (room.players[0].score !== room.players[1].score) winner = room.players[0].score > room.players[1].score ? 0 : 1;
  emit(events, 'game_end', {
    reason,
    winner,
    scores: room.players.map((player) => player.score),
    techFouls: room.players.map((player) => player.techFouls),
    rounds: room.roundIndex,
    endedAt: at,
    ...extra,
  });
}

function finishRoundAnimation(room, at, events) {
  if (room.phase !== 'result') return;
  room.deadline = null;
  if (room.gameEndPending || room.gameEndAt !== null && at >= room.gameEndAt) {
    finishMatch(room, room.gameEndAt ?? at, 'clock', events);
  } else startCall(room, at, events);
}

function resolvePlay(room, at, events) {
  const offenseSeat = room.roles.offense;
  const defenseSeat = room.roles.defense;
  const attackReport = room.round.reports[offenseSeat] ?? { passLane: null, passTime: null, shotTiming: 'normal' };
  const defendReport = room.round.reports[defenseSeat] ?? { defenseTiming: 'normal' };
  const guarded = room.round.guarded;
  const correct = guarded;
  const rule = defensePlayResult(correct, room.round.powers.defense, defendReport.defenseTiming);
  const points = [0, 0];
  let outcome;
  let shot = attackReport.shotTiming;
  const passOpen = !guarded && !!room.round.passAction && passIsOpen(
    room.round.passAction.lane - 1,
    room.round.openLane - 1,
    room.round.passAction.passTime,
    room.round.openWindow,
    PASS_TIME_TOLERANCE,
  );

  if (guarded) {
    points[defenseSeat] += rule.us;
    points[offenseSeat] += rule.them;
    outcome = rule.outcome;
  } else if (room.round.powers.defense) {
    points[offenseSeat] += rule.them;
    outcome = rule.outcome;
  } else if (!room.round.passAction) {
    outcome = 'closed-pass';
  } else if (passOpen) {
    points[offenseSeat] += shotPoints(room.round.powers.offense, shot);
    outcome = shot === 'bad' ? 'miss' : 'score';
  } else outcome = 'closed-pass';

  room.players.forEach((player, seat) => { player.score += points[seat]; });
  const result = {
    round: room.roundIndex,
    roles: room.roles,
    picks: room.players.map((player) => player.lane),
    correct,
    guarded,
    openLane: room.round.openLane,
    openWindow: room.round.openWindow ? { ...room.round.openWindow } : null,
    passLane: room.round.passAction?.lane ?? null,
    passTime: room.round.passAction?.passTime ?? null,
    passOpen,
    shotTiming: shot,
    defenseTiming: defendReport.defenseTiming,
    powers: { ...room.round.powers },
    outcome,
    points,
    scores: room.players.map((player) => player.score),
    at,
  };
  room.phase = 'result';
  room.deadline = at + ROOM_RULES.resultAnimationMs;
  room.reportDeadline = null;
  room.round.result = result;
  room.round.animationDone = room.players.map((player) => !!player.ai || !player.connected);
  emit(events, 'round_result', result);
  if (room.round.animationDone.every(Boolean)) finishRoundAnimation(room, at, events);
}

function lockPlayer(room, seat, at, events, random = Math.random, timedOut = false) {
  const player = room.players[seat];
  if (!player || player.locked) return;
  if (player.turned) turnedBack(room, seat, at, events);
  if (!laneValue(player.lane)) player.lane = randomLane(random);
  player.locked = true;
  emit(events, 'card_locked', { seat, auto: timedOut }, 'both');
  emit(events, 'card', { lane: player.lane, locked: true }, seat);
  if (room.players.every((entry) => entry?.locked)) startPlay(room, at, events, random);
}

function commitTechnicalFoul(room, peekerSeat, at, events, random) {
  const peeker = room.players[peekerSeat];
  const targetSeat = 1 - peekerSeat;
  const target = room.players[targetSeat];
  peeker.peekGraceUntil = null;
  peeker.techFouls++;
  target.score += 2;
  const lane = randomLane(random);
  peeker.lane = lane;
  if (room.phase === 'call') peeker.locked = true;
  if (room.phase === 'play') room.round.picks[peekerSeat] = lane;
  emit(events, 'technical_foul', {
    offender: peekerSeat,
    opponent: targetSeat,
    opponentPoints: 2,
    techFouls: peeker.techFouls,
    ejected: peeker.techFouls >= 2,
    scores: room.players.map((player) => player.score),
  });
  emit(events, 'card', { lane, locked: peeker.locked, random: true }, peekerSeat);
  if (peeker.techFouls >= 2) {
    finishMatch(room, at, 'ejection', events, { ejected: peekerSeat });
    return;
  }
  if (room.phase === 'call' && room.players.every((player) => player.locked)) startPlay(room, at, events, random);
}

function takeOverWithAi(room, seat, at, events, random) {
  const player = room.players[seat];
  if (!player || player.ai || player.connected || player.disconnectAt === null || player.disconnectAt > at) return;
  player.ai = true;
  player.disconnectAt = null;
  player.peeking = false;
  player.peekGraceUntil = null;
  if (player.turned) turnedBack(room, seat, at, events);
  emit(events, 'ai_takeover', { seat, at });
  if (room.phase === 'call' && !player.locked) {
    player.lane = randomLane(random);
    lockPlayer(room, seat, at, events, random, true);
  } else if (room.phase === 'play' && !room.round.reports[seat]) {
    room.round.reports[seat] = seat === room.roles.offense
      ? { passLane: null, passTime: null, shotTiming: 'normal', ai: true }
      : { defenseTiming: 'normal', ai: true };
    emit(events, 'timing_reported', { seat, ai: true }, 'both');
    if (room.round.reports.every(Boolean)) resolvePlay(room, at, events);
  } else if (room.phase === 'result') {
    room.round.animationDone[seat] = true;
    if (room.round.animationDone.every(Boolean)) finishRoundAnimation(room, at, events);
  }
}

export function createRoom({ code = 'TEST', players = [], now = 0, gameDuration = ROOM_RULES.gameMs } = {}) {
  const room = {
    code,
    phase: 'waiting',
    createdAt: now,
    lastNow: now,
    gameDuration,
    deadline: null,
    reportDeadline: null,
    startedAt: null,
    gameEndAt: null,
    gameEndPending: false,
    endedAt: null,
    endReason: null,
    roundIndex: 0,
    roles: { offense: 0, defense: 1 },
    round: null,
    players: [makePlayer(), makePlayer()],
  };
  for (let seat = 0; seat < Math.min(2, players.length); seat++) {
    const entry = players[seat];
    if (entry && validNickname(entry.nickname)) {
      room.players[seat] = { ...makePlayer(entry.nickname.toUpperCase(), entry.connected !== false), ...entry };
    }
  }
  if (room.players.every((player) => !!player.nickname)) startLoading(room, now, []);
  return room;
}

export function nextRoomDeadline(room) {
  if (room.phase === 'ended') return null;
  const deadlines = [];
  const phaseDeadline = room.phase === 'play' && room.reportDeadline !== null ? room.reportDeadline : room.deadline;
  if (phaseDeadline !== null) deadlines.push(phaseDeadline);
  if (room.gameEndAt !== null && !room.gameEndPending) deadlines.push(room.gameEndAt);
  for (const player of room.players) {
    if (!player) continue;
    if (player.disconnectAt !== null) deadlines.push(player.disconnectAt);
    if (player.fakeTurnEndsAt !== null) deadlines.push(player.fakeTurnEndsAt);
    if (player.peekGraceUntil !== null) deadlines.push(player.peekGraceUntil);
    if (player.huddle && player.energy < ROOM_RULES.energyMax) {
      deadlines.push(player.energyUpdatedAt + ((ROOM_RULES.energyMax - player.energy) / ROOM_RULES.energyPerSecond) * 1000);
    }
  }
  return deadlines.length ? Math.min(...deadlines) : null;
}

export function advanceRoom(room, now, { random = Math.random } = {}) {
  const events = [];
  if (!Number.isFinite(now) || now < room.lastNow) {
    emit(events, 'error', { code: 'invalid_time' }, 'both');
    return events;
  }

  let iterations = 0;
  while (iterations++ < 10_000) {
    const due = nextRoomDeadline(room);
    if (due === null || due > now) break;
    const at = Math.max(room.lastNow, due);
    accrueEnergy(room, at, events);
    room.lastNow = at;
    if (room.gameEndAt !== null && room.gameEndAt <= at && !room.gameEndPending) {
      if (room.phase === 'result') room.gameEndPending = true;
      else {
        finishMatch(room, room.gameEndAt, 'clock', events);
        break;
      }
    }

    for (let seat = 0; seat < 2; seat++) {
      const player = room.players[seat];
      if (player?.fakeTurnEndsAt !== null && player?.fakeTurnEndsAt <= at) turnedBack(room, seat, at, events);
    }
    for (let seat = 0; seat < 2; seat++) {
      const player = room.players[seat];
      if (player?.peekGraceUntil !== null && player?.peekGraceUntil <= at && player.peeking) {
        commitTechnicalFoul(room, seat, at, events, random);
        if (room.phase === 'ended') break;
      } else if (player?.peekGraceUntil !== null && player.peekGraceUntil <= at) player.peekGraceUntil = null;
    }
    if (room.phase === 'ended') break;
    for (let seat = 0; seat < 2; seat++) takeOverWithAi(room, seat, at, events, random);
    if (room.phase === 'ended') break;

    const phaseDeadline = room.phase === 'play' && room.reportDeadline !== null ? room.reportDeadline : room.deadline;
    if (phaseDeadline !== null && phaseDeadline <= at) {
      if (room.phase === 'countdown') startGame(room, room.deadline, events);
      else if (room.phase === 'loading') {
        const unready = room.players.flatMap((player, seat) => player.ready ? [] : [seat]);
        emit(events, 'loading_timeout', { unready, at: phaseDeadline });
        finishMatch(room, phaseDeadline, 'loading_timeout', events, { unready });
      }
      else if (room.phase === 'result') finishRoundAnimation(room, phaseDeadline, events);
      else if (room.phase === 'call') {
        for (let seat = 0; seat < 2; seat++) lockPlayer(room, seat, room.deadline, events, random, true);
      } else if (room.phase === 'play') {
        for (let seat = 0; seat < 2; seat++) {
          if (!room.round.reports[seat]) room.round.reports[seat] = seat === room.roles.offense
            ? { passLane: null, passTime: null, shotTiming: 'normal', timeout: true }
            : { defenseTiming: 'normal', timeout: true };
        }
        resolvePlay(room, phaseDeadline, events);
      }
    }
  }
  accrueEnergy(room, now, events);
  room.lastNow = now;
  return events;
}

export function roomAction(room, seat, action, now, { random = Math.random } = {}) {
  const events = advanceRoom(room, now, { random });
  if (events.some((event) => event.type === 'error' && event.data.code === 'invalid_time')) return events;
  if (!Number.isInteger(seat) || seat < 0 || seat > 1 || !action || typeof action !== 'object' || Array.isArray(action)) {
    emit(events, 'error', { code: 'invalid_action' }, Number.isInteger(seat) ? seat : 'both');
    return events;
  }
  const player = room.players[seat];
  const fail = (code) => emit(events, 'error', { code }, seat);
  if ((action.type === 'report' || action.type === 'offense_action') && Number.isInteger(action.round) && action.round < room.roundIndex) return events;
  if (action.type === 'time_sync') {
    if (!Number.isFinite(action.sentAt)) fail('invalid_time_sync');
    else emit(events, 'time_sync', { sentAt: action.sentAt, serverNow: now }, seat);
    return events;
  }
  if (room.phase === 'ended' && action.type !== 'reconnect') {
    fail('game_ended');
    return events;
  }
  if (player.ai && action.type !== 'join') {
    fail('ai_controlled');
    return events;
  }

  switch (action.type) {
    case 'join': {
      if (!validNickname(action.nickname)) return fail('invalid_nickname'), events;
      if (player.nickname) {
        if (player.ai) return fail('ai_controlled'), events;
        const reconnecting = !player.connected;
        player.connected = true;
        player.disconnectAt = null;
        emit(events, 'reconnected', { seat }, 'both');
        if (reconnecting) emit(events, 'snapshot', roomSnapshot(room, seat), seat);
        return events;
      }
      if (room.phase !== 'waiting') return fail('room_started'), events;
      player.nickname = action.nickname.toUpperCase();
      player.connected = true;
      player.energyUpdatedAt = now;
      emit(events, 'player_joined', { seat, nickname: player.nickname }, 'both');
      if (room.players.every((entry) => !!entry.nickname)) {
        startLoading(room, now, events);
      } else emit(events, 'waiting', { occupied: room.players.map((entry) => !!entry.nickname) });
      return events;
    }
    case 'ready': {
      if (!player.nickname || !player.connected) return fail('not_connected'), events;
      if (room.phase !== 'waiting' && room.phase !== 'loading') return fail('not_loading'), events;
      player.ready = true;
      emit(events, 'ready_status', {
        ready: room.players.map((entry) => !!entry.ready),
        deadline: room.deadline,
        phase: room.phase,
      });
      if (room.phase === 'loading') startCountdown(room, now, events);
      return events;
    }
    case 'disconnect':
      if (!player.nickname || player.ai) return fail('not_connected'), events;
      player.connected = false;
      player.disconnectAt = now + ROOM_RULES.disconnectMs;
      player.peeking = false;
      player.peekGraceUntil = null;
      if (player.turned) turnedBack(room, seat, now, events);
      emit(events, 'disconnected', { seat, aiAt: player.disconnectAt });
      if (room.phase === 'result') {
        room.round.animationDone[seat] = true;
        if (room.round.animationDone.every(Boolean)) finishRoundAnimation(room, now, events);
      }
      return events;
    case 'pick':
    case 'lock': {
      const kind = action.type;
      if (!Number.isInteger(action.round)) {
        emitChoiceResult(events, seat, kind, null, false, 'missing_round');
        return events;
      }
      if (action.round !== room.roundIndex) {
        emitChoiceResult(events, seat, kind, action.round, false, action.round < room.roundIndex ? 'stale_round' : 'future_round');
        return events;
      }
      if (room.phase !== 'call') {
        emitChoiceResult(events, seat, kind, action.round, false, 'window_closed');
        return events;
      }
      if (kind === 'pick') {
        if (!laneValue(action.lane)) {
          emitChoiceResult(events, seat, kind, action.round, false, 'invalid_lane');
          return events;
        }
        if (player.huddle || player.turned) {
          emitChoiceResult(events, seat, kind, action.round, false, 'huddle_locked');
          return events;
        }
        if (player.locked) {
          emitChoiceResult(events, seat, kind, action.round, false, 'card_locked');
          return events;
        }
        player.lane = action.lane;
        emit(events, 'card', { lane: player.lane, locked: false }, seat);
        emitChoiceResult(events, seat, kind, action.round, true, null, player.lane);
        const peeker = room.players[1 - seat];
        if (peeker.peeking && player.turned) revealPeek(room, 1 - seat, events);
        return events;
      }
      if (player.huddle || player.turned) {
        emitChoiceResult(events, seat, kind, action.round, false, 'huddle_locked');
        return events;
      }
      if (player.locked) {
        emitChoiceResult(events, seat, kind, action.round, false, 'card_locked');
        return events;
      }
      emitChoiceResult(events, seat, kind, action.round, true, null, player.lane);
      lockPlayer(room, seat, now, events, random);
      return events;
    }
    case 'huddle_start':
      if (room.phase !== 'call') return fail('not_call_phase'), events;
      if (player.locked || player.turned) return fail('cannot_huddle'), events;
      player.huddle = true;
      player.turned = true;
      player.turnKind = 'huddle';
      player.energyUpdatedAt = now;
      const targetPeeker = room.players[1 - seat];
      if (targetPeeker.peekGraceUntil !== null) targetPeeker.peekGraceUntil = null;
      emit(events, 'turn', { seat, turned: true, kind: 'huddle' });
      emit(events, 'energy', { value: player.energy, full: player.energy >= ROOM_RULES.energyMax, ratePerSecond: ROOM_RULES.energyPerSecond }, seat);
      if (targetPeeker.peeking) revealPeek(room, 1 - seat, events);
      return events;
    case 'huddle_end':
      if (!player.huddle || player.turnKind !== 'huddle') return fail('not_huddling'), events;
      accrueEnergy(room, now, events);
      turnedBack(room, seat, now, events);
      return events;
    case 'fake_turn':
      if (room.phase !== 'call') return fail('not_call_phase'), events;
      if (player.locked || player.turned || player.fakeTurns <= 0) return fail('fake_turn_unavailable'), events;
      player.fakeTurns--;
      player.turned = true;
      player.turnKind = 'fake';
      player.fakeTurnEndsAt = now + ROOM_RULES.fakeTurnMs;
      player.energyUpdatedAt = now;
      const fakeTarget = room.players[1 - seat];
      if (fakeTarget.peekGraceUntil !== null) fakeTarget.peekGraceUntil = null;
      emit(events, 'turn', { seat, turned: true, kind: 'fake', endsAt: player.fakeTurnEndsAt, remaining: player.fakeTurns });
      if (fakeTarget.peeking) revealPeek(room, 1 - seat, events);
      return events;
    case 'peek_start': {
      if (room.phase !== 'call') return fail('not_call_phase'), events;
      player.peeking = true;
      const target = room.players[1 - seat];
      if (target.turned) revealPeek(room, seat, events);
      else emit(events, 'peek_result', { valid: false, target: 1 - seat, lane: null, at: now }, seat);
      return events;
    }
    case 'peek_end':
      player.peeking = false;
      player.peekGraceUntil = null;
      emit(events, 'peek_ended', { seat }, seat);
      return events;
    case 'power':
    case 'power_toggle': {
      if (room.phase !== 'call') return fail('not_call_phase'), events;
      if (player.huddle || player.turned || player.locked) return fail('power_unavailable'), events;
      if (player.powerActive) {
        player.powerActive = false;
        emit(events, 'power', { active: false }, seat);
        return events;
      }
      const role = room.roles.offense === seat ? 'offense' : 'defense';
      if (player.energy < ROOM_RULES.energyMax) return fail('energy_not_full'), events;
      if (player.powerUses[role] >= ROOM_RULES.powerLimit) return fail('power_limit'), events;
      player.powerActive = true;
      emit(events, 'power', { active: true, card: role === 'offense' ? '3-POINTER' : 'DOUBLE TEAM', role }, seat);
      return events;
    }
    case 'report': {
      if (!Number.isInteger(action.round) || action.round < 1 || action.round !== room.roundIndex) return fail('invalid_report_round'), events;
      if (room.phase !== 'play') return fail('not_play_phase'), events;
      if (room.round.reports[seat]) return fail('report_already_received'), events;
      if (seat === room.roles.offense) {
        const pass = room.round.passAction;
        const hasPassData = action.passLane != null || action.passTime != null;
        if (hasPassData
          ? (!pass || !laneValue(action.passLane) || !Number.isFinite(action.passTime)
            || action.passLane !== pass.lane || action.passTime !== pass.passTime)
          : !!pass) return fail('invalid_pass_report'), events;
        if (action.shotTimedOut !== undefined && typeof action.shotTimedOut !== 'boolean') return fail('invalid_shot_progress'), events;
        if (action.shotTiming !== undefined && !SHOT_PROGRESS.has(action.shotTiming)) return fail('invalid_shot_progress'), events;
        const progress = action.shotProgress === undefined ? 0.5 : action.shotProgress;
        if (typeof progress !== 'number' || !Number.isFinite(progress) || progress < 0 || progress > 1) return fail('invalid_shot_progress'), events;
        const timedOut = action.shotTimedOut === true;
        const timing = SHOT_PROGRESS.has(action.shotTiming)
          ? action.shotTiming
          : shotResult(progress, timedOut);
        room.round.reports[seat] = { passLane: pass?.lane ?? null, passTime: pass?.passTime ?? null, shotTiming: timing };
      } else {
        const submitted = action.defenseTiming ?? action.timing;
        const timing = submitted === 'STUFF' ? 'perfect' : submitted === 'FOUL' ? 'bad' : submitted;
        if (!DEFENSE_TIMING.has(timing)) return fail('invalid_defense_timing'), events;
        room.round.reports[seat] = { defenseTiming: timing };
      }
      emit(events, 'timing_reported', { seat }, 'both');
      if (room.round.reports.every(Boolean)) resolvePlay(room, now, events);
      return events;
    }
    case 'offense_action': {
      if (!Number.isInteger(action.round) || action.round !== room.roundIndex) return fail('invalid_offense_action_round'), events;
      if (room.phase !== 'play') return fail('not_play_phase'), events;
      if (seat !== room.roles.offense) return fail('wrong_role'), events;
      if (room.round.reports[seat]) return fail('report_already_received'), events;
      if (action.kind === 'pass') {
        const allowed = new Set(['type', 'round', 'kind', 'lane', 'passTime']);
        if (Object.keys(action).some((key) => !allowed.has(key))) return fail('invalid_pass_action'), events;
        if (room.round.passAction || !laneValue(action.lane) || !Number.isFinite(action.passTime)
          || action.passTime < 0 || action.passTime > ROOM_RULES.playMs / 1_000) return fail('invalid_pass_action'), events;
        room.round.passAction = { lane: action.lane, passTime: action.passTime };
        const forwarded = { round: room.roundIndex, kind: 'pass', lane: action.lane, passTime: action.passTime };
        room.round.offenseActions.push(forwarded);
        emit(events, 'offense_action', forwarded, room.roles.defense);
      } else if (action.kind === 'shot') {
        const allowed = new Set(['type', 'round', 'kind', 'timing']);
        if (Object.keys(action).some((key) => !allowed.has(key))) return fail('invalid_shot_action'), events;
        if (!room.round.passAction || room.round.shotAction || !SHOT_PROGRESS.has(action.timing)) return fail('invalid_shot_action'), events;
        room.round.shotAction = { timing: action.timing };
        const forwarded = { round: room.roundIndex, kind: 'shot', timing: action.timing };
        room.round.offenseActions.push(forwarded);
        emit(events, 'offense_action', forwarded, room.roles.defense);
      } else return fail('invalid_offense_action'), events;
      return events;
    }
    case 'round_animation_done': {
      if (!Number.isInteger(action.round) || action.round < 1) return fail('invalid_result_round'), events;
      if (action.round < room.roundIndex) return events;
      if (action.round !== room.roundIndex) return fail('invalid_result_round'), events;
      if (room.phase !== 'result') return events;
      if (!player.connected || player.ai) return fail('not_connected'), events;
      if (room.round.animationDone[seat]) return events;
      room.round.animationDone[seat] = true;
      if (room.round.animationDone.every(Boolean)) finishRoundAnimation(room, now, events);
      return events;
    }
    default:
      fail('unknown_action');
      return events;
  }
}

export const tickRoom = advanceRoom;
export const handleRoomAction = roomAction;