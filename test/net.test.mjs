import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { DuelClient, validTimingResult } from '../src/net.js';
import { applyOnlineMessage, canPickOnlineCard, completeOnlineRoundAnimation, createOnlineGame, onlineEnergy, onlinePlayAssignments, onlineReadRate, onlineTacticOptions, queueOnlineRoundResult, routeOnlineOffenseAction } from '../src/online-game.js';
import { onlineButtonLabels } from '../src/online-controls.js';
import { ONLINE_TEAM_NUMBERS, onlineTeamForSeat } from '../src/online-teams.js';
import { advanceLobby, createLobby, disconnectLobby, lobbyAction, verifyTicket } from '../server/lobby.js';
import { advanceRoom, createRoom, nextRoomDeadline, ROOM_RULES, roomAction } from '../server/room.js';

const flush = async () => {
  for (let pass = 0; pass < 8; pass++) await Promise.resolve();
};

async function until(predicate, description = 'condition') {
  for (let pass = 0; pass < 80; pass++) {
    await flush();
    if (predicate()) return;
  }
  assert.fail(`Timed out waiting for ${description}`);
}

class FakeClock {
  now = 0;
  nextId = 0;
  timers = [];

  setTimeout(callback, delay) {
    const timer = { id: ++this.nextId, at: this.now + delay, callback };
    this.timers.push(timer);
    return timer.id;
  }

  clearTimeout(id) {
    this.timers = this.timers.filter((timer) => timer.id !== id);
  }

  async advance(delay) {
    const target = this.now + delay;
    while (true) {
      this.timers.sort((a, b) => a.at - b.at || a.id - b.id);
      const timer = this.timers.find((entry) => entry.at <= target);
      if (!timer) break;
      this.timers = this.timers.filter((entry) => entry !== timer);
      this.now = timer.at;
      timer.callback();
      await flush();
    }
    this.now = target;
    await flush();
  }
}

class FakeSocket {
  constructor(server, url) {
    this.server = server;
    this.url = url;
    this.readyState = 0;
    this.listeners = new Map();
    this.sent = [];
    this.meta = server.register(this, url);
    queueMicrotask(() => {
      if (this.readyState !== 0) return;
      this.readyState = 1;
      this.dispatch('open', {});
    });
  }

  addEventListener(type, callback) {
    if (!this.listeners.has(type)) this.listeners.set(type, new Set());
    this.listeners.get(type).add(callback);
  }

  dispatch(type, event) {
    for (const callback of [...(this.listeners.get(type) ?? [])]) callback(event);
  }

  send(encoded) {
    if (this.readyState !== 1) throw new Error('socket is not open');
    this.sent.push(encoded);
    this.server.receive(this, encoded);
  }

  deliver(message) {
    if (this.readyState === 1) this.dispatch('message', { data: JSON.stringify(message) });
  }

  close(code = 1000, reason = 'closed') {
    this._close(code, reason);
  }

  serverClose(code = 1006, reason = 'network failure') {
    this._close(code, reason);
  }

  _close(code, reason) {
    if (this.readyState === 3) return;
    const wasOpen = this.readyState === 1;
    this.readyState = 3;
    if (wasOpen) this.server.closed(this);
    queueMicrotask(() => this.dispatch('close', { code, reason }));
  }
}

class LocalDuelServer {
  constructor(clock = new FakeClock()) {
    this.clock = clock;
    this.lobby = createLobby();
    this.sockets = new Set();
    this.rooms = new Map();
    this.connectionId = 0;
    this.ticketId = 0;
    this.codeRandomIndex = 0;
    this.options = {
      random: () => ((this.codeRandomIndex++ % 24) + 0.2) / 24,
      ticketFactory: () => `ticket-${++this.ticketId}`,
    };
  }

  createSocket = (url) => new FakeSocket(this, url);

  register(socket, url) {
    const meta = url.endsWith('/lobby')
      ? { kind: 'lobby', connectionId: `connection-${++this.connectionId}` }
      : { kind: 'room', code: url.slice(url.lastIndexOf('/') + 1), seat: null };
    this.sockets.add(socket);
    return meta;
  }

  receive(socket, encoded) {
    const action = JSON.parse(encoded);
    if (socket.meta.kind === 'lobby') this._receiveLobby(socket, action);
    else this._receiveRoom(socket, action);
  }

  _receiveLobby(socket, action) {
    if (action.type === 'challenge_create') {
      action.managerHash = createHash('sha256').update(action.managementCode).digest('hex');
      delete action.managementCode;
    }
    const events = lobbyAction(this.lobby, socket.meta.connectionId, action, this.clock.now, this.options);
    this._dispatchLobby(events);
  }

  _receiveRoom(socket, action) {
    const code = socket.meta.code;
    if (!this.rooms.has(code)) this.rooms.set(code, createRoom({ code, now: this.clock.now }));
    const room = this.rooms.get(code);
    if (socket.meta.seat === null) {
      if (action.type !== 'join' || typeof action.ticket !== 'string') {
        socket.deliver({ type: 'error', code: 'ticket_required' });
        return;
      }
      const ticket = verifyTicket(this.lobby, action.ticket, code, this.clock.now);
      if (!ticket) {
        socket.deliver({ type: 'error', code: 'invalid_ticket' });
        socket.close(1008, 'invalid ticket');
        return;
      }
      const occupied = [...this.sockets].some((candidate) => candidate !== socket
        && candidate.readyState === 1
        && candidate.meta.kind === 'room'
        && candidate.meta.code === code
        && candidate.meta.seat === ticket.seat);
      if (occupied) {
        socket.deliver({ type: 'error', code: 'seat_in_use' });
        socket.close(1008, 'seat already connected');
        return;
      }
      socket.meta.seat = ticket.seat;
      this._dispatchRoom(code, roomAction(room, ticket.seat, { type: 'join', nickname: ticket.nickname }, this.clock.now, this.options));
      return;
    }
    this._dispatchRoom(code, roomAction(room, socket.meta.seat, action, this.clock.now, this.options));
  }

  _dispatchLobby(events) {
    for (const event of events) {
      const message = { type: event.type, ...event.data };
      for (const socket of this.sockets) {
        if (socket.readyState === 1 && socket.meta.kind === 'lobby' && socket.meta.connectionId === event.to) socket.deliver(message);
      }
    }
  }

  _dispatchRoom(code, events) {
    for (const event of events) {
      const message = { type: event.type, ...event.data };
      for (const socket of this.sockets) {
        if (socket.readyState === 1 && socket.meta.kind === 'room' && socket.meta.code === code
          && (event.to === 'both' || socket.meta.seat === event.to)) socket.deliver(message);
      }
    }
  }

