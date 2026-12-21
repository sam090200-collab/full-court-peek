# FCP Duel WebSocket Protocol

This service runs the **Coach vs Coach** online mode. It is separate from the booth's single-player game. Connect with `wss://<worker>.workers.dev/lobby` for matching and `wss://<worker>.workers.dev/room/<CODE>` for a match. Frames are UTF-8 JSON objects; all times and deadlines in server messages are Unix milliseconds. The server is authoritative for ordering, deadlines, hidden routes, scores, energy, technical fouls, and match completion.

## Common rules

- Every client message is one JSON object with a `type` property. Binary frames, malformed JSON, non-object JSON, or messages larger than 2,048 UTF-8 bytes are rejected. Each WebSocket may send at most 20 messages in a rolling one-second window; an over-limit connection is closed.
- `nickname` is one to three ASCII letters (`A`–`Z`, case-insensitive); the server returns it uppercase. Do not send email, account IDs, or other personal data. A challenge `playerName` is a public display label of at most 32 characters and is never used as a match nickname.
- Server-to-client messages are objects of the form `{ "type": "...", ...fields }`. A private event is sent only to its named seat/connection; clients must not expect hidden card values before `round_play`.
- Room messages include `serverNow`, the server's Unix timestamp when the message is sent. Clients can refine local display-clock alignment by sending `{ "type": "time_sync", "sentAt": <client Unix timestamp> }`; the private response echoes `sentAt` and includes `serverNow` so the client can estimate clock offset using the request/response midpoint.
- Room codes are four uppercase letters from `ABCDEFGHJKLMNPQRSTUVWXYZ` (no `0`, `O`, `1`, or `I`). Tickets are opaque capabilities: keep them private and use them only to join their room.

## Lobby connection and messages

Connect `/lobby`, then send one of the following.

### Quick matching

```json
{ "type": "quick_join", "nickname": "ACE" }
```

The first player receives `{ "type": "quick_queued", "deadline": 1800000015000 }` (the value is an illustrative absolute server timestamp). If another player joins first, both receive `quick_matched` with the same `code`, their `seat` (`0` or `1`), a private `ticket`, their normalized nickname, and the opponent's nickname. Reconnect to `/room/<CODE>` and send `{ "type": "join", "ticket": "..." }` as the first room message. If no opponent is found within 15 seconds, the queued connection receives `{ "type": "fallback_ai", "nickname": "ACE" }`; the official client starts its local single-player fallback, which is not a two-human room and sends no room actions.

### Private room codes

Create a private room with `{ "type": "room_create", "nickname": "ACE" }`. The creator receives `{ "type": "room_created", "code": "ABCD", "seat": 0, "ticket": "..." }` and may share the four-letter code with one friend. An unmatched code and its ticket expire ten minutes after creation; private rooms are never included in `challenge_list`.

Join with `{ "type": "room_join", "code": "ABCD", "nickname": "BOB" }`. When the code is valid and unused, both players receive `room_matched` with the same `code`, their own `seat` and private `ticket`, and the opponent's nickname. The room then follows the normal `/room/<CODE>` ticket join flow. Invalid or expired codes return `room_not_found`; a second join after matching returns `room_full`. Sending `challenge_leave` or disconnecting the creator cancels an unmatched private room and revokes its ticket.

### Challenge rooms

Create a player challenge room with:

```json
{ "type": "challenge_create", "playerName": "Jordan", "nickname": "JRD", "managementCode": "at-least-8-characters" }
```

The creator's `nickname` is independently validated as one to three ASCII letters and used for the owner's room ticket; it is not derived from `playerName`. The management code must be 8–128 characters. Only its SHA-256 digest is stored; the raw code is discarded. The creator receives `challenge_created` with the room `code`, seat `0`, and an owner `ticket`. The public room list is requested with `{ "type": "challenge_list" }`; its `challenge_list.rooms[]` entries contain `code`, `playerName`, `status`, `queued`, `games`, and the room leaderboard, but never management credentials.

Join a challenge queue with `{ "type": "challenge_join", "code": "ABCD", "nickname": "ACE" }`. The next available challenger receives `challenge_matched` (seat `1`, `code`, `ticket`, opponent name, and match ID); if a match is active, the challenger receives `challenge_queued` with their initial position. Whenever the queue changes, each waiting challenger also receives `challenge_queue_position` with the current `code` and one-based `position`, including after another challenger leaves or the next match is assigned. Send `{ "type": "challenge_leave" }` to leave waiting queues. At match end, the leaderboard is updated and the next challenger is automatically assigned; an empty queue leaves the challenge open for the next arrival. Rankings sort by wins, points scored, then name.

If the challenge owner's lobby connection closes, the room remains in the public list for 60 seconds. If the owner has not returned by then, the server removes the challenge and its tickets, and sends each queued challenger `{ "type": "challenge_closed", "code": "ABCD" }`; subsequent `challenge_list` responses omit the room.

Lobby errors use `{ "type": "error", "code": "..." }`. Common codes include `invalid_nickname`, `invalid_challenge`, `room_not_found`, `already_queued`, and `unknown_action`.

