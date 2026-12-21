import assert from 'node:assert/strict';
import test from 'node:test';
import { openWindow } from '../src/offense.js';
import { advanceRoom, createRoom, nextRoomDeadline, ROOM_RULES, roomAction } from '../server/room.js';

const random = () => 0.4;

function readyRoom(options = {}) {
  const room = createRoom({ code: 'ABCD', now: 0, ...options });
  roomAction(room, 0, { type: 'join', nickname: 'ONE' }, 0, { random });
  roomAction(room, 1, { type: 'join', nickname: 'TWO' }, 1, { random });
  roomAction(room, 0, { type: 'ready' }, 1, { random });
  roomAction(room, 1, { type: 'ready' }, 2, { random });
  advanceRoom(room, 3_002, { random });
  assert.equal(room.phase, 'call');
  return room;
}

function enterPlay(room, picks = [1, 2]) {
  const at = room.lastNow;
  for (let seat = 0; seat < 2; seat++) {
    roomAction(room, seat, { type: 'pick', round: room.roundIndex, lane: picks[seat] }, at, { random });
    roomAction(room, seat, { type: 'lock', round: room.roundIndex }, at, { random });
  }
  assert.equal(room.phase, 'play');
  return { round: room.roundIndex, deadline: room.deadline, at };
}

test('server starts the loading timeout when both players join and countdown only after both are ready', () => {
  const room = createRoom({ code: 'ABCD', now: 0 });
  roomAction(room, 0, { type: 'join', nickname: 'ONE' }, 0, { random });
  roomAction(room, 0, { type: 'ready' }, 1, { random });
  assert.equal(room.phase, 'waiting');

  const joined = roomAction(room, 1, { type: 'join', nickname: 'TWO' }, 100, { random });
  assert.equal(room.phase, 'loading');
  assert.equal(room.deadline, 100 + ROOM_RULES.readyTimeoutMs);
  assert.deepEqual(room.players.map((player) => player.ready), [true, false]);
  assert.equal(joined.some((event) => event.type === 'countdown'), false);

  const ready = roomAction(room, 1, { type: 'ready' }, 450, { random });
  assert.equal(room.phase, 'countdown');
  assert.equal(room.deadline, 450 + ROOM_RULES.countdownMs);
  assert.deepEqual(ready.find((event) => event.type === 'countdown').data, {
    startsAt: 450,
    endsAt: 450 + ROOM_RULES.countdownMs,
    players: ['ONE', 'TWO'],
  });
});

test('a client that does not finish loading gets a timeout result instead of a stuck room', () => {
  const room = createRoom({ code: 'ABCD', now: 0 });
  roomAction(room, 0, { type: 'join', nickname: 'ONE' }, 0, { random });
  roomAction(room, 1, { type: 'join', nickname: 'TWO' }, 1, { random });
  const events = advanceRoom(room, 1 + ROOM_RULES.readyTimeoutMs, { random });

  assert.equal(room.phase, 'ended');
  assert.equal(room.endReason, 'loading_timeout');
  assert.deepEqual(events.find((event) => event.type === 'loading_timeout').data.unready, [0, 1]);
  assert.equal(events.find((event) => event.type === 'game_end').data.reason, 'loading_timeout');
});

test('pick and lock choices report a closed window and reject a stale round', () => {
  const room = readyRoom();
  const { round, at } = enterPlay(room);
  const latePick = roomAction(room, 0, { type: 'pick', round, lane: 1 }, at, { random });
  const lateLock = roomAction(room, 1, { type: 'lock', round }, at, { random });
  assert.equal(latePick.find((event) => event.type === 'choice_result').data.reason, 'window_closed');
  assert.equal(lateLock.find((event) => event.type === 'choice_result').data.reason, 'window_closed');

  roomAction(room, room.roles.offense, { type: 'report', round, shotProgress: 0.5 }, at, { random });
  roomAction(room, room.roles.defense, { type: 'report', round, defenseTiming: 'normal' }, at, { random });
  roomAction(room, 0, { type: 'round_animation_done', round }, at, { random });
  roomAction(room, 1, { type: 'round_animation_done', round }, at, { random });
  const stale = roomAction(room, 0, { type: 'pick', round, lane: 2 }, at, { random });
  assert.equal(stale.find((event) => event.type === 'choice_result').data.reason, 'stale_round');
});

function playRound(room, picks = [1, 2], reports = {}) {
  const { round, at } = enterPlay(room, picks);
  const offense = room.roles.offense;
  const defense = room.roles.defense;
  const passLane = reports.offense?.passLane ?? room.round.openLane ?? room.players[offense].lane;
  const window = room.round.openWindow ?? { start: 1, end: 1.55 };
  const passTime = reports.offense?.passTime ?? (window.start + window.end) / 2;
  roomAction(room, offense, { type: 'offense_action', round, kind: 'pass', lane: passLane, passTime }, at, { random });
  roomAction(room, offense, { type: 'report', round, passLane, passTime, shotProgress: 0.5, ...reports.offense }, at, { random });
  const events = roomAction(room, defense, { type: 'report', round, defenseTiming: 'normal', ...reports.defense }, at, { random });
  if (events.some((event) => event.type === 'round_result')) {
    for (let seat = 0; seat < 2; seat++) events.push(...roomAction(room, seat, { type: 'round_animation_done', round }, at, { random }));
  }
  return events;
}