  closed(socket) {
    this.sockets.delete(socket);
    if (socket.meta.kind === 'lobby') {
      this._dispatchLobby(disconnectLobby(this.lobby, socket.meta.connectionId, this.clock.now));
      return;
    }
    if (socket.meta.seat === 0 || socket.meta.seat === 1) {
      const room = this.rooms.get(socket.meta.code);
      if (room) this._dispatchRoom(socket.meta.code,
        roomAction(room, socket.meta.seat, { type: 'disconnect' }, this.clock.now, this.options));
    }
  }

  async advanceLobby(now) {
    this.clock.now = now;
    this._dispatchLobby(advanceLobby(this.lobby, now));
    await flush();
  }

  async advanceRoomTo(code, target) {
    const room = this.rooms.get(code);
    assert.ok(room, `room ${code} exists`);
    while (room.phase !== 'ended') {
      const deadline = nextRoomDeadline(room);
      if (deadline === null || deadline > target) break;
      this.clock.now = Math.max(this.clock.now, deadline);
      this._dispatchRoom(code, advanceRoom(room, deadline, this.options));
      await flush();
    }
    this.clock.now = target;
    await flush();
  }
}

function clientFor(server, options = {}) {
  return new DuelClient({
    url: 'wss://duel.test',
    createSocket: server.createSocket,
    now: () => server.clock.now,
    setTimeout: server.clock.setTimeout.bind(server.clock),
    clearTimeout: server.clock.clearTimeout.bind(server.clock),
    ...options,
  });
}

function capture(client, event) {
  const entries = [];
  client.on(event, (value) => entries.push(value));
  return entries;
}

async function quickPair(server, clientOptions = [{}, {}]) {
  const first = clientFor(server, clientOptions[0] || {});
  const second = clientFor(server, clientOptions[1] || {});
  const firstMatches = capture(first, 'matched');
  const secondMatches = capture(second, 'matched');
  first.quickMatch('ONE');
  second.quickMatch('TWO');
  await until(() => firstMatches.length && secondMatches.length, 'both clients to match');
  await until(() => first.room && second.room
    && server.rooms.get(first.roomCode)?.players.every((player) => player.nickname), 'both room tickets to join');
  assert.equal(first.ready(), true);
  assert.equal(second.ready(), true);
  await flush();
  return { first, second, firstMatches, secondMatches, code: first.roomCode };
}

test('two clients quick-match, receive private tickets, and join the same server room', async () => {
  const server = new LocalDuelServer();
  const { first, second, firstMatches, secondMatches, code } = await quickPair(server);

  assert.equal(firstMatches[0].code, secondMatches[0].code);
  assert.equal(firstMatches[0].seat, 0);
  assert.equal(secondMatches[0].seat, 1);
  assert.equal(Object.hasOwn(firstMatches[0], 'ticket'), false);
  assert.equal(Object.hasOwn(first, 'roomTicket'), false);
  assert.equal(server.rooms.get(code).phase, 'countdown');
  assert.deepEqual(server.rooms.get(code).players.map((player) => player.ready), [true, true]);
  assert.deepEqual(server.rooms.get(code).players.map((player) => player.nickname), ['ONE', 'TWO']);
  first.close();
  second.close();
});

test('two ready clients select and lock every route across alternating server roles', async () => {
  const server = new LocalDuelServer();
  const pair = await quickPair(server);
  const clients = [pair.first, pair.second];
  const states = clients.map((client) => createOnlineGame({ seat: client.ownSeat, nickname: 'PLAYER', opponent: 'RIVAL' }));
  const received = clients.map(() => []);
  const displayed = clients.map(() => []);
  const errors = clients.map((client) => capture(client, 'error'));
  clients.forEach((client, seat) => client.on('state', (message) => {
    received[seat].push(message);
    applyOnlineMessage(states[seat], message, server.clock.now);
    if (message.type === 'round_call' || message.type === 'round_play') {
      const role = message.roles.offense === seat ? 'off' : 'def';
      const stage = message.type === 'round_play' && role === 'off' ? 'pass' : null;
      displayed[seat].push({ round: message.round, phase: message.type, role, buttons: onlineButtonLabels(role, stage) });
    }
  }));

  await server.advanceRoomTo(pair.code, 3_001);
  const room = server.rooms.get(pair.code);
  for (let index = 0; index < 4; index++) {
    const round = room.roundIndex;
    const offense = room.roles.offense, defense = room.roles.defense;
    assert.equal(room.phase, 'call');
    assert.equal(offense, index % 2);
    assert.equal(defense, 1 - offense);
    assert.equal(states.filter((state) => state.roles.offense === state.seat).length, 1);
    for (const state of states) {
      assert.equal(state.phase, 'call');
      assert.equal(state.round, round);
      assert.deepEqual(state.roles, room.roles);
      assert.equal(canPickOnlineCard(state), true, 'the previous round lock does not leak into this call window');
    }

    clients[0].pick(index % 3 + 1, round);
    clients[1].pick((index + 1) % 3 + 1, round);
    clients[0].lock(round);
    clients[1].lock(round);
    await flush();

    assert.equal(room.phase, 'play');
    const roundDisplays = displayed.map((entries) => entries.filter((entry) => entry.round === round));
    assert.equal(roundDisplays.every((entries) => entries.length === 2), true);
    assert.equal(roundDisplays.filter((entries) => entries.find((entry) => entry.phase === 'round_play').role === 'off').length, 1);
    for (let seat = 0; seat < 2; seat++) {
      const playDisplay = roundDisplays[seat].find((entry) => entry.phase === 'round_play');
      const expectedRole = seat === room.roles.offense ? 'off' : 'def';
      assert.equal(playDisplay.role, expectedRole, `seat ${seat} uses the server role for round ${round}`);
      assert.deepEqual(playDisplay.buttons, expectedRole === 'off' ? ['PASS', 'PASS', 'PASS'] : ['LEFT', 'MIDDLE', 'RIGHT']);
    }
    assert.deepEqual(onlineButtonLabels('off', 'shoot'), ['SHOOT', 'SHOOT', 'SHOOT']);
    for (let seat = 0; seat < 2; seat++) {
      assert.deepEqual(states[seat].roles, room.roles);
      assert.equal(states[seat].phase, 'play');
      assert.equal(states[seat].players[seat].locked, true);
      const results = received[seat].filter((message) => message.type === 'choice_result' && message.round === round && !message.pending);
      assert.equal(results.length, 2);
      assert.equal(results.every((message) => message.accepted === true), true);
    }
    for (const client of clients) {
      const actions = client.room.socket.sent.map((encoded) => JSON.parse(encoded));
      assert.ok(actions.some((action) => action.type === 'pick' && action.round === round));
      assert.ok(actions.some((action) => action.type === 'lock' && action.round === round));
    }
    assert.equal(errors.every((entries) => entries.length === 0), true);

    clients[offense].reportTiming({ round, shotProgress: 0.5 });
    clients[defense].reportTiming({ round, defenseTiming: 'normal' });
    await flush();
    assert.equal(clients[0].roundAnimationDone(round), true, JSON.stringify(errors[0].map(({ code }) => code)));
    assert.equal(clients[1].roundAnimationDone(round), true);
    await flush();
    assert.equal(room.phase, 'call', JSON.stringify(errors.map((entries) => entries.map(({ code }) => code))));
    assert.equal(room.roundIndex, round + 1);
  }
  pair.first.close();
  pair.second.close();
});

