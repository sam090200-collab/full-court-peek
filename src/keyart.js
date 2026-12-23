const smoothstep = (k) => k * k * (3 - 2 * k);

export function createCoverPoseState() {
  return { weight: 0, from: 0, target: 0, elapsed: 0, duration: 0 };
}

export function updateCoverPoseState(state, coachState, dt, enabled, fixed = false) {
  if (!enabled) {
    state.weight = state.from = state.target = state.elapsed = state.duration = 0;
    return 0;
  }
  const target = fixed || coachState === 'away' ? 1 : 0;
  if (target !== state.target) {
    state.from = state.weight; state.target = target; state.elapsed = 0;
    state.duration = target ? 0.6 : 0.15;
  }
  if (state.duration) {
    state.elapsed = Math.min(state.duration, state.elapsed + Math.max(0, dt));
    const k = smoothstep(state.elapsed / state.duration);
    state.weight = state.from + (state.target - state.from) * k;
    if (state.elapsed >= state.duration) state.weight = state.target;
  }
  return state.weight;
}

export const KEYART_CAMERA = {
  position: [-1.35, 1.35, 6.1],
  target: [-1.35, 1.62, -2.1],
  fov: 33.4,
};

export const KEYART_PLAYER_POSITIONS = [
  [-0.7, 0, -2.15],
  [0, 0, -1.3],
  [0.85, 0, -2.15],
];

export const KEYART_COACH_POSITION = [3.55, 0, -5.4];