test('round_play opens the offense route only when the defense guesses wrong, and validates pass reports', () => {
  const room = readyRoom();
  const { round, at } = enterPlay(room, [1, 2]);
  const offense = room.roles.offense, defense = room.roles.defense;
  const expectedWindow = openWindow(0, 0, random);
  assert.equal(room.round.guarded, false);
  assert.equal(room.round.openLane, 1);
  assert.deepEqual(room.round.openWindow, expectedWindow);

  const passTime = expectedWindow.start;
  const actionEvents = roomAction(room, offense, { type: 'offense_action', round, kind: 'pass', lane: 1, passTime }, at, { random });
  assert.deepEqual(actionEvents.filter((event) => event.type === 'offense_action'), [
    { to: defense, type: 'offense_action', data: { round, kind: 'pass', lane: 1, passTime } },
  ]);
  assert.equal(actionEvents.some((event) => event.to === offense && event.type === 'offense_action'), false);
  const shotEvents = roomAction(room, offense, { type: 'offense_action', round, kind: 'shot', timing: 'perfect' }, at, { random });
  assert.deepEqual(shotEvents.filter((event) => event.type === 'offense_action'), [
    { to: defense, type: 'offense_action', data: { round, kind: 'shot', timing: 'perfect' } },
  ]);

  roomAction(room, offense, { type: 'report', round, passLane: 1, passTime, shotProgress: 0.5 }, at, { random });
  const results = roomAction(room, defense, { type: 'report', round, defenseTiming: 'normal' }, at, { random });
  const result = results.find((event) => event.type === 'round_result').data;
  assert.equal(result.guarded, false);
  assert.equal(result.passLane, 1);
  assert.equal(result.passOpen, true);
  assert.equal(result.openLane, 1);
  assert.deepEqual(result.picks, [1, 2]);
  assert.equal(result.outcome, 'score');
  assert.ok(result.points.some((points) => points > 0));
  assert.deepEqual(result.scores, room.players.map((player) => player.score));
});

test('a correct defense has no open lane and a normal block report is a scoreless contest', () => {
  const room = readyRoom();
  const offenseSeat = room.roles.offense;
  const defenseSeat = room.roles.defense;
  const events = playRound(room, [2, 2], { defense: { defenseTiming: 'normal' } });
  const result = events.find((event) => event.type === 'round_result').data;

  assert.equal(result.correct, true);
  assert.equal(result.guarded, true);
  assert.equal(result.openLane, null);
  assert.equal(result.openWindow, null);
  assert.equal(result.passOpen, false);
  assert.equal(result.outcome, 'contest');
  assert.equal(result.points[offenseSeat], 0);
  assert.equal(result.points[defenseSeat], 0);
});

test('the guarded mode announced in round_play stays authoritative through resolution', () => {
  const room = readyRoom();
  const { round, at } = enterPlay(room, [2, 2]);
  const offense = room.roles.offense, defense = room.roles.defense;
  room.players[defense].lane = 1;
  room.round.picks[defense] = 1;
  roomAction(room, offense, { type: 'report', round, passLane: null, passTime: null, shotProgress: 0.5 }, at, { random });
  const events = roomAction(room, defense, { type: 'report', round, defenseTiming: 'normal' }, at, { random });
  const result = events.find((event) => event.type === 'round_result').data;

  assert.equal(result.guarded, true);
  assert.equal(result.correct, true);
  assert.deepEqual(result.picks, [2, 1]);
  assert.equal(result.openLane, null);
  assert.equal(result.outcome, 'contest');
});

test('a wrong defense and an on-time pass down the attack lane scores from shot timing', () => {
  const room = readyRoom();
  const offenseSeat = room.roles.offense, defenseSeat = room.roles.defense;
  const events = playRound(room, [1, 3], { offense: { shotProgress: 0.5 } });
  const result = events.find((event) => event.type === 'round_result').data;

  assert.equal(result.guarded, false);
  assert.equal(result.openLane, 1);
  assert.equal(result.passLane, 1);
  assert.equal(result.passOpen, true);
  assert.equal(result.outcome, 'score');
  assert.equal(result.points[offenseSeat], 3);
  assert.equal(result.points[defenseSeat], 0);
});

