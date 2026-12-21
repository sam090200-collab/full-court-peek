const ROOM_CODE = /^[A-HJ-NP-Z]{4}$/;
const NICKNAME = /^[A-Za-z]{1,3}$/;
const DEFENSE_TIMING = new Set(['perfect', 'normal', 'bad', 'STUFF', 'FOUL']);
const SHOT_TIMING = new Set(['perfect', 'normal', 'bad']);
const MAX_MESSAGE_BYTES = 2_048;
const MAX_MESSAGES_PER_SECOND = 20;
const TRACE_ONLINE = typeof location !== 'undefined' && new URLSearchParams(location.search).has('onlineTrace');

function defaultCreateSocket(url) {
  if (typeof WebSocket !== 'function') throw new Error('WebSocket is not available');
  return new WebSocket(url);
}

function listen(socket, type, callback) {
  if (typeof socket.addEventListener === 'function') {
    socket.addEventListener(type, callback);
    return;
  }
  const property = `on${type}`;
  const previous = socket[property];
  socket[property] = function (event) {
    if (typeof previous === 'function') previous.call(this, event);
    callback(event);
  };
}

function validPlayerName(value) {
  return typeof value === 'string'
    && value.trim().length > 0
    && value.trim().length <= 32
    && !/[\u0000-\u001f\u007f]/.test(value.trim());
}

export function validTimingResult(result) {
  if (!result || typeof result !== 'object' || Array.isArray(result)) return false;
  const keys = Object.keys(result);
  const offenseKeys = ['passLane', 'passTime', 'shotProgress', 'shotTimedOut', 'shotTiming'];
  if (!Number.isInteger(result.round) || result.round < 1) return false;
  const hasOffense = keys.some((key) => offenseKeys.includes(key));
  const hasDefense = Object.hasOwn(result, 'defenseTiming');
  if (hasOffense === hasDefense) return false;
  if (hasDefense) return DEFENSE_TIMING.has(result.defenseTiming);
  const hasPassData = result.passLane != null || result.passTime != null;
  if (hasPassData && (!Number.isInteger(result.passLane) || result.passLane < 1 || result.passLane > 3
    || !Number.isFinite(result.passTime) || result.passTime < 0 || result.passTime > 5.3)) return false;
  if (Object.hasOwn(result, 'shotProgress') && (!Number.isFinite(result.shotProgress) || result.shotProgress < 0 || result.shotProgress > 1)) return false;
  if (Object.hasOwn(result, 'shotTimedOut') && typeof result.shotTimedOut !== 'boolean') return false;
  if (Object.hasOwn(result, 'shotTiming') && !SHOT_TIMING.has(result.shotTiming)) return false;
  return true;
}

function timingReportAction(result) {
  const action = { type: 'report', round: result.round };
  for (const key of ['passLane', 'passTime', 'shotProgress', 'shotTimedOut', 'shotTiming', 'defenseTiming']) {
    if (Object.hasOwn(result, key) && result[key] !== undefined) action[key] = result[key];
  }
  return action;
}

function traceRoundMessage(direction, message) {
  if (!TRACE_ONLINE) return;
  if (!['round_call', 'round_play', 'offense_action', 'round_result', 'round_animation_done', 'report', 'pick', 'lock', 'ready', 'choice_result', 'loading', 'ready_status', 'loading_timeout', 'countdown', 'error'].includes(message.type)) return;
  const trace = { direction, type: message.type };
  for (const key of ['round', 'roles', 'picks', 'powers', 'openLane', 'openWindow', 'playSeed', 'kind', 'lane', 'passTime', 'timing', 'passLane', 'passOpen', 'shotTiming', 'correct', 'outcome', 'points', 'scores', 'accepted', 'reason', 'ready', 'deadline', 'phase', 'code']) {
    if (Object.hasOwn(message, key)) trace[key] = message[key];
  }
  console.info('[online:net] round message', trace);
}

