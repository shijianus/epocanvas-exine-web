// Test adapter for two authenticated synthetic clients. No ECIPC messages.
// Body storage is deliberately limited to synthetic text in the local lab.
import { DatabaseSync } from 'node:sqlite';
import { createHash, randomBytes } from 'node:crypto';
import { fork } from 'node:child_process';
import { join } from 'node:path';
import { existsSync } from 'node:fs';
export function mailbox(root, witness, rooms) {
  const db = new DatabaseSync(join(root, 'mail.db'));
  db.exec(`PRAGMA synchronous=FULL;
 CREATE TABLE IF NOT EXISTS mail(
 id TEXT PRIMARY KEY,room TEXT NOT NULL,sender TEXT NOT NULL,target TEXT NOT NULL,
 text TEXT NOT NULL,queued INTEGER NOT NULL,checkpoint INTEGER,admitted INTEGER,delivered INTEGER,seen INTEGER, proof TEXT NOT NULL
 )`);
  const conn = new Map(),
    inflight = new Map();
  // The mailbox is session-scoped. A disconnected client cannot keep granting reads.
  const consents = new Map();
  const mutual = (room) =>
    rooms
      .get(room)
      .every(
        (person) =>
          conn.has(person) && (consents.get(person) || 0) > Date.now(),
      );
  const secret = () => randomBytes(24).toString('hex');
  const row = db.prepare('SELECT * FROM mail WHERE id=?');
  const pending = db.prepare(
    'SELECT * FROM mail WHERE admitted IS NULL ORDER BY rowid',
  );
  const digest = (m) =>
    createHash('sha256')
      .update(
        JSON.stringify([m.id, m.room, m.sender, m.target, m.text, m.queued]),
      )
      .digest('hex');
  // Verify both directions before exposing data after a restart. A mark
  // without an admission is legitimate only during a crash between commits.
  const checks = join(witness, 'mail-checkpoints.db');
  const saved = existsSync(checks)
    ? new DatabaseSync(checks, { readOnly: true })
    : null;
  try {
    const marks = new Map(
      saved
        ?.prepare('SELECT * FROM marks')
        .all()
        .map((m) => [m.id, m]),
    );
    for (const item of db.prepare('SELECT * FROM mail').all()) {
      const mark = marks.get(item.id);
      if (
        (mark && digest(item) !== mark.digest) ||
        (item.admitted &&
          (!mark || item.checkpoint !== mark.at || item.admitted < mark.at)) ||
        (!item.admitted && (item.checkpoint || item.delivered || item.seen)) ||
        (item.delivered && item.delivered < item.admitted) ||
        (item.seen && (!item.delivered || item.seen < item.delivered))
      )
        throw Error('Invalid mail checkpoint');
      marks.delete(item.id);
    }
    if (marks.size) throw Error('Mail rollback');
  } finally {
    saved?.close();
  }
  let child;
  function pump() {
    if (!child?.connected) {
      child = fork(new URL('./lab-witness.mjs', import.meta.url), [witness], {
        stdio: ['ignore', 'ignore', 'inherit', 'ipc'],
      });
      child.on('error', () => inflight.clear());
      child.on('message', (mark) => {
        const original = row.get(mark.id);
        if (
          !original ||
          original.admitted ||
          digest(original) !== mark.digest ||
          inflight.get(mark.id) !== mark.digest
        )
          return;
        try {
          db.prepare(
            'UPDATE mail SET checkpoint=?,admitted=? WHERE id=? AND admitted IS NULL',
          ).run(mark.at, Date.now(), mark.id);
        } finally {
          inflight.delete(mark.id);
        }
      });
      child.on('exit', () => inflight.clear());
    }
    for (const msg of pending.all()) {
      if (inflight.has(msg.id)) continue;
      const hash = digest(msg);
      inflight.set(msg.id, hash);
      child.send({ id: msg.id, digest: hash }, (err) => {
        if (err) inflight.delete(msg.id);
      });
    }
  }
  if (pending.get()) pump();
  const authorized = (actor, room) =>
    room === 'standard:alex/maya' && rooms.get(room)?.includes(actor);
  return (actor, b) => {
    const { action, room, id } = b;
    if (action === 'connect') {
      if (!rooms.get('standard:alex/maya')?.includes(actor)) throw 403;
      const session = secret();
      consents.delete(actor);
      conn.set(actor, session);
      return { actor, session, mode: 'isolated' };
    }
    if (!conn.has(actor) || b.session !== conn.get(actor)) throw 403;
    if (action === 'disconnect') {
      conn.delete(actor);
      return { actor };
    }
    if (!authorized(actor, room)) throw 403;
    if (action === 'list') {
      if (b.shareRead === true) consents.set(actor, Date.now() + 3500);
      else consents.delete(actor);
      const share = mutual(room);
      const rows = db
        .prepare(
          'SELECT * FROM mail WHERE room=? AND (sender=? OR (target=? AND admitted IS NOT NULL)) ORDER BY rowid',
        )
        .all(room, actor, actor);
      return {
        room,
        actor,
        rows: rows.map(({ proof, seen, ...m }) => ({
          ...m,
          ...(m.target === actor ? { proof } : {}),
          ...(share ? { seen, canConfirm: true } : {}),
        })),
      };
    }
    if (typeof id !== 'string' || !/^[0-9a-f]{32}$/.test(id)) throw 400;
    const found = row.get(id);
    if (action === 'send') {
      if (
        typeof b.text !== 'string' ||
        !b.text.trim() ||
        Buffer.byteLength(b.text) > 8192
      )
        throw 400;
      if (
        found &&
        (found.room !== room || found.sender !== actor || found.text !== b.text)
      )
        throw 409;
      if (!found) {
        if (
          db
            .prepare('SELECT 1 FROM mail WHERE sender=? AND admitted IS NULL')
            .get(actor)
        )
          throw 409;
        const target = rooms.get(room).find((n) => n !== actor);
        db.prepare(
          'INSERT INTO mail(id,room,sender,target,text,queued,proof) VALUES(?,?,?,?,?,?,?)',
        ).run(id, room, actor, target, b.text, Date.now(), secret());
      }
      pump();
      return { id, room, actor };
    }
    if (action === 'check') {
      if (found?.sender !== actor || found.room !== room) throw 403;
      if (!found.admitted) pump();
      return { id, actor, room, admitted: found.admitted };
    }
    if (
      !found?.admitted ||
      found.room !== room ||
      found.target !== actor ||
      found.proof !== b.proof
    )
      throw 403;
    if (action === 'receive')
      db.prepare(
        'UPDATE mail SET delivered=COALESCE(delivered,?) WHERE id=?',
      ).run(Date.now(), id);
    else if (action === 'read' && found.delivered && !mutual(room)) throw 403;
    else if (action === 'read' && found.delivered && b.explicit === true)
      db.prepare('UPDATE mail SET seen=COALESCE(seen,?) WHERE id=?').run(
        Date.now(),
        id,
      );
    else throw 409;
    return { id, room, actor };
  };
}