test('open-lane scoring follows normal, bad, and 3-POINTER shot values', () => {
  for (const [progress, expected] of [[0.3, 2], [0.1, 0]]) {
    const room = readyRoom();
    const offense = room.roles.offense;
    const events = playRound(room, [1, 3], { offense: { shotProgress: progress } });
    assert.equal(events.find((event) => event.type === 'round_result').data.points[offense], expected);
  }

  const room = readyRoom();
  const offense = room.roles.offense;
  room.players[offense].energy = ROOM_RULES.energyMax;
  roomAction(room, offense, { type: 'power' }, room.lastNow, { random });
  const events = playRound(room, [1, 3], { offense: { shotProgress: 0.5 } });
  assert.equal(events.find((event) => event.type === 'round_result').data.points[offense], 4);
});

test('a missed DOUBLE TEAM grants its fixed three points, while a correct one grants two', () => {
  const missedRoom = readyRoom();
  const missedOffense = missedRoom.roles.offense, missedDefense = missedRoom.roles.defense;
  missedRoom.players[missedDefense].energy = ROOM_RULES.energyMax;
  roomAction(missedRoom, missedDefense, { type: 'power' }, missedRoom.lastNow, { random });
  const missed = playRound(missedRoom, [1, 2], { offense: { passLane: 3 } })
    .find((event) => event.type === 'round_result').data;
  assert.equal(missed.outcome, 'score');
  assert.equal(missed.points[missedOffense], 3);

  const guardedRoom = readyRoom();
  const guardedDefense = guardedRoom.roles.defense;
  guardedRoom.players[guardedDefense].energy = ROOM_RULES.energyMax;
  roomAction(guardedRoom, guardedDefense, { type: 'power' }, guardedRoom.lastNow, { random });
  const guarded = playRound(guardedRoom, [2, 2])
    .find((event) => event.type === 'round_result').data;
  assert.equal(guarded.outcome, 'double-team');
  assert.equal(guarded.points[guardedDefense], 2);
});

test('a perfect guarded block gives the defense one point, while a bad block gives the offense one', () => {
  const perfectRoom = readyRoom();
  const perfectOffense = perfectRoom.roles.offense, perfectDefense = perfectRoom.roles.defense;
  const perfectEvents = playRound(perfectRoom, [2, 2], { defense: { defenseTiming: 'perfect' } });
  const perfect = perfectEvents.find((event) => event.type === 'round_result').data;
  assert.equal(perfect.outcome, 'stuffed');
  assert.equal(perfect.points[perfectDefense], 1);
  assert.equal(perfect.points[perfectOffense], 0);

  const badRoom = readyRoom();
  const badOffense = badRoom.roles.offense, badDefense = badRoom.roles.defense;
  const badEvents = playRound(badRoom, [2, 2], { defense: { defenseTiming: 'bad' } });
  const bad = badEvents.find((event) => event.type === 'round_result').data;
  assert.equal(bad.outcome, 'foul');
  assert.equal(bad.points[badOffense], 1);
  assert.equal(bad.points[badDefense], 0);
});

test('room errors distinguish a malformed pass from an unsupported offense action and time sync stays private', () => {
  const room = readyRoom();
  const { round, at } = enterPlay(room);
  const offense = room.roles.offense, defense = room.roles.defense;

  assert.deepEqual(roomAction(room, defense, { type: 'time_sync', sentAt: 123 }, at), [
    { to: defense, type: 'time_sync', data: { sentAt: 123, serverNow: at } },
  ]);
  const malformedPass = roomAction(room, offense, { type: 'offense_action', round, kind: 'pass' }, at);
  assert.equal(malformedPass.find((event) => event.type === 'error')?.data.code, 'invalid_pass_action');
  const unsupported = roomAction(room, offense, { type: 'offense_action', round, kind: 'recovery' }, at);
  assert.equal(unsupported.find((event) => event.type === 'error')?.data.code, 'invalid_offense_action');
});

test('a pass beyond the 150ms tolerance is closed on the server', () => {
  const room = readyRoom();
  const { round, at } = enterPlay(room, [1, 2]);
  const offense = room.roles.offense, defense = room.roles.defense;
  const passLane = room.round.openLane;
  const passTime = room.round.openWindow.end + 0.151;
  roomAction(room, offense, { type: 'offense_action', round, kind: 'pass', lane: passLane, passTime }, at, { random });
  roomAction(room, offense, { type: 'report', round, passLane, passTime, shotProgress: 0.5 }, at, { random });
  const results = roomAction(room, defense, { type: 'report', round, defenseTiming: 'normal' }, at, { random });
  assert.equal(results.find((event) => event.type === 'round_result').data.outcome, 'closed-pass');
});

test('a report cannot replace the server-recorded pass lane', () => {
  const room = readyRoom();
  const { round, at } = enterPlay(room, [1, 2]);
  const offense = room.roles.offense;
  const passTime = room.round.openWindow.start + 0.2;
  roomAction(room, offense, { type: 'offense_action', round, kind: 'pass', lane: 2, passTime }, at, { random });
  const forged = roomAction(room, offense, { type: 'report', round, passLane: 1, passTime, shotProgress: 0.5 }, at, { random });
  assert.ok(forged.some((event) => event.type === 'error'));
});

