// Canvas world composition: stone, floor, trail and actors share one cell transform.
import { BIOMES, CELL, CY, OX, OY, COLS, ROWS, TRICKS } from './config.js';
import { text, panel, drawHUD, ink, mint, gold, red } from './hud.js';
import { drawMap, mapPercent } from './map.js';
import { drawSelect, drawLedger, drawRelics, drawCatalogue } from './screens.js';
import { drawKeeper, drawGuardian, drawExit, drawSeal } from './render-actors.js';

export const px = p => OX + (p.x + .5) * CELL;
export const py = p => OY + (p.y + .5) * CY;

export function glow(c, x, y, radius, color) {
  const gradient = c.createRadialGradient(x, y, 0, x, y, radius);
  gradient.addColorStop(0, color);
  gradient.addColorStop(1, 'transparent');
  c.fillStyle = gradient;
  c.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

function stone(c, s) {
  const biome = BIOMES[s.config.biome];
  c.fillStyle = biome.floor;
  c.fillRect(OX, OY, CELL * COLS, CY * ROWS);
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const X = OX + x * CELL, Y = OY + y * CY;
      if (!s.maze.cells[y][x]) {
        c.fillStyle = (x + y) % 2 ? '#ffffff08' : '#00000010';
        c.fillRect(X + 1, Y + 1, CELL - 2, CY - 2);
        c.strokeStyle = '#c3c7a31c';
        c.strokeRect(X + 5, Y + 5, CELL - 10, CY - 10);
        if ((x + y) % 3 === 0) {
          c.strokeStyle = '#d3cdb829';
          c.beginPath();
          c.moveTo(X + 17, Y + 17); c.lineTo(X + 22, Y + 12);
          c.lineTo(X + 27, Y + 17); c.lineTo(X + 22, Y + 22);
          c.closePath(); c.stroke();
        }
        continue;
      }
      c.save();
      c.shadowColor = '#060812a0'; c.shadowBlur = 9; c.shadowOffsetY = 7;
      c.fillStyle = biome.wall;
      c.beginPath(); c.roundRect(X + 2, Y + 1, CELL - 4, CY - 3, 5); c.fill();
      c.shadowBlur = 0; c.shadowOffsetY = 0;
      const gradient = c.createLinearGradient(X, Y, X + 20, Y + CY);
      gradient.addColorStop(0, biome.edge); gradient.addColorStop(.2, biome.wall);
      gradient.addColorStop(1, '#152536');
      c.fillStyle = gradient;
      c.beginPath(); c.roundRect(X + 3, Y + 1, CELL - 6, CY - 5, 5); c.fill();
      c.strokeStyle = '#d0deba55'; c.lineWidth = 1;
      c.beginPath(); c.moveTo(X + 7, Y + 4); c.lineTo(X + CELL - 8, Y + 4); c.stroke();
      if ((x * 3 + y * 7) % 5 === 0) {
        c.strokeStyle = '#c2d7a150';
        c.beginPath(); c.moveTo(X + 14, Y + 9); c.lineTo(X + 24, Y + 9);
        c.lineTo(X + 19, Y + 15); c.lineTo(X + 24, Y + 21); c.stroke();
      }
      if ((x * 7 + y) % 4 === 0) {
        c.fillStyle = s.config.biome === 4 ? '#d3e5e6' : '#87a361';
        for (let i = 0; i < 4; i++) {
          c.beginPath(); c.ellipse(X + 7 + i * 5, Y + 5 + i % 2 * 3, 4, 2, -.5, 0, 7); c.fill();
        }
      }
      c.restore();
    }
  }
}

function drawTricks(c, s) {
  for (const t of s.maze.tricks) {
    c.save(); c.translate(px(t), py(t));
    c.strokeStyle = t.type === 3 ? '#c5a6ff' : t.type === 7 ? '#f299b0' : gold;
    c.fillStyle = '#182f43'; c.lineWidth = 4;
    if (t.type === 0) {
      c.rotate(s.time * .7 + t.phase); c.fillRect(-18, -5, 36, 10); c.strokeRect(-18, -5, 36, 10);
    } else if (t.type === 1) {
      text(c, '➜', -18, 10, 35, gold);
    } else if (t.type === 2) {
      c.setLineDash([5, 3]); c.strokeRect(-18, -12, 36, 24);
      text(c, '!', -4, 8, 23, t.collapseUntil > s.time ? red : gold);
    } else if (t.type === 3) {
      c.beginPath(); c.ellipse(0, 0, 18, 10, 0, 0, 7); c.stroke();
      c.beginPath(); c.ellipse(0, 0, 10, 5, 0, 0, 7); c.stroke();
    } else if (t.type === 5) {
      c.globalAlpha = s.time % 6 > 3 ? 1 : .35;
      for (let i = -14; i <= 14; i += 9) c.strokeRect(i, -14, 3, 28);
    } else if (t.type === 6) {
      c.fillStyle = '#92dafa88'; c.fillRect(-21, -15, 42, 30);
      text(c, '»', -14, 10, 30, '#effaff');
    } else if (t.type === 7) {
      c.beginPath(); c.moveTo(-20, 10); c.lineTo(-12, -12); c.lineTo(-3, 9);
      c.lineTo(7, -13); c.lineTo(18, 10); c.stroke();
    }
    c.restore();
  }
}

