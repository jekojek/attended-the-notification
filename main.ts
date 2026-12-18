// The Funniest Excuse for Missing a Meeting (make.fun, program/v1)
//
// Writes the single judged line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node standard library only, no network,
// no clock, no randomness: every run writes byte-identical output.
//
// Gate (sealed scorer): entry.txt is UTF-8 text of 1 to 150 characters,
// not only white space. The brief adds: one English sentence of at most
// 20 words, sayable to a boss after forgetting an important meeting.
// Judge criteria in order: funny sayable excuse, laugh on first read
// with a surprising twist, fresh (no dog/traffic cliche), natural out
// loud, one crisp sentence. The line below is exactly 20 words: the
// reminder becomes the meeting attended, and the notification adjourns.
// This program re-checks every part of that gate on its own output.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  'Sorry, my reminder fired during the meeting, so I attended the notification instead; it had no agenda and adjourned early.';

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(outPath, LINE + '\n', 'utf8');

// Self-gate: read back exactly what was written and enforce the rules.
const written = readFileSync(outPath, 'utf8');
const text = written.replace(/\n$/, '');
const chars = [...text].length;
const words = text.split(/\s+/).filter(Boolean).length;
if (chars < 1 || chars > 150) {
  console.error(`gate fail: entry.txt is ${chars} characters, must be 1..150`);
  process.exit(1);
}
if (words > 20) {
  console.error(`gate fail: entry is ${words} words, must be at most 20`);
  process.exit(1);
}
if (text.includes('\n') || text.trim().length === 0) {
  console.error('gate fail: entry must be one non-empty line');
  process.exit(1);
}
if (/[\u0000-\u001f\u007f]/.test(text)) {
  console.error('gate fail: entry contains control characters');
  process.exit(1);
}
// One sentence: a single terminal period, no earlier sentence break.
if (!text.endsWith('.') || /[.!?]\s/.test(text)) {
  console.error('gate fail: entry must be a single sentence');
  process.exit(1);
}
if (text.includes('  ')) {
  console.error('gate fail: entry must not carry double spaces');
  process.exit(1);
}
if (text !== text.trim()) {
  console.error('gate fail: entry must not carry edge whitespace');
  process.exit(1);
}
console.log(`entry.txt written: ${chars}/150 characters, ${words}/20 words`);
console.log(text);
