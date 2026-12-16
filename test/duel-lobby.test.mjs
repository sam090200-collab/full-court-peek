import assert from 'node:assert/strict';
import test from 'node:test';
import {
  advanceLobby,
  consumeRateLimit,
  createLobby,
  disconnectLobby,
  finishChallenge,
  lobbyAction,
  ROOM_CODE_ALPHABET,
  verifyTicket,
} from '../server/lobby.js';

function deterministicOptions() {
  let step = 0;
  let ticket = 0;
  return {
    random: () => ((step++ % ROOM_CODE_ALPHABET.length) + 0.25) / ROOM_CODE_ALPHABET.length,
    ticketFactory: () => `ticket-${++ticket}`,
  };
}

function eventFor(events, type, to) {
  return events.find((event) => event.type === type && (to === undefined || event.to === to));
}

test('quick matching issues room tickets, a safe four-character code, and pairs both players', () => {
  const lobby = createLobby();
  const options = deterministicOptions();
  const first = lobbyAction(lobby, 'conn-a', { type: 'quick_join', nickname: 'abc' }, 100, options);
  assert.equal(first[0].type, 'quick_queued');

  const second = lobbyAction(lobby, 'conn-b', { type: 'quick_join', nickname: 'xyz' }, 500, options);
  const matchedA = eventFor(second, 'quick_matched', 'conn-a');
  const matchedB = eventFor(second, 'quick_matched', 'conn-b');
  assert.ok(matchedA);
  assert.ok(matchedB);
  assert.equal(matchedA.data.code, matchedB.data.code);
  assert.match(matchedA.data.code, /^[A-HJ-NP-Z]{4}$/);
  assert.equal([...matchedA.data.code].some((letter) => '0O1I'.includes(letter)), false);
  assert.equal(matchedA.data.nickname, 'ABC');
  assert.equal(verifyTicket(lobby, matchedA.data.ticket, matchedA.data.code).seat, 0);
  assert.equal(verifyTicket(lobby, matchedB.data.ticket, matchedB.data.code).seat, 1);
  assert.equal(verifyTicket(lobby, matchedB.data.ticket, 'ZZZZ'), null);
});

test('quick matching returns fallback_ai after exactly 15 seconds without a partner', () => {
  const lobby = createLobby();
  const options = deterministicOptions();
  lobbyAction(lobby, 'waiting', { type: 'quick_join', nickname: 'QQ' }, 0, options);
  assert.deepEqual(advanceLobby(lobby, 14_999), []);
  const timeout = advanceLobby(lobby, 15_000);
  assert.deepEqual(timeout, [{ to: 'waiting', type: 'fallback_ai', data: { nickname: 'QQ' } }]);
  assert.equal(lobby.quickQueue.length, 0);
});

test('private rooms issue a host ticket, stay out of public pro rooms, and match both seats', () => {
  const lobby = createLobby();
  const options = deterministicOptions();
  const created = lobbyAction(lobby, 'host', { type: 'room_create', nickname: 'jrd' }, 100, options);
  const room = eventFor(created, 'room_created', 'host').data;

  assert.match(room.code, /^[A-HJ-NP-Z]{4}$/);
  assert.equal(room.seat, 0);
  assert.equal(verifyTicket(lobby, room.ticket, room.code, 100).nickname, 'JRD');
  assert.deepEqual(lobbyAction(lobby, 'viewer', { type: 'challenge_list' }, 101, options)[0].data.rooms, []);

  const joined = lobbyAction(lobby, 'friend', { type: 'room_join', code: room.code, nickname: 'ace' }, 102, options);
  const hostMatch = eventFor(joined, 'room_matched', 'host').data;
  const friendMatch = eventFor(joined, 'room_matched', 'friend').data;
  assert.deepEqual({ code: hostMatch.code, seat: hostMatch.seat, opponent: hostMatch.opponent }, {
    code: room.code, seat: 0, opponent: 'ACE',
  });
  assert.deepEqual({ code: friendMatch.code, seat: friendMatch.seat, opponent: friendMatch.opponent }, {
    code: room.code, seat: 1, opponent: 'JRD',
  });
  assert.equal(verifyTicket(lobby, hostMatch.ticket, room.code, 102).seat, 0);
  assert.equal(verifyTicket(lobby, friendMatch.ticket, room.code, 102).seat, 1);
  assert.equal(eventFor(lobbyAction(lobby, 'another', { type: 'room_join', code: room.code, nickname: 'xyz' }, 103, options), 'error').data.code, 'room_full');
});

