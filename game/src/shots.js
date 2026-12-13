// Deterministic illustrations of actual states, rendered by the normal game screens.
import { path, key } from './maze.js';
import { COLS, ROWS } from './config.js';
import { finishScore } from './score.js';

export function stageShot(s, name) {
  s.shot = name;
  s.owned = [0, 1, 2, 3, 4]; s.best = 42800;
  if (name === 'mazes') { s.phase = 'select'; return; }
  s.phase = 'play'; s.time = 102.8; s.steps = 163;
  s.ledger = { carried: 10000, seals: 2000, shortcut: 4800, time: 0, exit: 0, cost: 860, survey: 0 };
  s.score = 15940; s.seals = 1; s.fuel = 146; s.capacity = 320; s.charges = 2;
  const first = s.maze.seals[0], second = s.maze.seals[1];
  s.maze.seals[0].taken = true;
  s.thread = path(s.maze, { x: 1, y: 1 }, first);
  const continuation = path(s.maze, first, second);
  s.thread.push(...continuation.slice(1, Math.max(2, continuation.length - 3)));
  s.player = { ...s.thread.at(-1) };
  s.thread.forEach(p => {
    for (let y = Math.max(0, p.y - 1); y <= Math.min(ROWS - 1, p.y + 1); y++) {
      for (let x = Math.max(0, p.x - 1); x <= Math.min(COLS - 1, p.x + 1); x++) s.explored.add(key(x, y));
    }
  });
  s.guardian.x = 17; s.guardian.y = 3; s.guardian.angle = Math.PI / 2;
  if (name === 'cover') {
    // Freeze the instant before a hunter rounds the keeper's last corridor.
    s.guardian.x = 14; s.guardian.y = 11; s.guardian.angle = Math.PI;
    s.guardian.route = path(s.maze, { x: 14, y: 11 }, s.player);
    s.guardian.status = 'SEARCHING THE THREAD';
  }
  s.popup = 'SHORTCUT +4,800 = 800 × RISK 3 × NO-MAP 2'; s.popupTime = 10;
  if (name === 'dark') {
    s.mapOpen = true; s.mapUsed = true; s.popupTime = 0;
    s.player = { x: 19, y: 3 }; s.guardian.x = 17; s.guardian.y = 1; s.guardian.angle = 0;
    s.thread = path(s.maze, { x: 1, y: 1 }, s.player);
    s.thread.forEach(p => {
      for (let y = Math.max(0, p.y - 2); y <= Math.min(ROWS - 1, p.y + 2); y++) {
        for (let x = Math.max(0, p.x - 2); x <= Math.min(COLS - 1, p.x + 2); x++) s.explored.add(key(x, y));
      }
    });
  }
  if (name === 'win') {
    s.seals = s.config.seals; s.maze.seals.forEach(p => p.taken = true);
    s.thread.push(...path(s.maze, s.player, second), ...path(s.maze, second, s.maze.exit));
    s.player = { ...s.maze.exit }; s.steps = 174;
    for (const point of s.thread) {
      for (let y = Math.max(0, point.y - 2); y <= Math.min(ROWS - 1, point.y + 2); y++) {
        for (let x = Math.max(0, point.x - 2); x <= Math.min(COLS - 1, point.x + 2); x++) s.explored.add(key(x, y));
      }
    }
    s.ledger.seals = 4000; s.score = 17940;
    s.phase = 'win'; finishScore(s);
  }
}
