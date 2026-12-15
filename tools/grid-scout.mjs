// Builds the optional "scouting report" for Full-Court Peek from the official GRID esports data.
//
//   node tools/grid-scout.mjs <path to your clone of stl-hackathon-2026-grid-starter> [output file]
//
// What it does: on VALORANT's three-site maps (Haven, Lotus) every attack ends up at one of three sites —
// the same shape as this game's LEFT / MIDDLE / RIGHT lanes. For every pro team in the data it counts
//   - where the team planted when attacking            -> how the rival ATTACKS in the game
//   - where opponents planted when the team defended   -> which lane the rival leaves OPEN in the game
// and writes only those percentages (no team or player names, no positions, no match data).
//
// LICENCE: the GRID data is licensed for this hackathon only and must not be redistributed.
// The output (scouting.local.js) is derived from it, so it is git-ignored: never commit or publish it.
// Without the file the game falls back to made-up sample tendencies.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';

const [, , GRID, OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'scouting.local.js')] = process.argv;
const MAPS = ['haven', 'lotus'], MIN = 30;   // a team needs at least MIN plants each way to get a profile
if (!GRID || !fs.existsSync(path.join(GRID, 'meta', 'games.csv'))) { console.error('Usage: node tools/grid-scout.mjs <GRID starter repo folder> [output]\n(meta/games.csv not found in ' + GRID + ')'); process.exit(1); }
if (!zlib.createZstdDecompress) { console.error('This script needs Node.js 22.15 or newer (built-in Zstandard support).'); process.exit(1); }

function csv(text) {   // small CSV reader (handles quoted fields)
  const rows = []; let row = [], cur = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
    else if (c === '"') q = true; else if (c === ',') { row.push(cur); cur = ''; } else if (c === '\n') { row.push(cur); rows.push(row); row = []; cur = ''; } else if (c !== '\r') cur += c;
  }
  if (cur || row.length) { row.push(cur); rows.push(row); }
  const head = rows.shift(); return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}

const games = csv(fs.readFileSync(path.join(GRID, 'meta', 'games.csv'), 'utf8')).filter((g) => g.title === 'val' && MAPS.includes((g.map || '').toLowerCase()));
const series = [...new Set(games.map((g) => g.series_id))];
console.log(`${games.length} games on ${MAPS.join(' / ')} in ${series.length} series`);

const plants = [], seen = new Set(); let missing = 0, done = 0; const t0 = Date.now();
for (const id of series) {
  const file = path.join(GRID, 'val', `events_${id}_grid.jsonl.zst`);
  if (!fs.existsSync(file)) { missing++; continue; }
  const rl = readline.createInterface({ input: fs.createReadStream(file).pipe(zlib.createZstdDecompress()), crlfDelay: Infinity });
  for await (const line of rl) {
    if (line.indexOf('player-completed-plantBomb') < 0) continue;   // most lines are skipped without parsing
    let j; try { j = JSON.parse(line); } catch (e) { continue; }
    for (const e of j.events || []) {
      if (e.type !== 'player-completed-plantBomb') continue;
      const st = e.actor && e.actor.state, pos = st && st.game && st.game.position, gs = (e.seriesState && e.seriesState.games) || [];
      const g = gs.find((x) => x.started && !x.finished) || gs[gs.length - 1];
      const map = g && g.map && String(g.map.name).toLowerCase();
      if (!pos || !MAPS.includes(map)) continue;
      const round = (g.segments || []).slice(-1)[0], key = g.id + '/' + (round ? round.id : plants.length);
      if (seen.has(key)) continue; seen.add(key);
      const other = (g.teams || []).find((t) => t.id !== st.teamId);
      plants.push({ map, att: st.teamId, def: other ? other.id : '', x: pos.x, y: pos.y });
    }
  }
  if (++done % 50 === 0) console.log(`  ${done}/${series.length} series, ${plants.length} plants, ${((Date.now() - t0) / 1000).toFixed(0)}s`);
}
if (missing) console.log(`(${missing} series files were not in the clone — check out the val/ folder to include them)`);
if (plants.length < 300) { console.error('Too few plants found (' + plants.length + '). Is the val/ folder checked out?'); process.exit(1); }

// Find the three sites on each map: k-means on the plant positions, then order the sites along the map's long axis.
for (const map of MAPS) {
  const P = plants.filter((p) => p.map === map); if (!P.length) continue;
  const d2 = (a, b) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2;
  let C = [P[0]]; while (C.length < 3) C.push(P.reduce((best, p) => (Math.min(...C.map((c) => d2(p, c))) > Math.min(...C.map((c) => d2(best, c))) ? p : best), P[0]));
  C = C.map((c) => ({ x: c.x, y: c.y }));
  for (let it = 0; it < 25; it++) {
    const s = C.map(() => ({ x: 0, y: 0, n: 0 }));
    for (const p of P) { let k = 0; for (let i = 1; i < 3; i++) if (d2(p, C[i]) < d2(p, C[k])) k = i; p.k = k; s[k].x += p.x; s[k].y += p.y; s[k].n++; }
    C = s.map((v, i) => (v.n ? { x: v.x / v.n, y: v.y / v.n, n: v.n } : C[i]));
  }
  const xs = C.map((c) => c.x), ys = C.map((c) => c.y), alongX = Math.max(...xs) - Math.min(...xs) >= Math.max(...ys) - Math.min(...ys);
  const order = [0, 1, 2].sort((a, b) => (alongX ? C[a].x - C[b].x : C[a].y - C[b].y)), lane = []; order.forEach((k, i) => { lane[k] = i; });
  for (const p of P) p.lane = lane[p.k];
  console.log(`${map}: ${P.length} plants, sites ${order.map((k) => C[k].n).join(' / ')}`);
}

const T = {}; const team = (id) => T[id] || (T[id] = { att: [0, 0, 0], def: [0, 0, 0] });
for (const p of plants) { if (p.lane == null) continue; team(p.att).att[p.lane]++; if (p.def) team(p.def).def[p.lane]++; }
const pct = (a) => { const n = a[0] + a[1] + a[2]; return a.map((v) => Math.round((v / n) * 100) / 100); };
const profiles = Object.values(T).map((t) => ({ nAtt: t.att[0] + t.att[1] + t.att[2], nDef: t.def[0] + t.def[1] + t.def[2], att: t.att, def: t.def }))
  .filter((t) => t.nAtt >= MIN && t.nDef >= MIN).sort((a, b) => b.nAtt + b.nDef - a.nAtt - a.nDef)
  .map((t) => ({ att: pct(t.att), def: pct(t.def), n: t.nAtt + t.nDef }));
const out = { source: 'GRID official esports data (VALORANT, three-site maps)', maps: MAPS, plants: plants.length, teams: profiles.length, profiles };
fs.writeFileSync(OUT, '/* Derived from GRID esports data. Licensed for the Sky\'s The Limit 2026 hackathon only. Do NOT commit or redistribute this file. */\nwindow.FCP_SCOUT=' + JSON.stringify(out) + ';\n');
console.log(`wrote ${OUT}: ${profiles.length} team profiles from ${plants.length} plants (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
