import assert from 'node:assert/strict';
import test from 'node:test';
import { advanceRoom, createRoom, roomAction } from '../server/room.js';
import { applyOnlineMessage, createOnlineGame, onlinePlayAssignments } from '../src/online-game.js';
import { ONLINE_TEAM_NUMBERS } from '../src/online-teams.js';
import { SHOT_WINDOW } from '../src/offense.js';

const random = () => 0.4;
const scoresOf = (room) => room.players.map((player) => player.score);

// Run multiple rounds through server room.js and two client states in the order real messages arrive.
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
    // Both sides know who is on offense at the start of the round (the call-phase formation and carrier use this).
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
    assert.equal(plays[0].guarded, false);
    assert.equal(plays[0].openLane, assignments[0].offensePick);
    assert.equal(ONLINE_TEAM_NUMBERS[assignments[0].team][1], offense === 0 ? 7 : 8, 'carrier is the offense seat\'s #7 or #8 on both screens');

    // The offense passes to the open lane during its window and shoots perfectly; the defense picks the wrong lane, so it must score.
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
    // Both sides have the same score as soon as round_result arrives; no need to wait for the animation.
    assert.deepEqual(clients.map((client) => client.scores), [scoresOf(room), scoresOf(room)]);
    assert.equal(resolved.some((event) => event.type === 'round_call'), false, 'next round never starts before the shot animation');

    deliver(roomAction(room, 0, { type: 'round_animation_done', round }, at, { random }));
    assert.equal(room.phase, 'result', 'one acknowledgement is not enough');
    deliver(roomAction(room, 1, { type: 'round_animation_done', round }, at, { random }));
  }
  assert.ok(scoresOf(room)[0] > 0 && scoresOf(room)[1] > 0);
});

test('guarded round_play carries no open lane and both clients apply authoritative block and foul results', () => {
  for (const [defenseTiming, outcome, defensePoints, offensePoints] of [
    ['perfect', 'stuffed', 1, 0],
    ['bad', 'foul', 0, 1],
  ]) {
    const { room, clients, inbox, deliver } = match();
    const round = room.roundIndex, offense = room.roles.offense, defense = room.roles.defense;
    const at = room.lastNow + 100;
    for (const seat of [0, 1]) {
      deliver(roomAction(room, seat, { type: 'pick', round, lane: 2 }, at, { random }));
      deliver(roomAction(room, seat, { type: 'lock', round }, at, { random }));
    }
    const play = last(inbox[0], 'round_play');
    assert.equal(play.guarded, true);
    assert.equal(play.openLane, null);
    assert.equal(play.openWindow, null);
    assert.deepEqual(clients.map((client) => [client.roundData.guarded, client.roundData.openLane]), [[true, null], [true, null]]);

    const passTime = 0.6;
    deliver(roomAction(room, offense, { type: 'offense_action', round, kind: 'pass', lane: 2, passTime }, at, { random }));
    deliver(roomAction(room, offense, { type: 'report', round, passLane: 2, passTime, shotProgress: 0.5 }, at, { random }));
    const resultEvents = deliver(roomAction(room, defense, { type: 'report', round, defenseTiming }, at, { random }));
    const result = resultEvents.find((event) => event.type === 'round_result').data;
    assert.equal(result.outcome, outcome);
    assert.equal(result.points[defense], defensePoints);
    assert.equal(result.points[offense], offensePoints);
    assert.deepEqual(clients.map((client) => client.lastResult.outcome), [outcome, outcome]);
    assert.deepEqual(clients.map((client) => client.scores), [scoresOf(room), scoresOf(room)]);
  }
});

test('the client shows the server score as soon as round_result arrives and never waits forever for the animation', async () => {
  const { readFileSync } = await import('node:fs');
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  const handler = main.slice(main.indexOf('function handleOnlineRoundResult'), main.indexOf('function handleOnlineMessage'));
  assert.ok(handler.indexOf('renderOnlineScore()') > -1 && handler.indexOf('renderOnlineScore()') < handler.indexOf('queueOnlineRoundResult'));
  assert.match(handler, /setTimeout\(\(\) => showOnlineRoundResult\(message, play\), 4500\)/);
});

