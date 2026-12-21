// Isolated process. Only the operation key and digest cross the IPC boundary.
import { DatabaseSync } from 'node:sqlite';
import { join } from 'node:path';
const store = new DatabaseSync(join(process.argv[2], 'mail-checkpoints.db'));
store.exec(
  'PRAGMA synchronous=FULL; CREATE TABLE IF NOT EXISTS marks(id TEXT PRIMARY KEY, digest TEXT NOT NULL, at INTEGER NOT NULL)',
);
const put = store.prepare('INSERT OR IGNORE INTO marks VALUES(?,?,?)');
const find = store.prepare('SELECT * FROM marks WHERE id=?');
process.on('message', ({ id, digest }) => {
  if (!/^[a-f0-9]{64}$/.test(digest) || !/^[a-f0-9]{32}$/.test(id)) return;
  put.run(id, digest, Date.now());
  const mark = find.get(id);
  if (mark.digest === digest) process.send(mark);
});
process.once('disconnect', () => process.exit(0));
