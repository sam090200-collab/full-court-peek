import { DurableObject } from 'cloudflare:workers';
import {
  advanceLobby,
  consumeRateLimit,
  createLobby,
  disconnectLobby,
  finishChallenge,
  LOBBY_RULES,
  lobbyAction,
  verifyTicket,
} from './lobby.js';
import { advanceRoom, createRoom, nextRoomDeadline, roomAction } from './room.js';
import { LOBBY_INTERNAL_PATHS } from './internal-paths.js';

const MAX_BYTES = 2_048;
const MAX_MESSAGES_PER_SECOND = 20;

function isWebSocket(request) {
  return request.headers.get('Upgrade')?.toLowerCase() === 'websocket';
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
}

function jsonSocket(socket, message) {
  if (socket.readyState === WebSocket.OPEN) socket.send(JSON.stringify(message));
}

function secureToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(24));
  return [...bytes].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

async function hashManagerCode(value) {
  if (typeof value !== 'string' || value.length < 8 || value.length > 128) return null;
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

function parseSocketMessage(data) {
  if (typeof data !== 'string') return { error: 'json_text_only' };
  if (new TextEncoder().encode(data).byteLength > MAX_BYTES) return { error: 'message_too_large' };
  try {
    const parsed = JSON.parse(data);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return { error: 'json_object_required' };
    return { value: parsed };
  } catch {
    return { error: 'invalid_json' };
  }
}

function takeMessageToken(attachment, now) {
  return consumeRateLimit(attachment, now, MAX_MESSAGES_PER_SECOND, 1_000);
}

function snapshotSql(ctx) {
  ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS snapshots (key TEXT PRIMARY KEY, value TEXT NOT NULL)');
}

function loadSnapshot(ctx, key) {
  const rows = ctx.storage.sql.exec('SELECT value FROM snapshots WHERE key = ?', key).toArray();
  return rows.length ? JSON.parse(rows[0].value) : null;
}

function saveSnapshot(ctx, key, value) {
  ctx.storage.sql.exec(
    'INSERT INTO snapshots (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
    key,
    JSON.stringify(value),
  );
}

async function readJson(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!isWebSocket(request)) return jsonResponse({ error: 'websocket_required' }, 426);
    if (url.pathname === '/lobby') {
      const id = env.LOBBY.idFromName('global');
      return env.LOBBY.get(id).fetch(request);
    }
    const roomMatch = url.pathname.match(/^\/room\/([A-HJ-NP-Z]{4})$/);
    if (roomMatch) {
      const id = env.DUEL_ROOM.idFromName(roomMatch[1]);
      return env.DUEL_ROOM.get(id).fetch(request);
    }
    return jsonResponse({ error: 'not_found' }, 404);
  },
};