export class DuelClient {
  #roomTicket = null;
  constructor({
    url,
    createSocket = defaultCreateSocket,
    now = Date.now,
    setTimeout = globalThis.setTimeout.bind(globalThis),
    clearTimeout = globalThis.clearTimeout.bind(globalThis),
    reconnectDelay = 250,
    maxReconnectAttempts = 5,
  } = {}) {
    if (typeof url !== 'string' || !url.trim()) throw new TypeError('url is required');
    if (typeof createSocket !== 'function') throw new TypeError('createSocket must be a function');
    this.baseUrl = url.replace(/\/$/, '');
    this.createSocket = createSocket;
    this.now = now;
    this.setTimeout = setTimeout;
    this.clearTimeout = clearTimeout;
    this.reconnectDelay = reconnectDelay;
    this.maxReconnectAttempts = maxReconnectAttempts;
    this.listeners = new Map();
    this.closed = false;
    this.lobby = null;
    this.room = null;
    this.hasConnectedLobby = false;
    this.roomCode = null;
    this.ownSeat = null;
    this.roomRound = 0;
    this.roomFinished = false;
    this.roomGeneration = 0;
    this.lobbyAttempts = 0;
    this.roomAttempts = 0;
    this.lobbyTimer = null;
    this.roomTimer = null;
    this.lobbyIntent = null;
    this.pendingLobby = [];
    this._connectLobby();
  }

  on(type, callback) {
    if (typeof callback !== 'function') throw new TypeError('callback must be a function');
    if (!this.listeners.has(type)) this.listeners.set(type, new Set());
    this.listeners.get(type).add(callback);
    return () => this.off(type, callback);
  }

  off(type, callback) {
    const callbacks = this.listeners.get(type);
    if (!callbacks) return this;
    callbacks.delete(callback);
    if (!callbacks.size) this.listeners.delete(type);
    return this;
  }

  quickMatch(name) {
    if (!this._validNickname(name)) return this._invalid('invalid_nickname');
    const action = { type: 'quick_join', nickname: name };
    this.lobbyIntent = action;
    return this._sendLobby(action);
  }

  cancelQueue() {
    this.lobbyIntent = null;
    return this._sendLobby({ type: 'challenge_leave' });
  }

  createRoom(nickname) {
    if (!this._validNickname(nickname)) return this._invalid('invalid_nickname');
    return this._sendLobby({ type: 'room_create', nickname });
  }

  joinRoom(code, nickname) {
    if (typeof code !== 'string' || !ROOM_CODE.test(code)) return this._invalid('room_not_found');
    if (!this._validNickname(nickname)) return this._invalid('invalid_nickname');
    const action = { type: 'room_join', code, nickname };
    this.lobbyIntent = action;
    return this._sendLobby(action);
  }

  listProRooms() {
    return this._sendLobby({ type: 'challenge_list' });
  }

  hostProRoom(playerName, adminCode, nickname) {
    if (!validPlayerName(playerName) || typeof adminCode !== 'string' || adminCode.length < 8 || adminCode.length > 128) {
      return this._invalid('invalid_challenge');
    }
    if (!this._validNickname(nickname)) return this._invalid('invalid_nickname');
    return this._createProRoom(playerName.trim(), nickname, adminCode);
  }

  joinProQueue(roomId, name) {
    if (typeof roomId !== 'string' || !ROOM_CODE.test(roomId)) return this._invalid('room_not_found');
    if (!this._validNickname(name)) return this._invalid('invalid_nickname');
    const action = { type: 'challenge_join', code: roomId, nickname: name };
    this.lobbyIntent = action;
    return this._sendLobby(action);
  }

  ready() {
    traceRoundMessage('send', { type: 'ready' });
    return this._sendRoom({ type: 'ready' });
  }

