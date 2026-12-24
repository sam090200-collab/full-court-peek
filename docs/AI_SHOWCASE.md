# How AI tools built this game

Full-Court Peek was made by one person who directs AI tools, not by a team of programmers. This page shows how that worked with JetBrains tools, including the parts that went wrong.

## Who did what

| | Role |
|---|---|
| **The human** | Had the idea, chose the characters and the look, played every build, said "no" a lot, approved Junie's commands, made every commit |
| **Junie in WebStorm** (JetBrains AI) | Worked in the project: wrote features and tests, applied reviewed patches, ran the build and the test suite |
| **Claude** | Prototyped in a separate copy, wrote task prompts, played the result in a real browser and reviewed it with screenshots |
| **WebStorm** | Project, git, commit review, and the Air panel where Junie runs |

The first version (`v0.10 baseline before Junie`) was written with Claude. In the first days Junie designed and wrote whole features from a short brief, such as background music, post-processing, live passing, the blocking game and the online server. Later, for changes that depended on how a picture looks, Claude often made a prototype first, and Junie applied it as a patch, checked file fingerprints, rebuilt the game and ran the tests. Commits that went through Junie say "built with Junie".

![Installing Junie in the Air panel, with the first task ready](images/junie-first-task.png)

## The loop

1. The human plays and says what feels wrong, in plain words: "the players look like metal", "I can't finish reading the clipboard".
2. That becomes a brief with a clear goal, limits and checks.
3. Junie makes the change, adds tests, builds and runs everything.
4. The result is played in a browser and photographed, not only tested.
5. Problems go back to Junie with the cause and the evidence. When it looks right, the human commits.

![Junie reporting a finished task in WebStorm: files changed and 232 tests passed](images/junie-task-done.png)

## "All tests passed" was not enough

**The crowd that turned into lines.** We asked for an animated crowd. Junie moved it onto the graphics card with instanced meshes, and all 21 tests passed. On screen, every fan was a thin vertical line. The shader code Junie wanted to replace did not exist yet at the moment it looked for it, so nothing was replaced. We sent back the picture and the cause. Junie fixed it and added a test that runs the hook against the real three.js shader, which would have failed before.

![Left in each pair: original crowd. Right: every fan drawn as a line](images/crowd-before.jpg)
![After the fix the crowd is back](images/crowd-after.jpg)

**The jerseys that were not there.** All 26 tests passed and not one player was wearing a jersey. The test models had body and skeleton at the same scale. The real ones did not. It took four rounds. The final tests load the real character files.

**The booth computer that would have frozen.** Junie added automatic quality reduction for slow machines. The monitor was tested, the switch itself was not, and it called a function that did not exist. Review caught it, and there is now a test for the whole path.

From then on, a task was only finished after somebody had looked at the running game.

## What we would tell other teams

- **Give the agent a check it can run itself.** A fingerprint for each file, a test that must fail before the fix, an exact number of passing tests.
- **Send the cause, not only the complaint.** "The viewport of the render target is ignored" is fixed in one round. "The coach looks wrong" is not.
- **Read what it asks permission for.** Junie once asked to force-close a program. We looked up what it was first, and never chose "Always allow" for that kind of request.
- **Keep commits small.** One idea each, in words a person can read. The history of this repository is that diary.

## Other AI tools

Characters became 3D models with Tripo. The anime close-ups are FLUX stills animated with Muse Video 2, and the announcer is a synthetic voice made with VoxCPM2. Details are in [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md).
