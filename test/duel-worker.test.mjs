import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { LOBBY_INTERNAL_PATHS } from '../server/internal-paths.js';
import { lobbyAction } from '../server/lobby.js';

const workerUrl = new URL('../server/worker.js', import.meta.url);
const workerSource = readFileSync(workerUrl, 'utf8')
  .replace("from 'cloudflare:workers'", "from 'data:text/javascript,export%20class%20DurableObject%20%7B%7D'")
  .replace(/from '(\.\/[^']+)'/g, (_, path) => `from '${new URL(path, workerUrl).href}'`);
const workerModuleUrl = `data:text/javascript;base64,${Buffer.from(workerSource).toString('base64')}`;
const { DuelRoom, Lobby } = await import(workerModuleUrl);

function fakeContext(name) {
  const storage = {
    alarm: null,
    sql: {
      exec: () => ({ toArray: () => [] }),
    },
    setAlarm: async (deadline) => { storage.alarm = deadline; },
    deleteAlarm: async () => { storage.alarm = null; },
  };
  return {
    id: { name },
    storage,
  };
}

test('DuelRoom.verifyTicket calls Lobby.fetch using the shared internal pathname', async () => {
  const lobbyDo = new Lobby(fakeContext('global'), {});
  let ticketNumber = 0;
  const created = lobbyAction(lobbyDo.lobby, 'first', { type: 'quick_join', nickname: 'ONE' }, Date.now(), {
    random: () => 0.1,
    ticketFactory: () => `ticket-${++ticketNumber}`,
  });
  const paired = lobbyAction(lobbyDo.lobby, 'second', { type: 'quick_join', nickname: 'TWO' }, Date.now(), {
    random: () => 0.2,
    ticketFactory: () => `ticket-${++ticketNumber}`,
  });
  const matched = paired.find((event) => event.to === 'first' && event.type === 'quick_matched').data;
  assert.ok(created.some((event) => event.type === 'quick_queued'));

  let calledPath;
  const env = {
    LOBBY: {
      idFromName: (name) => name,
      get: () => ({
        fetch: (url, init) => {
          calledPath = new URL(url).pathname;
          return lobbyDo.fetch(new Request(url, init));
        },
      }),
    },
  };
  const room = new DuelRoom(fakeContext(matched.code), env);

  const ticket = await room.verifyTicket(matched.ticket, matched.code);
  assert.equal(calledPath, LOBBY_INTERNAL_PATHS.verify);
  assert.equal(ticket.seat, 0);
  assert.equal(ticket.nickname, 'ONE');
});

test('Lobby schedules the private room expiry alarm at ten minutes', async () => {
  const ctx = fakeContext('global');
  const lobbyDo = new Lobby(ctx, {});
  const now = Date.now();
  lobbyAction(lobbyDo.lobby, 'host', { type: 'room_create', nickname: 'JRD' }, now, {
    random: () => 0.1,
    ticketFactory: () => 'private-ticket',
  });

  await lobbyDo.scheduleAlarm();

  assert.equal(ctx.storage.alarm, now + 600_000);
});