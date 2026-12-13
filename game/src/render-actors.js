// Hand-drawn Canvas silhouettes: the keeper, four creatures and the exit gate.
import { text } from './hud.js';
import { CELL, CY } from './config.js';

function ellipse(c, x, y, rx, ry, fill) {
  c.fillStyle = fill; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill();
}

function halo(c, x, y, r, color) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color); g.addColorStop(1, 'transparent');
  c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
}

export function drawKeeper(c, x, y) {
  c.save(); c.translate(x, y); c.scale(1.55, 1.55);
  halo(c, 20, -3, 75, '#ffcf6466');
  ellipse(c, 0, 18, 24, 8, '#050d2377');
  // Wide cloak, scalloped hem and a bright scarf give a readable tiny silhouette.
  c.fillStyle = '#291f3c'; c.strokeStyle = '#eab171'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(-9, -20); c.quadraticCurveTo(-16, -7, -23, 17);
  c.lineTo(-9, 14); c.lineTo(0, 20); c.lineTo(10, 14); c.lineTo(19, 17);
  c.quadraticCurveTo(15, -9, 7, -21); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#b96b5e';
  c.beginPath(); c.moveTo(-7, -13); c.lineTo(-13, 12); c.lineTo(5, 17); c.lineTo(5, -9); c.fill();
  ellipse(c, 0, -20, 15, 17, '#3e304b');
  ellipse(c, 2, -18, 10, 11, '#f1c28b');
  c.fillStyle = '#342738'; c.fillRect(-3, -21, 3, 4); c.fillRect(5, -21, 3, 4);
  c.strokeStyle = '#8d4b4b'; c.lineWidth = 1.5;
  c.beginPath(); c.arc(3, -16, 4, 0, Math.PI); c.stroke();
  c.fillStyle = '#f1ca80'; c.fillRect(-11, -7, 23, 5);
  c.strokeStyle = '#f1c28b'; c.lineWidth = 5;
  c.beginPath(); c.moveTo(10, -4); c.lineTo(23, -10); c.stroke();
  c.strokeStyle = '#ffe4a2'; c.lineWidth = 2;
  c.beginPath(); c.arc(26, -7, 5, Math.PI, Math.PI * 2); c.stroke();
  c.fillStyle = '#72464c'; c.fillRect(18, -5, 16, 20);
  c.fillStyle = '#ffe5a0'; c.fillRect(21, -2, 10, 13);
  c.fillStyle = '#fff8da'; c.fillRect(24, 1, 3, 8);
  c.fillStyle = '#dcb478'; c.fillRect(17, 13, 18, 3);
  c.restore();
}

export function drawGuardian(c, s, px, py) {
  const g = s.guardian, x = px(g), y = py(g), angle = g.angle || 0;
  const range = (s.has('quiet') ? 3.5 : 5), width = g.id === 3 ? .42 : .65;
  // Raycast the fan against the maze so the picture matches sight occlusion.
  c.save(); c.fillStyle = g.stun > 0 ? '#aed4ff38' : '#ff716638';
  c.strokeStyle = '#ff95805c'; c.lineWidth = 1;
  c.beginPath(); c.moveTo(x, y);
  for (let a = angle - width; a <= angle + width + .025; a += .025) {
    let distance = .15;
    for (; distance < range; distance += .12) {
      if (s.maze.cells[Math.round(g.y + Math.sin(a) * distance)]?.[Math.round(g.x + Math.cos(a) * distance)] !== 0) break;
    }
    c.lineTo(x + Math.cos(a) * distance * CELL, y + Math.sin(a) * distance * CY);
  }
  c.closePath(); c.fill(); c.stroke();
  c.setLineDash([3, 8]); c.strokeStyle = '#ef9b9c70';
  c.beginPath(); g.route.forEach((p, i) => i ? c.lineTo(px(p), py(p)) : c.moveTo(px(p), py(p))); c.stroke();
  c.setLineDash([]); c.translate(x, y); c.scale(1.35, 1.35);
  halo(c, 0, 0, 65, '#ee68753b');
  ellipse(c, 0, 19, 29, 10, '#060b2577');
  // Beetle / owl body with clawed legs; guardian variants have distinct crowns.
  c.strokeStyle = '#d89095'; c.lineWidth = 4;
  for (const side of [-1, 1]) for (let i = 0; i < 3; i++) {
    c.beginPath(); c.moveTo(side * 12, -5 + i * 9);
    c.lineTo(side * (23 + i * 3), -10 + i * 12); c.lineTo(side * 30, 8 + i * 8); c.stroke();
  }
  ellipse(c, 0, 0, 22, 26, '#3b284c');
  ellipse(c, 0, -4, 17, 20, '#82617d');
  c.strokeStyle = '#ecb8a6'; c.lineWidth = 3;
  for (const side of [-1, 1]) {
    c.beginPath(); c.moveTo(side * 12, -14); c.lineTo(side * 21, -30);
    c.lineTo(side * (g.id === 3 ? 33 : 26), -35); c.stroke();
    if (g.id === 3) { c.beginPath(); c.moveTo(side * 21, -30); c.lineTo(side * 18, -39); c.stroke(); }
  }
  ellipse(c, -8, -8, 7, 8, '#ffe8aa'); ellipse(c, 8, -8, 7, 8, '#ffe8aa');
  ellipse(c, -7, -8, 2, 5, '#a23953'); ellipse(c, 9, -8, 2, 5, '#a23953');
  c.fillStyle = '#e5b489'; c.beginPath(); c.moveTo(-4, 3); c.lineTo(4, 3); c.lineTo(0, 11); c.fill();
  c.restore();
}

export function drawSeal(c, x, y) {
  halo(c, x, y, 55, '#f8bd5d66');
  c.save(); c.translate(x, y);
  for (let i = 0; i < 10; i++) {
    c.rotate(Math.PI / 5); c.fillStyle = '#c38946'; c.fillRect(-4, -22, 8, 9);
  }
  ellipse(c, 0, 0, 18, 18, '#ffe1a0'); ellipse(c, 0, 0, 13, 13, '#a56b42');
  text(c, '◆', -10, 9, 25, '#fff0bd'); c.restore();
}

export function drawExit(c, x, y, unlocked) {
  halo(c, x, y - 12, 95, '#b7f1c16b');
  c.save(); c.translate(x, y);
  c.shadowColor = '#bfffc0'; c.shadowBlur = 20;
  c.fillStyle = '#adcaac'; c.strokeStyle = '#ecfbc5'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(-28, 18); c.lineTo(-28, -18);
  c.bezierCurveTo(-28, -53, 28, -53, 28, -18); c.lineTo(28, 18);
  c.lineTo(16, 18); c.lineTo(16, -17);
  c.bezierCurveTo(16, -37, -16, -37, -16, -17); c.lineTo(-16, 18);
  c.closePath(); c.fill(); c.stroke();
  c.shadowBlur = 0;
  c.fillStyle = '#c4f6bf55'; c.fillRect(-15, -22, 30, 40);
  if (!unlocked) {
    c.strokeStyle = '#f6d38d'; c.lineWidth = 3;
    for (let i = -10; i <= 10; i += 10) { c.beginPath(); c.moveTo(i, -20); c.lineTo(i, 17); c.stroke(); }
  }
  c.fillStyle = '#233a34'; c.fillRect(-42, 20, 84, 28);
  text(c, 'EXIT', -30, 42, 25, '#e4ffc3');
  c.restore();
}
