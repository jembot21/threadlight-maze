// Browser boot and state transitions. Simulation and presentation live in job modules.
import { MAZES, COLS, ROWS, CELL, CY, OX, OY } from './config.js';
import { generateMaze } from './maze.js';
import { createGuardian, updateGuardian } from './guardian.js';
import { updatePlayer, useFlare } from './player.js';
import { revealMap } from './map.js';
import { render } from './render.js';
import { createInput } from './input.js';
import { unlockAudio, sound } from './audio.js';
import { stageShot } from './shots.js';
import { spendScore } from './score.js';
import { hasRelic, relicOffers } from './relics.js';

const canvas = document.querySelector('canvas');
const context = canvas.getContext('2d');
canvas.width = 1280; canvas.height = 720;
const params = new URLSearchParams(location.search);
let best = 0, stars = {};
try {
  best = Number(localStorage.getItem('threadlight-best')) || 0;
  stars = JSON.parse(localStorage.getItem('threadlight-stars') || '{}');
} catch { /* Storage is optional in private and offline contexts. */ }
let state = {
  seed: Number(params.get('seed')) || 7, level: 0, selection: 0,
  mode: 'campaign', owned: [], best, stars, phase: 'select',
};

function start(level = state.selection, keep = false) {
  const owned = keep ? state.owned : [];
  const score = keep ? state.score : 10000;
  state = {
    ...state, shot: undefined, waypoint: undefined, slide: undefined,
    level, selection: level, config: MAZES[level], owned,
    phase: 'play', time: 0, steps: 0, score,
    ledger: { carried: score, seals: 0, shortcut: 0, time: 0, exit: 0, cost: 0, survey: 0 },
    seals: 0, player: { x: 1, y: 1 }, thread: [{ x: 1, y: 1 }],
    explored: new Set(), deadEnds: new Set(), lastCell: '1,1',
    charges: 3, flare: 0, cutCooldown: 0, teleportCooldown: 0,
    notice: 'Collect every seal to unlock the glowing EXIT.', popupTime: 0,
    mapOpen: false, mapUsed: false, armorUsed: false, rank: undefined, starRank: 0, offers: [],
  };
  state.has = effect => hasRelic(state, effect);
  state.capacity = 240 + (state.has('thread') ? 80 : 0);
  state.fuel = state.capacity;
  state.charges += state.has('flares') ? 2 : 0;
  state.maze = generateMaze(state.seed, level);
  state.guardian = createGuardian(state);
  revealMap(state);
}

function advance() {
  if (state.level === MAZES.length - 1 && state.mode !== 'endless') {
    state.phase = 'select'; state.selection = 0; return;
  }
  if (state.mode === 'endless') state.seed += 7919;
  start((state.level + 1) % MAZES.length, true);
  sound('seal');
}

function choose(index) {
  if (state.offers[index] === undefined) return;
  state.owned.push(state.offers[index]);
  advance();
}