test('valid timing results allow no-pass reports and ignore unsupported fields', () => {
  assert.equal(validTimingResult({ round: 1, passLane: 2, passTime: 1.2, shotProgress: 0.5 }), true);
  assert.equal(validTimingResult({ round: 1, defenseTiming: 'normal' }), true);
  assert.equal(validTimingResult({ round: 1, passLane: null, passTime: null, shotProgress: 0.5, passOpen: true }), true);
  assert.equal(validTimingResult({ round: 1, passLane: 2, shotProgress: 0.5 }), false);
  assert.equal(validTimingResult({ round: 0, passLane: 2, passTime: 1.2, shotProgress: 0.5 }), false);
});

test('time-sync midpoint corrects client clock skew and later server events cannot replace it', () => {
  const state = createOnlineGame({ seat: 0, nickname: 'ONE', opponent: 'TWO' });
  applyOnlineMessage(state, { type: 'game_start', startedAt: 1_000, endsAt: 151_000 }, 1_200);
  assert.equal(state.serverOffset, -200);

  applyOnlineMessage(state, { type: 'time_sync', sentAt: 2_000, serverNow: 2_130 }, 2_200);
  assert.equal(state.serverOffset, 30);
  applyOnlineMessage(state, { type: 'round_call', round: 1, roles: { offense: 0, defense: 1 }, deadline: 8_500, callMs: 5_600 }, 50_000);
  assert.equal(state.serverOffset, 30);
});

test('clients send a sanitized no-pass report and settle it normally', async () => {
  const server = new LocalDuelServer();
  const pair = await quickPair(server);
  const results = [capture(pair.first, 'state'), capture(pair.second, 'state')];
  const errors = [capture(pair.first, 'error'), capture(pair.second, 'error')];
  await server.advanceRoomTo(pair.code, 3_001);
  const room = server.rooms.get(pair.code);
  pair.first.pick(1); pair.second.pick(2);
  pair.first.lock(); pair.second.lock();

  assert.equal(pair.first.reportTiming({
    round: room.roundIndex, passLane: null, passTime: null, shotProgress: 0.5,
    shotTimedOut: true, passOpen: true, debug: 'discard me',
  }), true);
  const sentReport = pair.first.room.socket.sent.map((encoded) => JSON.parse(encoded))
    .findLast((action) => action.type === 'report');
  assert.deepEqual(sentReport, {
    type: 'report', round: room.roundIndex, passLane: null, passTime: null,
    shotProgress: 0.5, shotTimedOut: true,
  });
  assert.equal(pair.second.reportTiming({ round: room.roundIndex, defenseTiming: 'normal' }), true);

  const result = results[0].find((message) => message.type === 'round_result');
  assert.equal(result.outcome, 'closed-pass');
  assert.equal(result.passLane, null);
  assert.deepEqual(result.points, [0, 0]);
  pair.first.roundAnimationDone(room.roundIndex);
  pair.second.roundAnimationDone(room.roundIndex);
  await flush();
  assert.equal(errors.flat().length, 0);
  pair.first.close();
  pair.second.close();
});

test('a rejected report defaults at the server cutoff and clients follow the next round', async () => {
  const server = new LocalDuelServer();
  const pair = await quickPair(server);
  const states = [
    createOnlineGame({ seat: 0, nickname: 'ONE', opponent: 'TWO' }),
    createOnlineGame({ seat: 1, nickname: 'TWO', opponent: 'ONE' }),
  ];
  const errors = capture(pair.first, 'error');
  for (const client of [pair.first, pair.second]) {
    client.on('state', (message) => applyOnlineMessage(states[client.ownSeat], message, server.clock.now));
  }
  await server.advanceRoomTo(pair.code, 3_001);
  pair.first.pick(1); pair.second.pick(2);
  pair.first.lock(); pair.second.lock();
  const room = server.rooms.get(pair.code);
  pair.first.room.socket.send(JSON.stringify({
    type: 'report', round: room.roundIndex, passLane: 2, passTime: 1.2, shotProgress: 0.5,
  }));
  assert.equal(errors.at(-1).code, 'invalid_pass_report');

  await server.advanceRoomTo(pair.code, room.deadline + ROOM_RULES.reportGraceMs);
  assert.equal(room.phase, 'result');
  pair.first.roundAnimationDone(room.roundIndex);
  pair.second.roundAnimationDone(room.roundIndex);
  await flush();
  assert.equal(room.phase, 'call');
  assert.equal(room.roundIndex, 2);
  for (const state of states) {
    assert.equal(state.phase, 'call');
    assert.equal(state.round, 2);
    assert.deepEqual(state.scores, room.players.map((player) => player.score));
  }
  pair.first.close();
  pair.second.close();
});

test('round_play seat roles and picks determine one shared possession assignment', () => {
  const message = { roles: { offense: 1, defense: 0 }, picks: [2, 3] };
  assert.deepEqual(onlinePlayAssignments(message), {
    offenseSeat: 1, defenseSeat: 0, offensePick: 3, defensePick: 2,
    offenseLane: 2, defenseLane: 1, team: 'them', picks: [2, 3],
  });
  assert.equal(onlineTacticOptions({ ...message, openWindow: { start: 1, end: 2 }, playSeed: 9 }, true).team, 'them');
  assert.equal(onlinePlayAssignments({ ...message, roles: { offense: 1, defense: 1 } }), null);
  assert.equal(onlinePlayAssignments({ ...message, picks: [2, null] }), null);
});

test('online round results remain queued until the matching shot animation completes', () => {
  const play = { round: 7, animationDone: false };
  const result = { round: 7, outcome: 'score' };
  assert.equal(queueOnlineRoundResult(play, { ...result, round: 6 }), null);
  assert.equal(queueOnlineRoundResult(play, result), null);
  assert.equal(play.pendingResult, result);
  assert.equal(completeOnlineRoundAnimation(play, 6), null);
  assert.equal(completeOnlineRoundAnimation(play, 7), result);
  assert.equal(queueOnlineRoundResult(play, result), result);
});

