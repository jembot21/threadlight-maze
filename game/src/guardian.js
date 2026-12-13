// Four learnable patrols; wall-occluded sight and trail collisions share game time.
import { GUARDIANS } from './config.js';
import { path } from './maze.js';
import { cutThread } from './thread.js';
import { sound } from './audio.js';

export function createGuardian(s) {
  const id = s.config?.guardian ?? [0, 1, 2, 0, 2, 0, 2, 3, 3][s.level];
  let route = path(s.maze, { x: 17, y: 1 }, { x: 17, y: 13 });
  if (id === 1) {
    route = [{ x: 17, y: 1 }, { x: 18, y: 1 }, { x: 19, y: 1 }, { x: 19, y: 2 },
      { x: 19, y: 3 }, { x: 18, y: 3 }, { x: 17, y: 3 }, { x: 17, y: 2 }];
    for (const p of route) s.maze.cells[p.y][p.x] = 0;
  }
  return { id, ...GUARDIANS[id], route, index: 0, dir: 1, x: route[0].x, y: route[0].y,
    angle: Math.PI / 2, status: 'PATROLLING', stun: 0, huntBucket: -1 };
}

export function guardianSees(s) {
  const g = s.guardian, dx = s.player.x - g.x, dy = s.player.y - g.y;
  const distance = Math.hypot(dx, dy);
  if (distance > (s.has('quiet') ? 3.5 : 5) || distance < .4) return false;
  const delta = Math.atan2(Math.sin(Math.atan2(dy, dx) - g.angle), Math.cos(Math.atan2(dy, dx) - g.angle));
  if (Math.abs(delta) > (g.id === 3 ? .42 : .65)) return false;
  for (let t = .15; t < distance; t += .15) {
    if (s.maze.cells[Math.round(g.y + dy / distance * t)]?.[Math.round(g.x + dx / distance * t)] !== 0) return false;
  }
  return true;
}

export function updateGuardian(s, dt) {
  const g = s.guardian;
  if (g.stun > 0) { g.stun -= dt; g.status = 'STUNNED'; return; }
  if (s.cutCooldown <= 0) g.status = 'PATROLLING';
  if (g.pattern === 'hunter' && s.thread.length > 15 && Math.floor(s.time / 12) !== g.huntBucket) {
    g.huntBucket = Math.floor(s.time / 12);
    g.route = path(s.maze, { x: Math.round(g.x), y: Math.round(g.y) }, s.thread[0]);
    g.index = 0; g.dir = 1;
  }
  const target = g.route[g.index];
  if (!target) return;
  const distance = Math.hypot(target.x - g.x, target.y - g.y);
  const travel = g.speed * (s.has('slow') ? .75 : 1) * dt;
  if (distance <= travel || distance < 1e-8) {
    g.x = target.x; g.y = target.y; g.index += g.dir;
    if (g.index >= g.route.length || g.index < 0) {
      if (g.pattern === 'loop') g.index = 0;
      else { g.dir *= -1; g.index = Math.max(0, Math.min(g.route.length - 1, g.index + g.dir * 2)); }
    }
  } else {
    g.angle = Math.atan2(target.y - g.y, target.x - g.x);
    g.x += (target.x - g.x) / distance * travel;
    g.y += (target.y - g.y) / distance * travel;
  }
  // Physical capture is checked before sight; a sight cut cannot grant immunity.
  if (Math.hypot(g.x - s.player.x, g.y - s.player.y) < .35) {
    if (s.has('armor') && !s.armorUsed) {
      s.armorUsed = true; g.stun = 4; s.notice = 'MERCY NEEDLE • capture survived';
    } else { s.phase = 'lose'; s.reason = 'GUARDIAN CAUGHT YOU'; sound('cut'); return; }
  }
  if (guardianSees(s) && cutThread(s, Math.floor(s.thread.length / 2))) {
    s.time += 4; g.status = 'SEEN: −THREAD +4s'; sound('warning');
  }
  const hit = s.thread.findIndex(p => Math.hypot(p.x - g.x, p.y - g.y) < .35);
  if (hit >= 0) cutThread(s, hit);
}
