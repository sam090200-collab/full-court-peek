export const PASS_DEADLINE = 1.8;
export const SHOT_WINDOW = 1.0;
export const OPEN_DURATION = 0.55;

const clamp01 = (value) => Math.max(0, Math.min(1, value));

export function openWindow(plannedLane, openLane, random = Math.random) {
  if (plannedLane === openLane) return { start: 0.5, end: PASS_DEADLINE + 0.05 };
  const start = 0.9 + clamp01(random()) * 0.4;
  return { start, end: start + OPEN_DURATION };
}

export function passIsOpen(targetLane, openLane, time, window, tolerance = 0) {
  return targetLane === openLane && time >= window.start - tolerance && time <= window.end + tolerance;
}

export function automaticPassLane(plannedLane) { return plannedLane; }

export function shotResult(progress, timedOut = false) {
  if (timedOut) return 'normal';
  if (!Number.isFinite(progress) || progress < 0 || progress > 1) return 'bad';
  if (progress >= 0.425 && progress <= 0.575) return 'perfect';
  if (progress >= 0.2 && progress <= 0.8) return 'normal';
  return 'bad';
}

export function shotPoints(power, result) {
  if (result === 'bad') return 0;
  return (power ? 3 : 2) + (result === 'perfect' ? 1 : 0);
}

export function demoPassLane(now, plannedLane, openLane, window, deadline = PASS_DEADLINE) {
  if (now >= window.start && now <= window.end) return openLane;
  return now >= deadline ? automaticPassLane(plannedLane) : null;
}

export function demoShootDecision(progress, random = Math.random) {
  if (progress < 0.425 || progress > 0.55) return null;
  return random() < 0.5 ? 'perfect' : 'wait';
}