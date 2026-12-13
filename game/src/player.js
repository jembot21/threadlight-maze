// Player locomotion, seal collection and tools; no drawing or input listeners.
import { blocked, key } from './maze.js';
import { recordThread, rewindThread } from './thread.js';
import { revealMap } from './map.js';
import { sound } from './audio.js';
import { earnScore, spendScore, finishScore } from './score.js';
import { onIce, updateWallTricks } from './wall-tricks.js';

export function useFlare(s) {
  if (s.charges < 1) return;
  s.charges--; s.flare = 3; s.guardian.stun = 4;
  revealMap(s, 8); s.notice = 'FLARE • map revealed / guardian stunned'; sound('flare');
}

export function updatePlayer(s, keys, dt) {
  if (keys.has('r')) { rewindThread(s, dt); return; }
  let dx = Number(keys.has('d') || keys.has('arrowright')) - Number(keys.has('a') || keys.has('arrowleft'));
  let dy = Number(keys.has('s') || keys.has('arrowdown')) - Number(keys.has('w') || keys.has('arrowup'));
  const icy = onIce(s);
  if (icy && !s.has('grip') && s.slide) { dx = s.slide.x; dy = s.slide.y; }
  const length = Math.hypot(dx, dy), p = s.player;
  s.sprinting = length > 0 && keys.has('shift');
  if (length) {
    s.slide = { x: dx / length, y: dy / length };
    const speed = (icy ? 6 : s.sprinting ? 5.3 : 3.6) * dt;
    dx = dx / length * speed; dy = dy / length * speed;
    if (!blocked(s, p.x + dx + Math.sign(dx) * .19, p.y, dx)) p.x += dx;
    else if (dx && Math.abs(p.y - Math.round(p.y)) < .3) p.y += (Math.round(p.y) - p.y) * Math.min(1, dt * 15);
    if (!blocked(s, p.x, p.y + dy + Math.sign(dy) * .19, 0)) p.y += dy;
    else if (dy && Math.abs(p.x - Math.round(p.x)) < .3) p.x += (Math.round(p.x) - p.x) * Math.min(1, dt * 15);
    recordThread(s);
  }
  const tile = key(Math.round(p.x), Math.round(p.y));
  if (tile !== s.lastCell) {
    s.steps++; spendScore(s, 4); s.lastCell = tile; sound('step');
    revealMap(s, s.has('reveal') ? 4 : 2);
    const x = Math.round(p.x), y = Math.round(p.y);
    const exits = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => s.maze.cells[y + b]?.[x + a] === 0);
    if (exits.length === 1) s.deadEnds.add(tile);
  }
  for (const seal of s.maze.seals) {
    if (seal.taken || Math.hypot(p.x - seal.x, p.y - seal.y) >= (s.has('magnet') ? 1.2 : .55)) continue;
    seal.taken = true; s.seals++;
    const points = s.has('score') ? 2500 : 2000;
    earnScore(s, 'seals', points);
    s.notice = `SEAL +${points} • ${s.seals === s.maze.seals.length ? 'EXIT UNLOCKED' : 'find the next seal'}`;
    sound('seal');
  }
  updateWallTricks(s);
  if (Math.hypot(p.x - s.maze.exit.x, p.y - s.maze.exit.y) < .5 && s.seals === s.maze.seals.length) {
    s.phase = 'win'; finishScore(s); sound('win');
  }
}
