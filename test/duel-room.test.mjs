import assert from 'node:assert/strict';
import test from 'node:test';
import { openWindow } from '../src/offense.js';
import { advanceRoom, createRoom, nextRoomDeadline, ROOM_RULES, roomAction } from '../server/room.js';

const random = () => 0.4;

function readyRoom(options = {}) {
  const room = createRoom({ code: 'ABCD', now: 0, ...options });
  roomAction(room, 0, { type: 'join', nickname: 'ONE' }, 0, { random });
  roomAction(room, 1, { type: 'join', nickname: 'TWO' }, 1, { random });
  advanceRoom(room, 3_001, { random });
  assert.equal(room.phase, 'call');
  return room;
}

function enterPlay(room, picks = [1, 2]) {
  const at = room.lastNow;
  for (let seat = 0; seat < 2; seat++) {
    roomAction(room, seat, { type: 'pick', lane: picks[seat] }, at, { random });
    roomAction(room, seat, { type: 'lock' }, at, { random });
  }
  assert.equal(room.phase, 'play');
  return { round: room.roundIndex, deadline: room.deadline, at };
}

function playRound(room, picks = [1, 2], reports = {}) {
  const { round, at } = enterPlay(room, picks);
  const offense = room.roles.offense;
  const defense = room.roles.defense;
  const passLane = reports.offense?.passLane ?? room.round.openLane;
  const window = room.round.openWindow ?? { start: 1, end: 1.55 };
  const passTime = reports.offense?.passTime ?? (window.start + window.end) / 2;
  roomAction(room, offense, { type: 'offense_action', round, kind: 'pass', lane: passLane, passTime }, at, { random });
  roomAction(room, offense, { type: 'report', round, passLane, passTime, shotProgress: 0.5, ...reports.offense }, at, { random });
  return roomAction(room, defense, { type: 'report', round, defenseTiming: 'normal', ...reports.defense }, at, { random });
}