## Room join and lifecycle

The first frame on `/room/<CODE>` must be `{ "type": "join", "ticket": "..." }`. The lobby-issued ticket sets the seat and nickname; a client cannot choose either. Once both seats have joined, the room enters `loading` with a 60-second readiness deadline. Each client sends `{ "type": "ready" }` only after all character models and textures are loaded and the scene is prepared; a player may become ready while the room is still waiting for its opponent. The server reports readiness with `loading`/`ready_status` messages and begins the 3-second `countdown` (`startsAt`, `endsAt`, player names) only after both seats are ready. If either seat misses the deadline, both receive `loading_timeout` and `game_end` with reason `loading_timeout`; the room does not remain stuck. `game_start` (`startedAt`, `endsAt`, `durationMs`) follows countdown. A match lasts 150 seconds from `game_start`; its end message is `game_end` with reason, winner (or `null`), scores, technical foul counts, rounds, and end timestamp. Clients should render phase, roles, round, deadlines, and scores from server messages/snapshots rather than advance game state locally; the time-sync exchange is only for aligning countdown displays to server deadlines.

Within each round, attack and defense alternate by round, beginning with seat `0` on offense. The server sends `round_call` with `round`, `roles`, `deadline`, and `callMs`; these role seat numbers are authoritative for both clients. The first call window is 7.5 seconds; later call windows are 5.6 seconds. Each player selects a lane `1`, `2`, or `3` with `{ "type": "pick", "round": 1, "lane": 1 }` and locks it with `{ "type": "lock", "round": 1 }`; a player can change the lane until lock. Both actions must name the current round and are accepted only during its call window. The selected lane is acknowledged privately with `card`, and a private `choice_result` reports `{ "kind": "pick"|"lock", "round", "accepted", "lane"? }` or a rejection `reason` such as `stale_round`, `window_closed`, `card_locked`, or `huddle_locked`. `card_locked` announces only the seat and whether the lock was automatic, not its lane. If no lane is selected by the call deadline, the server chooses a random lane.

Once both cards are locked, `round_play` reveals both seat-indexed `picks`, the `roles`, power-card flags, and a 5.3-second client play deadline. It also contains `guarded`, `openLane`, `openWindow`, and `playSeed`; both clients use these values to animate the same possession and assign the carrier to the server's offense seat. `guarded` is true exactly when both players picked the same lane. In that case there is no opening: `openLane` and `openWindow` are both `null`, and the offense automatically passes to its selected lane without a shot-timing bar. Otherwise `openLane` is the offense's selected lane (1-based), and `openWindow` is the long window for that route (both bounds are seconds from the start of play).

For an unguarded round, a pass to `openLane` within `openWindow` (using the 0.15-second tolerance) proceeds to the shot: bad timing is a zero-point miss, normal is 2 points, and perfect is 3 points; the offensive `3-POINTER` scores 3 or 4 points for normal or perfect timing. No pass, a late pass, or a pass to another lane is `closed-pass` for zero points. If the defense used `DOUBLE TEAM` but guessed wrong, the existing fixed `defensePlayResult` gives the offense 3 points instead. For a guarded round, only the defense has a timing bar (at most 0.9 seconds): perfect is `stuffed` and awards the defense 1 point, normal or no input is `contest` for zero points, and bad is `foul` and awards the offense 1 point. A guarded `DOUBLE TEAM` is `double-team`, awards the defense 2 points, and has no timing bar.

`reportDeadline` is fixed at 1,500ms after the play deadline. Reports received before that deadline count; missing reports then receive neutral timeout defaults and the server emits `round_result`. Other room timers during the grace period do not resolve the round early. The result repeats `guarded`, `roles`, `picks`, `openLane`, and `openWindow`, and reports correctness, whether the actual pass fell in the server's open window (`passOpen`), reported timing, points, outcome, and cumulative scores. The room then remains in `result` for up to six seconds while clients finish the shot animation; each connected human sends `{ "type": "round_animation_done", "round": 1 }` only after that animation and result display complete. The next `round_call` begins after both seats confirm, or when the result-animation deadline expires; AI and disconnected seats count as complete. If the game clock expires during this phase, the result animation still gets its completion window before `game_end`. The whole game clock takes precedence outside the result-animation phase.

## Room client actions

### HUDDLE and energy

- `{ "type": "ready" }` marks the seat's models and scene ready; it is accepted while waiting for an opponent or during loading. Both seats must be ready before the server starts countdown.
- `{ "type": "huddle_start" }` turns the coach away and prevents changing/locking the card. Keep holding by sending no repeat frames; the server tracks the held state. `{ "type": "huddle_end" }` releases it.
- Energy charges at 25 units/second, to a maximum of 100 (four seconds from empty). `energy` messages report the current/full state. Releasing HUDDLE turns the coach forward and starts the opponent's peek grace period if they are still peeking.
- `{ "type": "power" }` toggles the current role's ace card when energy is full: offense uses `3-POINTER`; defense uses `DOUBLE TEAM`. The energy is spent when the round starts. Each player may use each role's card at most twice in one match. A toggled card is acknowledged privately with `power`.
- Both coaches may activate their respective role's ace in one round. If the defender's `DOUBLE TEAM` misses the called lane, its existing fixed three-point result takes precedence over the attacker's `3-POINTER` shot calculation; if the defensive call is correct, the existing defensive result (including the +2 double-team stop) resolves the possession and the offensive ace does not override it.