test('an offense report without a pass in an unguarded round resolves closed and ignores legacy fields', () => {
  const room = readyRoom();
  const { round, at } = enterPlay(room, [1, 2]);
  const offense = room.roles.offense, defense = room.roles.defense;

  const offenseEvents = roomAction(room, offense, {
    type: 'report', round, passLane: null, passTime: null, passOpen: true, shotProgress: 0.5,
  }, at, { random });
  assert.equal(offenseEvents.some((event) => event.type === 'error'), false);
  const defenseEvents = roomAction(room, defense, { type: 'report', round, defenseTiming: 'normal' }, at, { random });
  const result = defenseEvents.find((event) => event.type === 'round_result').data;
  assert.equal(result.passLane, null);
  assert.equal(result.passOpen, false);
  assert.equal(result.outcome, 'closed-pass');
  assert.deepEqual(result.points, [0, 0]);
});

test('non-report timers during the report grace period do not resolve the round early', () => {
  const room = readyRoom();
  const { deadline } = enterPlay(room);
  const graceDeadline = deadline + ROOM_RULES.reportGraceMs;
  const player = room.players[room.roles.defense];
  player.peekGraceUntil = deadline + 500;
  player.peeking = false;

  advanceRoom(room, deadline + 500, { random });
  assert.equal(room.phase, 'play');
  assert.equal(room.reportDeadline, graceDeadline);
  assert.equal(nextRoomDeadline(room), graceDeadline);

  const results = advanceRoom(room, graceDeadline, { random });
  assert.ok(results.some((event) => event.type === 'round_result'));
  assert.equal(room.phase, 'result');
  roomAction(room, 0, { type: 'round_animation_done', round: room.roundIndex }, room.lastNow, { random });
  roomAction(room, 1, { type: 'round_animation_done', round: room.roundIndex }, room.lastNow, { random });
  assert.equal(room.phase, 'call');
});

test('a complete two-player game advances through alternating call and play phases to the 150-second clock', () => {
  const room = createRoom({ code: 'ABCD', now: 0 });
  roomAction(room, 0, { type: 'join', nickname: 'ONE' }, 0, { random });
  roomAction(room, 1, { type: 'join', nickname: 'TWO' }, 1, { random });
  roomAction(room, 0, { type: 'ready' }, 1, { random });
  roomAction(room, 1, { type: 'ready' }, 2, { random });
  const events = advanceRoom(room, 3_001, { random });
  while (room.phase !== 'ended') {
    const deadline = nextRoomDeadline(room);
    events.push(...advanceRoom(room, deadline, { random }));
    if (room.phase === 'result') {
      events.push(...roomAction(room, 0, { type: 'round_animation_done', round: room.roundIndex }, room.lastNow, { random }));
      events.push(...roomAction(room, 1, { type: 'round_animation_done', round: room.roundIndex }, room.lastNow, { random }));
    }
  }

  assert.equal(room.phase, 'ended');
  assert.equal(room.endReason, 'clock');
  assert.equal(room.gameEndAt - room.startedAt, 150_000);
  assert.ok(room.roundIndex >= 12);
  assert.ok(events.some((event) => event.type === 'game_start'));
  assert.ok(events.some((event) => event.type === 'round_call'));
  assert.ok(events.some((event) => event.type === 'round_play'));
  assert.ok(events.some((event) => event.type === 'game_end'));
  assert.deepEqual(room.players.map((player) => player.score).every(Number.isInteger), true);
});

test('client timing reports use offense and defense scoring modules for open shots', () => {
  const room = readyRoom();
  const offenseSeat = room.roles.offense;
  const defenseSeat = room.roles.defense;
  const events = playRound(room, [1, 2], { offense: { shotProgress: 0.5 } });
  const result = events.find((event) => event.type === 'round_result');

  assert.equal(result.data.correct, false);
  assert.equal(result.data.passOpen, true);
  assert.equal(result.data.outcome, 'score');
  assert.deepEqual(result.data.points, offenseSeat === 0 ? [3, 0] : [0, 3]);
  assert.equal(room.players[defenseSeat].score, 0);
  assert.equal(room.players[offenseSeat].score, 3);
});

test('a server-closed pass does not score, while a client-reported foul awards the offense one point', () => {
  const room = readyRoom();
  const closed = playRound(room, [1, 2], { offense: { passLane: 3 } });
  assert.deepEqual(closed.find((event) => event.type === 'round_result').data.points, [0, 0]);

  const offenseSeat = room.roles.offense;
  const foul = playRound(room, [2, 2], { offense: { passLane: 1 }, defense: { defenseTiming: 'bad' } });
  const result = foul.find((event) => event.type === 'round_result');
  assert.equal(result.data.outcome, 'foul');
  assert.equal(result.data.points[offenseSeat], 1);
});