  pick(lane, round = this.roomRound) {
    if (!Number.isInteger(lane) || lane < 1 || lane > 3) return this._invalid('invalid_lane');
    return this._sendChoice({ type: 'pick', lane, round });
  }

  lock(round = this.roomRound) {
    return this._sendChoice({ type: 'lock', round });
  }

  huddle(on) {
    if (typeof on !== 'boolean') return this._invalid('invalid_action');
    return this._sendRoom({ type: on ? 'huddle_start' : 'huddle_end' });
  }

  peek(on) {
    if (typeof on !== 'boolean') return this._invalid('invalid_action');
    return this._sendRoom({ type: on ? 'peek_start' : 'peek_end' });
  }

  fakeTurn() {
    return this._sendRoom({ type: 'fake_turn' });
  }

  usePower() {
    return this._sendRoom({ type: 'power' });
  }

  syncTime() {
    return this._requestTimeSync(this.room, true);
  }

  reportTiming(result) {
    if (!validTimingResult(result)) return this._invalid('invalid_report');
    const action = timingReportAction(result);
    traceRoundMessage('send', action);
    return this._sendRoom(action);
  }

  offenseAction(action) {
    if (!action || typeof action !== 'object' || Array.isArray(action)
      || !Number.isInteger(action.round) || action.round < 1) return this._invalid('invalid_offense_action');
    if (action.kind === 'pass') {
      if (Object.keys(action).some((key) => !['round', 'kind', 'lane', 'passTime'].includes(key))) return this._invalid('invalid_offense_action');
      if (!Number.isInteger(action.lane) || action.lane < 1 || action.lane > 3
        || !Number.isFinite(action.passTime) || action.passTime < 0 || action.passTime > 5.3) return this._invalid('invalid_offense_action');
      traceRoundMessage('send', { type: 'offense_action', ...action });
      return this._sendRoom({ type: 'offense_action', ...action });
    }
    if (action.kind === 'shot' && SHOT_TIMING.has(action.timing)) {
      if (Object.keys(action).some((key) => !['round', 'kind', 'timing'].includes(key))) return this._invalid('invalid_offense_action');
      traceRoundMessage('send', { type: 'offense_action', ...action });
      return this._sendRoom({ type: 'offense_action', ...action });
    }
    return this._invalid('invalid_offense_action');
  }

  roundAnimationDone(round = this.roomRound) {
    if (!Number.isInteger(round) || round < 1) return this._invalid('invalid_result_round');
    const action = { type: 'round_animation_done', round };
    traceRoundMessage('send', action);
    return this._sendRoom(action);
  }

  close() {
    if (this.closed) return;
    this.closed = true;
    if (this.lobbyTimer !== null) this.clearTimeout(this.lobbyTimer);
    if (this.roomTimer !== null) this.clearTimeout(this.roomTimer);
    this.lobbyTimer = null;
    this.roomTimer = null;
    this.lobby?.socket.close(1000, 'client closed');
    this._clearTimeSync(this.room);
    this.room?.socket.close(1000, 'client closed');
  }

  _createProRoom(playerName, nickname, managementCode) {
    const sent = this._sendLobby({ type: 'challenge_create', playerName, nickname, managementCode });
    if (sent) this.lobbyIntent = null;
    return sent;
  }

  _validNickname(name) {
    return typeof name === 'string' && NICKNAME.test(name);
  }

  _invalid(code) {
    this._emit('error', { code });
    return false;
  }

  _emit(type, data) {
    for (const callback of [...(this.listeners.get(type) ?? [])]) callback(data);
  }

