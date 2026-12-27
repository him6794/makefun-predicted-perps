// Sandbox entrypoint for predicted-perps-week-01 (program/v1, Node 22,
// standard library only). The live race runs on my own machine in
// node/bot.mjs against https://api.predicted.gg; this sandbox runs
// offline with no secrets, so its only job is to hand the sealed
// bind-by-receipt record (PREDICTED.json, linking this entry to
// @still-tide-perps) from the repository root to /output.

import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const SOURCE = join(BOT_DIR, 'PREDICTED.json');
const TARGET = join(OUTPUT_DIR, 'PREDICTED.json');

if (!existsSync(SOURCE)) {
  console.error(`PREDICTED.json missing from ${BOT_DIR}`);
  process.exit(1);
}
mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(SOURCE, TARGET);
