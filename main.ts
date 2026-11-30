// Entry program for the make.fun bounty "Nine seconds before the deadline"
// (post-x-nine-seconds-before-the-20261129-0600), Node 22, standard library only.
//
// The entry itself is a post on X: a 31-second vertical video about the last
// seconds before a contest closes, ending with make.fun's referral end card.
// This program has one job: hand the post's address to the grader by copying
// POST.json from the repository root into the output directory, where the
// gate reads it. Nothing written here is scored; the house reads the post's
// counts from X itself.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const postPath = join(botDir, 'POST.json');

// Fail loudly here, not at the gate: POST.json must be a JSON object whose
// "url" is a string. The bytes themselves are copied unchanged below; this
// only reads them first so a malformed file is caught while it can be fixed.
let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(postPath, 'utf8'));
} catch (err) {
  console.error(`POST.json is not readable JSON: ${(err as Error).message}`);
  process.exit(1);
}
if (
  typeof parsed !== 'object' ||
  parsed === null ||
  typeof (parsed as { url?: unknown }).url !== 'string'
) {
  console.error('POST.json must be a JSON object with a string "url".');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(postPath, join(outputDir, 'POST.json'));
} catch (err) {
  console.error(`Could not copy POST.json from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
