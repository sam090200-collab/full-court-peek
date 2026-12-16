export const ROOM_CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
export const LOBBY_RULES = Object.freeze({ quickMatchMs: 15_000, privateRoomMs: 600_000, challengeHostGraceMs: 60_000, messagesPerSecond: 20, maxMessageBytes: 2_048 });

const validNickname = (value) => typeof value === 'string' && /^[A-Za-z]{1,3}$/.test(value);
const normalizeNickname = (value) => value.toUpperCase();
const validCode = (value) => typeof value === 'string' && /^[A-HJ-NP-Z]{4}$/.test(value);

function send(events, to, type, data = {}) {
  events.push({ to, type, data });
}

export function createLobby() {
  return {
    quickQueue: [],
    rooms: {},
    tickets: {},
    challenges: {},
  };
}

function createRoomCode(lobby, random = Math.random) {
  for (let attempt = 0; attempt < 10_000; attempt++) {
    let code = '';
    for (let index = 0; index < 4; index++) {
      code += ROOM_CODE_ALPHABET[Math.min(ROOM_CODE_ALPHABET.length - 1, Math.floor(random() * ROOM_CODE_ALPHABET.length))];
    }
    if (!lobby.rooms[code]) return code;
  }
  throw new Error('Unable to allocate a unique room code');
}

function makeTicket(lobby, roomCode, seat, nickname, connectionId, ticketFactory) {
  let token = ticketFactory ? ticketFactory() : `${Math.random().toString(36).slice(2)}${Math.random().toString(36).slice(2)}`;
  while (!token || lobby.tickets[token]) token = ticketFactory ? ticketFactory() : `${Math.random().toString(36).slice(2)}${Math.random().toString(36).slice(2)}`;
  lobby.tickets[token] = { roomCode, seat, nickname, connectionId };
  return token;
}

function quickMatch(lobby, connectionId, nickname, opponent, now, events, options) {
  const code = createRoomCode(lobby, options.random);
  lobby.rooms[code] = { kind: 'quick', createdAt: now, players: [opponent.nickname, nickname] };
  const firstTicket = makeTicket(lobby, code, 0, opponent.nickname, opponent.connectionId, options.ticketFactory);
  const secondTicket = makeTicket(lobby, code, 1, nickname, connectionId, options.ticketFactory);
  send(events, opponent.connectionId, 'quick_matched', {
    code, seat: 0, ticket: firstTicket, nickname: opponent.nickname, opponent: nickname,
  });
  send(events, connectionId, 'quick_matched', {
    code, seat: 1, ticket: secondTicket, nickname, opponent: opponent.nickname,
  });
}

export function advanceLobby(lobby, now) {
  const events = [];
  const waiting = [];
  for (const entry of lobby.quickQueue) {
    if (entry.deadline <= now) send(events, entry.connectionId, 'fallback_ai', { nickname: entry.nickname });
    else waiting.push(entry);
  }
  lobby.quickQueue = waiting;
  for (const [code, room] of Object.entries(lobby.rooms)) {
    if (room.kind !== 'private' || room.matched || room.expiresAt > now) continue;
    delete lobby.rooms[code];
    for (const [token, ticket] of Object.entries(lobby.tickets)) {
      if (ticket.roomCode === code) delete lobby.tickets[token];
    }
    send(events, room.ownerConnectionId, 'room_expired', { code });
  }
  for (const [code, challenge] of Object.entries(lobby.challenges)) {
    if (challenge.ownerDisconnectedAt == null || challenge.ownerDisconnectedAt + LOBBY_RULES.challengeHostGraceMs > now) continue;
    for (const challenger of challenge.queue) send(events, challenger.connectionId, 'challenge_closed', { code });
    delete lobby.challenges[code];
    delete lobby.rooms[code];
    for (const [token, ticket] of Object.entries(lobby.tickets)) {
      if (ticket.roomCode === code) delete lobby.tickets[token];
    }
  }
  return events;
}

function cleanPlayerName(value) {
  if (typeof value !== 'string') return null;
  const name = value.trim();
  if (!name || name.length > 32 || /[\u0000-\u001f\u007f]/.test(name)) return null;
  return name;
}

