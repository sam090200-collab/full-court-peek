export class PauseController {
  constructor({ timeout = 60000, now = () => Date.now(), setTimer = (fn, delay) => setTimeout(fn, delay), clearTimer = (id) => clearTimeout(id), onPause = () => {}, onResume = () => {}, onTimeout = () => {} } = {}) {
    this.timeout = timeout;
    this.now = now;
    this.setTimer = setTimer;
    this.clearTimer = clearTimer;
    this.onPause = onPause;
    this.onResume = onResume;
    this.onTimeout = onTimeout;
    this.paused = false;
    this.deadline = 0;
    this.timer = null;
  }

  pause(allowed) {
    if (this.paused || !allowed) return false;
    this.paused = true;
    this.deadline = this.now() + this.timeout;
    this.scheduleTimeout();
    this.onPause();
    return true;
  }

  toggle(allowed) { return this.paused ? this.resume() : this.pause(allowed); }

  resume() {
    if (!this.paused) return false;
    if (this.now() >= this.deadline) {
      this.expire();
      return false;
    }
    this.paused = false;
    this.clearTimeout();
    this.onResume();
    return true;
  }

  touch() {
    if (!this.paused) return false;
    if (this.checkTimeout()) return false;
    this.deadline = this.now() + this.timeout;
    this.scheduleTimeout();
    return true;
  }

  checkTimeout() {
    if (!this.paused) return false;
    const remaining = this.deadline - this.now();
    if (remaining > 0) {
      this.scheduleTimeout(remaining);
      return false;
    }
    return this.expire();
  }

  expire() {
    this.paused = false;
    this.clearTimeout();
    this.onResume();
    this.onTimeout();
    return true;
  }

  run(dt, update) {
    if (this.paused) return false;
    update(dt);
    return true;
  }

  scheduleTimeout(delay = this.timeout) {
    this.clearTimeout();
    this.timer = this.setTimer(() => this.checkTimeout(), delay);
  }

  clearTimeout() {
    if (this.timer !== null) this.clearTimer(this.timer);
    this.timer = null;
  }
}

export function blockSpaceWhilePaused(event, paused) {
  if (!paused || event.code !== 'Space') return false;
  event.preventDefault();
  return true;
}

export function handleVisibilityChange(controller, hidden, canPause) {
  return hidden ? controller.pause(canPause) : controller.checkTimeout();
}