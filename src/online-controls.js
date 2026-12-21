const LANES = ['LEFT', 'MIDDLE', 'RIGHT'];

export function onlineButtonLabels(role, stage = null) {
  const action = role === 'off'
    ? stage === 'pass' || stage === 'travel' ? 'PASS' : stage === 'shoot' ? 'SHOOT' : null
    : null;
  return LANES.map((lane) => action || lane);
}