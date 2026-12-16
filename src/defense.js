export function defensePlayResult(correct, power, timing = null) {
  if (!correct) return { timing: false, outcome: 'score', us: 0, them: power ? 3 : 2 };
  if (power) return { timing: false, outcome: 'double-team', us: 2, them: 0 };
  if (timing === 'perfect') return { timing: true, outcome: 'stuffed', us: 1, them: 0 };
  if (timing === 'bad') return { timing: true, outcome: 'foul', us: 0, them: 1 };
  if (timing === 'normal') return { timing: true, outcome: 'contest', us: 0, them: 0 };
  return { timing: true, outcome: 'pending', us: 0, them: 0 };
}