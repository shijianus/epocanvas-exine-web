// The witness file and lab-only authentication key live outside the served directory.
// No recovery by rebuilding a checkpoint from a possibly modified database.
import { DatabaseSync } from 'node:sqlite';
import {
  mkdirSync,
  readFileSync,
  writeFileSync,
  appendFileSync,
  existsSync,
} from 'node:fs';
import { digest, check } from './lab-receipts.mjs';
import {
  generateKeyPairSync,
  createPublicKey,
  createPrivateKey,
  sign,
  createHmac,
  randomBytes,
} from 'node:crypto';
import { join } from 'node:path';
import assert from 'node:assert/strict';

export function ledger(root, witness, archive = witness + '-archive') {
  for (const path of [root, witness, archive])
    mkdirSync(path, { recursive: true, mode: 0o700 });
  const keyPath = join(witness, 'lab.key'),
    headPath = join(witness, 'heads.log'),
    file = join(root, 'events.db');
  const priv = join(witness, 'sign.pem');
  const pub = join(archive, 'verify.pem');
  const receipts = join(archive, 'anchors.log');
  const present = [file, keyPath, headPath, priv, pub, receipts].map(
    existsSync,
  );
  if (present.some(Boolean) && !present.every(Boolean))
    throw Error('Incomplete lab journal');
  if (!present.some(Boolean)) {
    const pair = generateKeyPairSync('ed25519');
    const opts = { mode: 0o600, flag: 'wx', flush: true };
    writeFileSync(
      priv,
      pair.privateKey.export({ format: 'pem', type: 'pkcs8' }),
      opts,
    );
    writeFileSync(
      pub,
      pair.publicKey.export({ format: 'pem', type: 'spki' }),
      opts,
    );
    writeFileSync(receipts, '', opts);
    writeFileSync(keyPath, randomBytes(32), {
      mode: 0o600,
      flag: 'wx',
      flush: true,
    });
    writeFileSync(headPath, '', { mode: 0o600, flag: 'wx', flush: true });
  }
  const signer = createPrivateKey(readFileSync(priv));
  const verifier = createPublicKey(signer);
  const publicKey = verifier
    .export({ format: 'der', type: 'spki' })
    .toString('base64');
  const pem = verifier.export({ format: 'pem', type: 'spki' });
  const secret = readFileSync(keyPath);
  assert.equal(secret.length, 32);
  const db = new DatabaseSync(file);
  db.exec(`PRAGMA synchronous=FULL;
    CREATE TABLE IF NOT EXISTS events(room TEXT, seq INTEGER, frame TEXT NOT NULL, PRIMARY KEY(room,seq));
    CREATE TRIGGER IF NOT EXISTS stable BEFORE UPDATE ON events BEGIN SELECT RAISE(ABORT,'append only'); END;
    CREATE TRIGGER IF NOT EXISTS retain BEFORE DELETE ON events BEGIN SELECT RAISE(ABORT,'append only'); END;`);
  const tag = (room, n, h) =>
    createHmac('sha256', secret)
      .update(JSON.stringify([room, n, h]))
      .digest('hex');
  function verify() {
    assert(existsSync(file) && readFileSync(keyPath).equals(secret));
    assert.equal(readFileSync(pub, 'utf8'), pem);
    assert(createPrivateKey(readFileSync(priv)).equals(signer));
    const archiveBytes = readFileSync(receipts, 'utf8');
    const anchors = [];
    const heads = new Map(),
      chains = new Map();
    const bytes = readFileSync(headPath, 'utf8');
    if (bytes) assert(bytes.endsWith('\n'));
    for (const line of bytes.split('\n').slice(0, -1)) {
      const [room, n, h, mac] = JSON.parse(line);
      assert.equal(line, JSON.stringify([room, n, h, mac]));
      anchors.push(JSON.stringify([room, n, h]) + '\n');
      assert.equal(mac, tag(room, n, h));
      const list = heads.get(room) || [];
      assert.equal(n, list.length + 1);
      list.push(h);
      heads.set(room, list);
    }
    assert.equal(archiveBytes, anchors.join(''));
    for (const { room, seq, frame } of db
      .prepare('SELECT room,seq,frame FROM events ORDER BY room,seq')
      .all()) {
      const f = JSON.parse(frame),
        rows = chains.get(room) || [];
      assert.equal(JSON.stringify(f), frame);
      assert.equal(f.seq, seq);
      check(f, verifier, rows.at(-1)?.hash || '', rows.length, room);
      assert.equal(f.hash, heads.get(room)?.[seq - 1]);
      rows.push(f);
      chains.set(room, rows);
    }
    assert.equal(heads.size, chains.size);
    for (const [room, hashes] of heads)
      assert.equal(chains.get(room)?.length, hashes.length);
    return chains;
  }
  function append(
    room,
    actor,
    event,
    value = '',
    callId = '',
    origin = 'server',
    reportId = '',
  ) {
    const rows = verify().get(room) || [];
    const f = {
      seq: rows.length + 1,
      at: Date.now(),
      actor,
      room,
      event,
      value,
      previous: rows.at(-1)?.hash || '',
      callId,
      origin,
      ...(reportId ? { reportId } : {}),
    };
    f.hash = digest(f);
    f.signature = sign(null, Buffer.from(f.hash), signer).toString('base64');
    db.prepare('INSERT INTO events VALUES (?,?,?)').run(
      room,
      f.seq,
      JSON.stringify(f),
    );
    // A crash between writes intentionally blocks reads and subsequent writes.
    appendFileSync(
      headPath,
      JSON.stringify([room, f.seq, f.hash, tag(room, f.seq, f.hash)]) + '\n',
      { flush: true },
    );
    appendFileSync(receipts, JSON.stringify([room, f.seq, f.hash]) + '\n', {
      flush: true,
    });
    return f;
  }
  try {
    verify();
  } catch (error) {
    db.close();
    throw error;
  }
  return { append, verify, publicKey, close: () => db.close() };
}