test('reports received during the 1500ms play grace period count toward the round result', () => {
  const room = readyRoom();
  const { round, deadline } = enterPlay(room);
  const offense = room.roles.offense, defense = room.roles.defense;

  const atDeadline = advanceRoom(room, deadline, { random });
  assert.equal(room.phase, 'play');
  assert.equal(atDeadline.some((event) => event.type === 'round_result'), false);

  const passTime = room.round.openWindow.start + 0.2;
  roomAction(room, offense, { type: 'offense_action', round, kind: 'pass', lane: room.round.openLane, passTime }, deadline + 1_000, { random });
  roomAction(room, offense, { type: 'report', round, passLane: room.round.openLane, passTime, shotProgress: 0.5 }, deadline + 1_000, { random });
  const resultEvents = roomAction(room, defense, { type: 'report', round, defenseTiming: 'normal' }, deadline + 1_000, { random });
  const result = resultEvents.find((event) => event.type === 'round_result');
  assert.ok(result);
  assert.ok(result.data.points[offense] > 0);
});

test('missing play reports use timeout defaults only after the full 1500ms grace period', () => {
  const room = readyRoom();
  const { deadline } = enterPlay(room);

  const beforeGraceEnds = advanceRoom(room, deadline + ROOM_RULES.reportGraceMs - 1, { random });
  assert.equal(room.phase, 'play');
  assert.equal(beforeGraceEnds.some((event) => event.type === 'round_result'), false);

  const atGraceEnd = advanceRoom(room, deadline + ROOM_RULES.reportGraceMs, { random });
  assert.ok(atGraceEnd.some((event) => event.type === 'round_result'));
  assert.equal(room.phase, 'result');
  roomAction(room, 0, { type: 'round_animation_done', round: room.roundIndex }, room.lastNow, { random });
  roomAction(room, 1, { type: 'round_animation_done', round: room.roundIndex }, room.lastNow, { random });
  assert.equal(room.phase, 'call');
});

test('a resolved round waits for both animation acknowledgements, then starts the next call', () => {
  const room = readyRoom();
  const { round, at } = enterPlay(room, [1, 2]);
  const offense = room.roles.offense, defense = room.roles.defense;
  const passTime = (room.round.openWindow.start + room.round.openWindow.end) / 2;
  roomAction(room, offense, { type: 'offense_action', round, kind: 'pass', lane: room.round.openLane, passTime }, at, { random });
  roomAction(room, offense, { type: 'report', round, passLane: room.round.openLane, passTime, shotProgress: 0.5 }, at, { random });
  const resultEvents = roomAction(room, defense, { type: 'report', round, defenseTiming: 'normal' }, at, { random });

  assert.ok(resultEvents.some((event) => event.type === 'round_result'));
  assert.equal(room.phase, 'result');
  assert.equal(room.round.result.round, round);
  assert.deepEqual(room.round.animationDone, [false, false]);
  assert.equal(room.deadline, at + ROOM_RULES.resultAnimationMs);

  const firstAck = roomAction(room, offense, { type: 'round_animation_done', round }, at, { random });
  assert.equal(firstAck.some((event) => event.type === 'round_call'), false);
  assert.equal(room.phase, 'result');
  const finalAck = roomAction(room, defense, { type: 'round_animation_done', round }, at, { random });
  assert.equal(finalAck.some((event) => event.type === 'round_call'), true);
  assert.equal(room.phase, 'call');
  assert.equal(room.roundIndex, round + 1);
});

test('a round advances after the animation acknowledgement deadline if a client never confirms', () => {
  const room = readyRoom();
  const { deadline } = enterPlay(room);
  const resultEvents = advanceRoom(room, deadline + ROOM_RULES.reportGraceMs, { random });
  assert.ok(resultEvents.some((event) => event.type === 'round_result'));
  assert.equal(room.phase, 'result');

  const timeoutEvents = advanceRoom(room, room.deadline, { random });
  assert.ok(timeoutEvents.some((event) => event.type === 'round_call'));
  assert.equal(room.phase, 'call');
  assert.equal(room.roundIndex, 2);
  assert.deepEqual(roomAction(room, 0, { type: 'round_animation_done', round: 1 }, room.lastNow, { random }), []);
});

test('AI takeover follows the guarded and unguarded rules across thirty rounds', () => {
  const room = readyRoom({ gameDuration: 1_000_000 });
  room.players.forEach((player) => {
    player.connected = false;
    player.disconnectAt = room.lastNow;
  });
  let state = 17;
  const aiRandom = () => {
    state = state * 16_807 % 2_147_483_647;
    return (state - 1) / 2_147_483_646;
  };
  advanceRoom(room, room.lastNow + 1, { random: aiRandom });
  assert.ok(room.players.every((player) => player.ai));

  const results = [];
  while (results.length < 30) {
    if (room.phase === 'call') advanceRoom(room, room.deadline, { random: aiRandom });
    assert.equal(room.phase, 'play');
    const events = advanceRoom(room, room.reportDeadline, { random: aiRandom });
    const result = events.find((event) => event.type === 'round_result')?.data;
    assert.ok(result, 'AI reports or timeout defaults must resolve each round');
    results.push(result);
  }

  assert.equal(results.length, 30);
  assert.ok(results.some((result) => result.guarded && result.openLane === null));
  assert.ok(results.some((result) => !result.guarded && result.openLane !== null));
  assert.equal(results.every((result) => result.points[result.roles.offense] > 0), false);
});

