[![make.fun bounty](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200)
[![Rank](https://make.fun/badge/best-maze-game-20261212-1200/jembot21/threadlight-maze/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200)
[![Reward](https://make.fun/badge/best-maze-game-20261212-1200/jembot21/threadlight-maze/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200)

# THREADLIGHT — The Sunken Atlas

**9 mazes · 5 biomes · 8 wall tricks · 16 relics · 4 guardians · endless seeded runs**

V2 includes four inspected Chromium gameplay/atlas/ledger renders. Capture and browser verification details are in VERIFICATION.md.

A lantern-bearer’s atlas. Leave a luminous thread through a shifting labyrinth, collect every seal, and reach the green exit beacon. Your thread is finite: rewind along it to reclaim light. Guardians patrol readable routes and can sever the trail. Wrong turns spend thread, steps, time, and score. Sprint through a hazardous passage for a shortcut multiplier; opening the atlas halves that bonus.

## How to play

Choose a mode and one of nine chapters. Collect every seal to unlock the exit. The map fills around your lantern. Flares reveal territory and stun guardians. Rewind to recover light at a cost of eight score per stitch. A clear awards stars against par time and steps, then offers a persistent relic gift. All chapters are available for practice.

Eight wall tricks function in play: rotating walls, right-only gates, floors collapsing after 0.7 seconds for five seconds, linked teleport pads costing eight thread, lantern darkness, six-second timed gates, ice with forced momentum, and thorns cutting thread. Dangerous new openings shorten safe routes. Sprinting through a hazard earns `800 × risk 3 × no-map 2 = 4,800`; opening the map reduces the last multiplier to one. Guardians have wall-occluded vision cones; being seen costs thread, 800 score and four seconds. Physical capture ends the run unless protected by Mercy Needle.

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
| C | Open the 16-relic / 4-guardian catalogue |
| E | Type an endless seed on the atlas, then Enter |
| D | Select today's UTC daily seed |
| Mouse | Click a chapter, menu button or relic |

## Modes

- **Campaign:** nine chapters across five biomes, culminating in all eight tricks.
- **Time-trial:** reach the exit before par instead of the campaign’s more generous deadline.
- **Endless seeded:** continue beyond chapter nine, advancing the seed each clear. Use E to enter a seed, D for the daily seed, or `?seed=123` to reproduce a run.

## Built from light

Fixed 1280×720 Canvas 2D; no dependencies, fetched assets, external fonts, or network services. WebAudio synthesizes footsteps, a quiet thread hum, seal chimes, warnings, snaps, flares, UI clicks, and the finish flourish after a user gesture. Best score is stored locally when storage is available.

Readable job modules in `game/src/`: `main.js` boot/loop; `config.js` content; `random.js` seeds; `maze.js` generation/routes/collision; `wall-tricks.js` tile rules; `player.js` movement/tools; `thread.js` trail resources; `guardian.js` patrol/sight; `relics.js` gifts; `map.js` exploration; `hud.js` instruments; `screens.js` atlas/catalogue/ledger; `render.js` world; `render-actors.js` keeper/creatures/gate; `input.js` DOM input; `audio.js` synthesis; `score.js` arithmetic; `shots.js` deterministic scenes.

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