function drawTrail(c, s) {
  c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
  const stroke = () => {
    c.beginPath();
    s.thread.forEach((p, i) => i && !p.jump ? c.lineTo(px(p), py(p)) : c.moveTo(px(p), py(p)));
    c.stroke();
  };
  c.strokeStyle = '#f8cb5440'; c.lineWidth = 13; stroke();
  c.shadowColor = '#ffd276'; c.shadowBlur = 13;
  c.strokeStyle = '#ffcc6c'; c.lineWidth = 4; stroke();
  c.shadowBlur = 0; c.strokeStyle = '#fff3ca'; c.lineWidth = 1.5; stroke();
  for (let i = 0; i < s.thread.length; i += 3) {
    const x = px(s.thread[i]), y = py(s.thread[i]);
    c.fillStyle = '#fff3bf'; c.fillRect(x - 2, y - 2, 4, 4);
    if (i % 9 === 0) { c.fillRect(x - 5, y - 1, 10, 2); c.fillRect(x - 1, y - 5, 2, 10); }
  }
  c.restore();
}

export function drawWorld(c, s) {
  c.save(); c.beginPath(); c.rect(OX, OY, COLS * CELL, ROWS * CY); c.clip();
  stone(c, s);
  drawTricks(c, s);
  drawTrail(c, s);
  if (s.config.tricks.includes(4)) {
    const radius = (s.has('light') ? 290 : 220) + (s.flare > 0 ? 190 : 0);
    const shade = c.createRadialGradient(px(s.player), py(s.player), 35, px(s.player), py(s.player), radius);
    shade.addColorStop(0, '#100c1c00'); shade.addColorStop(1, '#100c1cbb');
    c.fillStyle = shade; c.fillRect(OX, OY, COLS * CELL, ROWS * CY);
  }
  // Signals sit over the darkness: the exit and enemies remain readable navigation anchors.
  for (const seal of s.maze.seals) if (!seal.taken) drawSeal(c, px(seal), py(seal));
  drawExit(c, px(s.maze.exit), py(s.maze.exit), s.seals === s.config.seals);
  drawGuardian(c, s, px, py);
  drawKeeper(c, px(s.player), py(s.player));
  c.restore();
  panel(c, 31, 121, 462, 43);
  text(c, `${String(s.level + 1).padStart(2, '0')}  ${s.config.name.toUpperCase()}`, 44, 151, 25);
  if (s.popupTime > 0 && s.phase === 'play') {
    panel(c, 605, 565, 463, 79);
    text(c, s.popup.split(' = ')[0], 623, 598, 31);
    text(c, '= ' + s.popup.split(' = ')[1], 623, 629, 23, mutedInk);
  }
  if (s.phase === 'play' && !s.popupTime) {
    const near = s.maze.tricks.find(t => Math.hypot(t.x - s.player.x, t.y - s.player.y) < 2.5);
    panel(c, 605, 582, 463, 62);
    text(c, near ? TRICKS[near.type] : 'KEEP THE THREAD ALIVE', 620, 608, 22);
    text(c, near ? 'SHIFT: risk bonus / R: rewind' : 'R: recover light at a score cost', 620, 633, 19);
  }
}
const mutedInk = '#766044';

export function render(c, s) {
  c.fillStyle = '#202333'; c.fillRect(0, 0, 1280, 720);
  if (s.phase === 'select') { drawSelect(c, s); return; }
  if (s.phase === 'catalogue') { drawCatalogue(c, s); return; }
  drawWorld(c, s); drawHUD(c, s);
  if (s.mapOpen) {
    panel(c, 52, 226, 532, 344);
    text(c, 'EXPLORER’S ATLAS', 73, 260, 30);
    text(c, `MAP ${mapPercent(s)}%  /  M CLOSE`, 73, 289, 22);
    drawMap(c, s, 76, 305, 478, 225, true);
  }
  if (s.phase === 'win' || s.phase === 'lose') drawLedger(c, s);
  if (s.phase === 'relic') drawRelics(c, s);
  if (s.phase === 'pause') {
    panel(c, 365, 260, 550, 207);
    text(c, 'THE THREAD WAITS', 410, 322, 35, ink, 'Georgia');
    text(c, 'ESC / ENTER TO RESUME', 420, 373, 24);
    text(c, 'Q / RETURN TO THE ATLAS', 420, 420, 21);
  }
}