test('a disconnected seat is treated as animation-complete while the other client confirms', () => {
  const room = readyRoom();
  const { round, at } = enterPlay(room);
  roomAction(room, room.roles.offense, { type: 'report', round, shotProgress: 0.5 }, at, { random });
  roomAction(room, room.roles.defense, { type: 'report', round, defenseTiming: 'normal' }, at, { random });
  assert.equal(room.phase, 'result');

  const disconnectedSeat = 1;
  const disconnectEvents = roomAction(room, disconnectedSeat, { type: 'disconnect' }, at, { random });
  assert.ok(disconnectEvents.some((event) => event.type === 'disconnected'));
  assert.equal(room.round.animationDone[disconnectedSeat], true);
  assert.equal(room.phase, 'result');
  const remainingSeat = 1 - disconnectedSeat;
  const ackEvents = roomAction(room, remainingSeat, { type: 'round_animation_done', round }, at, { random });
  assert.ok(ackEvents.some((event) => event.type === 'round_call'));
  assert.equal(room.phase, 'call');
});

test('reports from an older round are silently ignored after the next round starts', () => {
  const room = readyRoom();
  const { round, at } = enterPlay(room);
  const offense = room.roles.offense, defense = room.roles.defense;
  const passTime = room.round.openWindow.start + 0.2;
  roomAction(room, offense, { type: 'offense_action', round, kind: 'pass', lane: room.round.openLane, passTime }, at, { random });
  roomAction(room, offense, { type: 'report', round, passLane: room.round.openLane, passTime, shotProgress: 0.5 }, at, { random });
  const events = roomAction(room, defense, { type: 'report', round, defenseTiming: 'normal' }, at, { random });
  assert.ok(events.some((event) => event.type === 'round_result'));
  roomAction(room, 0, { type: 'round_animation_done', round }, at, { random });
  roomAction(room, 1, { type: 'round_animation_done', round }, at, { random });
  assert.equal(room.phase, 'call');

  const stale = roomAction(room, room.roles.offense, { type: 'report', round, passLane: 1, passTime: 1, shotProgress: 0.5 }, room.lastNow, { random });
  assert.equal(stale.some((event) => event.type === 'error'), false);
  assert.deepEqual(room.round.reports, [null, null]);
});

test('HUDDLE blocks card changes, fills ace energy, and a 3-POINTER uses the existing perfect-shot score', () => {
  const room = readyRoom();
  const at = room.lastNow;
  const offenseSeat = room.roles.offense;
  roomAction(room, offenseSeat, { type: 'pick', round: room.roundIndex, lane: 2 }, at, { random });
  roomAction(room, offenseSeat, { type: 'huddle_start' }, at, { random });
  const blocked = roomAction(room, offenseSeat, { type: 'pick', round: room.roundIndex, lane: 3 }, at + 100, { random });
  assert.equal(blocked.find((event) => event.type === 'choice_result').data.reason, 'huddle_locked');

  const chargedAt = at + (ROOM_RULES.energyMax / ROOM_RULES.energyPerSecond) * 1_000;
  const chargeEvents = advanceRoom(room, chargedAt, { random });
  assert.equal(room.players[offenseSeat].energy, ROOM_RULES.energyMax);
  assert.ok(chargeEvents.some((event) => event.type === 'energy' && event.data.full));
  roomAction(room, offenseSeat, { type: 'huddle_end' }, chargedAt, { random });
  roomAction(room, offenseSeat, { type: 'power' }, chargedAt, { random });

  const defenseSeat = room.roles.defense;
  roomAction(room, defenseSeat, { type: 'pick', round: room.roundIndex, lane: 3 }, chargedAt, { random });
  roomAction(room, offenseSeat, { type: 'lock', round: room.roundIndex }, chargedAt, { random });
  const playEvents = roomAction(room, defenseSeat, { type: 'lock', round: room.roundIndex }, chargedAt, { random });
  assert.equal(room.round.powers.offense, true);
  assert.equal(room.players[offenseSeat].energy, 0);
  const passTime = room.round.openWindow.start + 0.2;
  roomAction(room, offenseSeat, { type: 'offense_action', round: room.roundIndex, kind: 'pass', lane: room.round.openLane, passTime }, chargedAt, { random });
  roomAction(room, offenseSeat, { type: 'report', round: room.roundIndex, passLane: room.round.openLane, passTime, shotProgress: 0.5 }, chargedAt, { random });
  const resultEvents = roomAction(room, defenseSeat, { type: 'report', round: room.roundIndex, defenseTiming: 'normal' }, chargedAt, { random });
  assert.ok(playEvents.some((event) => event.type === 'round_play'));
  assert.equal(resultEvents.find((event) => event.type === 'round_result').data.points[offenseSeat], 4);
  assert.equal(room.players[offenseSeat].powerUses.offense, 1);
});

