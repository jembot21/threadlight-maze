// Exploration is recorded permanently; opening the overlay reduces shortcut bonuses.
import { COLS, ROWS } from './config.js';
import { key } from './maze.js';
import { earnScore } from './score.js';

export function revealMap(s, radius = 2) {
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
    if (Math.hypot(x - s.player.x, y - s.player.y) >= radius + .7) continue;
    const tile = key(x, y);
    if (!s.explored.has(tile) && s.has('ink')) earnScore(s, 'survey', 15);
    s.explored.add(tile);
  }
}

export function mapPercent(s) {
  return Math.round(100 * s.explored.size / (COLS * ROWS));
}

export function drawMap(c, s, x, y, width, height, legend = false) {
  const zx = width / COLS, zy = height / ROWS;
  c.fillStyle = '#293242'; c.fillRect(x - 5, y - 5, width + 10, height + 10);
  for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) {
    c.fillStyle = s.explored.has(key(i, j)) ? (s.maze.cells[j][i] ? '#bbb693' : '#52685c') : '#1c2433';
    c.fillRect(x + i * zx, y + j * zy, zx - .6, zy - .6);
  }
  for (const seal of s.maze.seals) {
    if (seal.taken) continue;
    c.fillStyle = '#ffd37c'; c.fillRect(x + (seal.x + .15) * zx, y + (seal.y + .15) * zy, zx * .7, zy * .7);
  }
  c.fillStyle = '#c2ffac';
  c.fillRect(x + s.maze.exit.x * zx, y + s.maze.exit.y * zy, zx, zy);
  c.fillStyle = '#fff4d1'; c.beginPath();
  c.arc(x + (s.player.x + .5) * zx, y + (s.player.y + .5) * zy, Math.max(3, Math.min(zx, zy) * .35), 0, 7); c.fill();
  for (const tile of s.deadEnds) {
    const [i, j] = tile.split(',').map(Number);
    c.fillStyle = '#ed8584'; c.font = `${Math.max(8, zy)}px Arial`;
    c.fillText('×', x + i * zx, y + (j + 1) * zy);
  }
  if (legend) {
    c.fillStyle = '#30283b'; c.font = 'bold 19px Arial';
    c.fillText('◆ SEAL   ▣ EXIT   ● YOU   × DEAD END', x, y + height + 29);
  }
}

export function drawThreadedMap(c, s, x, y, width, height) {
  drawMap(c, s, x, y, width, height);
  const zx = width / COLS, zy = height / ROWS;
  c.save(); c.lineWidth = 3; c.lineJoin = 'round'; c.lineCap = 'round';
  c.strokeStyle = '#ffd887'; c.shadowColor = '#ffd887'; c.shadowBlur = 6;
  c.beginPath();
  s.thread.forEach((p, i) => {
    const X = x + (p.x + .5) * zx, Y = y + (p.y + .5) * zy;
    if (!i || p.jump) c.moveTo(X, Y); else c.lineTo(X, Y);
  });
  c.stroke(); c.restore();
}
