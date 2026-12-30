// AURORA SHEET — entrypoint for make.fun
// best-curling-game-20261228-2125 ("Make the best curling game").
// Node 22, standard library only. Copies game/ and screenshots/ from beside
// this file to /output and writes /output/dossier.json, the summary the
// judge reads, using the vendored make.fun library. The game itself is one
// static file a desktop browser loads offline: game/index.html, no library,
// no build step, no network request.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Refuse anything the gate would refuse, so a local failure is caught here
// rather than at judging time. The numbers mirror the gate: 993 entries /
// 48 MiB for game/, 256 KiB per screenshot, 3-4 screenshots, 1 MiB for
// game/index.html.
function refuse(message: string): never {
  throw new Error('AURORA SHEET entry refused: ' + message);
}

function measureGame(dir: string): { count: number; bytes: number } {
  let count = 0;
  let bytes = 0;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    const st = statSync(path);
    count += 1;
    if (st.isDirectory()) {
      const sub = measureGame(path);
      count += sub.count;
      bytes += sub.bytes;
    } else {
      bytes += st.size;
    }
  }
  return { count, bytes };
}

const shotsDir = join(here, 'screenshots');
if (existsSync(shotsDir)) {
  const shots = readdirSync(shotsDir).filter((n) => !n.startsWith('.'));
  if (shots.length < 3 || shots.length > 4) refuse('need 3 or 4 screenshots, found ' + shots.length);
  for (const name of shots) {
    const size = statSync(join(shotsDir, name)).size;
    if (size > 262144) refuse('screenshot ' + name + ' is ' + size + ' bytes, over the 256 KiB cap');
  }
}
const gameStats = measureGame(join(here, 'game'));
if (gameStats.count > 993) refuse('game/ holds ' + gameStats.count + ' entries, over the 993 cap');
if (gameStats.bytes > 50331648) refuse('game/ is ' + gameStats.bytes + ' bytes, over the 48 MiB cap');
const indexSize = statSync(join(here, 'game', 'index.html')).size;
if (indexSize > 1048576) refuse('game/index.html is ' + indexSize + ' bytes, over the 1 MiB cap');

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });
writeFileSync(join(out, 'dossier.json'), buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
}));
console.log('AURORA SHEET: game/, screenshots/ and dossier.json written to ' + out);
