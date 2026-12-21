import assert from 'node:assert/strict';
import {
  mkdtempSync,
  rmSync,
  readFileSync,
  writeFileSync,
  appendFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { DatabaseSync } from 'node:sqlite';
import { ledger } from './lab-ledger.mjs';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createInterface } from 'node:readline';
const base = mkdtempSync(join(tmpdir(), 'epo-'));
const room = 'standard:alex/maya';
try {
  for (const mode of [
    'edit',
    'delete',
    'truncate',
    'reorder',
    'checkpoint',
    'missing',
    'partial',
    'key-loss',
    'db-loss',
    'write-error',
  ]) {
    const root = join(base, mode),
      w = root + '-w',
      heads = join(w, 'heads.log');
    const log = ledger(root, w);
    for (const actor of ['alex', 'maya', 'alex'])
      log.append(room, actor, 'grid', 'true');
    log.close();
    const reopened = ledger(root, w);
    assert.equal(reopened.verify().get(room).length, 3);
    if (mode === 'write-error') {
      const lock = new DatabaseSync(join(root, 'events.db'));
      lock.exec('BEGIN IMMEDIATE');
      assert.throws(() => reopened.append(room, 'alex', 'mic'), /locked/);
      lock.exec('ROLLBACK');
      lock.close();
      assert.equal(reopened.verify().get(room).length, 3);
      reopened.close();
      console.log('Rejected: SQLite writer locked, no extra event');
      continue;
    }
    reopened.close();
    const db = new DatabaseSync(join(root, 'events.db'));
    assert.throws(() => db.exec('DELETE FROM events'));
    assert.throws(() => db.exec('UPDATE events SET seq=7 WHERE seq=3'));
    db.exec('DROP TRIGGER retain;DROP TRIGGER stable');
    if (mode === 'edit')
      db.exec("UPDATE events SET frame=replace(frame,'alex','grace')");
    if (mode === 'delete') db.exec('DELETE FROM events WHERE seq=2');
    if (mode === 'truncate') db.exec('DELETE FROM events WHERE seq=3');
    if (mode === 'reorder') db.exec('UPDATE events SET seq=seq+5');
    db.close();
    if (mode === 'checkpoint')
      writeFileSync(
        heads,
        readFileSync(heads, 'utf8').replace('maya', 'grace'),
      );
    if (mode === 'key-loss') rmSync(join(w, 'lab.key'));
    if (mode === 'db-loss') rmSync(join(root, 'events.db'));
    if (mode === 'missing') rmSync(heads);
    if (mode === 'partial') appendFileSync(heads, '[');
    assert.throws(() => ledger(root, w));
    console.log('Rejected:', mode);
  }
  let proc, keys;
  const port = process.env.LAB_TEST_PORT || '4299',
    origin = 'http://127.0.0.1:' + port;
  async function api(key, data, code = 200) {
    const r = await fetch(origin + '/lab', {
      method: 'POST',
      body: JSON.stringify(data),
      headers: {
        origin,
        authorization: key,
        'Content-Type': 'application/json',
      },
    });
    assert.equal(r.status, code, data.op + ' status ' + r.status);
    return r.json();
  }
  async function start() {
    proc = spawn(process.execPath, ['scripts/lab.mjs'], {
      env: {
        ...process.env,
        PORT: port,
        EPO_LAB_DIR: join(base, 'api'),
        EPO_LAB_WITNESS: join(base, 'w'),
      },
      stdio: ['ignore', 'pipe', 'inherit'],
    });
    keys = {};
    const lines = createInterface({ input: proc.stdout });
    for await (const line of lines) {
      const [id, link] = line.split(' '),
        key = link.split('#lab=')[1];
      keys[id] = (await api('', { op: 'enter', key })).key;
      await api('', { op: 'enter', key }, 403);
      if (Object.keys(keys).length === 3) break;
    }
    assert.equal(Object.keys(keys).length, 3);
  }
  async function stop() {
    const done = once(proc, 'exit');
    proc.kill();
    await done;
    proc = null;
  }
  try {
    await start();
    const history = { op: 'history', room };
    await api('', history, 403);
    await api(keys.grace, history, 403);
    await api(keys.grace, { op: 'join', room }, 403);
    const { nonce, callId } = await api(keys.alex, { op: 'join', room });
    await api(keys.maya, { op: 'join', room, invite: 'expired' }, 409);
    await api(keys.maya, { op: 'join', room, invite: nonce });
    await api(
      keys.alex,
      {
        op: 'event',
        room,
        nonce,
        event: 'invite',
        actor: 'maya',
        value: 'true',
      },
      400,
    );
    await api(
      keys.alex,
      { op: 'event', room, nonce, event: 'mic', value: 'private message' },
      400,
    );
    const report = {
      op: 'event',
      room,
      nonce,
      event: 'mic',
      value: 'true',
      actor: 'maya',
      callId,
      reportId: 'a'.repeat(32),
    };
    const ack = await api(keys.alex, report);
    assert.equal(ack.actor, 'alex');
    assert.deepEqual(await api(keys.alex, { ...report, retry: true }), ack);
    await api(keys.alex, { ...report, retry: true, value: 'false' }, 409);
    await api(
      keys.alex,
      {
        ...report,
        retry: true,
        reportId: 'b'.repeat(32),
        callId: '0'.repeat(24),
      },
      403,
    );
    const rows = await api(keys.maya, history);
    assert.deepEqual(
      rows.map((r) => r.actor),
      ['alex', 'maya', 'maya', 'alex'],
    );
    assert.equal(rows[1].event, 'expired-invite');
    assert(rows.every((f) => f.callId === rows[0].callId && f.callId));
    await api(
      keys.alex,
      { op: 'event', room, nonce: 'stale', event: 'send', value: 'ok' },
      403,
    );
    await api(keys.alex, { op: 'leave', room, nonce });
    await api(keys.alex, { op: 'packets', room, nonce, batch: [] }, 403);
    const old = keys.alex;
    await stop();
    await start();
    await api(old, history, 403);
    const after = await api(keys.maya, history);
    assert.equal(after.length, 6);
    assert.deepEqual(after.slice(0, 4), rows);
    await api(keys.alex, { op: 'join', room });
    await stop();
    await start();
    assert.equal((await api(keys.alex, history)).at(-1).event, 'server-stop');
    rmSync(join(base, 'w', 'heads.log'));
    await api(keys.maya, history, 503);
    await api(keys.alex, { op: 'join', room }, 503);
    console.log(
      'PASS membership, one-time entry, stale invite, event scope, actor binding, restart, loss of witness',
    );
  } finally {
    if (proc && proc.exitCode === null) await stop();
  }
} finally {
  rmSync(base, { recursive: true, force: true });
}
