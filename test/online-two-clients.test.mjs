import assert from 'node:assert/strict';
import test from 'node:test';
import { advanceRoom, createRoom, roomAction } from '../server/room.js';
import { applyOnlineMessage, createOnlineGame, onlinePlayAssignments } from '../src/online-game.js';
import { ONLINE_TEAM_NUMBERS } from '../src/online-teams.js';
import { SHOT_WINDOW } from '../src/offense.js';

const random = () => 0.4;
const scoresOf = (room) => room.players.map((player) => player.score);

// 伺服器 room.js + 兩個客戶端狀態，照真實訊息順序跑多回合
function match() {
  const room = createRoom({ code: 'ABCD', now: 0 });
  const clients = [createOnlineGame({ seat: 0, nickname: 'ONE', opponent: 'TWO' }), createOnlineGame({ seat: 1, nickname: 'TWO', opponent: 'ONE' })];
  const inbox = [[], []];
  const deliver = (events) => {
    for (const event of events) for (const seat of event.to === 'both' ? [0, 1] : [event.to]) {
      const message = { type: event.type, ...event.data };
      inbox[seat].push(message);
      applyOnlineMessage(clients[seat], message, 0);
    }
    return events;
  };
  deliver(roomAction(room, 0, { type: 'join', nickname: 'ONE' }, 0, { random }));
  deliver(roomAction(room, 1, { type: 'join', nickname: 'TWO' }, 1, { random }));
  deliver(roomAction(room, 0, { type: 'ready' }, 1, { random }));
  deliver(roomAction(room, 1, { type: 'ready' }, 2, { random }));
  deliver(advanceRoom(room, 3_002, { random }));
  return { room, clients, inbox, deliver };
}

const last = (list, type) => list.filter((message) => message.type === type).at(-1);

test('two clients agree on possession, carrier and score every round, and the next round waits for both animations', () => {
  const { room, clients, inbox, deliver } = match();
  let at = 3_002;
  for (let round = 1; round <= 6; round++) {
    assert.equal(room.phase, 'call');
    assert.deepEqual(clients.map((client) => client.round), [round, round]);
    const offense = (round - 1) % 2;
    // 回合一開始兩邊就知道誰進攻（call 階段的站位和持球者用的就是這個）
    assert.deepEqual(clients.map((client) => client.roles.offense), [offense, offense]);
    assert.deepEqual(clients.map((client) => client.roles.offense === client.seat), [offense === 0, offense === 1]);

    at += 100;
    for (const seat of [0, 1]) {
      deliver(roomAction(room, seat, { type: 'pick', round, lane: seat === offense ? 1 : 2 }, at, { random }));
      deliver(roomAction(room, seat, { type: 'lock', round }, at, { random }));
    }
    assert.equal(room.phase, 'play');
    const plays = inbox.map((messages) => last(messages, 'round_play'));
    const assignments = plays.map(onlinePlayAssignments);
    assert.deepEqual(assignments[0], assignments[1], 'both screens build the same possession');
    assert.equal(assignments[0].offenseSeat, offense);
    assert.equal(ONLINE_TEAM_NUMBERS[assignments[0].team][1], offense === 0 ? 7 : 8, 'carrier is the offense seat\'s #7 or #8 on both screens');

    // 進攻方在空檔窗內把球傳到空檔，完美出手；防守選錯路 → 一定要得分
    const before = [...scoresOf(room)];
    const { openLane, openWindow } = plays[0];
    const passTime = (openWindow.start + openWindow.end) / 2;
    deliver(roomAction(room, offense, { type: 'offense_action', round, kind: 'pass', lane: openLane, passTime }, at, { random }));
    deliver(roomAction(room, offense, { type: 'offense_action', round, kind: 'shot', timing: 'perfect' }, at, { random }));
    deliver(roomAction(room, offense, { type: 'report', round, passLane: openLane, passTime, shotProgress: 0.5 }, at, { random }));
    const resolved = deliver(roomAction(room, 1 - offense, { type: 'report', round, defenseTiming: 'normal' }, at, { random }));
    const result = resolved.find((event) => event.type === 'round_result')?.data;
    assert.ok(result, 'both reports resolve the round');
    assert.equal(result.outcome, 'score');
    assert.ok(scoresOf(room)[offense] > before[offense], 'an open pass with a good shot scores');
    // 比分在 round_result 當下兩邊就一致，不必等動畫
    assert.deepEqual(clients.map((client) => client.scores), [scoresOf(room), scoresOf(room)]);
    assert.equal(resolved.some((event) => event.type === 'round_call'), false, 'next round never starts before the shot animation');

    deliver(roomAction(room, 0, { type: 'round_animation_done', round }, at, { random }));
    assert.equal(room.phase, 'result', 'one acknowledgement is not enough');
    deliver(roomAction(room, 1, { type: 'round_animation_done', round }, at, { random }));
  }
  assert.ok(scoresOf(room)[0] > 0 && scoresOf(room)[1] > 0);
});

