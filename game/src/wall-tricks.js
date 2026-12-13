// Tile interactions run even when the keeper stands still.
import { cutThread } from './thread.js';
import { earnScore } from './score.js';
import { sound } from './audio.js';

export function updateWallTricks(s) {
  const p = s.player;
  for (const tile of s.maze.tricks) {
    const distance = Math.hypot(p.x - tile.x, p.y - tile.y);
    if (tile.type === 2) {
      if (distance < .5 && !tile.armed && !(tile.collapseUntil > s.time)) tile.armed = s.time + .7;
      if (tile.armed && s.time >= tile.armed) {
        tile.collapseUntil = s.time + 5; tile.armed = 0;
        s.fuel -= 10;
        s.notice = 'FLOOR COLLAPSED −10 thread • detour or wait';
      }
      if (distance > .8) tile.armed = 0;
    }
    if (distance >= .35) continue;
    if (tile.type === 7 && !s.has('thorns') && cutThread(s, Math.floor(s.thread.length / 2))) s.time += 3;
    if (tile.type === 3 && s.teleportCooldown <= 0) {
      const destination = s.maze.tricks.find(t => t !== tile && t.type === 3);
      p.x = destination.x; p.y = destination.y;
      s.thread.push({ ...p, jump: true }); s.fuel -= 8; s.teleportCooldown = 3;
      s.notice = 'TELEPORT • −8 thread / linked passage'; sound('flare');
    }
    if (s.sprinting && !tile.reward && tile.type !== 4) {
      tile.reward = true;
      const multiplier = s.mapUsed ? 1 : 2, bonus = 800 * 3 * multiplier;
      earnScore(s, 'shortcut', bonus);
      s.popup = `SHORTCUT +${bonus.toLocaleString()} = 800 × RISK 3 × ${s.mapUsed ? 'MAP 1' : 'NO-MAP 2'}`;
      s.popupTime = 4;
    }
  }
}

export function onIce(s) {
  return s.maze.tricks.some(t => t.type === 6 && Math.hypot(s.player.x - t.x, s.player.y - t.y) < .65);
}
