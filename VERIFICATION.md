# THREADLIGHT — The Sunken Atlas v2 verification

## Browser capture and fix loops

All four final JPEGs are real 1280×720 Chromium renders, not separately constructed
images. Served with `node serve.ts --port 8123`; `tools/capture.mjs` invokes
`chrome-headless-shell` under `$HOME/.cache/ms-playwright/` with `--no-sandbox`,
`--disable-gpu`, `--hide-scrollbars`, `--window-size=1280,720`,
`--virtual-time-budget=3000` and `--screenshot`. Pillow converts PNG to JPEG.
Every image in every round was opened and inspected in this session.

1. **Round 1:** Clean timer/steps/score/MAP, nine atlas cards and arithmetic ledger.
   Cover popup crowded the keeper; sidebar reduced maze presence; dark overlay
   wasted width and its exploration did not match the staged route.
   **Fixes:** widened world to 1242×549, reduced header height, replaced sidebar
   with compact floating map/resources, enlarged actors, moved shortcut popup,
   made maps fill their panels and revealed the staged dark route.
2. **Round 2:** Larger maze/actors and unobstructed cover keeper; same readable
   atlas and ledger. Dark scene minimap now hid the keeper; overlay touched the
   resource panels. **Fixes:** moved the minimap lower when expanded, shortened
   the atlas panel, corrected singular WALL TRICK label.
3. **Round 3:** All four inspected; no text clipping found. Cover checked at
   768×480: maze, thread, seal, exit, instruments, conditions and counts readable.
   Independent reviewer agreed, but noted the distant guardian weakened the peak
   moment. **Fixes:** staged the hunter approaching along the keeper's corridor
   and enlarged the keeper again.
4. **Final capture:** all four inspected again. Cover shows keeper and approaching
   guardian/cone on the thread, a large exit arch, score formula, limited thread,
   map and run instruments. Purple dark biome shows keeper, cone and expanded
   exploration map. Atlas shows all nine names, pars, star slots and five biomes.
   Victory ledger shows time/par, steps, map, relics, score breakdown, S★★★ and
   NEXT MAZE / REPLAY. Catalogue was separately opened and inspected in browser.

The maze's underlying rectangle occupies 74% of the full frame; floating HUD panels
occlude some of it. The regular stone grid still dominates the art. The keeper is
expressive at full size but facial details are small in a contact sheet. No top-50
result is assumed.

## Real input and console

`node tools/browser-verify.mjs` uses Chromium and actual keyboard events from the
normal atlas, without changing game state. Movement changed spawn (1,1) to about
(2.5,1), incremented steps and consumed thread. Holding R returned the keeper and
restored thread while reducing score. M, Space, Escape/resume, catalogue, numeric
seed entry and daily/endless selection passed. All four shot URLs loaded with
zero page/console errors and zero external requests.

## Rules and source verification

- `node tools/verify.mjs`: 144 mazes across nine chapters and sixteen seeds, fully
  reachable from spawn/seals/exit under one-way restrictions; paired teleport pads.
- Movement, resource use, rewind cost/recovery, flare, guardian capture, seal-gated
  victory, score arithmetic; rotating/one-way/timed gates, collapsing floor timers
  and escape, teleport cost, ice momentum/grip, thorns/immunity, sight occlusion,
  guardian time/thread penalty and map multiplier.
- Independent source reviewer additionally checked 900 seeded mazes and 144 with
  dangerous shortcuts closed. Fixed collapsing-tile self-trap, wrong displayed
  multipliers, stale rank state and endless continuation after all relics owned.
- `main.ts` was revised again after the completed visual loop. Two final builds
  produced byte-identical dossiers. Vendored kit is unchanged (SHA-256
  `dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`).
- Four JPEGs are 1280×720, each below 256 KiB. No network references in `game/`.
  Files are 0644 and folders 0755; original README badges retained.

## Remaining limits

No human audio assessment or calibrated balance/box simulation was performed.
Browser verification covers controls and screens; this session did not complete a
new unassisted full campaign. Mobile/touch play was not verified. The owner will
mock-judge, simulate and submit. No push or submission was performed here.
