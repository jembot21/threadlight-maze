// Shared ink, parchment and instruments. Layout is authored for a 768px cover.
import { COUNTS } from './config.js';
import { drawMap, mapPercent } from './map.js';

export const ink = '#30283b', muted = '#74634e', mint = '#e3f7bd';
export const gold = '#ffd680', red = '#ed8584';

export function text(c, label, x, y, size = 18, color = ink, font = 'Arial') {
  c.fillStyle = color;
  c.font = `${size >= 20 ? 'bold ' : ''}${size}px ${font}`;
  c.fillText(label, x, y);
}

export function panel(c, x, y, w, h, fill = '#efdfb9') {
  c.save();
  c.shadowColor = '#08091980';
  c.shadowBlur = 14;
  c.shadowOffsetY = 4;
  c.fillStyle = fill;
  c.beginPath();
  c.roundRect(x, y, w, h, 7);
  c.fill();
  c.shadowBlur = 0;
  c.shadowOffsetY = 0;
  c.strokeStyle = '#b29a70';
  c.lineWidth = 2;
  c.stroke();
  c.strokeStyle = '#ffffff35';
  c.strokeRect(x + 5, y + 5, w - 10, h - 10);
  c.restore();
}

export function time(v, decimal = false) {
  const tenths = Math.floor(v * 10 + 1e-6);
  return `${Math.floor(tenths / 600)}:${String(Math.floor(tenths / 10) % 60).padStart(2, '0')}${decimal ? '.' + tenths % 10 : ''}`;
}

export function footer(c) {
  c.fillStyle = '#ead7b1';
  c.fillRect(0, 659, 1280, 61);
  text(c, COUNTS, 25, 684, 21);
  text(c, 'WASD MOVE    SHIFT RISK    R REWIND −SCORE    M MAP    SPACE FLARE    ESC PAUSE', 25, 709, 19, muted);
}

export function drawHUD(c, s) {
  c.fillStyle = '#f1e2c2';
  c.fillRect(0, 0, 1280, 106);
  text(c, 'THREADLIGHT', 25, 34, 35, ink, 'Georgia');
  text(c, 'THE SUNKEN ATLAS', 305, 33, 24, muted, 'Georgia');
  text(c, `Collect ${s.config.seals} seals. Follow your thread. Unlock the EXIT.`, 636, 32, 22);
  const instruments = [
    ['TIME', time(s.time, true), 25],
    ['STEPS', String(s.steps).padStart(3, '0'), 275],
    ['SCORE', Math.floor(s.score).toLocaleString(), 505],
    ['MAP', `${mapPercent(s)}%`, 790],
  ];
  for (const [label, value, x] of instruments) {
    text(c, label, x, 58, 16, muted);
    text(c, value, x, 98, 40);
  }
  text(c, `PAR ${time(s.config.par)}`, 1028, 65, 24);
  text(c, `MAZE ${s.level + 1} / 9`, 1028, 97, 25);
  const atlasY = s.mapOpen ? 342 : 122;
  panel(c, 1033, atlasY, 221, 209);
  text(c, 'LIVE ATLAS', 1048, atlasY + 29, 23);
  drawMap(c, s, 1050, atlasY + 48, 187, 125);
  text(c, 'M: EXPAND MAP', 1048, atlasY + 196, 19, muted);
  panel(c, 34, 577, 261, 67);
  text(c, `SEALS ${s.seals}/${s.config.seals}  FLARES ${s.charges}`, 47, 604, 22);
  text(c, `RELICS ${s.owned.length}/16`, 47, 632, 22, muted);
  panel(c, 309, 577, 260, 67);
  text(c, `THREAD ${Math.ceil(s.fuel)}/${s.capacity}`, 323, 604, 23);
  c.fillStyle = '#c3b18c'; c.fillRect(323, 616, 230, 9);
  c.fillStyle = s.fuel < 50 ? '#b54150' : '#4b7658';
  c.fillRect(323, 616, 230 * Math.max(0, s.fuel / s.capacity), 9);
  text(c, 'WIN: SEALS + EXIT', 37, 195, 20, '#f8e7bd');
  text(c, 'LOSE: NO THREAD / TIME / CAUGHT', 37, 219, 18, '#f8e7bd');
  footer(c);
}