test('two clients start the shared tactic, replay pass and shot, and apply the server score', async () => {
  const server = new LocalDuelServer();
  const pair = await quickPair(server);
  const clients = [pair.first, pair.second];
  const states = clients.map((client) => createOnlineGame({ seat: client.ownSeat, nickname: 'PLAYER', opponent: 'RIVAL' }));
  const worlds = clients.map(() => ({
    events: [], tactics: [], passes: [], shots: [], offensePlay: null,
    runOffense(plannedLane, openLane, finish, three, options) {
      this.tactics.push({ plannedLane, openLane, finish: typeof finish, three, options });
      this.offensePlay = { stage: 'pass' };
      this.events.push({ pending: true });
    },
    passOffense(lane, passTime) {
      this.passes.push({ lane, passTime });
      this.offensePlay.stage = 'shoot';
      return true;
    },
    shootOffense(lane, timing) {
      this.shots.push({ lane, timing });
      this.offensePlay.stage = 'shot';
    },
  }));
  const plays = [null, null];
  const scoreboardScores = [null, null];
  for (const client of clients) {
    const seat = client.ownSeat;
    client.on('state', (message) => {
      applyOnlineMessage(states[seat], message, server.clock.now);
      if (message.type === 'round_play') {
        const assignments = onlinePlayAssignments(message);
        plays[seat] = { round: message.round, roles: message.roles, carrierNumber: ONLINE_TEAM_NUMBERS[assignments.team][1], ...assignments };
        worlds[seat].runOffense(assignments.offenseLane, message.openLane - 1, () => {}, !!message.powers.offense,
          onlineTacticOptions(message, assignments.offenseSeat === seat));
      } else if (message.type === 'offense_action') {
        routeOnlineOffenseAction(worlds[seat], message, plays[seat], seat,
          (action, play) => worlds[seat].shootOffense(play.passLane ?? play.offenseLane, action.timing));
      } else if (message.type === 'round_result') {
        scoreboardScores[seat] = [...states[seat].scores];
      }
    });
  }

  await server.advanceRoomTo(pair.code, 3_001);
  const room = server.rooms.get(pair.code);
  const offenseSeat = room.roles.offense, defenseSeat = room.roles.defense;
  clients[offenseSeat].pick(1);
  clients[defenseSeat].pick(2);
  clients[offenseSeat].lock();
  clients[defenseSeat].lock();
  await flush();

  const round = room.roundIndex, passLane = room.round.openLane;
  const passTime = (room.round.openWindow.start + room.round.openWindow.end) / 2;
  assert.equal(worlds[0].tactics.length, 1);
  assert.equal(worlds[1].tactics.length, 1);
  assert.equal(worlds[0].tactics[0].options.team, worlds[1].tactics[0].options.team,
    'both clients must assign the possession to the same fixed home/away roster');
  assert.equal(plays[0].offenseLane, plays[1].offenseLane, 'both clients must derive the carrier lane from the same server pick');
  assert.deepEqual(plays.map((play) => play.picks), [room.round.picks, room.round.picks]);
  assert.equal(plays[0].team, plays[1].team, 'both clients must select the same seat-owned offense roster');
  assert.deepEqual(plays.map((play) => play.offensePick), [room.round.picks[offenseSeat], room.round.picks[offenseSeat]]);
  assert.deepEqual(plays.map((play) => play.defensePick), [room.round.picks[defenseSeat], room.round.picks[defenseSeat]]);
  assert.equal(plays[0].carrierNumber, ONLINE_TEAM_NUMBERS[plays[0].team][1]);
  assert.equal(plays[1].carrierNumber, plays[0].carrierNumber, 'both views use the exact same ball-carrier jersey');
  assert.equal(worlds[offenseSeat].tactics[0].options.team, offenseSeat === 0 ? 'us' : 'them');
  assert.equal(onlineTeamForSeat(offenseSeat), worlds[offenseSeat].tactics[0].options.team);
  assert.equal(ONLINE_TEAM_NUMBERS[worlds[0].tactics[0].options.team][1], ONLINE_TEAM_NUMBERS[worlds[1].tactics[0].options.team][1],
    'the ball carrier has the same jersey number in both client lineups');
  assert.equal(worlds[offenseSeat].tactics[0].options.autoPass, true);
  assert.equal(worlds[defenseSeat].tactics[0].options.autoPass, false);
  worlds[offenseSeat].passOffense(passLane - 1, passTime);
  assert.equal(clients[offenseSeat].offenseAction({ round, kind: 'pass', lane: passLane, passTime }), true);
  await flush();
  assert.deepEqual(worlds[defenseSeat].passes, [{ lane: passLane - 1, passTime }]);

  worlds[offenseSeat].shootOffense(passLane - 1, 'perfect');
  assert.equal(clients[offenseSeat].offenseAction({ round, kind: 'shot', timing: 'perfect' }), true);
  await flush();
  assert.deepEqual(worlds[defenseSeat].shots, [{ lane: passLane - 1, timing: 'perfect' }]);
  clients[offenseSeat].reportTiming({ round, passLane, passTime, shotProgress: 0.5 });
  clients[defenseSeat].reportTiming({ round, defenseTiming: 'normal' });
  await flush();

  const result = states[offenseSeat].lastResult;
  assert.equal(result.outcome, 'score');
  assert.equal(result.passLane, passLane);
  assert.equal(result.passOpen, true);
  assert.equal(result.openLane, passLane);
  assert.ok(states[0].scores[offenseSeat] > 0);
  assert.deepEqual(states[0].scores, states[1].scores);
  assert.deepEqual(states[0].scores, result.scores, 'both clients apply the server-authoritative score array');
  assert.deepEqual(scoreboardScores, [result.scores, result.scores], 'both clients refresh the same home/away scoreboard from the result');
  clients.forEach((client) => client.close());
});

test('both clients acknowledge completed shot playback before the server starts another call', async () => {
  const server = new LocalDuelServer();
  const pair = await quickPair(server);
  const clients = [pair.first, pair.second];
  const states = clients.map((client) => createOnlineGame({ seat: client.ownSeat, nickname: 'PLAYER', opponent: 'RIVAL' }));
  clients.forEach((client, seat) => client.on('state', (message) => applyOnlineMessage(states[seat], message, server.clock.now)));
  await server.advanceRoomTo(pair.code, 3_001);
  const room = server.rooms.get(pair.code);
  const round = room.roundIndex;
  const offense = room.roles.offense, defense = room.roles.defense;

  clients[0].pick(1); clients[1].pick(2);
  clients[0].lock(); clients[1].lock();
  clients[offense].reportTiming({ round, shotProgress: 0.5 });
  clients[defense].reportTiming({ round, defenseTiming: 'normal' });
  await flush();
  assert.equal(room.phase, 'result');
  assert.equal(states[0].lastResult.round, round);
  assert.equal(states[1].lastResult.round, round);

  assert.equal(clients[0].roundAnimationDone(round), true);
  await flush();
  assert.equal(room.phase, 'result', 'one completed animation must not advance both clients');
  assert.equal(clients[1].roundAnimationDone(round), true);
  await flush();
  assert.equal(room.phase, 'call');
  assert.equal(room.roundIndex, round + 1);
  clients.forEach((client) => client.close());
});

