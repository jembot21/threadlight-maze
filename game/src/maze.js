// Seeded depth-first maze generation, shortest routes and collision queries.
import { COLS, ROWS, MAZES } from './config.js';
import { createRandom } from './random.js';

export const key = (x, y) => `${x},${y}`;
const DIRECTIONS = [[1, 0], [0, 1], [-1, 0], [0, -1]];

export function generateMaze(seed, level) {
  const random = createRandom(seed + level * 971);
  const cells = Array.from({ length: ROWS }, () => Array(COLS).fill(1));
  const stack = [[1, 1]];
  cells[1][1] = 0;
  while (stack.length) {
    const [x, y] = stack.at(-1);
    const options = DIRECTIONS.map(([dx, dy]) => [dx * 2, dy * 2]).filter(([dx, dy]) =>
      x + dx > 0 && y + dy > 0 && x + dx < COLS - 1 && y + dy < ROWS - 1 && cells[y + dy][x + dx]);
    if (!options.length) { stack.pop(); continue; }
    const [dx, dy] = options[Math.floor(random() * options.length)];
    cells[y + dy / 2][x + dx / 2] = 0;
    cells[y + dy][x + dx] = 0;
    stack.push([x + dx, y + dy]);
  }
  for (let i = 0; i < 8 + level; i++) {
    const x = 1 + Math.floor(random() * (COLS - 2));
    const y = 1 + Math.floor(random() * (ROWS - 2));
    if (cells[y][x] && ((!cells[y][x - 1] && !cells[y][x + 1]) || (!cells[y - 1][x] && !cells[y + 1][x]))) cells[y][x] = 0;
  }
  const maze = { cells, exit: { x: 21, y: 13 }, seals: [], tricks: [], seed, level };
  const available = [];
  for (let y = 1; y < ROWS - 1; y++) {
    for (let x = 1; x < COLS - 1; x++) {
      if (!cells[y][x] && x + y > 8 && x + y < 32) available.push({ x, y });
    }
  }
  available.sort((a, b) => path(maze, { x: 1, y: 1 }, b).length - path(maze, { x: 1, y: 1 }, a).length);
  const occupied = new Set(['1,1', key(maze.exit.x, maze.exit.y)]);
  for (let i = 0; i < MAZES[level].seals; i++) {
    const point = available[Math.floor(i * available.length / MAZES[level].seals)];
    maze.seals.push({ ...point, taken: false });
    occupied.add(key(point.x, point.y));
  }
  for (const [i, type] of MAZES[level].tricks.entries()) {
    let point = available[(19 + i * 27) % available.length];
    if ([0, 5, 7].includes(type)) {
      // A dangerous new opening shortcuts the safe spanning-tree route.
      const candidates = [];
      for (let y = 1; y < ROWS - 1; y++) for (let x = 1; x < COLS - 1; x++) {
        if (cells[y][x] && ((!cells[y][x - 1] && !cells[y][x + 1]) || (!cells[y - 1][x] && !cells[y + 1][x]))) candidates.push({ x, y });
      }
      if (candidates.length) point = candidates[Math.floor(random() * candidates.length)];
      cells[point.y][point.x] = 0;
    }
    if (type === 1) {
      // A one-way tile always has a permanent bypass, even when all timed gates close.
      point = available.find(p => p.x > 1 && p.x < COLS - 2 && p.y > 1 &&
        !cells[p.y][p.x - 1] && !cells[p.y][p.x + 1] && !occupied.has(key(p.x, p.y))) || { x: 11, y: 7 };
      for (const dx of [-1, 0, 1]) {
        cells[point.y][point.x + dx] = 0;
        cells[point.y - 1][point.x + dx] = 0;
      }
    }
    if (occupied.has(key(point.x, point.y))) point = available.find(p => !occupied.has(key(p.x, p.y)));
    occupied.add(key(point.x, point.y));
    maze.tricks.push({ ...point, type, phase: i });
    if (type === 3) {
      const partner = available.find(p => Math.hypot(p.x - point.x, p.y - point.y) > 12 && !occupied.has(key(p.x, p.y))) || { x: 1, y: 1 };
      maze.tricks.push({ ...partner, type, phase: i + 1 });
      occupied.add(key(partner.x, partner.y));
    }
  }
  return maze;
}

export function path(maze, from, to) {
  const start = { x: Math.round(from.x), y: Math.round(from.y) };
  const queue = [start], previous = new Map([[key(start.x, start.y), null]]);
  let end;
  for (let i = 0; i < queue.length; i++) {
    const point = queue[i];
    if (point.x === Math.round(to.x) && point.y === Math.round(to.y)) { end = point; break; }
    for (const [dx, dy] of DIRECTIONS) {
      const x = point.x + dx, y = point.y + dy, tile = key(x, y);
      if (maze.cells[y]?.[x] === 0 && !previous.has(tile)) {
        previous.set(tile, point); queue.push({ x, y });
      }
    }
  }
  const result = [];
  while (end) { result.unshift(end); end = previous.get(key(end.x, end.y)); }
  return result;
}

export function blocked(s, x, y, dx) {
  const ix = Math.round(x), iy = Math.round(y);
  if (s.maze.cells[iy]?.[ix] !== 0) return true;
  return s.maze.tricks.some(t => {
    if (t.x !== ix || t.y !== iy) return false;
    if (t.type === 0) return Math.sin(s.time * 1.4 + t.phase) > .7;
    if (t.type === 1) return dx < -.01;
    if (t.type === 2) {
      const leaving = Math.round(s.player.x) === ix && Math.round(s.player.y) === iy;
      return t.collapseUntil > s.time && !leaving;
    }
    if (t.type === 5) return s.time % 6 > 3;
    return false;
  });
}