function publicChallenge(challenge) {
  const leaderboard = Object.values(challenge.leaderboard)
    .sort((a, b) => b.wins - a.wins || b.pointsFor - a.pointsFor || a.nickname.localeCompare(b.nickname));
  return {
    code: challenge.code,
    playerName: challenge.playerName,
    status: challenge.active ? 'playing' : 'open',
    queued: challenge.queue.length,
    games: challenge.games,
    leaderboard,
  };
}

function updateQueuePositions(events, challenge) {
  challenge.queue.forEach((entry, index) => {
    send(events, entry.connectionId, 'challenge_queue_position', { code: challenge.code, position: index + 1 });
  });
}

function activateNextChallenger(lobby, challenge, now, events, options) {
  const next = challenge.queue.shift();
  updateQueuePositions(events, challenge);
  if (!next) {
    challenge.active = null;
    send(events, challenge.ownerConnectionId, 'challenge_waiting', { code: challenge.code });
    return null;
  }
  challenge.matchSerial++;
  challenge.active = { ...next, matchId: challenge.matchSerial };
  const ticket = makeTicket(lobby, challenge.code, 1, next.nickname, next.connectionId, options.ticketFactory);
  lobby.rooms[challenge.code] = { kind: 'challenge', challengeCode: challenge.code, createdAt: now };
  send(events, next.connectionId, 'challenge_matched', {
    code: challenge.code,
    seat: 1,
    ticket,
    nickname: next.nickname,
    opponent: challenge.playerName,
    matchId: challenge.active.matchId,
  });
  send(events, challenge.ownerConnectionId, 'challenge_opponent', {
    code: challenge.code,
    nickname: next.nickname,
    matchId: challenge.active.matchId,
  });
  return challenge.active;
}