test('round_play fixes the open lane and window, and the server alone validates pass reports', () => {
  const room = readyRoom();
  const { round, at } = enterPlay(room, [1, 2]);
  const offense = room.roles.offense, defense = room.roles.defense;
  const expectedWindow = openWindow(0, 1, random);
  assert.equal(room.round.openLane, 2);
  assert.deepEqual(room.round.openWindow, expectedWindow);

  const passTime = expectedWindow.start - 0.15;
  const actionEvents = roomAction(room, offense, { type: 'offense_action', round, kind: 'pass', lane: 2, passTime }, at, { random });
  assert.deepEqual(actionEvents.filter((event) => event.type === 'offense_action'), [
    { to: defense, type: 'offense_action', data: { round, kind: 'pass', lane: 2, passTime } },
  ]);
  assert.equal(actionEvents.some((event) => event.to === offense && event.type === 'offense_action'), false);
  const shotEvents = roomAction(room, offense, { type: 'offense_action', round, kind: 'shot', timing: 'perfect' }, at, { random });
  assert.deepEqual(shotEvents.filter((event) => event.type === 'offense_action'), [
    { to: defense, type: 'offense_action', data: { round, kind: 'shot', timing: 'perfect' } },
  ]);

  roomAction(room, offense, { type: 'report', round, passLane: 2, passTime, shotProgress: 0.5 }, at, { random });
  const results = roomAction(room, defense, { type: 'report', round, defenseTiming: 'normal' }, at, { random });
  const result = results.find((event) => event.type === 'round_result').data;
  assert.equal(result.passLane, 2);
  assert.equal(result.outcome, 'score');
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

test('an offense report without a pass resolves as a closed pass and ignores legacy fields', () => {
  const room = readyRoom();
  const { round, at } = enterPlay(room, [1, 1]);
  const offense = room.roles.offense, defense = room.roles.defense;

  const offenseEvents = roomAction(room, offense, {
    type: 'report', round, passLane: null, passTime: null, passOpen: true, shotProgress: 0.5,
  }, at, { random });
  assert.equal(offenseEvents.some((event) => event.type === 'error'), false);
  const defenseEvents = roomAction(room, defense, { type: 'report', round, defenseTiming: 'bad' }, at, { random });
  const result = defenseEvents.find((event) => event.type === 'round_result').data;
  assert.equal(result.passLane, null);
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
  assert.equal(room.phase, 'call');
});

test('a complete two-player game advances through alternating call and play phases to the 150-second clock', () => {
  const room = createRoom({ code: 'ABCD', now: 0 });
  roomAction(room, 0, { type: 'join', nickname: 'ONE' }, 0, { random });
  roomAction(room, 1, { type: 'join', nickname: 'TWO' }, 1, { random });
  const events = advanceRoom(room, 3_001, { random });
  while (room.phase !== 'ended') {
    const deadline = nextRoomDeadline(room);
    events.push(...advanceRoom(room, deadline, { random }));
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

test('client timing reports use offense and defense scoring modules for open shots and stuff outcomes', () => {
  const room = readyRoom();
  const offenseSeat = room.roles.offense;
  const defenseSeat = room.roles.defense;
  const events = playRound(room, [1, 1], { defense: { defenseTiming: 'STUFF' } });
  const result = events.find((event) => event.type === 'round_result');

  assert.equal(result.data.correct, true);
  assert.deepEqual(result.data.points, offenseSeat === 0 ? [0, 1] : [1, 0]);
  assert.equal(room.players[defenseSeat].score, 1);
  assert.equal(room.players[offenseSeat].score, 0);
});

test('a server-closed pass does not score, while a client-reported foul awards the offense one point', () => {
  const room = readyRoom();
  const closed = playRound(room, [1, 2], { offense: { passLane: 1 } });
  assert.deepEqual(closed.find((event) => event.type === 'round_result').data.points, [0, 0]);

  const offenseSeat = room.roles.offense;
  const foul = playRound(room, [2, 2], { defense: { defenseTiming: 'FOUL' } });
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
  assert.equal(room.phase, 'call');

  const stale = roomAction(room, room.roles.offense, { type: 'report', round, passLane: 1, passTime: 1, shotProgress: 0.5 }, room.lastNow, { random });
  assert.equal(stale.some((event) => event.type === 'error'), false);
  assert.deepEqual(room.round.reports, [null, null]);
});

test('HUDDLE blocks card changes, fills ace energy, and a 3-POINTER uses the existing perfect-shot score', () => {
  const room = readyRoom();
  const at = room.lastNow;
  const offenseSeat = room.roles.offense;
  roomAction(room, offenseSeat, { type: 'pick', lane: 2 }, at, { random });
  roomAction(room, offenseSeat, { type: 'huddle_start' }, at, { random });
  const blocked = roomAction(room, offenseSeat, { type: 'pick', lane: 3 }, at + 100, { random });
  assert.ok(blocked.some((event) => event.type === 'error' && event.data.code === 'huddle_locked'));

  const chargedAt = at + (ROOM_RULES.energyMax / ROOM_RULES.energyPerSecond) * 1_000;
  const chargeEvents = advanceRoom(room, chargedAt, { random });
  assert.equal(room.players[offenseSeat].energy, ROOM_RULES.energyMax);
  assert.ok(chargeEvents.some((event) => event.type === 'energy' && event.data.full));
  roomAction(room, offenseSeat, { type: 'huddle_end' }, chargedAt, { random });
  roomAction(room, offenseSeat, { type: 'power' }, chargedAt, { random });

  const defenseSeat = room.roles.defense;
  roomAction(room, defenseSeat, { type: 'pick', lane: 3 }, chargedAt, { random });
  roomAction(room, offenseSeat, { type: 'lock' }, chargedAt, { random });
  const playEvents = roomAction(room, defenseSeat, { type: 'lock' }, chargedAt, { random });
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
  roomAction(room, 1, { type: 'pick', lane: 1 }, 3_100, { random });
  roomAction(room, 1, { type: 'huddle_start' }, 3_101, { random });
  const peekEvents = roomAction(room, 0, { type: 'peek_start' }, 3_102, { random });
  const reveal = peekEvents.find((event) => event.type === 'peek_result');
  assert.deepEqual(reveal, { to: 0, type: 'peek_result', data: { valid: true, target: 1, lane: 1, at: 3_102 } });
  assert.equal(peekEvents.some((event) => event.to === 'both' && event.data.lane === 1), false);

  const cannotChange = roomAction(room, 1, { type: 'pick', lane: 2 }, 3_103, { random });
  assert.ok(cannotChange.some((event) => event.type === 'error' && event.data.code === 'huddle_locked'));
  roomAction(room, 1, { type: 'huddle_end' }, 3_200, { random });
  roomAction(room, 0, { type: 'peek_end' }, 3_449, { random });
  advanceRoom(room, 3_500, { random });
  assert.equal(room.players[0].techFouls, 0);
  assert.equal(room.players[1].score, 0);
});

test('holding a peek beyond the 250ms grace awards two points and two technicals eject the offender', () => {
  const room = readyRoom();
  roomAction(room, 0, { type: 'pick', lane: 2 }, 3_100, { random });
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
  roomAction(room, 1, { type: 'pick', lane: 3 }, 3_100, { random });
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
    roomAction(room, offense, { type: 'pick', lane: 1 }, at, { random });
    roomAction(room, defense, { type: 'pick', lane: 1 }, at, { random });
    roomAction(room, offense, { type: 'lock' }, at, { random });
    roomAction(room, defense, { type: 'lock' }, at, { random });
    const passTime = room.round.openWindow.start + 0.2;
    roomAction(room, offense, { type: 'offense_action', round: room.roundIndex, kind: 'pass', lane: room.round.openLane, passTime }, at, { random });
    roomAction(room, offense, { type: 'report', round: room.roundIndex, passLane: room.round.openLane, passTime, shotProgress: 0.5 }, at, { random });
    const events = roomAction(room, defense, { type: 'report', round: room.roundIndex, defenseTiming: 'normal' }, at, { random });
    outcomes.push(events.find((event) => event.type === 'round_result').data.points[defense]);
  }

  assert.deepEqual(outcomes, [2, 2, 2, 2]);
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
  roomAction(room, 0, { type: 'pick', lane: 1 }, room.lastNow + 1, { random });
  roomAction(room, 1, { type: 'pick', lane: 3 }, room.lastNow + 1, { random });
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