test('the client shows the server score as soon as round_result arrives and never waits forever for the animation', async () => {
  const { readFileSync } = await import('node:fs');
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  const handler = main.slice(main.indexOf('function handleOnlineRoundResult'), main.indexOf('function handleOnlineMessage'));
  assert.ok(handler.indexOf('renderOnlineScore()') > -1 && handler.indexOf('renderOnlineScore()') < handler.indexOf('queueOnlineRoundResult'));
  assert.match(handler, /setTimeout\(\(\) => showOnlineRoundResult\(message, play\), 4500\)/);
});

test('a correct non-double-team defense makes the offense wait for the authoritative shot result', async () => {
  const { readFileSync } = await import('node:fs');
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  const offenseShot = main.slice(main.indexOf('function shoot('), main.indexOf('function block('));
  assert.match(offenseShot, /const timedDefense = activePlay\.correct && !activePlay\.defensePower/);
  assert.match(offenseShot, /waitForOutcome:\s*timedDefense/);
  assert.match(offenseShot, /celebrationSeed:\s*activePlay\.playSeed/);
  assert.match(offenseShot, /onComplete:\s*\(\) => finishOnlineShot\(activePlay\)/);
  assert.match(main, /world\.setShotOutcome\(message\.outcome\)/,
    'round_result applies the authoritative outcome before the final shot animation');
  assert.ok(SHOT_WINDOW <= 0.9, 'the defense timing bar cannot exceed 0.9 seconds');
  const coachUpdate = main.slice(main.indexOf('function tick('), main.indexOf('function paint('));
  const hudUpdate = main.slice(main.indexOf('function syncOnlineHud('), main.indexOf('function traceOnlineRoundControls('));
  const coach = readFileSync(new URL('../src/coach.js', import.meta.url), 'utf8');
  assert.match(coachUpdate, /coach\.update\(dt, prog, online \? opponent : null\)/);
  assert.match(hudUpdate, /const coachState = opponent\.turned \? 'away' : 'watch'/);
  assert.match(coachUpdate, /const peeking = online \? G\.hold && !!online\.peek\.valid && !!opponent\.turned/);
  assert.match(coachUpdate, /me\.update\(dt, peeking, !!\(online && \(own\.turned \|\| online\.huddleIntent \|\| online\.fakeTurnIntent\)\)\)/,
    'the local coach peeks toward the opponent coach and huddles only for its own team');
  assert.match(coach, /export const POS = new THREE\.Vector3\(7\.9, 0, -7\.0\)/,
    'seat 1 peeks at the opponent Coach model on the right, not the local UserCoach');
});

test('during the call the ball is forced to the server offense carrier and each round opens with its own banner', async () => {
  const { readFileSync } = await import('node:fs');
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.match(main, /online\.phase === 'call' && world\.holdCarrier\(onlineTeamForSeat\(online\.roles\.offense\)\)/);
  assert.match(main, /if \(online\.phase === 'call'\) ui\.pop\(`ROUND \$\{message\.round\}`/);
  const world = readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');
  assert.match(world, /holdCarrier\(team\) \{\s*const carrier = \(team === 'them' \? this\.them : this\.us\)\[1\];/);
});
