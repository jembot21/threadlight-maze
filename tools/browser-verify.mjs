// Real Chromium input and console verification; no state mutation or shot shortcuts.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { join } from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('/opt/hatch/skills/spaces/ts-runtime/dist/node_modules/playwright-core');
const browser = await chromium.launch({
  executablePath: join(process.env.HOME, '.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell'),
  args: ['--no-sandbox', '--disable-gpu'], headless: true,
});
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const errors = [], remote = [];
page.on('pageerror', error => errors.push(error.message));
page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
page.on('request', request => { if (!request.url().startsWith('http://127.0.0.1:8123/')) remote.push(request.url()); });
const snapshot = () => page.evaluate(() => window.threadlight);
await page.goto('http://127.0.0.1:8123/');
await page.waitForFunction(() => window.threadlight?.phase === 'select');
await page.keyboard.press('Enter');
await page.waitForTimeout(100);
const before = await snapshot();
const direction = before.maze.cells[1][2] === 0 ? 'd' : 's';
await page.keyboard.down(direction);
await page.waitForTimeout(380);
await page.keyboard.up(direction);
const moved = await snapshot();
assert.ok(Math.hypot(moved.player.x - before.player.x, moved.player.y - before.player.y) > .5);
assert.ok(moved.steps > before.steps);
assert.ok(moved.fuel < before.fuel);
await page.keyboard.down('r'); await page.waitForTimeout(400); await page.keyboard.up('r');
const rewound = await snapshot();
assert.ok(rewound.fuel > moved.fuel);
assert.ok(rewound.score < moved.score);
await page.keyboard.press('m'); assert.equal((await snapshot()).mapOpen, true);
await page.keyboard.press('Space'); assert.equal((await snapshot()).charges, before.charges - 1);
await page.keyboard.press('Escape'); assert.equal((await snapshot()).phase, 'pause');
await page.keyboard.press('Escape'); assert.equal((await snapshot()).phase, 'play');
await page.keyboard.press('Escape'); await page.keyboard.press('q');
await page.keyboard.press('c'); assert.equal((await snapshot()).phase, 'catalogue');
await page.screenshot({ path: '/tmp/threadlight-catalogue.png' });
await page.keyboard.press('Escape');
await page.keyboard.press('e'); await page.keyboard.type('12345'); await page.keyboard.press('Enter');
assert.equal((await snapshot()).seed, 12345);
await page.keyboard.press('d'); assert.equal((await snapshot()).mode, 'endless');
for (const name of ['cover', 'dark', 'mazes', 'win']) {
  await page.goto(`http://127.0.0.1:8123/?shot=${name}&seed=7`);
  await page.waitForFunction(() => window.threadlight?.player);
  await page.waitForTimeout(100);
}
assert.deepEqual(errors, []);
assert.deepEqual(remote, []);
console.log(JSON.stringify({ result: 'PASS', before: before.player, moved: moved.player, steps: moved.steps,
  fuelBefore: before.fuel, fuelAfterMove: moved.fuel, fuelAfterRewind: rewound.fuel,
  checks: ['keyboard movement', 'steps', 'thread use', 'rewind recovery and cost', 'map', 'flare', 'pause', 'catalogue', 'seed entry', 'daily', 'four scenes'],
  consoleErrors: errors, externalRequests: remote }, null, 2));
await browser.close();