test('a correct defense makes the offense wait for the authoritative shot result', async () => {
  const { readFileSync } = await import('node:fs');
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  const offenseShot = main.slice(main.indexOf('function shoot('), main.indexOf('function block('));
  assert.match(offenseShot, /const timedDefense = activePlay\.guarded && !activePlay\.defensePower/);
  assert.match(offenseShot, /waitForOutcome:\s*activePlay\.guarded/);
  assert.match(offenseShot, /if \(!activePlay\.offensePower \|\| activePlay\.guarded\)/,
    'a guarded shot still starts its suspended shot animation');
  assert.match(main, /if \(play\.offensePower && !play\.guarded\) return/,
    'a remote powered shot must not skip the pre-result jump');
  assert.match(offenseShot, /celebrationSeed:\s*activePlay\.playSeed/);
  assert.match(offenseShot, /onComplete:\s*\(\) => finishOnlineShot\(activePlay\)/);
  assert.match(main, /world\.setShotOutcome\(message\.outcome,\s*play\.special\)/,
    'round_result applies the authoritative outcome and special before the final shot animation');
  assert.equal(SHOT_WINDOW, 1.0, 'the defense timing bar uses the one-second window');
  assert.match(main, /guarded\s*\?\s*message\.openLane === null && message\.openWindow === null/);
  assert.match(main, /if \(guarded\) shoot\(true\)/, 'the guarded offense auto-shoots without showing a timing bar');
  const block = main.slice(main.indexOf('function block('), main.indexOf('function nextRound('));
  const onlineDefense = block.slice(block.indexOf('if (G.online)'), block.lastIndexOf('  G.shotResult = result;'));
  assert.doesNotMatch(onlineDefense, /world\.resolveDefenseTiming\(outcome\.outcome\)/,
    'online defense guesses cannot animate before the server outcome arrives');
  const ui = readFileSync(new URL('../src/ui.js', import.meta.url), 'utf8');
  assert.match(ui, /ATTACK A LANE/);
  assert.match(ui, /GUARD A LANE/);
  assert.match(ui, /c\.classList\.toggle\('no', unavailable\)/, 'unavailable pass cards remain visible but are faded and disabled');
  assert.match(main, /message\.outcome === 'stuffed' \? 'STUFFED!'/);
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

test('key 4 no longer calls togglePower', async () => {
  const { readFileSync } = await import('node:fs');
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const css = readFileSync(new URL('../style.css', import.meta.url), 'utf8');
  const keydown = main.slice(main.indexOf("addEventListener('keydown'"), main.indexOf("addEventListener('keyup'"));
  assert.doesNotMatch(keydown, /Digit4|Numpad4|togglePower/);
  assert.doesNotMatch(main, /ui\.el\.pw\.addEventListener\('pointerdown'/);
  assert.match(html, /id="pw"/);
  assert.match(css, /#cards \.card\.power\{display:none\}/, 'the former card is hidden in the interface');
});

test('autoOnlinePower sends at most once per round and only on own offense in the call phase', async () => {
  const { readFileSync } = await import('node:fs');
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  const helper = main.slice(main.indexOf('function autoOnlinePower()'), main.indexOf('\nfunction togglePower()'));
  assert.ok(helper.startsWith('function autoOnlinePower()'), 'the tested function is the main-module implementation');
  const requests = [];
  const G = { autoPowerRound: 0 };
  const online = {
    seat: 0, phase: 'call', round: 1, roles: { offense: 0 }, ownPowerActive: false,
    players: [{ locked: false, turned: false, huddle: false }, {}],
    huddleIntent: false, fakeTurnIntent: false,
  };
  G.online = online;
  const run = new Function('G', 'onlineClient', 'onlineEnergy', 'onlineRemainingPower', `${helper}\nreturn autoOnlinePower;`)(
    G, { usePower: () => requests.push(online.round) }, () => 100, () => 1,
  );

  run(); run();
  assert.deepEqual(requests, [1], 'a full-energy own offense requests power once in the round');
  online.roles.offense = 1;
  online.round = 2;
  run();
  assert.deepEqual(requests, [1], 'a defensive role does not spend the energy');
  online.roles.offense = 0;
  online.phase = 'play';
  run();
  assert.deepEqual(requests, [1], 'power is not requested outside the call phase');
  online.phase = 'call';
  run();
  assert.deepEqual(requests, [1, 2], 'a new eligible offense round can spend once again');
});

test('during the call the ball is forced to the server offense carrier and each round opens with its own banner', async () => {
  const { readFileSync } = await import('node:fs');
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.match(main, /online\.phase === 'call' && world\.holdCarrier\(onlineTeamForSeat\(online\.roles\.offense\)\)/);
  assert.match(main, /if \(online\.phase === 'call'\) ui\.pop\(`ROUND \$\{message\.round\}`/);
  const world = readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');
  assert.match(world, /holdCarrier\(team\) \{\s*const carrier = \(team === 'them' \? this\.them : this\.us\)\[1\];/);
});