test('an unmatched private room expires after ten minutes and its ticket is revoked', () => {
  const lobby = createLobby();
  const options = deterministicOptions();
  const room = eventFor(lobbyAction(lobby, 'host', { type: 'room_create', nickname: 'JRD' }, 5_000, options), 'room_created').data;

  assert.equal(advanceLobby(lobby, 604_999).length, 0);
  assert.ok(verifyTicket(lobby, room.ticket, room.code, 604_999));
  const expired = advanceLobby(lobby, 605_000);
  assert.ok(eventFor(expired, 'room_expired', 'host'));
  assert.equal(lobby.rooms[room.code], undefined);
  assert.equal(verifyTicket(lobby, room.ticket, room.code, 605_000), null);
  assert.equal(eventFor(lobbyAction(lobby, 'friend', { type: 'room_join', code: room.code, nickname: 'ACE' }, 605_000, options), 'error').data.code, 'room_not_found');
});

test('cancelling or disconnecting the private room owner revokes the unmatched room ticket', () => {
  for (const cleanup of [
    (lobby) => lobbyAction(lobby, 'host', { type: 'challenge_leave' }, 20, deterministicOptions()),
    (lobby) => disconnectLobby(lobby, 'host'),
  ]) {
    const lobby = createLobby();
    const created = lobbyAction(lobby, 'host', { type: 'room_create', nickname: 'JRD' }, 10, deterministicOptions());
    const room = eventFor(created, 'room_created').data;

    cleanup(lobby);

    assert.equal(lobby.rooms[room.code], undefined);
    assert.equal(verifyTicket(lobby, room.ticket, room.code, 20), null);
  }
});

test('challenge rooms list publicly, queue challengers, rotate after each match, and rank results', () => {
  const lobby = createLobby();
  const options = deterministicOptions();
  const created = lobbyAction(lobby, 'manager', {
    type: 'challenge_create',
    playerName: 'Jordan',
    nickname: 'JRD',
    managerHash: 'a'.repeat(64),
  }, 0, options);
  const room = eventFor(created, 'challenge_created', 'manager').data;
  assert.match(room.code, /^[A-HJ-NP-Z]{4}$/);
  assert.equal(room.seat, 0);

  const listed = lobbyAction(lobby, 'viewer', { type: 'challenge_list' }, 1, options);
  assert.deepEqual(listed[0].data.rooms.map((entry) => entry.code), [room.code]);
  assert.equal(JSON.stringify(listed).includes('managerHash'), false);

  const first = lobbyAction(lobby, 'challenger-a', { type: 'challenge_join', code: room.code, nickname: 'AAA' }, 2, options);
  const firstMatch = eventFor(first, 'challenge_matched', 'challenger-a');
  assert.equal(firstMatch.data.seat, 1);
  assert.equal(verifyTicket(lobby, firstMatch.data.ticket, room.code).nickname, 'AAA');

  const queued = lobbyAction(lobby, 'challenger-b', { type: 'challenge_join', code: room.code, nickname: 'BBB' }, 3, options);
  assert.deepEqual(eventFor(queued, 'challenge_queued', 'challenger-b').data, { code: room.code, position: 1 });
  assert.equal(lobby.challenges[room.code].queue.length, 1);

  const next = finishChallenge(lobby, room.code, { matchId: 1, scores: [8, 4] }, 4, options);
  assert.ok(eventFor(next, 'challenge_matched', 'challenger-b'));
  assert.equal(eventFor(next, 'challenge_matched', 'challenger-b').data.matchId, 2);
  assert.ok(eventFor(next, 'challenge_opponent', 'manager'));

  const end = finishChallenge(lobby, room.code, { matchId: 2, scores: [1, 10] }, 5, options);
  assert.ok(eventFor(end, 'challenge_waiting', 'manager'));
  assert.equal(lobby.challenges[room.code].games, 2);
  const standings = Object.values(lobby.challenges[room.code].leaderboard);
  assert.equal(standings.find((entry) => entry.nickname === 'Jordan').wins, 1);
  assert.equal(standings.find((entry) => entry.nickname === 'Jordan').losses, 1);
  assert.equal(standings.find((entry) => entry.nickname === 'BBB').wins, 1);

  const ranked = lobbyAction(lobby, 'viewer', { type: 'challenge_list' }, 6, options)[0].data.rooms[0];
  assert.equal(ranked.games, 2);
  assert.equal(ranked.leaderboard[0].nickname, 'BBB');
});

