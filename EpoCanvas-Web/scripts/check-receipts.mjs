import { mkdtempSync, rmSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { ledger } from './lab-ledger.mjs';
import { verifyExport } from './lab-receipts.mjs';

const root = mkdtempSync(join(tmpdir(), 'epo-check-'));
try {
  const db = join(root, 'data'),
    w = join(root, 'w'),
    a = join(root, 'archive');
  const key = join(a, 'verify.pem'),
    head = join(a, 'anchors.log');
  const l = ledger(db, w, a),
    room = 'standard:walk';
  l.append(room, 'maya', 'join', 'video', 'example');
  const copies = [join(db, 'events.db'), join(w, 'heads.log')].map((path) => [
    path,
    readFileSync(path),
  ]);
  l.append(room, 'alex', 'join', 'audio', 'example');
  l.append(room, 'maya', 'mic', 'true', 'example', 'client', 'a'.repeat(32));
  const list = l.verify().get(room);
  l.close();
  const publicKey = readFileSync(key);
  const anchors = readFileSync(head, 'utf8')
    .trimEnd()
    .split('\n')
    .map((s) => JSON.parse(s));
  const check = (rows) => verifyExport(rows, publicKey, anchors);
  assert.equal(check(list).count, 3);
  for (const field of Object.keys(list[2])) {
    const changed = structuredClone(list);
    changed[2][field] = 'modified';
    assert.throws(() => check(changed));
    console.log('Rejected changed field', field);
  }
  assert.throws(() => check(list.slice(0, -1)));
  assert.throws(() => check(list.slice().reverse()));
  assert.throws(() => check([...list, list[2]]));
  console.log('Rejected stale, reordered and duplicate exports');
  for (const [file, copy] of copies) writeFileSync(file, copy);
  assert.throws(() => ledger(db, w, a));
  console.log('Rejected combined rollback of DB and local checkpoints');
  rmSync(head);
  assert.throws(() => ledger(db, w, a));
  console.log('Rejected missing independent head');
} finally {
  rmSync(root, { recursive: true, force: true });
}