test('two skewed clients follow server clocks, roles, and scores across alternating rounds', async () => {
  const server = new LocalDuelServer();
  const clockSkews = [-175, 260];
  const pair = await quickPair(server, clockSkews.map((skew) => ({ now: () => server.clock.now + skew })));
  const clients = [pair.first, pair.second];
  const localNow = clients.map((_, seat) => () => server.clock.now + clockSkews[seat]);
  const states = clients.map((client) => createOnlineGame({ seat: client.ownSeat, nickname: 'PLAYER', opponent: 'RIVAL' }));
  const errors = clients.map((client) => capture(client, 'error'));
  const tacticsBySeat = [[], []];
  clients.forEach((client, seat) => client.on('state', (message) => {
    applyOnlineMessage(states[seat], message, localNow[seat]());
    if (message.type === 'round_play') tacticsBySeat[seat].push(onlineTacticOptions(message, message.roles.offense === seat));
  }));
  clients.forEach((client) => assert.equal(client.syncTime(), true));
  await flush();

  for (let seat = 0; seat < 2; seat++) {
    assert.equal(states[seat].serverOffset, -clockSkews[seat]);
    assert.equal(localNow[seat]() + states[seat].serverOffset, server.clock.now);
  }

  await server.advanceRoomTo(pair.code, 3_001);
  const room = server.rooms.get(pair.code);
  for (let completed = 0; completed < 4; completed++) {
    const round = room.roundIndex;
    const offenseSeat = room.roles.offense, defenseSeat = room.roles.defense;
    assert.equal(offenseSeat, completed % 2);
    assert.equal(room.phase, 'call');
    for (let seat = 0; seat < 2; seat++) {
      assert.equal(states[seat].phase, 'call');
      assert.equal(states[seat].round, round);
      assert.deepEqual(states[seat].roles, room.roles);
      assert.equal(states[seat].deadline, room.deadline);
      assert.equal(localNow[seat]() + states[seat].serverOffset, server.clock.now);
    }

    clients[offenseSeat].pick(1);
    clients[defenseSeat].pick(2);
    clients[offenseSeat].lock();
    clients[defenseSeat].lock();
    await flush();
    assert.equal(room.phase, 'play', JSON.stringify(errors.map((entries) => entries.map(({ code }) => code))));
    assert.equal(states[0].phase, 'play');
    assert.equal(states[1].phase, 'play');
    assert.deepEqual(states[0].roles, states[1].roles);
    assert.equal(tacticsBySeat[0][completed].team, onlineTeamForSeat(offenseSeat));
    assert.equal(tacticsBySeat[1][completed].team, onlineTeamForSeat(offenseSeat));
    assert.equal(ONLINE_TEAM_NUMBERS[tacticsBySeat[0][completed].team][1], ONLINE_TEAM_NUMBERS[tacticsBySeat[1][completed].team][1]);

    const passLane = room.round.openLane;
    const passTime = (room.round.openWindow.start + room.round.openWindow.end) / 2;
    assert.equal(clients[offenseSeat].offenseAction({ round, kind: 'pass', lane: passLane, passTime }), true);
    if (completed === 0) {
      clients[offenseSeat].offenseAction({ round, kind: 'pass', lane: passLane, passTime });
      await flush();
      assert.equal(errors[offenseSeat].some((error) => error.code === 'invalid_pass_action'), true);
    }
    assert.equal(clients[offenseSeat].offenseAction({ round, kind: 'shot', timing: 'perfect' }), true);
    await flush();
    assert.deepEqual(states[defenseSeat].roundData.offenseActions.map(({ kind }) => kind), ['pass', 'shot']);
    clients[offenseSeat].reportTiming({ round, passLane, passTime, shotProgress: 0.5 });
    clients[defenseSeat].reportTiming({ round, defenseTiming: 'normal' });
    await flush();
    assert.equal(room.phase, 'result');

    assert.equal(states[0].lastResult.round, round);
    assert.equal(states[1].lastResult.round, round);
    assert.ok(states[0].scores.some((score) => score > 0));
    assert.deepEqual(states[0].scores, states[1].scores);
    assert.deepEqual(states[0].scores, room.players.map((player) => player.score));
    server.clock.now += 1_300;
    assert.equal(clients[0].roundAnimationDone(round), true, JSON.stringify(errors[0].map(({ code }) => code)));
    assert.equal(clients[1].roundAnimationDone(round), true);
    await flush();
    assert.equal(room.phase, 'call', JSON.stringify(errors.map((entries) => entries.map(({ code }) => code))));
    assert.equal(room.roundIndex, round + 1);
    assert.equal(states[0].round, room.roundIndex);
    assert.equal(states[1].round, room.roundIndex);
    assert.deepEqual(states[0].roles, room.roles);
    assert.deepEqual(states[1].roles, room.roles);
    assert.equal(states[0].deadline, room.deadline);
    assert.equal(states[1].deadline, room.deadline);
    for (let seat = 0; seat < 2; seat++) assert.equal(localNow[seat]() + states[seat].serverOffset, server.clock.now);
  }
  assert.equal(errors.flat().some((error) => error.code === 'invalid_offense_action'), false);
  clients.forEach((client) => client.close());
});

test('quick match emits fallback_ai at 15 seconds using the fake clock', async () => {
  const server = new LocalDuelServer();
  const client = clientFor(server);
  const fallback = capture(client, 'fallback_ai');
  client.quickMatch('ACE');
  await until(() => server.lobby.quickQueue.length === 1, 'quick queue entry');

  await server.advanceLobby(14_999);
  assert.equal(fallback.length, 0);
  await server.advanceLobby(15_000);
  assert.deepEqual(fallback, [{ nickname: 'ACE' }]);
  client.close();
});

test('private room CREATE and JOIN share a code, match both players, and stay out of PRO ROOMS', async () => {
  const server = new LocalDuelServer();
  const host = clientFor(server);
  const friend = clientFor(server);
  const hostCodes = capture(host, 'room_code');
  const hostMatches = capture(host, 'matched');
  const friendMatches = capture(friend, 'matched');
  const proRooms = capture(friend, 'pro_rooms');

  host.createRoom('JRD');
  await until(() => hostCodes.length === 1 && host.room, 'private room creation');
  const code = hostCodes[0].code;
  assert.match(code, /^[A-HJ-NP-Z]{4}$/);
  friend.listProRooms();
  await until(() => proRooms.length === 1, 'private room excluded from pro list');
  assert.deepEqual(proRooms[0].rooms, []);

  friend.joinRoom(code, 'ACE');
  await until(() => hostMatches.length === 1 && friendMatches.length === 1, 'private room matching');
  await until(() => host.room && friend.room && server.rooms.get(code)?.players.every((player) => player.nickname), 'both private room seats');
  assert.equal(hostMatches[0].seat, 0);
  assert.equal(friendMatches[0].seat, 1);
  assert.equal(hostMatches[0].opponent, 'ACE');
  assert.equal(friendMatches[0].opponent, 'JRD');
  host.close();
  friend.close();
});