export class Lobby extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.ctx = ctx;
    snapshotSql(ctx);
    this.lobby = loadSnapshot(ctx, 'lobby') ?? createLobby();
  }

  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === LOBBY_INTERNAL_PATHS.verify && request.method === 'POST') {
      const body = await readJson(request);
      const ticket = verifyTicket(this.lobby, body?.ticket, body?.code);
      if (!ticket) return jsonResponse({ error: 'invalid_ticket' }, 401);
      const room = this.lobby.rooms[body.code];
      return jsonResponse({ ...ticket, kind: room?.kind ?? 'quick', challengeCode: room?.challengeCode ?? null });
    }
    if (url.pathname === LOBBY_INTERNAL_PATHS.roomInfo && request.method === 'POST') {
      const body = await readJson(request);
      const room = this.lobby.rooms[body?.code];
      return room ? jsonResponse(room) : jsonResponse({ error: 'room_not_found' }, 404);
    }
    if (url.pathname === LOBBY_INTERNAL_PATHS.finished && request.method === 'POST') {
      const body = await readJson(request);
      const room = this.lobby.rooms[body?.code];
      if (!room) return jsonResponse({ error: 'room_not_found' }, 404);
      const events = room.kind === 'challenge'
        ? finishChallenge(this.lobby, body.code, body.result, Date.now(), { ticketFactory: secureToken })
        : [];
      saveSnapshot(this.ctx, 'lobby', this.lobby);
      for (const event of events) this.sendTo(event.to, { type: event.type, ...event.data });
      return jsonResponse({ kind: room.kind, events });
    }
    if (!isWebSocket(request)) return jsonResponse({ error: 'websocket_required' }, 426);
    const pair = new WebSocketPair();
    const client = pair[0];
    const server = pair[1];
    server.serializeAttachment({ connectionId: secureToken(), rateWindowStart: 0, rateCount: 0 });
    this.ctx.acceptWebSocket(server, ['lobby']);
    return new Response(null, { status: 101, webSocket: client });
  }

  sockets() {
    return this.ctx.getWebSockets('lobby');
  }

  findSocket(connectionId) {
    return this.sockets().find((socket) => socket.deserializeAttachment()?.connectionId === connectionId);
  }

  sendTo(connectionId, message) {
    const socket = this.findSocket(connectionId);
    if (socket) jsonSocket(socket, message);
  }

  dispatch(events) {
    for (const event of events) this.sendTo(event.to, { type: event.type, ...event.data });
  }

  async scheduleAlarm() {
    const deadlines = this.lobby.quickQueue.map((entry) => entry.deadline);
    deadlines.push(...Object.values(this.lobby.rooms)
      .filter((room) => room.kind === 'private' && !room.matched)
      .map((room) => room.expiresAt));
    deadlines.push(...Object.values(this.lobby.challenges)
      .filter((challenge) => challenge.ownerDisconnectedAt != null)
      .map((challenge) => challenge.ownerDisconnectedAt + LOBBY_RULES.challengeHostGraceMs));
    if (deadlines.length) await this.ctx.storage.setAlarm(Math.min(...deadlines));
    else await this.ctx.storage.deleteAlarm();
  }

  async webSocketMessage(socket, message) {
    const attachment = socket.deserializeAttachment() ?? {};
    const connectionId = attachment.connectionId ?? secureToken();
    if (!takeMessageToken(attachment, Date.now())) {
      jsonSocket(socket, { type: 'error', code: 'rate_limited' });
      socket.close(1008, 'rate limit exceeded');
      return;
    }
    socket.serializeAttachment({ ...attachment, connectionId });
    const parsed = parseSocketMessage(message);
    if (parsed.error) {
      jsonSocket(socket, { type: 'error', code: parsed.error });
      if (parsed.error === 'message_too_large' || parsed.error === 'json_text_only') socket.close(1009, 'invalid message');
      return;
    }
    const action = parsed.value;
    if (action.type === 'challenge_create') {
      const managerHash = await hashManagerCode(action.managementCode);
      if (!managerHash) {
        jsonSocket(socket, { type: 'error', code: 'invalid_management_code' });
        return;
      }
      delete action.managementCode;
      action.managerHash = managerHash;
    }
    const events = lobbyAction(this.lobby, connectionId, action, Date.now(), { ticketFactory: secureToken });
    this.dispatch(events);
    saveSnapshot(this.ctx, 'lobby', this.lobby);
    await this.scheduleAlarm();
  }

  async webSocketClose(socket) {
    const connectionId = socket.deserializeAttachment()?.connectionId;
    if (!connectionId) return;
    this.dispatch(disconnectLobby(this.lobby, connectionId, Date.now()));
    saveSnapshot(this.ctx, 'lobby', this.lobby);
    await this.scheduleAlarm();
  }

  async webSocketError(socket) {
    await this.webSocketClose(socket);
  }

  async alarm() {
    this.dispatch(advanceLobby(this.lobby, Date.now()));
    saveSnapshot(this.ctx, 'lobby', this.lobby);
    await this.scheduleAlarm();
  }
}

