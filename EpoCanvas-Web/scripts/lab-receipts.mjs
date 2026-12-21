// Offline verification requires an independently retained public key and latest head.
import assert from 'node:assert/strict';
import { createHash, verify } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export const fields =
  'seq,at,actor,room,event,value,previous,callId,origin,hash,signature';
export function digest(f) {
  return createHash('sha256')
    .update(
      JSON.stringify([
        f.seq,
        f.at,
        f.actor,
        f.room,
        f.event,
        f.value,
        f.previous,
        f.callId,
        f.origin,
        ...(Object.hasOwn(f, 'reportId') ? [f.reportId] : []),
      ]),
    )
    .digest('hex');
}
export function check(f, publicKey, previous, index, room) {
  const tagged = Object.hasOwn(f, 'reportId');
  if (tagged) assert.match(f.reportId, /^[0-9a-f]{32}$/);
  assert.equal(
    Object.keys(f).join(','),
    tagged ? fields.replace('origin,', 'origin,reportId,') : fields,
  );
  assert.equal(f.room, room);
  assert.equal(f.seq, index + 1);
  assert.equal(f.previous, previous);
  assert.equal(digest(f), f.hash);
  assert(
    verify(
      null,
      Buffer.from(f.hash),
      publicKey,
      Buffer.from(f.signature, 'base64'),
    ),
  );
}
export function verifyExport(rows, publicKey, anchor) {
  assert(Array.isArray(rows) && rows.length > 0);
  const room = rows[0].room;
  rows.forEach((f, i) => check(f, publicKey, rows[i - 1]?.hash || '', i, room));
  const latest = anchor.filter(([r]) => room === r).at(-1);
  assert.deepEqual(
    latest,
    [room, rows.length, rows.at(-1).hash],
    'Export is stale, incomplete or unanchored',
  );
  return { room, count: rows.length, last: rows.at(-1).hash };
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const [, , file, pub, anchor] = process.argv;
  const lines = readFileSync(anchor, 'utf8');
  assert(lines.endsWith('\n'));
  console.log(
    verifyExport(
      JSON.parse(readFileSync(file, 'utf8')),
      readFileSync(pub),
      lines
        .trimEnd()
        .split('\n')
        .map((line) => JSON.parse(line)),
    ),
  );
}
