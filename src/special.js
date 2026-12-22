export const MAX_SPECIAL_PARTICLES = 400;

export function pickSpecial({ three = false, timing = null, made = false, lane = 1 } = {}) {
  if (!made) return null;
  if (three) return 'flame3';
  if (timing !== 'perfect') return null;
  return lane === 1 ? 'dunk360' : 'flame3';
}

export function createSeededRandom(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value + 0x6d2b79f5) >>> 0;
    let result = value;
    result = Math.imul(result ^ (result >>> 15), result | 1);
    result ^= result + Math.imul(result ^ (result >>> 7), result | 61);
    return ((result ^ (result >>> 14)) >>> 0) / 0x1_0000_0000;
  };
}

export function specialSeed(round = 0, lane = 0, team = 'us') {
  let seed = 2166136261;
  for (const char of String(team)) seed = Math.imul(seed ^ char.charCodeAt(0), 16777619);
  seed = Math.imul(seed ^ (Number(round) || 0), 16777619);
  return (Math.imul(seed ^ (Number(lane) || 0), 16777619) >>> 0) || 1;
}

export function createParticlePool(lowQuality = false) {
  const capacity = lowQuality ? MAX_SPECIAL_PARTICLES / 2 : MAX_SPECIAL_PARTICLES;
  const particles = Array.from({ length: capacity }, () => ({
    active: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, life: 0, maxLife: 0, hue: 0,
  }));
  let active = 0, cursor = 0;
  return {
    capacity,
    particles,
    get active() { return active; },
    spawn(values = {}) {
      for (let offset = 0; offset < this.limit; offset++) {
        const index = (cursor + offset) % this.limit, particle = particles[index];
        if (particle.active) continue;
        Object.assign(particle, values, { active: true });
        cursor = (index + 1) % this.limit;
        active++;
        return index;
      }
      return -1;
    },
    release(index) {
      const particle = particles[index];
      if (!particle?.active) return false;
      particle.active = false;
      particle.life = 0;
      active--;
      return true;
    },
    setLimit(limit) {
      const next = Math.max(0, Math.min(capacity, Math.floor(limit)));
      for (let i = next; i < capacity; i++) this.release(i);
      this.limit = next;
      cursor %= Math.max(1, next);
    },
    clear() {
      for (let i = 0; i < capacity; i++) {
        particles[i].active = false;
        particles[i].life = 0;
      }
      active = 0;
      cursor = 0;
    },
    limit: capacity,
  };
}

export function advanceGameClocks({ matchTime = 0, roundTime = 0, phase = 'call', specialPaused = false }, dt, rate = 1, timeScale = 1) {
  if (specialPaused || phase === 'intro') return { matchTime, roundTime };
  const elapsed = dt * rate;
  return { matchTime: matchTime + elapsed, roundTime: roundTime + (phase === 'play' ? elapsed * timeScale : elapsed) };
}