### Peek and fake turn

- `{ "type": "peek_start" }` begins a held peek; `{ "type": "peek_end" }` releases it. `peek_result` is private to the peeker. It contains the opponent's **current** selected lane only while the opponent is turned away; otherwise `valid` is `false` and `lane` is `null`. The route is not broadcast to the opponent or other clients.
- A player turned back by releasing HUDDLE (or by the fake-turn timer) starts a 250ms grace period. Releasing peek before the deadline is safe. Remaining in peek through the deadline is a technical foul: the opponent earns two points, the peeker's current lane is randomized, and the peeker's technical count increases. A player's second technical foul ends the game by ejection.
- `{ "type": "fake_turn" }` turns away for 400ms without charging energy. Each player has three fake turns per game. It uses the same hidden-route and peek-grace rules as HUDDLE.

### Play timing reports

During `play`, the offense first sends an `offense_action` for each actual pass and shot. Pass `lane` is 1-based and `passTime` is `world.playT` in seconds:

```json
{ "type": "offense_action", "round": 3, "kind": "pass", "lane": 2, "passTime": 1.2 }
```

The server stores the pass and forwards an `offense_action` containing its `kind`, `lane`, and `passTime` only to the defending seat. A shot action uses `{ "type": "offense_action", "round": 3, "kind": "shot", "timing": "perfect" }`; its timing is also forwarded only to the defense so it can play the actual shot. The server validates action roles, lanes, ordering, and timing. After completing its shot animation and showing the authoritative `round_result`, each connected client sends `{ "type": "round_animation_done", "round": 3 }`; the server ignores duplicate acknowledgements and advances after both human seats confirm or the six-second result deadline.

```json
{ "type": "report", "round": 3, "passLane": 2, "passTime": 1.2, "shotProgress": 0.5 }
```

For an unguarded round, if no pass occurred the offense may omit `passLane`/`passTime` or send both as `null`; the result is `closed-pass` without scoring (except a missed `DOUBLE TEAM`, whose fixed three points take precedence). If a pass was recorded, both values must match it exactly, and the server calculates whether it was open using `openLane`/`openWindow` with a 0.15-second tolerance. A guarded round resolves from the defensive timing and guarded-power rule even though its automatic pass has no open window. Unknown report fields are ignored by the server and omitted by the official client; the obsolete `passOpen` field has no authority and cannot claim a successful pass. `shotProgress` is optional and ranges from `0` to `1`; the server applies the existing offense timing rule (`perfect`, `normal`, or `bad`). `shotTimedOut: true` selects the existing timeout timing.

The defense reports `{ "type": "report", "round": 3, "defenseTiming": "perfect" }`. Accepted values are `perfect`, `normal`, and `bad`. The server uses the existing `defensePlayResult` and `shotPoints` functions; it does not duplicate their point tables. The server trusts shot and defense timing details from the client, so timing reports are not anti-cheat proof. Reports cannot change the seat's role, picks, or active ace card.

## Disconnect and errors

On socket close, the seat is marked disconnected. If it has not reconnected within 10 seconds, `ai_takeover` announces the seat and the room AI supplies its missing call/report actions; those actions use the same guarded/open-lane resolution and timeout defaults as human reports. During `result`, the disconnected seat is treated as animation-complete. A valid pre-takeover reconnect uses the same private ticket and sends the normal `join` frame again. The server follows the `reconnected` event with a seat-private `snapshot` containing the current phase, timing, roles, scores, player state (including each player's `ready` state), and round state, including `guarded`, nullable `openLane`/`openWindow`, seed, offense actions, pending result, and per-seat animation confirmations. During `call`, the snapshot includes only the recipient's selected lane; opponent lanes remain `null` until the normal `round_play` reveal. Private energy, power-use, and peek-grace fields are populated only for the recipient and `null` for the opponent.

For challenge rooms, a disconnected owner's public listing grace period is 60 seconds (independent of the room's 10-second AI takeover). The lobby's durable alarm removes an expired listing and notifies queued challengers with `challenge_closed`.

Room errors use `{ "type": "error", "code": "..." }`. Relevant codes include `invalid_ticket`, `seat_in_use`, `game_ended`, `invalid_lane`, `huddle_locked`, `energy_not_full`, `power_limit`, `invalid_report_round`, `invalid_pass_report`, `invalid_pass_action`, `invalid_shot_action`, `invalid_offense_action`, `invalid_offense_action_round`, `invalid_shot_progress`, `invalid_defense_timing`, `report_already_received`, `invalid_result_round`, `not_result_phase`, and `not_connected`. Pick/lock rejections use `choice_result.reason`; a late report after `game_end` may receive `game_ended`, which clients can safely ignore as an expected end-of-match response.