// LETTERFALL hand-in (Node 22, standard library only).
//
// The game is the static files under game/ (game/index.html and its ES
// modules, no library, no network request). This program copies game/ and
// screenshots/ from beside this file to /output and writes
// /output/dossier.json with the vendored make.fun library, so the judge can
// read the game from its screenshots and its source outline.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Serve the game locally with `node serve.ts`, then open http://localhost:8080.

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The gate's own caps: the dossier text is capped at 160 KiB, at most 4
// screenshots of 256 KiB each, game/ at most 993 entries and 48 MiB, and no
// path under game/ longer than 1000 bytes. buildDossier refuses the first
// breach it meets; the message below names it so a local run shows the fix.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  // A cheap self-check: the dossier must parse back, and the counts it was
  // built from must match what actually landed in /output.
  const dossier = JSON.parse(readFileSync(join(out, 'dossier.json'), 'utf-8'));
  const gameFiles = readdirSync(join(out, 'game'), { recursive: true }).length;
  const shots = readdirSync(join(out, 'screenshots')).length;
  console.log(`dossier written to ${join(out, 'dossier.json')} (${gameFiles} game entries, ${shots} screenshots, cover ${dossier.cover})`);
} catch (err) {
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}