# Full-Court Peek

**Steal the play. Don't get caught.**

![Full-Court Peek](docs/images/cover.jpg)

A 150-second basketball game for an event booth. You are the coach. When the rival coach turns his back, you lean over and read his clipboard. When he turns around, you had better be looking at something else.

**[Play it in your browser](https://havenby.com.tw/peek/)** (keyboard, mouse or phone, nothing to install)

**[Watch the video: how to play and how it was built (1:37)](https://youtu.be/fTsKQJkOYOE)** or the [43-second trailer](https://youtu.be/8yTCK3xIT9o)

Made for the Cloud9 x JetBrains "Sky's The Limit" hackathon, Category 3: Event Mini Game.

| | |
|---|---|
| ![Peeking at the clipboard](docs/images/peek.jpg) | ![Crossover and pass](docs/images/pass.jpg) |
| Hold SPACE to read his clipboard | Hit the open teammate |
| ![360 slam](docs/images/slam.jpg) | ![Block](docs/images/block.jpg) |
| A perfect finish from the middle | Read the play, then time the block |

## How to play

| Action | Keyboard | Touch |
|---|---|---|
| Peek at the clipboard | Hold `SPACE` | Hold **PEEK** |
| Choose left, middle or right | `1` `2` `3` | Tap a card |
| Pass, shoot, block | Same keys, stop the needle in the green | Tap |
| Pause, fullscreen, music, sound | `P`, `F`, `M`, `N` | On-screen buttons |

- **On offense**, attack the lane the rival leaves open. On **defense**, guard the lane he will attack.
- Let go before he turns around. The first time he catches you is a technical foul and free points for him. The second time you are ejected.
- A perfect shot becomes a flaming three from the sides or a 360 slam from the middle.
- The result screen shows your **reaction time** to the coach turning, which is the same skill as peeking a corner in an FPS: get the information and get out.

There is also **Coach vs Coach**: two people online, each with a clipboard the other one wants to see. If nobody joins within 15 seconds, you play the computer.

## Run it

Download the repository and double-click `index.html`. The single-player game needs no server, no network and no build step.

It also runs from any static web server, such as `run.bat` or `python -m http.server`.

### At a booth

- Press `F` for fullscreen. Between players the game goes back to the title and plays by itself until someone presses a key.
- Open `index.html?board` in a second window for a live leaderboard. Scores stay on that computer.

| Option | Effect |
|---|---|
| `?secs=120` to `?secs=180` | Length of a game (default 150) |
| `?q=low` | Lighter graphics. The game also switches by itself when it runs slowly. |
| `?plain` | No sponsor names and no scouting file |

## Develop

Open the folder in WebStorm. The project settings are in `.idea/`. You need Node.js 22 or newer.

```bash
cd tools && npm install && cd ..
node tools/build.mjs          # writes fcp.bundle.js, assets/embedded.js and dev.html
node --test test/*.mjs        # 244 tests
```

`dev.html` loads `src/` directly, so you can edit and refresh. It needs a local web server.

| Path | What is in it |
|---|---|
| `src/main.js` | Rules and game flow |
| `src/world.js` | Court, players, ball, cameras and the choreography of each play |
| `src/coach.js` | The rival coach: watching, turning away, getting suspicious, faking |
| `src/offense.js`, `src/defense.js` | Timing windows and scoring |
| `src/online-*.js`, `src/net.js` | Coach vs Coach on the client |
| `server/` | Coach vs Coach server for Cloudflare Workers, see [the protocol](server/PROTOCOL.md) |
| `tools/convert-mocap.mjs` | Turns motion capture recordings into `fcp-anims.js` |

To run your own online server, use `npx wrangler deploy` in `server/`, then set `DUEL_URL` in `src/main.js` to its address.

### Scouting report from GRID data (optional)

Each card can show how often this rival goes that way, using the habits of a real pro team. On VALORANT's three-site maps every attack ends at one of three sites, which matches the three lanes here.

`node tools/grid-scout.mjs <path to stl-hackathon-2026-grid-starter>` reads the hackathon's GRID starter repository and writes `scouting.local.js` with percentages only. That data is licensed for the hackathon and may not be shared, so the file is ignored by git and is not on the public demo. Without it, the game uses made-up numbers and says "sample data".

## How it was built

One person, two AI agents and WebStorm. Junie worked inside the IDE, Claude prototyped and reviewed, and a human played every build and decided what stayed. Junie's work went through a review with screenshots, because more than once the tests passed while the game was visibly broken.

**[Read the full story, with the mistakes](docs/AI_SHOWCASE.md)**

## License

[MIT](LICENSE), characters included. Sources and exceptions are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