export function lobbyAction(lobby, connectionId, action, now, options = {}) {
  const events = advanceLobby(lobby, now);
  if (!action || typeof action !== 'object' || Array.isArray(action)) {
    send(events, connectionId, 'error', { code: 'invalid_action' });
    return events;
  }
  const randomOptions = { random: options.random ?? Math.random, ticketFactory: options.ticketFactory };
  switch (action.type) {
    case 'quick_join': {
      if (!validNickname(action.nickname)) {
        send(events, connectionId, 'error', { code: 'invalid_nickname' });
        return events;
      }
      if (lobby.quickQueue.some((entry) => entry.connectionId === connectionId)) {
        send(events, connectionId, 'error', { code: 'already_queued' });
        return events;
      }
      const nickname = normalizeNickname(action.nickname);
      const opponentIndex = lobby.quickQueue.findIndex((entry) => entry.connectionId !== connectionId);
      if (opponentIndex >= 0) {
        const [opponent] = lobby.quickQueue.splice(opponentIndex, 1);
        quickMatch(lobby, connectionId, nickname, opponent, now, events, randomOptions);
      } else {
        const deadline = now + LOBBY_RULES.quickMatchMs;
        lobby.quickQueue.push({ connectionId, nickname, joinedAt: now, deadline });
        send(events, connectionId, 'quick_queued', { deadline });
      }
      return events;
    }
    case 'room_create': {
      if (!validNickname(action.nickname)) {
        send(events, connectionId, 'error', { code: 'invalid_nickname' });
        return events;
      }
      const code = createRoomCode(lobby, randomOptions.random);
      const nickname = normalizeNickname(action.nickname);
      const expiresAt = now + LOBBY_RULES.privateRoomMs;
      const ticket = makeTicket(lobby, code, 0, nickname, connectionId, randomOptions.ticketFactory);
      lobby.rooms[code] = { kind: 'private', createdAt: now, expiresAt, ownerConnectionId: connectionId, ownerNickname: nickname, ownerTicket: ticket, matched: false };
      send(events, connectionId, 'room_created', { code, seat: 0, ticket });
      return events;
    }
    case 'room_join': {
      if (!validNickname(action.nickname)) {
        send(events, connectionId, 'error', { code: 'invalid_nickname' });
        return events;
      }
      const room = lobby.rooms[action.code];
      if (!validCode(action.code) || !room || room.kind !== 'private') {
        send(events, connectionId, 'error', { code: 'room_not_found' });
        return events;
      }
      if (room.ownerConnectionId === connectionId) {
        send(events, connectionId, 'error', { code: 'cannot_join_self' });
        return events;
      }
      if (room.matched) {
        send(events, connectionId, 'error', { code: 'room_full' });
        return events;
      }
      const nickname = normalizeNickname(action.nickname);
      const ticket = makeTicket(lobby, action.code, 1, nickname, connectionId, randomOptions.ticketFactory);
      const ownerTicket = room.ownerTicket;
      room.matched = true;
      room.joinedAt = now;
      room.guestConnectionId = connectionId;
      room.guestNickname = nickname;
      delete room.expiresAt;
      delete room.ownerTicket;
      send(events, room.ownerConnectionId, 'room_matched', {
        code: action.code, seat: 0, ticket: ownerTicket, opponent: nickname,
      });
      send(events, connectionId, 'room_matched', {
        code: action.code, seat: 1, ticket, opponent: room.ownerNickname,
      });
      return events;
    }
    case 'challenge_create': {
      const playerName = cleanPlayerName(action.playerName);
      if (!playerName || !validNickname(action.nickname) || typeof action.managerHash !== 'string' || !/^[a-f0-9]{64}$/i.test(action.managerHash)) {
        send(events, connectionId, 'error', { code: 'invalid_challenge' });
        return events;
      }
      const code = createRoomCode(lobby, randomOptions.random);
      const challenge = {
        code,
        playerName,
        managerHash: action.managerHash.toLowerCase(),
        ownerConnectionId: connectionId,
        ownerTicket: null,
        active: null,
        queue: [],
        matchSerial: 0,
        games: 0,
        leaderboard: {},
        createdAt: now,
        ownerDisconnectedAt: null,
      };
      challenge.ownerTicket = makeTicket(lobby, code, 0, normalizeNickname(action.nickname), connectionId, randomOptions.ticketFactory);
      lobby.challenges[code] = challenge;
      lobby.rooms[code] = { kind: 'challenge', challengeCode: code, createdAt: now };
      send(events, connectionId, 'challenge_created', { code, seat: 0, ticket: challenge.ownerTicket, playerName });
      return events;
    }
    case 'challenge_list': {
      const rooms = Object.values(lobby.challenges).map(publicChallenge).sort((a, b) => a.code.localeCompare(b.code));
      send(events, connectionId, 'challenge_list', { rooms });
      return events;
    }
    case 'challenge_join': {
      if (!validNickname(action.nickname)) {
        send(events, connectionId, 'error', { code: 'invalid_nickname' });
        return events;
      }
      const challenge = lobby.challenges[action.code];
      if (!validCode(action.code) || !challenge) {
        send(events, connectionId, 'error', { code: 'room_not_found' });
        return events;
      }
      if (challenge.ownerConnectionId === connectionId) {
        send(events, connectionId, 'error', { code: 'cannot_challenge_self' });
        return events;
      }
      if (challenge.queue.some((entry) => entry.connectionId === connectionId) || challenge.active?.connectionId === connectionId) {
        send(events, connectionId, 'error', { code: 'already_queued' });
        return events;
      }
      const challenger = { connectionId, nickname: normalizeNickname(action.nickname), joinedAt: now };
      if (!challenge.active) {
        challenge.queue.push(challenger);
        activateNextChallenger(lobby, challenge, now, events, randomOptions);
      } else {
        challenge.queue.push(challenger);
        send(events, connectionId, 'challenge_queued', { code: challenge.code, position: challenge.queue.length });
        updateQueuePositions(events, challenge);
      }
      return events;
    }
    case 'challenge_leave': {
      let removed = false;
      for (const [code, room] of Object.entries(lobby.rooms)) {
        if (room.kind !== 'private' || room.matched || room.ownerConnectionId !== connectionId) continue;
        delete lobby.rooms[code];
        for (const [token, ticket] of Object.entries(lobby.tickets)) {
          if (ticket.roomCode === code) delete lobby.tickets[token];
        }
        removed = true;
      }
      for (const challenge of Object.values(lobby.challenges)) {
        const before = challenge.queue.length;
        challenge.queue = challenge.queue.filter((entry) => entry.connectionId !== connectionId);
        removed ||= challenge.queue.length !== before;
        if (challenge.queue.length !== before) updateQueuePositions(events, challenge);
      }
      const before = lobby.quickQueue.length;
      lobby.quickQueue = lobby.quickQueue.filter((entry) => entry.connectionId !== connectionId);
      removed ||= lobby.quickQueue.length !== before;
      send(events, connectionId, 'queue_left', { removed });
      return events;
    }
    default:
      send(events, connectionId, 'error', { code: 'unknown_action' });
      return events;
  }
}