test('game_ended is ignored as an expected post-match report error', async () => {
  const server = new LocalDuelServer();
  const { first } = await quickPair(server);
  const errors = capture(first, 'error');

  first.room.socket.deliver({ type: 'error', code: 'game_ended' });
  assert.deepEqual(errors, []);
  first.close();
});

test('challenge room codes, room listings, and queue positions follow the server lobby', async () => {
  const server = new LocalDuelServer();
  const host = clientFor(server);
  const firstChallenger = clientFor(server);
  const secondChallenger = clientFor(server);
  const thirdChallenger = clientFor(server);
  const roomCodes = capture(host, 'room_code');
  const rooms = capture(secondChallenger, 'pro_rooms');
  const positions = capture(secondChallenger, 'queue_position');
  const thirdPositions = capture(thirdChallenger, 'queue_position');
  const matches = capture(firstChallenger, 'matched');
  const hostMatches = capture(host, 'matched');
  const hostErrors = capture(host, 'error');

  host.hostProRoom('Jordan', 'private-admin-code-9', 'JRD');
  await until(() => roomCodes.length === 1 && host.room, 'host room creation');
  const code = roomCodes[0].code;
  assert.match(code, /^[A-HJ-NP-Z]{4}$/);
  assert.equal(hostErrors.length, 0);
  assert.equal(server.rooms.get(code).players[0].nickname, 'JRD');
  secondChallenger.listProRooms();
  await until(() => rooms.length === 1, 'pro room list');
  assert.equal(rooms[0].rooms[0].playerName, 'Jordan');

  firstChallenger.joinProQueue(code, 'ABC');
  await until(() => matches.length === 1 && firstChallenger.room, 'first challenger match');
  assert.equal(hostMatches[0].nickname, 'ABC');
  secondChallenger.joinProQueue(code, 'XYZ');
  await until(() => positions.length >= 1, 'queue position');
  assert.deepEqual(positions.at(-1), { code, position: 1 });
  assert.equal(server.lobby.challenges[code].queue[0].nickname, 'XYZ');
  thirdChallenger.joinProQueue(code, 'QRS');
  await until(() => thirdPositions.length >= 1, 'second queue position');
  assert.deepEqual(thirdPositions.at(-1), { code, position: 2 });
  secondChallenger.cancelQueue();
  await until(() => thirdPositions.at(-1)?.position === 1, 'updated queue position');
  assert.deepEqual(thirdPositions.at(-1), { code, position: 1 });
  host.close();
  firstChallenger.close();
  secondChallenger.close();
  thirdChallenger.close();
});

test('a disconnected challenge host removes the public room and notifies queued challengers after 60 seconds', async () => {
  const server = new LocalDuelServer();
  const host = clientFor(server);
  const activeChallenger = clientFor(server);
  const queuedChallenger = clientFor(server);
  const roomCodes = capture(host, 'room_code');
  const matched = capture(activeChallenger, 'matched');
  const closed = capture(queuedChallenger, 'state');
  const listings = capture(queuedChallenger, 'pro_rooms');

  host.hostProRoom('Jordan', 'private-admin-code-9', 'JRD');
  await until(() => roomCodes.length === 1 && host.room, 'challenge host room');
  const code = roomCodes[0].code;
  activeChallenger.joinProQueue(code, 'ACE');
  await until(() => matched.length === 1 && activeChallenger.room, 'active challenger');
  queuedChallenger.joinProQueue(code, 'BOB');
  await until(() => server.lobby.challenges[code].queue.length === 1, 'queued challenger');
  host.close();

  assert.equal(server.lobby.challenges[code].ownerDisconnectedAt, 0);
  await server.advanceLobby(59_999);
  assert.ok(server.lobby.challenges[code]);
  queuedChallenger.listProRooms();
  await until(() => listings.length === 1, 'room remains public during grace');
  assert.equal(listings[0].rooms.some((room) => room.code === code), true);

  await server.advanceLobby(60_000);
  await until(() => closed.some((message) => message.type === 'challenge_closed'), 'queued challenger notification');
  assert.equal(server.lobby.challenges[code], undefined);
  assert.equal(server.lobby.rooms[code], undefined);
  queuedChallenger.listProRooms();
  await until(() => listings.length === 2, 'room removed from public list');
  assert.equal(listings[1].rooms.some((room) => room.code === code), false);
  activeChallenger.close();
  queuedChallenger.close();
});

test('peek hides an upright opponent route, reveals a turned route, and huddle rejects picks', async () => {
  const server = new LocalDuelServer();
  const pair = await quickPair(server);
  const clients = [pair.first, pair.second];
  const bySeat = clients.sort((a, b) => a.ownSeat - b.ownSeat);
  const peeker = bySeat[0];
  const target = bySeat[1];
  const states = [
    createOnlineGame({ seat: 0, nickname: 'ONE', opponent: 'TWO' }),
    createOnlineGame({ seat: 1, nickname: 'TWO', opponent: 'ONE' }),
  ];
  const targetStates = capture(target, 'state');
  clients.forEach((client) => client.on('state', (message) => applyOnlineMessage(states[client.ownSeat], message, server.clock.now)));
  const peekResults = capture(peeker, 'peek_result');
  await server.advanceRoomTo(pair.code, 3_001);

  assert.equal(canPickOnlineCard(states[1]), true);
  target.pick(2);
  peeker.peek(true);
  assert.deepEqual(peekResults.at(-1), { valid: false, target: 1, lane: null, at: 3_001 });
  assert.equal(states[0].peek.valid, false);
  peeker.peek(false);
  target.huddle(true);
  assert.equal(canPickOnlineCard(states[1]), false);
  peeker.peek(true);
  assert.deepEqual(peekResults.at(-1), { valid: true, target: 1, lane: 2, at: 3_001 });
  assert.deepEqual(states[0].peek, { valid: true, lane: 2 });
  assert.equal(onlineEnergy(states[1], 5_001), 50);
  target.pick(3);
  await flush();
  const huddleRejection = targetStates.find((message) => message.type === 'choice_result' && message.accepted === false);
  assert.equal(huddleRejection.reason, 'huddle_locked');
  assert.equal(server.rooms.get(pair.code).players[1].lane, 2);
  await server.advanceRoomTo(pair.code, 5_001);
  target.huddle(false);
  assert.equal(states[1].players[1].energy, 50);
  assert.equal(states[0].players[1].turned, false);
  assert.equal(states[0].peek.valid, false);
  assert.equal(states[0].peekReadLane, 2);
  peeker.peek(false);
  peeker.pick(1);
  target.lock(); peeker.lock();
  const passTime = (states[0].roundData.openWindow.start + states[0].roundData.openWindow.end) / 2;
  peeker.offenseAction({ round: 1, kind: 'pass', lane: states[0].roundData.openLane, passTime });
  peeker.offenseAction({ round: 1, kind: 'shot', timing: 'perfect' });
  peeker.reportTiming({ round: 1, passLane: states[0].roundData.openLane, passTime, shotProgress: 0.5 });
  target.reportTiming({ round: 1, defenseTiming: 'normal' });
  assert.equal(states[0].readAttempts, 1);
  assert.equal(states[0].correctReads, 1);
  assert.equal(onlineReadRate(states[0]), 100);
  pair.first.close();
  pair.second.close();
});

