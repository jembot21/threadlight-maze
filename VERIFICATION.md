# THREADLIGHT verification

All four submitted JPEGs are real 1280×720 Chromium renders of the seeded scenes in `shots.json`. Final capture used the installed `chrome-headless-shell` with `--no-sandbox --disable-gpu --hide-scrollbars --window-size=1280,720 --virtual-time-budget=3000 --screenshot=…`, served by `node serve.ts --port 8123`. PNG captures were converted to JPEG with the installed Pillow library. No screenshot was constructed separately from the game renderer.

## Visual capture and revision loop

1. **Initial capture, all four scenes inspected:** the cover popup hid the exit label; the timer displayed `1:42.7` through floating-point truncation; the dark atlas crowded its legend and covered the lantern action; the chapter screen had the wrong staged relic count; the clear ledger’s staged atlas was incomplete. Moved the popup, corrected tenths formatting, shifted and resized the atlas, moved the dark player beside the rotating barrier, corrected relic staging and map coverage, and tied ledger values to the game’s score arithmetic.
2. **Second capture, all four scenes inspected:** the cover clearly showed the exit, `1:42.8`, `MAP 63%`, and `RELICS 5/12`. The dark hazard caption still ran behind the atlas, and the ledger obscured too much of the solved maze. Shortened the hazard label, removed the underlying play notice on the finish screen, and added a complete route archive beside the ledger.
3. **Third capture and final command-line capture inspected:** all scenes read clearly; the 768px contact-sheet check kept the cover maze, glowing thread, guardian, seal, exit, timer, minimap, and counts distinguishable. The dark scene shows lantern-radius lighting, a named rotating barrier, fog and explored territory, and mapped objectives. The chapter screen shows seven named mazes, four biome tags, boss markers on 3/5/7, three modes, and all twelve relics. The finish screen shows the solved route, comparative time and steps, map and seals, score arithmetic, rank and stars, and continuation controls.

## Gameplay and packaging

- `node tools/verify.mjs`: 112 seeded mazes checked for full directed reachability from spawn, seals, and exit; paired teleports; movement, thread recovery, flare, thread cut, guardian loss, seal collection, exit victory, and score arithmetic passed. Includes the zero-duration first-frame guardian regression check.
- Browser input via Chromium DevTools: movement changed position immediately, rewind returned to spawn and restored thread, flare consumed a charge, map toggled, and pause worked. No JavaScript exceptions or external requests.
- A normal browser run, without a shot scene or state mutation, collected both seals and reached the exit using keyboard events. Result: 43.8 seconds, 138 steps, 57.5 thread remaining, 21,272 score; guardian cuts were included in the costs. Enter opened relic selection and the chosen gift persisted into maze 2.
- Two local runs of `main.ts` produced byte-identical `dossier.json` files. Exactly four JPEGs, each 1280×720 and below 256 KiB. No network references or external assets in `game/`. Source files are 0644 and directories 0755.
- `vendor/makefun-game.ts` retains its original SHA-256: `dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`.

Audio is gesture-unlocked, generated with WebAudio, and exercised through the real browser input path. No human listening assessment was performed.
