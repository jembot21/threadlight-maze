// Atlas, catalogue, gift selection and the score ledger are separate game screens.
import { MAZES, BIOMES, RELICS, GUARDIANS } from './config.js';
import { text, panel, footer, time, ink, muted } from './hud.js';
import { mapPercent, drawThreadedMap } from './map.js';

export function button(c, label, x, y, width = 240) {
  panel(c, x, y, width, 44, '#32483e');
  text(c, label, x + 17, y + 30, 22, '#f5e5ba');
}

function heading(c, title, subtitle) {
  c.fillStyle = '#efdfb9'; c.fillRect(0, 0, 1280, 720);
  text(c, 'THREADLIGHT', 35, 57, 49, ink, 'Georgia');
  text(c, 'THE SUNKEN ATLAS', 435, 54, 31, muted, 'Georgia');
  text(c, title, 37, 107, 29);
  text(c, subtitle, 640, 104, 21, muted);
}

export function drawSelect(c, s) {
  heading(c, 'NINE PLACES TO LOSE YOUR WAY', '9 MAZES / 5 BIOMES / PAR + STAR RANKS');
  ['CAMPAIGN', 'TIME-TRIAL', 'ENDLESS SEED'].forEach((name, i) => {
    const active = s.mode === ['campaign', 'time-trial', 'endless'][i];
    panel(c, 35 + i * 302, 127, 284, 40, active ? '#32483e' : '#e1cda6');
    text(c, name, 49 + i * 302, 154, 22, active ? '#f5e5ba' : ink);
  });
  button(c, 'C / 16 RELICS', 949, 126, 295);
  MAZES.forEach((maze, i) => {
    const x = 35 + i % 3 * 406, y = 185 + Math.floor(i / 3) * 133;
    panel(c, x, y, 389, 119, i === s.selection ? '#f8e9c9' : '#e3d0aa');
    c.fillStyle = BIOMES[maze.biome].wall; c.fillRect(x + 8, y + 8, 57, 103);
    text(c, String(i + 1).padStart(2, '0'), x + 15, y + 50, 33, '#fff0cc');
    text(c, maze.name, x + 78, y + 34, 24, ink, 'Georgia');
    text(c, BIOMES[maze.biome].name, x + 78, y + 59, 17, muted);
    text(c, `PAR ${time(maze.par)}  /  ${maze.seals} SEALS`, x + 78, y + 83, 20);
    const stars = s.stars?.[i] || 0;
    text(c, `${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}  ${maze.tricks.length} WALL ${maze.tricks.length === 1 ? 'TRICK' : 'TRICKS'}`, x + 78, y + 107, 18, muted);
  });
  text(c, `SEED ${s.seed}  /  E: ENTER SEED   D: DAILY   ENTER: PLAY   C: CATALOGUE`, 35, 620, 22);
  if (s.enteringSeed) { panel(c, 290, 282, 700, 155); text(c, 'TYPE A SEED, THEN ENTER', 320, 330, 30); text(c, s.seedEntry || '_', 320, 390, 38); }
  footer(c);
}

export function drawCatalogue(c, s) {
  heading(c, '16 RELICS / EVERY GIFT CHANGES THE RUN', '');
  text(c, 'C / ESC: ATLAS', 1010, 54, 22, muted);
  RELICS.forEach((relic, i) => {
    const x = 35 + i % 4 * 307, y = 130 + Math.floor(i / 4) * 91;
    panel(c, x, y, 290, 79);
    text(c, relic.icon, x + 12, y + 33, 29, muted);
    text(c, relic.name, x + 58, y + 29, 22, ink, 'Georgia');
    text(c, relic.desc, x + 14, y + 59, 19);
  });
  text(c, '4 GUARDIANS / LEARN THE PATROL. STAY OUT OF THE CONE.', 35, 529, 25);
  GUARDIANS.forEach((g, i) => {
    const x = 35 + i * 307;
    panel(c, x, 546, 290, 85);
    text(c, g.name, x + 12, 578, 22);
    text(c, g.desc, x + 12, 608, 18, muted);
  });
  footer(c);
}

export function drawLedger(c, s) {
  const win = s.phase === 'win', L = s.ledger;
  c.fillStyle = '#181a30d9'; c.fillRect(0, 126, 1280, 532);
  panel(c, 30, 154, 438, 463);
  text(c, 'YOUR THREAD, ARCHIVED', 51, 194, 28, ink, 'Georgia');
  text(c, `SEED ${s.seed} / ${s.config.name}`, 51, 225, 20, muted);
  drawThreadedMap(c, s, 54, 254, 388, 265);
  text(c, `${mapPercent(s)}% MAPPED  /  ${s.owned.length} RELICS`, 51, 554, 25);
  text(c, 'Every wrong turn left a mark.', 51, 590, 20, muted);
  panel(c, 490, 151, 758, 484);
  text(c, win ? 'MAZE CLEARED' : 'THE THREAD SNAPPED', 516, 202, 44, ink, 'Georgia');
  text(c, win ? 'THE SUNKEN ATLAS / VICTORY LEDGER' : s.reason, 517, 234, 22, muted);
  text(c, `TIME ${time(s.time, true)} / PAR ${time(s.config.par)}`, 517, 274, 26);
  text(c, `STEPS ${s.steps}   MAP ${mapPercent(s)}%   RELICS ${s.owned.length}/16`, 517, 310, 24);
  const rows = [
    [`SEALS ${s.seals} × ${s.has('score') ? '2,500' : '2,000'}`, L.seals],
    [`SHORTCUT 800 × RISK 3 × ${s.mapUsed ? 'MAP 1' : 'NO-MAP 2'}`, L.shortcut],
    ['TIME SAVED × 50', L.time],
    ['EXIT / LIGHT RECLAIMED', L.exit],
    ['CARRY + SURVEY − COSTS', L.carried + (L.survey || 0) - L.cost],
  ];
  rows.forEach(([label, amount], i) => {
    text(c, label, 517, 353 + i * 31, 20, muted);
    text(c, Math.round(amount).toLocaleString(), 1100, 353 + i * 31, 23);
  });
  text(c, `TOTAL ${Math.floor(s.score).toLocaleString()}`, 517, 540, 40);
  panel(c, 1049, 494, 170, 63, '#32483e');
  text(c, win ? `${s.rank || 'A'}  ${'★'.repeat(s.starRank || 2)}` : 'LOST', 1070, 539, 31, '#ffe0a0');
  button(c, win ? 'NEXT MAZE [ENTER]' : 'RETRY [ENTER]', 516, 576, 350);
  button(c, 'REPLAY [R]', 884, 576, 337);
}

export function drawRelics(c, s) {
  c.fillStyle = '#202034e8'; c.fillRect(0, 126, 1280, 532);
  panel(c, 70, 170, 1140, 435);
  text(c, 'TAKE A LITTLE LIGHT WITH YOU', 97, 223, 40, ink, 'Georgia');
  text(c, 'Choose a passive gift. It stays with you in the next maze.', 97, 260, 25);
  s.offers.forEach((id, i) => {
    const relic = RELICS[id], x = 96 + i * 365;
    panel(c, x, 290, 337, 239, '#dfc89f');
    text(c, relic.icon, x + 24, 339, 39, muted);
    text(c, relic.name, x + 24, 387, 30, ink, 'Georgia');
    text(c, relic.desc, x + 24, 427, 22);
    button(c, `CHOOSE [${i + 1}]`, x + 23, 462, 290);
  });
}
