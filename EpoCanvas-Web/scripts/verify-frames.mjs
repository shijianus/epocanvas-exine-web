// Offline verification against a separately held receipt. Never trust a digest bundled with the input.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const [, , file, expected] = process.argv;
assert(file, 'node scripts/verify-frames.mjs frames.json [trusted-head]');
const frames = JSON.parse(readFileSync(file, 'utf8'));
assert(Array.isArray(frames) && frames.length > 0);
let last = '';
for (const [index, f] of frames.entries()) {
  assert.equal(f.room, frames[0].room);
  assert.equal(f.seq, index + 1);
  assert.equal(f.previous, last);
  const bytes = JSON.stringify([f.seq, f.at, f.actor, f.room, f.event, f.value, last]);
  last = createHash('sha256').update(bytes).digest('hex');
  assert.equal(f.hash, last);
}
if (expected) assert.equal(last, expected, 'Checkpoint mismatch');
console.log(frames.length, last, expected ? 'checkpoint matched' : 'internal consistency only');
