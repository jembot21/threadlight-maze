// Uses the requested Chromium headless shell for every source render.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const round = process.argv[2] || 'final';
const directory = `/tmp/threadlight-${round}`;
mkdirSync(directory, { recursive: true });
const chrome = join(process.env.HOME, '.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell');
for (const shot of JSON.parse(readFileSync('shots.json', 'utf8'))) {
  const png = join(directory, shot.name.replace('.jpg', '.png'));
  execFileSync(chrome, [
    '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--window-size=1280,720',
    '--virtual-time-budget=3000', '--run-all-compositor-stages-before-draw',
    `--screenshot=${png}`, `http://127.0.0.1:8123/${shot.query}`,
  ], { stdio: 'pipe' });
  execFileSync('python3', ['-c',
    'from PIL import Image; import sys; Image.open(sys.argv[1]).convert("RGB").save(sys.argv[2],quality=88,optimize=True)',
    png, join('screenshots', shot.name),
  ]);
  console.log(`${round}: ${shot.name}`);
}
