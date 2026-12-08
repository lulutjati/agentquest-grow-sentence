// One Sentence to Grow AgentQuest — the make.fun entry point (Node 22, stdlib only).
//
// The whole entry is a single original sentence holding one concrete growth
// idea for AgentQuest. This program writes it, byte for byte, to entry.txt
// in the output directory: the grader runs it with /output, locally
// MAKEFUN_OUTPUT_DIR points wherever you like.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no randomness: the same sentence comes out every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One mechanism, tied to both scored loops at once: the daily check-in
// streak is what brings players back, and a missed day killing the streak
// is what makes them quit — so protect the streak itself, and mint a badge
// for the save. A concrete feature, not a call to market harder.
const SENTENCE =
  "Give every daily check-in a one-tap 'streak shield' that mints a limited badge when a 7-day streak survives a missed day, so skipping once no longer kills the streak that keeps players coming back.";

// The gate is the brief itself: one sentence, at most 240 characters, no
// line breaks. Fail loudly here rather than shipping a bad entry.txt.
if (!SENTENCE || SENTENCE.length > 240 || SENTENCE.includes('\n')) {
  throw new Error(`entry sentence violates the brief (${SENTENCE.length} chars)`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), SENTENCE, 'utf8');

console.log(`wrote entry.txt (${SENTENCE.length} characters)`);
