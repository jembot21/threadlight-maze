// A finite trail. Rewinding recovers light but spends score; cuts sever history.
import { sound } from './audio.js';
import { spendScore } from './score.js';

export function recordThread(s) {
  const p = s.player, last = s.thread.at(-1);
  if (!last || Math.hypot(p.x - last.x, p.y - last.y) > .16) {
    s.thread.push({ x: p.x, y: p.y });
    s.fuel -= .18 * (s.sprinting ? (s.has('sprint') ? 1.5 : 2.5) : 1);
  }
}

export function rewindThread(s, dt) {
  let stitches = Math.ceil(dt * (s.has('rewind') ? 100 : 50));
  while (stitches-- && s.thread.length > 1) {
    s.thread.pop(); spendScore(s, 8);
    const point = s.thread.at(-1);
    s.player.x = point.x; s.player.y = point.y;
    s.fuel = Math.min(s.capacity, s.fuel + .18);
  }
  s.notice = 'REWIND • +thread / −8 score per stitch';
}

export function cutThread(s, index) {
  if (s.cutCooldown > 0) return false;
  s.thread.splice(0, Math.min(index, s.thread.length - 1));
  s.fuel = Math.max(0, s.fuel - (s.has('recovery') ? 8 : 16));
  spendScore(s, 800); s.cutCooldown = 5;
  s.guardian.status = 'THREAD CUT';
  s.notice = 'THREAD SNAPPED −800 • 5 seconds to escape';
  sound('cut');
  return true;
}
