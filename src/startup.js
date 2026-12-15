export class DeferredStart {
  constructor(start) {
    this.start = start;
    this.ready = false;
    this.requested = false;
    this.started = false;
  }
  request() {
    if (this.started) return false;
    this.requested = true;
    return this.flush();
  }
  markReady() {
    if (this.ready) return false;
    this.ready = true;
    return this.flush();
  }
  flush() {
    if (!this.ready || !this.requested || this.started) return false;
    this.started = true;
    this.start();
    return true;
  }
}