export class DuelRoom extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.ctx = ctx;
    this.env = env;
    snapshotSql(ctx);
    const name = ctx.id.name ?? 'ROOM';
    this.room = loadSnapshot(ctx, 'room') ?? createRoom({ code: name, now: Date.now() });
  }

  async fetch(request) {
    const url = new URL(request.url);
    if (!isWebSocket(request)) return jsonResponse({ error: 'websocket_required' }, 426);
    if (!/^\/room\/[A-HJ-NP-Z]{4}$/.test(url.pathname)) return jsonResponse({ error: 'not_found' }, 404);
    const pair = new WebSocketPair();
    const client = pair[0];
    const server = pair[1];
    server.serializeAttachment({ seat: null, rateWindowStart: 0, rateCount: 0 });
    this.ctx.acceptWebSocket(server, ['room']);
    return new Response(null, { status: 101, webSocket: client });
  }

  sockets() {
    return this.ctx.getWebSockets('room');
  }

  sendToSeat(seat, message) {
    for (const socket of this.sockets()) {
      const attachment = socket.deserializeAttachment();
      if (seat === 'both' || attachment?.seat === seat) jsonSocket(socket, message);
    }
  }

  dispatch(events) {
    const serverNow = Date.now();
    for (const event of events) this.sendToSeat(event.to, { type: event.type, ...event.data, serverNow });
  }

  async verifyTicket(ticket, code) {
    const lobbyStub = this.env.LOBBY.get(this.env.LOBBY.idFromName('global'));
    const response = await lobbyStub.fetch(`https://lobby${LOBBY_INTERNAL_PATHS.verify}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ticket, code }),
    });
    return response.ok ? response.json() : null;
  }

  async notifyFinished(result) {
    const code = this.room.code;
    const lobbyStub = this.env.LOBBY.get(this.env.LOBBY.idFromName('global'));
    const response = await lobbyStub.fetch(`https://lobby${LOBBY_INTERNAL_PATHS.finished}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ code, result }),
    });
    if (!response.ok) return;
    const info = await response.json();
    if (info.kind !== 'challenge') return;
    const owner = this.room.players[0];
    const ownerConnected = this.sockets().some((socket) => socket.deserializeAttachment()?.seat === 0);
    this.room = createRoom({
      code,
      players: owner?.nickname ? [{ nickname: owner.nickname, connected: ownerConnected }] : [],
      now: Date.now(),
    });
    this.dispatch([{ to: 'both', type: 'challenge_next', data: { code } }]);
    for (const socket of this.sockets()) {
      if (socket.deserializeAttachment()?.seat === 1) socket.close(1000, 'match complete');
    }
    saveSnapshot(this.ctx, 'room', this.room);
  }

  async processEvents(events) {
    this.dispatch(events);
    const ended = events.find((event) => event.type === 'game_end');
    saveSnapshot(this.ctx, 'room', this.room);
    await this.scheduleAlarm();
    if (ended) await this.notifyFinished(ended.data);
  }

  async scheduleAlarm() {
    const deadline = nextRoomDeadline(this.room);
    if (deadline === null) await this.ctx.storage.deleteAlarm();
    else await this.ctx.storage.setAlarm(deadline);
  }

  async webSocketMessage(socket, message) {
    const attachment = socket.deserializeAttachment() ?? { seat: null };
    if (!takeMessageToken(attachment, Date.now())) {
      jsonSocket(socket, { type: 'error', code: 'rate_limited' });
      socket.close(1008, 'rate limit exceeded');
      return;
    }
    socket.serializeAttachment(attachment);
    const parsed = parseSocketMessage(message);
    if (parsed.error) {
      jsonSocket(socket, { type: 'error', code: parsed.error });
      if (parsed.error === 'message_too_large' || parsed.error === 'json_text_only') socket.close(1009, 'invalid message');
      return;
    }
    const now = Date.now();
    if (attachment.seat === null) {
      if (parsed.value.type !== 'join' || typeof parsed.value.ticket !== 'string') {
        jsonSocket(socket, { type: 'error', code: 'ticket_required' });
        return;
      }
      const code = this.room.code;
      const ticket = await this.verifyTicket(parsed.value.ticket, code);
      if (!ticket) {
        jsonSocket(socket, { type: 'error', code: 'invalid_ticket' });
        socket.close(1008, 'invalid ticket');
        return;
      }
      if (this.room.players[ticket.seat]?.ai) {
        jsonSocket(socket, { type: 'error', code: 'ai_controlled' });
        socket.close(1008, 'seat controlled by AI');
        return;
      }
      const duplicate = this.sockets().find((other) => other !== socket && other.deserializeAttachment()?.seat === ticket.seat);
      if (duplicate) {
        jsonSocket(socket, { type: 'error', code: 'seat_in_use' });
        socket.close(1008, 'seat already connected');
        return;
      }
      attachment.seat = ticket.seat;
      attachment.nickname = ticket.nickname;
      socket.serializeAttachment(attachment);
      const events = roomAction(this.room, ticket.seat, { type: 'join', nickname: ticket.nickname }, now);
      await this.processEvents(events);
      return;
    }
    if (parsed.value.type === 'join' || parsed.value.type === 'disconnect') {
      jsonSocket(socket, { type: 'error', code: 'reserved_action' });
      return;
    }
    const events = roomAction(this.room, attachment.seat, parsed.value, now);
    await this.processEvents(events);
  }

  async webSocketClose(socket) {
    const seat = socket.deserializeAttachment()?.seat;
    if (seat !== 0 && seat !== 1) return;
    const events = roomAction(this.room, seat, { type: 'disconnect' }, Date.now());
    await this.processEvents(events);
  }

  async webSocketError(socket) {
    await this.webSocketClose(socket);
  }

  async alarm() {
    await this.processEvents(advanceRoom(this.room, Date.now()));
  }
}