test('fake turns can be used three times and the fourth is rejected', async () => {
  const server = new LocalDuelServer();
  const pair = await quickPair(server);
  const ownState = createOnlineGame({ seat: pair.first.ownSeat, nickname: 'ONE', opponent: 'TWO' });
  pair.first.on('state', (message) => applyOnlineMessage(ownState, message, server.clock.now));
  const errors = capture(pair.first, 'error');
  await server.advanceRoomTo(pair.code, 3_001);

  for (let use = 0; use < 3; use++) {
    assert.equal(pair.first.fakeTurn(), true);
    await server.advanceRoomTo(pair.code, server.clock.now + 400);
  }
  assert.equal(server.rooms.get(pair.code).players[0].fakeTurns, 0);
  assert.equal(ownState.players[0].fakeTurns, 0);
  assert.equal(pair.first.fakeTurn(), true);
  assert.equal(errors.at(-1).code, 'fake_turn_unavailable');
  pair.first.close();
  pair.second.close();
});

test('a dropped room socket reconnects with its ticket into the same active game', async () => {
  const server = new LocalDuelServer();
  const pair = await quickPair(server);
  const room = server.rooms.get(pair.code);
  const onlineState = createOnlineGame({ seat: pair.first.ownSeat, nickname: 'ONE', opponent: 'TWO' });
  pair.first.on('state', (message) => applyOnlineMessage(onlineState, message, server.clock.now));
  await server.advanceRoomTo(pair.code, 3_001);
  room.players[0].score = 7;
  room.players[1].score = 5;
  room.players[0].techFouls = 1;
  const reconnected = capture(pair.first, 'state');
  const opponentDisconnects = capture(pair.second, 'opponent_disconnected');
  pair.first.pick(1); pair.second.pick(2);
  pair.first.lock(); pair.second.lock();
  const passTime = (onlineState.roundData.openWindow.start + onlineState.roundData.openWindow.end) / 2;
  pair.first.offenseAction({ round: onlineState.round, kind: 'pass', lane: onlineState.roundData.openLane, passTime });

  pair.first.room.socket.serverClose();
  await flush();
  assert.equal(room.players[0].connected, false);
  assert.equal(opponentDisconnects.length, 1);
  await server.clock.advance(250);

  assert.equal(server.rooms.get(pair.code), room);
  assert.equal(room.players[0].connected, true);
  assert.ok(reconnected.some((event) => event.type === 'reconnected'));
  const snapshot = reconnected.find((event) => event.type === 'snapshot');
  assert.ok(snapshot);
  assert.equal(snapshot.phase, room.phase);
  assert.equal(snapshot.players[0].nickname, room.players[0].nickname);
  assert.deepEqual(onlineState.scores, [7, 5]);
  assert.equal(onlineState.round, room.roundIndex);
  assert.equal(onlineState.phase, room.phase);
  assert.equal(onlineState.roundData.openLane, room.round.openLane);
  assert.deepEqual(onlineState.roundData.openWindow, room.round.openWindow);
  assert.equal(onlineState.roundData.playSeed, room.round.playSeed);
  assert.deepEqual(onlineState.roundData.offenseActions.map((action) => action.kind), ['pass']);
  assert.equal(onlineState.techFouls[0], 1);
  pair.first.close();
  pair.second.close();
});

test('both clients complete the full match and receive game_over', async () => {
  const server = new LocalDuelServer();
  const pair = await quickPair(server);
  const gameOvers = [capture(pair.first, 'game_over'), capture(pair.second, 'game_over')];
  const onlineStates = [
    createOnlineGame({ seat: 0, nickname: 'ONE', opponent: 'TWO' }),
    createOnlineGame({ seat: 1, nickname: 'TWO', opponent: 'ONE' }),
  ];
  for (const client of [pair.first, pair.second]) {
    client.on('state', (state) => {
      applyOnlineMessage(onlineStates[client.ownSeat], state, server.clock.now);
      if (state.type === 'round_call') {
        client.pick(client.ownSeat + 1);
        client.lock();
      } else if (state.type === 'round_play') {
        if (state.roles.offense === client.ownSeat) {
          const passTime = (onlineStates[client.ownSeat].roundData.openWindow.start + onlineStates[client.ownSeat].roundData.openWindow.end) / 2;
          client.offenseAction({ round: state.round, kind: 'pass', lane: onlineStates[client.ownSeat].roundData.openLane, passTime });
          client.offenseAction({ round: state.round, kind: 'shot', timing: 'perfect' });
          client.reportTiming({ round: state.round, passLane: onlineStates[client.ownSeat].roundData.openLane, passTime, shotProgress: 0.5 });
        }
        else client.reportTiming({ round: state.round, defenseTiming: 'normal' });
      }
    });
  }

  await server.advanceRoomTo(pair.code, 3_001);
  const room = server.rooms.get(pair.code);
  await server.advanceRoomTo(pair.code, room.gameEndAt);
  assert.equal(room.phase, 'ended');
  assert.equal(room.endReason, 'clock');
  assert.ok(room.roundIndex >= 12);
  assert.equal(gameOvers[0].length, 1);
  assert.equal(gameOvers[1].length, 1);
  assert.equal(gameOvers[0][0].reason, 'clock');
  for (const state of onlineStates) {
    assert.equal(state.phase, 'ended');
    assert.equal(state.round, room.roundIndex);
    assert.deepEqual(state.scores, room.players.map((player) => player.score));
    assert.deepEqual(state.players.map((player) => player.turned), room.players.map((player) => player.turned));
    assert.deepEqual(state.techFouls, room.players.map((player) => player.techFouls));
    assert.deepEqual(state.result.scores, state.scores);
  }
  pair.first.close();
  pair.second.close();
});

test('online results bypass the local leaderboard save path', () => {
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  const end = main.match(/function end\(\) \{[\s\S]*?\n\}/)?.[0];
  const saveName = main.match(/function saveName\(\) \{[\s\S]*?\n\}/)?.[0];
  assert.match(end, /if \(G\.online\) return endOnlineMatch/);
  assert.match(saveName, /if \(saved \|\| G\.online\) return/);
});

