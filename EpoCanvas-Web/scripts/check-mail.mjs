// Run exclusively in disposable directories. No served content or real users.
import { mkdtempSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import assert from 'node:assert/strict';
import { setTimeout as wait } from 'node:timers/promises';
import { mailbox } from './lab-mail.mjs';
const dir = mkdtempSync(join(tmpdir(), 'epo-text-'));
const room = 'standard:alex/maya',
  rooms = new Map([[room, ['alex', 'maya']]]);
const witness = join(dir, 'independent');
mkdirSync(witness);
try {
  const open = () => mailbox(dir, witness, rooms);
  const mail = open();
  const from = (actor) => {
    const { session } = mail(actor, { action: 'connect' });
    return (action, data) => mail(actor, { session, room, action, ...data });
  };
  const a = from('alex'),
    b = from('maya'),
    id = '1'.repeat(32);
  const original = { id, text: 'Synthetic walk' };
  a('send', original);
  assert.equal(b('list').rows.length, 0);
  for (let i = 0; i < 100 && !a('check', { id }).admitted; i++) await wait(50);
  const received = b('list').rows[0];
  assert.ok(received?.admitted);
  assert.equal(a('list').rows[0].proof, undefined);
  const proof = { id, proof: received.proof, explicit: true };
  assert.throws(
    () => a('read', proof),
    (e) => e === 403,
  );
  assert.throws(
    () => b('read', proof),
    (e) => e === 409,
  );
  b('receive', proof);
  for (const [shareA, shareB] of [
    [false, false],
    [true, false],
    [false, true],
  ]) {
    a('list', { shareRead: shareA });
    b('list', { shareRead: shareB });
    assert.throws(
      () => b('read', proof),
      (e) => e === 403,
    );
    assert.equal('seen' in a('list', { shareRead: shareA }).rows[0], false);
  }
  b('list', { shareRead: true });
  a('list', { shareRead: true });
  b('read', proof);
  const seen = a('list', { shareRead: true }).rows[0].seen;
  assert.ok(seen);
  a('send', original);
  b('read', proof);
  assert.equal(a('list', { shareRead: true }).rows[0].seen, seen);
  assert.equal(a('list').rows.length, 1);
  assert.equal('seen' in b('list', { shareRead: true }).rows[0], false);
  assert.equal('seen' in a('list').rows[0], false);
  assert.throws(
    () => b('read', proof),
    (e) => e === 403,
  );
  console.log('PASS consent matrix and revocation');
  open();
  console.log(
    'PASS directed delivery, explicit receipt, duplicate, clean reopen',
  );
  const db = new DatabaseSync(join(dir, 'mail.db'));
  db.exec("UPDATE mail SET text='changed'");
  assert.throws(open, /checkpoint/);
  db.exec(
    "UPDATE mail SET text='Synthetic walk';UPDATE mail SET delivered=NULL",
  );
  assert.throws(open, /checkpoint/);
  db.exec('DELETE FROM mail');
  assert.throws(open, /rollback/);
  console.log(
    'PASS changed body, missing delivery, missing source rejected at reopen',
  );
  db.close();
} finally {
  rmSync(dir, { recursive: true, force: true });
}
process.exit(0);