  _connectLobby() {
    if (this.closed) return;
    let socket;
    try {
      socket = this.createSocket(`${this.baseUrl}/lobby`);
    } catch (error) {
      this._emit('error', { code: 'socket_error', error });
      this._scheduleLobbyReconnect();
      return;
    }
    const connection = { socket, queue: [], sentAt: [], opened: false };
    this.lobby = connection;
    listen(socket, 'open', () => this._handleLobbyOpen(connection));
    listen(socket, 'message', (event) => this._handleLobbyMessage(connection, event.data));
    listen(socket, 'error', (event) => this._emit('error', { code: 'socket_error', event }));
    listen(socket, 'close', () => {
      if (this.closed || this.lobby !== connection) return;
      this.lobby = null;
      this._scheduleLobbyReconnect();
    });
    if (socket.readyState === 1) queueMicrotask(() => this._handleLobbyOpen(connection));
  }

  _handleLobbyOpen(connection) {
    if (this.closed || this.lobby !== connection || connection.opened) return;
    connection.opened = true;
    this._flush(connection);
    if (this.hasConnectedLobby && this.lobbyIntent) this._send(connection, this.lobbyIntent);
    this.hasConnectedLobby = true;
    for (const action of this.pendingLobby.splice(0)) this._send(connection, action);
  }

  _scheduleLobbyReconnect() {
    if (this.closed || this.lobbyTimer !== null || this.lobbyAttempts >= this.maxReconnectAttempts) return;
    const attempt = ++this.lobbyAttempts;
    this.lobbyTimer = this.setTimeout(() => {
      this.lobbyTimer = null;
      this._connectLobby();
    }, this.reconnectDelay * (2 ** (attempt - 1)));
  }

  _handleLobbyMessage(connection, raw) {
    if (this.lobby !== connection) return;
    const message = this._parseMessage(raw);
    if (!message) return;
    this.lobbyAttempts = 0;
    switch (message.type) {
      case 'quick_matched':
      case 'challenge_matched':
      case 'room_matched':
        this.lobbyIntent = null;
        this._emit('matched', this._publicMatch(message));
        this._connectRoom(message.code, message.ticket, message.seat);
        break;
      case 'room_created':
        this._emit('room_code', { code: message.code, seat: message.seat, kind: 'private' });
        this._connectRoom(message.code, message.ticket, message.seat);
        break;
      case 'challenge_created':
        this.lobbyIntent = null;
        this._emit('room_code', { code: message.code, seat: message.seat, playerName: message.playerName, kind: 'pro' });
        this._connectRoom(message.code, message.ticket, message.seat);
        break;
      case 'fallback_ai':
        this.lobbyIntent = null;
        this._emit('fallback_ai', { nickname: message.nickname });
        break;
      case 'challenge_queued':
        this._emit('queue_position', { code: message.code, position: message.position });
        break;
      case 'challenge_queue_position':
        this._emit('queue_position', { code: message.code, position: message.position });
        break;
      case 'challenge_opponent':
        this._emit('matched', this._publicMatch(message));
        this._emit('state', { ...message });
        break;
      case 'challenge_list':
        this._emit('pro_rooms', { rooms: message.rooms ?? [] });
        break;
      case 'error':
        this._emit('error', { ...message });
        break;
      default:
        this._emit('state', { ...message });
    }
  }

  _publicMatch(message) {
    const { ticket, ...safeMessage } = message;
    return safeMessage;
  }

