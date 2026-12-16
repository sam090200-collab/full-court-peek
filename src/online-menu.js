export function resolveDuelUrl(defaultUrl = '', search = '') {
  const override = new URLSearchParams(search).get('duel');
  const value = (override === null ? defaultUrl : override).trim();
  if (!value) return '';
  try {
    const url = new URL(value);
    return url.protocol === 'ws:' || url.protocol === 'wss:' ? value : '';
  } catch {
    return '';
  }
}

export function sanitizeRoomCode(value) {
  return String(value ?? '').toUpperCase().replace(/[^A-Z]/g, '').replace(/[OI]/g, '').slice(0, 4);
}

export class OnlineMenuFlow {
  #tickTimer = null;
  #transitionTimer = null;
  #returnTimer = null;

  constructor({
    setTimeout = globalThis.setTimeout.bind(globalThis),
    clearTimeout = globalThis.clearTimeout.bind(globalThis),
    fallbackMs = 15_000,
    fallbackMessageMs = 1_100,
    matchedMessageMs = 2_200,
    onCountdown = () => {},
    onFallbackMessage = () => {},
    onFallback = () => {},
    onMatched = () => {},
    onReturn = () => {},
  } = {}) {
    this.setTimeout = setTimeout;
    this.clearTimeout = clearTimeout;
    this.fallbackMs = fallbackMs;
    this.fallbackMessageMs = fallbackMessageMs;
    this.matchedMessageMs = matchedMessageMs;
    this.onCountdown = onCountdown;
    this.onFallbackMessage = onFallbackMessage;
    this.onFallback = onFallback;
    this.onMatched = onMatched;
    this.onReturn = onReturn;
    this.opened = false;
    this.view = 'closed';
    this.waiting = false;
    this.elapsed = 0;
  }

  open(nickname = '') {
    this.#clearTimers();
    this.opened = true;
    this.view = nickname ? 'menu' : 'nickname';
    this.waiting = false;
    this.elapsed = 0;
    return this.view;
  }

  close() {
    this.#clearTimers();
    this.opened = false;
    this.view = 'closed';
    this.waiting = false;
    this.elapsed = 0;
  }

  startQueue() {
    if (!this.opened) return false;
    this.#clearTimers();
    this.waiting = true;
    this.elapsed = 0;
    this.onCountdown(0);
    this.#scheduleTick();
    return true;
  }

  cancelQueue() {
    if (this.#tickTimer !== null) this.clearTimeout(this.#tickTimer);
    if (this.#transitionTimer !== null) this.clearTimeout(this.#transitionTimer);
    this.#tickTimer = null;
    this.#transitionTimer = null;
    this.waiting = false;
    this.elapsed = 0;
  }

  fallback() {
    if (!this.waiting) return false;
    if (this.#tickTimer !== null) this.clearTimeout(this.#tickTimer);
    this.#tickTimer = null;
    this.waiting = false;
    this.onFallbackMessage();
    this.#transitionTimer = this.setTimeout(() => {
      this.#transitionTimer = null;
      if (this.opened) this.onFallback();
    }, this.fallbackMessageMs);
    return true;
  }

  matched(opponent) {
    if (!this.opened) return false;
    this.#clearTimers();
    this.waiting = false;
    this.elapsed = 0;
    this.onMatched(opponent || 'opponent');
    this.#returnTimer = this.setTimeout(() => {
      this.#returnTimer = null;
      if (!this.opened) return;
      this.opened = false;
      this.view = 'closed';
      this.onReturn();
    }, this.matchedMessageMs);
    return true;
  }

  #scheduleTick() {
    const remaining = this.fallbackMs - this.elapsed;
    this.#tickTimer = this.setTimeout(() => {
      this.#tickTimer = null;
      if (!this.waiting || !this.opened) return;
      this.elapsed = Math.min(this.fallbackMs, this.elapsed + 1_000);
      if (this.elapsed >= this.fallbackMs) {
        this.fallback();
        return;
      }
      this.onCountdown(Math.floor(this.elapsed / 1_000));
      this.#scheduleTick();
    }, Math.min(1_000, remaining));
  }

  #clearTimers() {
    for (const timer of [this.#tickTimer, this.#transitionTimer, this.#returnTimer]) {
      if (timer !== null) this.clearTimeout(timer);
    }
    this.#tickTimer = null;
    this.#transitionTimer = null;
    this.#returnTimer = null;
  }
}