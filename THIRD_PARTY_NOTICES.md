# Third-party notices and asset origins

The code and original assets of Full-Court Peek are under the [MIT License](LICENSE). This page lists what came from elsewhere and how the assets were made.

## Included third-party material

| Material | Where | Terms |
|---|---|---|
| three.js r150 and its example modules | `vendor/`, and compiled into `fcp.bundle.js` | MIT, see `vendor/THREE-LICENSE` |
| Carnegie Mellon University motion capture | `fcp-anims.js` | Free to use. The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217. BVH conversion by Bruce Hahne. |
| Montserrat Black Italic letter shapes | Outlines inside `assets/title-logo*.svg` | SIL Open Font License 1.1. No font file is included. |

Every animation clip lists its source recording in `tools/mocap-clips.mjs`. The clapping arms on the bench are written in code.

## Assets made for this game

| Asset | How it was made |
|---|---|
| Characters (`assets/*.glb`) | Original Havenby characters. Several began as pencil drawings by the creator's family, used and shared with their permission. Turned into 3D models with Tripo, textures cleaned with OpenCV |
| Anime close-ups (`assets/cutin/`) and title loop (`assets/title/`) | Stills drawn with FLUX, animated with Meta Muse Video 2, edited together with gameplay footage |
| Announcer (`assets/calls/`) | A synthetic voice generated with VoxCPM2. It is not a recording or an imitation of a real announcer. |
| Music and sound effects | Synthesized in code (`src/audio.js`) |

## Not covered by the license

- **Names and logos.** "Havenby", "心宅" and the Full-Court Peek title logo identify their owner. The MIT License does not grant trademark rights. Cloud9 and JetBrains belong to their owners and appear as plain text only, because this game was made for their hackathon. `?plain` removes them.
- **GRID esports data.** The optional scouting report is computed from data licensed to hackathon participants only. Neither the data nor anything derived from it is in this repository. See `tools/grid-scout.mjs`.

## A note on the git history

The history is the real one, from the first commit in WebStorm onwards. Before publishing, early versions of a few asset files were removed from it because they could not be redistributed or were only large generated copies: animation data, character models, video clips, voice clips and `assets/embedded.js`. Older commits therefore show the code as it was, but may not run. The latest version is complete.