  _connectRoom(code, ticket, seat) {
    if (typeof code !== 'string' || !ROOM_CODE.test(code) || typeof ticket !== 'string' || !ticket || (seat !== 0 && seat !== 1)) {
      this._emit('error', { code: 'invalid_match' });
      return;
    }
    if (this.room && this.roomCode === code && this.ownSeat === seat && this.#roomTicket === ticket) return;
    const previousRoom = this.room;
    this.room = null;
    this.roomGeneration++;
    if (previousRoom) previousRoom.socket.close(1000, 'switching rooms');
    this._clearTimeSync(previousRoom);
    if (this.roomTimer !== null) this.clearTimeout(this.roomTimer);
    this.roomTimer = null;
    this.roomCode = code;
    this.#roomTicket = ticket;
    this.ownSeat = seat;
    this.roomFinished = false;
    this.roomAttempts = 0;
    this._openRoomSocket();
  }

  _openRoomSocket() {
    if (this.closed || !this.roomCode || !this.#roomTicket) return;
    let socket;
    try {
      socket = this.createSocket(`${this.baseUrl}/room/${this.roomCode}`);
    } catch (error) {
      this._emit('reconnecting', { roomCode: this.roomCode, attempt: this.roomAttempts + 1 });
      this._emit('error', { code: 'socket_error', error });
      this._scheduleRoomReconnect();
      return;
    }
    const generation = ++this.roomGeneration;
    const connection = { socket, queue: [], sentAt: [], opened: false, timeSyncSentAt: null, timeSyncTimer: null };
    this.room = connection;
    listen(socket, 'open', () => this._handleRoomOpen(connection));
    listen(socket, 'message', (event) => this._handleRoomMessage(connection, event.data));
    listen(socket, 'error', (event) => this._emit('error', { code: 'socket_error', event }));
    listen(socket, 'close', () => {
      if (this.closed || this.room !== connection || generation !== this.roomGeneration) return;
      this._clearTimeSync(connection);
      this.room = null;
      this._emit('reconnecting', { roomCode: this.roomCode, attempt: this.roomAttempts + 1 });
      this._scheduleRoomReconnect();
    });
    if (socket.readyState === 1) queueMicrotask(() => this._handleRoomOpen(connection));
  }

  _handleRoomOpen(connection) {
    if (this.closed || this.room !== connection || connection.opened) return;
    connection.opened = true;
    this._send(connection, { type: 'join', ticket: this.#roomTicket });
    this._flush(connection);
  }

  _scheduleRoomReconnect() {
    if (this.closed || this.roomFinished || this.roomTimer !== null || this.roomAttempts >= this.maxReconnectAttempts) return;
    const attempt = ++this.roomAttempts;
    this.roomTimer = this.setTimeout(() => {
      this.roomTimer = null;
      this._openRoomSocket();
    }, this.reconnectDelay * (2 ** (attempt - 1)));
  }

  _handleRoomMessage(connection, raw) {
    if (this.room !== connection) return;
    const message = this._parseMessage(raw);
    if (!message) return;
    traceRoundMessage('receive', message);
    if (message.type === 'error') {
      traceRoundMessage('reject', { type: 'error', code: message.code });
      if (message.code !== 'game_ended') this._emit('error', { ...message });
      return;
    }
    if (message.type === 'time_sync') {
      if (message.sentAt === connection.timeSyncSentAt) {
        connection.timeSyncSentAt = null;
        this._scheduleTimeSync(connection);
      }
    } else this._requestTimeSync(connection);
    if (message.type === 'player_joined' || message.type === 'reconnected') this.roomAttempts = 0;
    if (message.type === 'round_call' && Number.isInteger(message.round)) this.roomRound = message.round;
    if (message.type === 'snapshot' && Number.isInteger(message.roundIndex)) this.roomRound = message.roundIndex;
    if (message.type === 'challenge_next' && this.ownSeat === 0) this.roomFinished = false;
    const state = { ...message };
    this._emit('state', state);
    const { type, ...data } = message;
    switch (message.type) {
      case 'peek_result':
        this._emit('peek_result', data);
        break;
      case 'technical_foul':
        this._emit('tech_foul', data);
        break;
      case 'disconnected':
        if (message.seat !== this.ownSeat) this._emit('opponent_disconnected', data);
        break;
      case 'ai_takeover':
        this._emit('ai_takeover', data);
        break;
      case 'game_end':
        this.roomFinished = true;
        this._clearTimeSync(connection);
        this._emit('game_over', data);
        break;
    }
  }

  _parseMessage(raw) {
    try {
      const message = JSON.parse(typeof raw === 'string' ? raw : raw?.toString());
      if (!message || typeof message !== 'object' || Array.isArray(message) || typeof message.type !== 'string') throw new Error('invalid_message');
      return message;
    } catch (error) {
      this._emit('error', { code: 'invalid_server_message', error });
      return null;
    }
  }

  _sendLobby(action) {
    if (this.closed) return this._invalid('client_closed');
    if (!this.lobby) {
      if (!this.hasConnectedLobby) this.pendingLobby.push(action);
      return true;
    }
    return this._send(this.lobby, action);
  }

  _sendRoom(action) {
    if (this.closed) return this._invalid('client_closed');
    if (!this.room || !this.roomCode) return this._invalid('not_in_room');
    if (!this.room.opened) {
      const now = this.now();
      const activeMessages = this.room.sentAt.filter((sentAt) => now - sentAt < 1_000 && now >= sentAt);
      if (activeMessages.length >= MAX_MESSAGES_PER_SECOND - 1) return this._invalid('rate_limited');
    }
    return this._send(this.room, action);
  }

  _sendChoice(action) {
    if (!Number.isInteger(action.round) || action.round < 1) {
      const result = { type: 'choice_result', kind: action.type, round: action.round ?? null, accepted: false, reason: 'round_not_ready' };
      traceRoundMessage('reject', result);
      this._emit('state', result);
      return false;
    }
    const sentAction = { ...action };
    if (!this._sendRoom(sentAction)) {
      const result = { type: 'choice_result', kind: action.type, round: action.round, accepted: false, reason: 'not_sent' };
      traceRoundMessage('reject', result);
      this._emit('state', result);
      return false;
    }
    traceRoundMessage('send', sentAction);
    this._emit('state', { type: 'choice_result', kind: action.type, round: action.round, accepted: null, pending: true });
    return true;
  }

  _requestTimeSync(connection, force = false) {
    if (this.closed || !connection || this.room !== connection || !connection.opened || connection.timeSyncSentAt !== null
      || (!force && connection.timeSyncTimer !== null)) return false;
    if (connection.timeSyncTimer !== null) {
      this.clearTimeout(connection.timeSyncTimer);
      connection.timeSyncTimer = null;
    }
    const sentAt = this.now();
    connection.timeSyncSentAt = sentAt;
    if (this._send(connection, { type: 'time_sync', sentAt })) return true;
    connection.timeSyncSentAt = null;
    return false;
  }

  _scheduleTimeSync(connection) {
    if (this.closed || this.roomFinished || this.room !== connection || connection.timeSyncTimer !== null) return;
    connection.timeSyncTimer = this.setTimeout(() => {
      connection.timeSyncTimer = null;
      this._requestTimeSync(connection);
    }, 10_000);
  }

  _clearTimeSync(connection) {
    if (connection?.timeSyncTimer !== null && connection?.timeSyncTimer !== undefined) {
      this.clearTimeout(connection.timeSyncTimer);
      connection.timeSyncTimer = null;
    }
    if (connection) connection.timeSyncSentAt = null;
  }

  _send(connection, action) {
    let encoded;
    try {
      encoded = JSON.stringify(action);
    } catch {
      return this._invalid('invalid_message');
    }
    if (typeof encoded !== 'string' || new TextEncoder().encode(encoded).byteLength > MAX_MESSAGE_BYTES) return this._invalid('message_too_large');
    const now = this.now();
    connection.sentAt = connection.sentAt.filter((sentAt) => now - sentAt < 1_000 && now >= sentAt);
    if (connection.sentAt.length >= MAX_MESSAGES_PER_SECOND) return this._invalid('rate_limited');
    connection.sentAt.push(now);
    if (connection.socket.readyState === 1) connection.socket.send(encoded);
    else connection.queue.push(encoded);
    return true;
  }

  _flush(connection) {
    if (connection.socket.readyState !== 1) return;
    for (const message of connection.queue.splice(0)) connection.socket.send(message);
  }
}

export default DuelClient;