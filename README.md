[![make.fun bounty](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200)
[![Rank](https://make.fun/badge/best-maze-game-20261212-1200/jembot21/threadlight-maze/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200)
[![Reward](https://make.fun/badge/best-maze-game-20261212-1200/jembot21/threadlight-maze/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200)

# THREADLIGHT

**7 mazes · 4 biomes · 6 wall tricks · 12 relics · 3 guardians · endless seeded runs**

A lantern-bearer’s atlas. Leave a luminous thread through a shifting labyrinth, collect every seal, and reach the green exit beacon. Your thread is finite: rewind along it to reclaim light. Guardians patrol readable routes and can sever the trail. Wrong turns spend thread, steps, time, and score. Sprint through a hazardous passage for a shortcut multiplier; opening the atlas halves that bonus.

## How to play

Choose a mode and one of seven chapters. Collect the amber diamond seals to unbar the exit. The map fills around your lantern; visited dead ends receive a cross. Save flares to reveal nearby territory and stun the guardian. Rewind before your thread runs dry. A clear earns a score ledger and a choice of persistent relic gifts. All chapters are available for practice from the start.

The wall tricks are labelled: rotating barriers open periodically, one-way gates permit travel to the right, crumbling barriers break under pressure, paired teleport pads bridge distant corridors, dark zones restrict sight, and patrol walls move on a timed cycle. Seeded generation preserves a connected base maze; one-way gates are placed on loops so they cannot strand you.

## Controls

| Input | Action |
| --- | --- |
| WASD / arrows | Move; arrows also select chapters |
| Shift | Sprint, burning additional thread |
| R | Rewind; replay on the ledger |
| M | Toggle atlas; forfeits the full no-map multiplier |
| Space | Flare: reveal territory and stun guardian |
| Enter | Start / continue / choose first relic |
| 1 / 2 / 3 | Choose a relic between mazes |
| Escape | Pause / resume |
| Tab | Change mode on the selection screen |
| Mouse | Click a chapter, menu button, relic, or corridor waypoint |

## Modes

- **Campaign:** seven progressively more intricate combinations of wall tricks, three-seal chapters, and the Unraveller in chapters 3, 5, and 7.
- **Time-trial:** reach the exit before par instead of the campaign’s more generous deadline.
- **Endless seeded:** continue beyond chapter seven, advancing the seed for a new maze each clear. Use `?seed=123` to reproduce a run.

## Built from light

Fixed 1280×720 Canvas 2D; no dependencies, fetched assets, external fonts, or network services. WebAudio synthesizes footsteps, a quiet thread hum, seal chimes, warnings, snaps, flares, UI clicks, and the finish flourish after a user gesture. Best score is stored locally when storage is available.

Each module in `game/src/` owns one job: `main.js` boot and loop; `config.js` countable content; `random.js` seeded randomness; `maze.js` generation, paths and wall tricks; `player.js` movement, seals and tools; `thread.js` recording, recovery and cuts; `guardian.js` patrol AI; `map.js` fog and atlas; `hud.js` instruments; `screens.js` menus and ledgers; `render.js` world composition; `input.js` input; `audio.js` synthesis; `score.js` shared score arithmetic; `shots.js` deterministic staged gameplay scenes using the same renderer.

## Run locally

Requires Node 22+ with TypeScript stripping (Node 24 recommended).

```sh
node serve.ts --port 8123
```

Open http://localhost:8123. There is no build step. The four screenshot URLs are in `shots.json`; each stages a seeded run for a repeatable illustration of play, the dark atlas, the chapter menu, or the clear ledger.

Build the bounty dossier:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/threadlight-output node main.ts
```

`main.ts` copies the game and four JPEGs and calls the unchanged vendored dossier library with the competition’s original caps. Licensed under the included LICENSE.

Run `node tools/verify.mjs` for seeded directed-route and core gameplay checks. The browser exposes `window.threadlight` as a snapshot for read-only verification. Audio synthesis is implemented and gesture-unlocked; it has not been reviewed by a human listener.