test('a peek reveals only the current route while the opponent is turned, and releasing inside grace avoids a technical', () => {
  const room = readyRoom();
  roomAction(room, 1, { type: 'pick', round: room.roundIndex, lane: 1 }, 3_100, { random });
  roomAction(room, 1, { type: 'huddle_start' }, 3_101, { random });
  const peekEvents = roomAction(room, 0, { type: 'peek_start' }, 3_102, { random });
  const reveal = peekEvents.find((event) => event.type === 'peek_result');
  assert.deepEqual(reveal, { to: 0, type: 'peek_result', data: { valid: true, target: 1, lane: 1, at: 3_102 } });
  assert.equal(peekEvents.some((event) => event.to === 'both' && event.data.lane === 1), false);

  const cannotChange = roomAction(room, 1, { type: 'pick', round: room.roundIndex, lane: 2 }, 3_103, { random });
  assert.equal(cannotChange.find((event) => event.type === 'choice_result').data.reason, 'huddle_locked');
  roomAction(room, 1, { type: 'huddle_end' }, 3_200, { random });
  roomAction(room, 0, { type: 'peek_end' }, 3_449, { random });
  advanceRoom(room, 3_500, { random });
  assert.equal(room.players[0].techFouls, 0);
  assert.equal(room.players[1].score, 0);
});

test('holding a peek beyond the 250ms grace awards two points and two technicals eject the offender', () => {
  const room = readyRoom();
  roomAction(room, 0, { type: 'pick', round: room.roundIndex, lane: 2 }, 3_100, { random });
  roomAction(room, 1, { type: 'huddle_start' }, 3_101, { random });
  roomAction(room, 0, { type: 'peek_start' }, 3_102, { random });
  roomAction(room, 1, { type: 'huddle_end' }, 3_200, { random });
  const firstFoul = advanceRoom(room, 3_450, { random });
  assert.ok(firstFoul.some((event) => event.type === 'technical_foul' && event.data.techFouls === 1));
  assert.equal(room.players[0].techFouls, 1);
  assert.equal(room.players[1].score, 2);
  assert.ok([1, 2, 3].includes(room.players[0].lane));

  roomAction(room, 1, { type: 'huddle_start' }, 3_451, { random });
  roomAction(room, 1, { type: 'huddle_end' }, 3_500, { random });
  const secondFoul = advanceRoom(room, 3_750, { random });
  assert.ok(secondFoul.some((event) => event.type === 'technical_foul' && event.data.ejected));
  assert.equal(room.phase, 'ended');
  assert.equal(room.endReason, 'ejection');
  assert.equal(room.players[0].techFouls, 2);
  assert.equal(room.players[1].score, 4);
});

test('a fake turn exposes the lane briefly, then returns forward and starts the peek grace period', () => {
  const room = readyRoom();
  roomAction(room, 1, { type: 'pick', round: room.roundIndex, lane: 3 }, 3_100, { random });
  const fakeEvents = roomAction(room, 1, { type: 'fake_turn' }, 3_101, { random });
  assert.equal(fakeEvents.find((event) => event.type === 'turn').data.remaining, 2);
  const peekEvents = roomAction(room, 0, { type: 'peek_start' }, 3_200, { random });
  assert.equal(peekEvents.find((event) => event.type === 'peek_result').data.lane, 3);

  const returnEvents = advanceRoom(room, 3_501, { random });
  assert.ok(returnEvents.some((event) => event.type === 'peek_grace' && event.data.endsAt === 3_751));
  roomAction(room, 0, { type: 'peek_end' }, 3_750, { random });
  assert.equal(room.players[0].techFouls, 0);
  assert.equal(room.players[1].fakeTurns, 2);

  roomAction(room, 1, { type: 'fake_turn' }, 3_800, { random });
  advanceRoom(room, 4_200, { random });
  roomAction(room, 1, { type: 'fake_turn' }, 4_210, { random });
  advanceRoom(room, 4_610, { random });
  assert.equal(room.players[1].fakeTurns, 0);
  const exhausted = roomAction(room, 1, { type: 'fake_turn' }, 4_620, { random });
  assert.ok(exhausted.some((event) => event.type === 'error' && event.data.code === 'fake_turn_unavailable'));
});