test('challenge display name is separate from the owner match nickname', () => {
  const lobby = createLobby();
  const options = deterministicOptions();
  const created = lobbyAction(lobby, 'manager', {
    type: 'challenge_create',
    playerName: 'Jordan',
    nickname: 'JRD',
    managerHash: 'c'.repeat(64),
  }, 0, options);
  const room = eventFor(created, 'challenge_created', 'manager').data;

  assert.equal(room.playerName, 'Jordan');
  assert.equal(verifyTicket(lobby, room.ticket, room.code).nickname, 'JRD');
});

test('challenge queue positions are pushed again when queued players leave or rotate', () => {
  const lobby = createLobby();
  const options = deterministicOptions();
  const code = eventFor(lobbyAction(lobby, 'manager', {
    type: 'challenge_create',
    playerName: 'Jordan',
    nickname: 'JRD',
    managerHash: 'd'.repeat(64),
  }, 0, options), 'challenge_created').data.code;
  lobbyAction(lobby, 'first', { type: 'challenge_join', code, nickname: 'AAA' }, 1, options);
  lobbyAction(lobby, 'second', { type: 'challenge_join', code, nickname: 'BBB' }, 2, options);
  const third = lobbyAction(lobby, 'third', { type: 'challenge_join', code, nickname: 'CCC' }, 3, options);

  assert.deepEqual(eventFor(third, 'challenge_queue_position', 'second').data, { code, position: 1 });
  assert.deepEqual(eventFor(third, 'challenge_queue_position', 'third').data, { code, position: 2 });

  const left = lobbyAction(lobby, 'second', { type: 'challenge_leave' }, 4, options);
  assert.deepEqual(eventFor(left, 'challenge_queue_position', 'third').data, { code, position: 1 });

  lobbyAction(lobby, 'fourth', { type: 'challenge_join', code, nickname: 'DDD' }, 5, options);
  const rotated = finishChallenge(lobby, code, { matchId: 1, scores: [1, 0] }, 6, options);
  assert.deepEqual(eventFor(rotated, 'challenge_queue_position', 'fourth').data, { code, position: 1 });
});

test('disconnecting a queued challenger pushes updated positions to the remaining queue', () => {
  const lobby = createLobby();
  const options = deterministicOptions();
  const code = eventFor(lobbyAction(lobby, 'manager', {
    type: 'challenge_create', playerName: 'Jordan', nickname: 'JRD', managerHash: 'e'.repeat(64),
  }, 0, options), 'challenge_created').data.code;
  lobbyAction(lobby, 'first', { type: 'challenge_join', code, nickname: 'AAA' }, 1, options);
  lobbyAction(lobby, 'second', { type: 'challenge_join', code, nickname: 'BBB' }, 2, options);
  lobbyAction(lobby, 'third', { type: 'challenge_join', code, nickname: 'CCC' }, 3, options);

  const events = disconnectLobby(lobby, 'second');
  assert.deepEqual(eventFor(events, 'challenge_queue_position', 'third').data, { code, position: 1 });
});

test('invalid names and room codes are rejected without entering queues', () => {
  const lobby = createLobby();
  const options = deterministicOptions();
  assert.equal(lobbyAction(lobby, 'bad', { type: 'quick_join', nickname: 'FOUR' }, 0, options)[0].data.code, 'invalid_nickname');
  assert.equal(lobbyAction(lobby, 'bad-room', { type: 'challenge_join', code: 'A0OI', nickname: 'ABC' }, 0, options)[0].data.code, 'room_not_found');
  assert.equal(lobby.quickQueue.length, 0);
});

test('player display names cannot collide with JavaScript object prototype properties in rankings', () => {
  const lobby = createLobby();
  const options = deterministicOptions();
  const created = lobbyAction(lobby, 'manager', {
    type: 'challenge_create',
    playerName: '__proto__',
    nickname: 'PRO',
    managerHash: 'b'.repeat(64),
  }, 0, options);
  const code = eventFor(created, 'challenge_created', 'manager').data.code;
  lobbyAction(lobby, 'challenger', { type: 'challenge_join', code, nickname: 'AAA' }, 1, options);
  finishChallenge(lobby, code, { scores: [1, 0] }, 2, options);

  assert.equal(Object.hasOwn(Object.prototype, 'games'), false);
  assert.equal(lobby.challenges[code].leaderboard['player:__proto__'].nickname, '__proto__');
});

test('connection rate limiter permits 20 messages per second and resets at the next window', () => {
  const connection = {};
  for (let count = 0; count < 20; count++) assert.equal(consumeRateLimit(connection, 100), true);
  assert.equal(consumeRateLimit(connection, 100), false);
  assert.equal(consumeRateLimit(connection, 1_100), true);
});