export const ONLINE_TEAM_NUMBERS = Object.freeze({ us: Object.freeze([4, 7, 11]), them: Object.freeze([3, 8, 23]) });

export function onlineTeamForSeat(seat) {
  return seat === 0 ? 'us' : 'them';
}