export function finishChallenge(lobby, code, result, now, options = {}) {
  const events = [];
  const challenge = lobby.challenges[code];
  if (!challenge || !challenge.active) return events;
  if (result?.matchId !== undefined && result.matchId !== challenge.active.matchId) return events;
  const active = challenge.active;
  const ownerScore = Number.isFinite(result?.scores?.[0]) ? result.scores[0] : 0;
  const challengerScore = Number.isFinite(result?.scores?.[1]) ? result.scores[1] : 0;
  const getStanding = (nickname) => {
    const key = `player:${nickname}`;
    return challenge.leaderboard[key] ??= {
      nickname,
      games: 0,
      wins: 0,
      losses: 0,
      draws: 0,
      pointsFor: 0,
      pointsAgainst: 0,
    };
  };
  const owner = getStanding(challenge.playerName);
  const challenger = getStanding(active.nickname);
  owner.games++;
  challenger.games++;
  owner.pointsFor += ownerScore;
  owner.pointsAgainst += challengerScore;
  challenger.pointsFor += challengerScore;
  challenger.pointsAgainst += ownerScore;
  if (ownerScore === challengerScore) {
    owner.draws++;
    challenger.draws++;
  } else {
    const ownerWon = ownerScore > challengerScore;
    (ownerWon ? owner : challenger).wins++;
    (ownerWon ? challenger : owner).losses++;
  }
  challenge.games++;
  send(events, active.connectionId, 'challenge_result', { code, scores: [ownerScore, challengerScore], winner: ownerScore === challengerScore ? null : ownerScore > challengerScore ? 0 : 1 });
  challenge.active = null;
  activateNextChallenger(lobby, challenge, now, events, {
    random: options.random ?? Math.random,
    ticketFactory: options.ticketFactory,
  });
  return events;
}

export function verifyTicket(lobby, token, roomCode, now = Date.now()) {
  const ticket = typeof token === 'string' ? lobby.tickets[token] : null;
  if (!ticket || ticket.roomCode !== roomCode) return null;
  const room = lobby.rooms[roomCode];
  if (room?.kind === 'private' && !room.matched && room.expiresAt <= now) return null;
  return { ...ticket };
}

export function disconnectLobby(lobby, connectionId, now = Date.now()) {
  const events = [];
  lobby.quickQueue = lobby.quickQueue.filter((entry) => entry.connectionId !== connectionId);
  for (const [code, room] of Object.entries(lobby.rooms)) {
    if (room.kind !== 'private' || room.matched || room.ownerConnectionId !== connectionId) continue;
    delete lobby.rooms[code];
    for (const [token, ticket] of Object.entries(lobby.tickets)) {
      if (ticket.roomCode === code) delete lobby.tickets[token];
    }
  }
  for (const challenge of Object.values(lobby.challenges)) {
    if (challenge.ownerConnectionId === connectionId && challenge.ownerDisconnectedAt == null) challenge.ownerDisconnectedAt = now;
    const before = challenge.queue.length;
    challenge.queue = challenge.queue.filter((entry) => entry.connectionId !== connectionId);
    if (challenge.queue.length !== before) updateQueuePositions(events, challenge);
  }
  return events;
}

export function consumeRateLimit(connection, now, limit = LOBBY_RULES.messagesPerSecond, windowMs = 1_000) {
  if (!Number.isFinite(now)) return false;
  if (!Number.isFinite(connection.rateWindowStart) || now < connection.rateWindowStart || now - connection.rateWindowStart >= windowMs) {
    connection.rateWindowStart = now;
    connection.rateCount = 0;
  }
  connection.rateCount = (connection.rateCount ?? 0) + 1;
  return connection.rateCount <= limit;
}