test('offense and defense aces are each limited to two uses per match', () => {
  const room = readyRoom();
  const outcomes = [];
  for (let round = 0; round < 4; round++) {
    const at = room.lastNow;
    room.players.forEach((player) => { player.energy = ROOM_RULES.energyMax; });
    const offense = room.roles.offense;
    const defense = room.roles.defense;
    roomAction(room, offense, { type: 'power' }, at, { random });
    roomAction(room, defense, { type: 'power' }, at, { random });
    roomAction(room, offense, { type: 'pick', round: room.roundIndex, lane: 1 }, at, { random });
    roomAction(room, defense, { type: 'pick', round: room.roundIndex, lane: 2 }, at, { random });
    roomAction(room, offense, { type: 'lock', round: room.roundIndex }, at, { random });
    roomAction(room, defense, { type: 'lock', round: room.roundIndex }, at, { random });
    const passTime = (room.round.openWindow.start + room.round.openWindow.end) / 2;
    roomAction(room, offense, { type: 'offense_action', round: room.roundIndex, kind: 'pass', lane: room.round.openLane, passTime }, at, { random });
    roomAction(room, offense, { type: 'report', round: room.roundIndex, passLane: room.round.openLane, passTime, shotProgress: 0.5 }, at, { random });
    const events = roomAction(room, defense, { type: 'report', round: room.roundIndex, defenseTiming: 'normal' }, at, { random });
    outcomes.push(events.find((event) => event.type === 'round_result').data.points[offense]);
    roomAction(room, 0, { type: 'round_animation_done', round: room.roundIndex }, at, { random });
    roomAction(room, 1, { type: 'round_animation_done', round: room.roundIndex }, at, { random });
  }

  assert.deepEqual(outcomes, [3, 3, 3, 3]);
  assert.deepEqual(room.players.map((player) => player.powerUses), [
    { offense: 2, defense: 2 },
    { offense: 2, defense: 2 },
  ]);
  const at = room.lastNow;
  room.players.forEach((player) => { player.energy = ROOM_RULES.energyMax; });
  const rejected = roomAction(room, room.roles.offense, { type: 'power' }, at, { random });
  assert.ok(rejected.some((event) => event.type === 'error' && event.data.code === 'power_limit'));
});

test('disconnected players are replaced by AI after ten seconds', () => {
  const room = readyRoom();
  const disconnectedAt = room.lastNow + 100;
  roomAction(room, 1, { type: 'disconnect' }, disconnectedAt, { random });
  const events = advanceRoom(room, disconnectedAt + ROOM_RULES.disconnectMs, { random });

  assert.equal(room.players[1].ai, true);
  assert.ok(events.some((event) => event.type === 'ai_takeover' && event.data.seat === 1));
  const blocked = roomAction(room, 1, { type: 'report', defenseTiming: 'perfect' }, disconnectedAt + ROOM_RULES.disconnectMs, { random });
  assert.ok(blocked.some((event) => event.type === 'error' && event.data.code === 'ai_controlled'));
});

test('a reconnect receives a private current-state snapshot without the opponent call lane', () => {
  const room = readyRoom();
  roomAction(room, 0, { type: 'pick', round: room.roundIndex, lane: 1 }, room.lastNow + 1, { random });
  roomAction(room, 1, { type: 'pick', round: room.roundIndex, lane: 3 }, room.lastNow + 1, { random });
  const disconnectedAt = room.lastNow + 1;
  roomAction(room, 0, { type: 'disconnect' }, disconnectedAt, { random });
  const events = roomAction(room, 0, { type: 'join', nickname: 'ONE' }, disconnectedAt + 1, { random });
  const snapshot = events.find((event) => event.type === 'snapshot');

  assert.ok(snapshot);
  assert.equal(snapshot.to, 0);
  assert.equal(snapshot.data.phase, 'call');
  assert.equal(snapshot.data.roundIndex, room.roundIndex);
  assert.equal(snapshot.data.gameDuration, room.gameDuration);
  assert.equal(snapshot.data.players[0].lane, 1);
  assert.equal(snapshot.data.players[1].lane, null);
  assert.equal(snapshot.data.players[0].energy, room.players[0].energy);
  assert.equal(snapshot.data.players[1].energy, null);
  assert.equal(snapshot.data.players[1].powerUses, null);
});

test('a reconnect during result restores the pending result and animation acknowledgements', () => {
  const room = readyRoom();
  const { round, at } = enterPlay(room, [2, 2]);
  roomAction(room, room.roles.offense, { type: 'report', round, shotProgress: 0.5 }, at, { random });
  roomAction(room, room.roles.defense, { type: 'report', round, defenseTiming: 'normal' }, at, { random });
  assert.equal(room.phase, 'result');

  const disconnectedSeat = 0;
  roomAction(room, disconnectedSeat, { type: 'disconnect' }, at, { random });
  const reconnect = roomAction(room, disconnectedSeat, { type: 'join', nickname: 'ONE' }, at + 1, { random });
  const snapshot = reconnect.find((event) => event.type === 'snapshot');
  assert.ok(snapshot);
  assert.equal(snapshot.data.phase, 'result');
  assert.equal(snapshot.data.round.guarded, true);
  assert.equal(snapshot.data.round.openLane, null);
  assert.equal(snapshot.data.round.openWindow, null);
  assert.equal(snapshot.data.round.result.round, round);
  assert.deepEqual(snapshot.data.round.animationDone, [true, false]);
  assert.equal(room.phase, 'result', 'the other client still needs to finish the animation');
});