function press(key) {
  unlockAudio();
  const s = state;
  if (s.phase === 'catalogue') {
    if (['c', 'escape', 'enter'].includes(key)) s.phase = 'select';
    return;
  }
  if (s.phase === 'select') {
    if (s.enteringSeed) {
      if (/^[0-9]$/.test(key)) s.seedEntry = (s.seedEntry + key).slice(0, 9);
      if (key === 'backspace') s.seedEntry = s.seedEntry.slice(0, -1);
      if (key === 'enter') { s.seed = Number(s.seedEntry) || 7; s.enteringSeed = false; }
      if (key === 'escape') s.enteringSeed = false;
      return;
    }
    if (key === 'e') { s.enteringSeed = true; s.seedEntry = ''; }
    if (key === 'd') { s.seed = Number(new Date().toISOString().slice(0, 10).replaceAll('-', '')); s.mode = 'endless'; }
    if (key === 'c') s.phase = 'catalogue';
    if (key === 'arrowright') s.selection = (s.selection + 1) % MAZES.length;
    if (key === 'arrowleft') s.selection = (s.selection + MAZES.length - 1) % MAZES.length;
    if (key === 'arrowdown') s.selection = Math.min(8, s.selection + 3);
    if (key === 'arrowup') s.selection = Math.max(0, s.selection - 3);
    if (key === 'tab') s.mode = ['campaign', 'time-trial', 'endless'][(['campaign', 'time-trial', 'endless'].indexOf(s.mode) + 1) % 3];
    if (key === 'enter') start();
    return;
  }
  if (key === 'escape') { s.phase = s.phase === 'pause' ? 'play' : s.phase === 'play' ? 'pause' : s.phase; return; }
  if (s.phase === 'pause') {
    if (key === 'enter') s.phase = 'play';
    if (key === 'q') s.phase = 'select';
    return;
  }
  if (s.phase === 'win') {
    if (key === 'enter') {
      s.offers = relicOffers(s);
      if (s.offers.length) s.phase = 'relic';
      else advance();
    }
    if (key === 'r') start(s.level);
    return;
  }
  if (s.phase === 'lose') { if (key === 'enter' || key === 'r') start(s.level); return; }
  if (s.phase === 'relic') {
    if (['1', '2', '3'].includes(key)) choose(Number(key) - 1);
    if (key === 'enter') choose(0);
    return;
  }
  if (key === 'm') { s.mapOpen = !s.mapOpen; s.mapUsed = true; }
  if (key === ' ') useFlare(s);
}

const keys = createInput(canvas, press, (x, y) => {
  unlockAudio(); sound('ui');
  const s = state;
  if (s.phase === 'select') {
    if (y >= 126 && y <= 167) {
      if (x >= 949) { s.phase = 'catalogue'; return; }
      s.mode = ['campaign', 'time-trial', 'endless'][Math.min(2, Math.floor((x - 35) / 302))] || 'campaign';
      return;
    }
    for (let i = 0; i < MAZES.length; i++) {
      const X = 35 + i % 3 * 406, Y = 185 + Math.floor(i / 3) * 133;
      if (x >= X && x < X + 389 && y >= Y && y < Y + 119) { start(i); return; }
    }
  } else if (s.phase === 'catalogue') s.phase = 'select';
  else if (s.phase === 'win' || s.phase === 'lose') {
    if (y > 576 && y < 620) { if (x > 884) start(s.level); else press('enter'); }
  } else if (s.phase === 'relic') {
    if (y > 290 && y < 529) choose(Math.floor((x - 96) / 365));
  }
});

if (params.has('shot')) {
  const name = params.get('shot');
  start(name === 'dark' ? 1 : 2);
  stageShot(state, name);
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(.035, (now - last) / 1000);
  last = now;
  const s = state;
  if (s.phase === 'play' && !s.shot) {
    s.time += dt; spendScore(s, dt * 2);
    s.cutCooldown -= dt; s.teleportCooldown -= dt;
    s.flare -= dt; s.popupTime = Math.max(0, s.popupTime - dt);
    updatePlayer(s, keys, dt);
    if (s.phase === 'play') updateGuardian(s, dt);
    const deadline = s.config.par * (s.mode === 'time-trial' ? 1 : 1.8) + (s.has('time') ? 35 : 0);
    if (s.phase === 'play' && (s.fuel <= 0 || s.time >= deadline)) {
      s.phase = 'lose'; s.reason = s.fuel <= 0 ? 'THREAD EXHAUSTED' : 'TIME EXPIRED'; sound('cut');
    }
  }
  render(context, s);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Read-only snapshot for browser verification; never changes the simulation.
Object.defineProperty(window, 'threadlight', { get: () => ({
  phase: state.phase, level: state.level, seed: state.seed, mode: state.mode,
  player: state.player ? { ...state.player } : null,
  steps: state.steps, time: state.time, fuel: state.fuel, score: state.score,
  seals: state.seals, charges: state.charges, threadLength: state.thread?.length,
  owned: [...state.owned], mapOpen: state.mapOpen,
  maze: state.maze ? structuredClone(state.maze) : null,
}) });