test('online call resets offense UI and court clicks use the online role', () => {
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  const uiSource = readFileSync(new URL('../src/ui.js', import.meta.url), 'utf8');
  const css = readFileSync(new URL('../style.css', import.meta.url), 'utf8');
  const newGame = main.match(/function newOnlineGame\(\) \{[\s\S]*?\n\}/)?.[0];
  const call = main.match(/function startOnlineCall\(message\) \{[\s\S]*?\n\}/)?.[0];
  const press = main.match(/function courtPress\(e\) \{[\s\S]*?\n\}/)?.[0];
  const play = main.match(/function startOnlinePlay\(message, reported = false\) \{[\s\S]*?\n\}/)?.[0];
  const score = main.match(/function renderOnlineScore\(\) \{[\s\S]*?\n\}/)?.[0];
  const setCall = uiSource.match(/export function setCall\(type, phase, power, round = 0\) \{[\s\S]*?\n\}/)?.[0];
  const choiceStatus = main.match(/case 'choice_result': \{[\s\S]*?\n    \}/)?.[0];
  assert.match(call, /ui\.setOffenseMode\(null\); ui\.setShotTiming\(0, false\)/);
  assert.match(call, /G\.offenseStage = null/);
  assert.match(call, /G\.timingStage = null/);
  assert.match(call, /G\.shotStart = -1/);
  assert.match(press, /G\.online \? G\.online\.roles\.offense === G\.online\.seat : play\(G\.r\)\.type === 'off'/);
  assert.match(press, /world\.laneAtScreen\(e\.clientX, e\.clientY, team\)/, 'court selection must hit-test the locally controlled seat team');
  assert.match(newGame, /ui\.setCall\(online\.roles\.offense === online\.seat \? 'off' : 'def'/);
  assert.match(play, /if \(!ownOffense\) \{\s*ui\.setOffenseMode\(null\)/);
  assert.match(play, /const activePlay = G\.onlinePlay/);
  assert.match(main, /G\.onlinePlay !== play \|\| online\.round !== play\.round/);
  assert.match(choiceStatus, /CHOICE SENT/);
  assert.match(choiceStatus, /CHOICE EXPIRED/);
  assert.match(readFileSync(new URL('../src/net.js', import.meta.url), 'utf8'), /'pick', 'lock', 'ready', 'choice_result'/);
  assert.match(setCall, /el\.card\.forEach\([\s\S]*?LANES\[i\]/, 'every server role change must rebuild lane labels, not preserve a previous round action');
  assert.match(main, /function traceOnlineRoundControls\(message, stage\)/, 'onlineTrace should record the received roles and visible button group');
  assert.match(css, /#onlineButtons\{[^}]*position:fixed[^}]*top:/, 'HUDDLE/FAKE controls must occupy a separate area from the bottom card row');
  assert.match(uiSource, /onlineButtonLabels\(el\.cards\.classList\.contains\('def'\) \? 'def' : 'off', stage\)/);
  assert.match(call, /onlineTeamForSeat\(message\.roles\.offense\)/);
  assert.match(call, /world\.formation\(formationTeam, 0\.65, message\.round, true\)/, 'both clients immediately take possession with the same round seed');
  assert.match(play, /onlinePlayAssignments\(message\)/, 'round_play roles and picks are authoritative for possession mapping');
  assert.match(play, /team: assignments\.team/);
  assert.match(score, /ui\.setScore\(scores\[0\], scores\[1\]/, 'online score order is fixed to home then away');
  assert.match(score, /ui\.setOnlinePlayers\(online\.players\[0\]\.displayName, online\.players\[1\]\.displayName, online\.seat\)/);
  assert.match(score, /\[online:main\] scoreboard/);
  assert.match(main, /const readyResult = queueOnlineRoundResult\(play, message\)/);
  assert.match(main, /world\.ensureShotAnimation\(lane, message\.outcome === 'score'/);
  assert.match(main, /onComplete: \(\) => finishOnlineShot\(play\)/);
  assert.match(main, /renderOnlineScore\(\);[\s\S]*?animation acknowledgement sent/);
  assert.match(uiSource, /setOnlineEnergy\(value, usable = false\)/);
  assert.match(css, /#energy\.charging/);
  assert.match(css, /#energy\.ready[^{]*\{[^}]*animation:energyReady/);
  assert.match(css, /\.card\.power\.ready\{[^}]*animation:pwReady/);
});

test('argument validation, event unsubscription, and the 20-message rolling limit are enforced', async () => {
  const server = new LocalDuelServer();
  const client = clientFor(server);
  const errors = capture(client, 'error');
  let roomLists = 0;
  const unsubscribe = client.on('pro_rooms', () => roomLists++);
  await flush();

  assert.equal(client.quickMatch('FOUR'), false);
  assert.equal(client.pick(0), false);
  assert.equal(client.reportTiming({ shotProgress: 2 }), false);
  for (let message = 0; message < 20; message++) assert.equal(client.listProRooms(), true);
  assert.equal(client.listProRooms(), false);
  assert.equal(errors.at(-1).code, 'rate_limited');
  assert.equal(roomLists, 20);
  unsubscribe();
  assert.equal(errors.some((error) => error.code === 'invalid_nickname'), true);

  server.clock.now += 1_000;
  assert.equal(client.listProRooms(), true);
  assert.equal(roomLists, 20);
  client.close();
});

test('connection retry uses increasing delays and stops after five attempts', async () => {
  const clock = new FakeClock();
  const sockets = [];
  class FailingSocket {
    constructor(url) {
      this.url = url;
      this.readyState = 0;
      this.listeners = new Map();
      sockets.push({ socket: this, at: clock.now });
      queueMicrotask(() => {
        this.readyState = 1;
        this.dispatch('open', {});
        queueMicrotask(() => {
          this.readyState = 3;
          this.dispatch('close', { code: 1006 });
        });
      });
    }

    addEventListener(type, callback) {
      if (!this.listeners.has(type)) this.listeners.set(type, new Set());
      this.listeners.get(type).add(callback);
    }

    dispatch(type, event) {
      for (const callback of [...(this.listeners.get(type) ?? [])]) callback(event);
    }

    send() {}
    close() { this.readyState = 3; }
  }

  const client = new DuelClient({
    url: 'wss://retry.test',
    createSocket: (url) => new FailingSocket(url),
    now: () => clock.now,
    setTimeout: clock.setTimeout.bind(clock),
    clearTimeout: clock.clearTimeout.bind(clock),
    reconnectDelay: 10,
  });
  await flush();
  for (const delay of [10, 20, 40, 80, 160]) await clock.advance(delay);
  assert.equal(sockets.length, 6);
  assert.deepEqual(sockets.map((entry) => entry.at), [0, 10, 30, 70, 150, 310]);
  await clock.advance(10_000);
  assert.equal(sockets.length, 6);
  client.close();
});