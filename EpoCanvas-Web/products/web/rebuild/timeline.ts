// Synthetic, member-visible event metadata only. No production transport.
export interface Frame {
  seq: number;
  at: number;
  actor: string;
  room: string;
  event: string;
  value: string;
  previous: string;
  hash: string;
}
const root = 'epo:frames:e:';
const key = (room: string) => root + encodeURIComponent(room);
async function digest(f: Omit<Frame, 'hash'>) {
  const input = JSON.stringify([
    f.seq,
    f.at,
    f.actor,
    f.room,
    f.event,
    f.value,
    f.previous,
  ]);
  const data = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(input),
  );
  return Array.from(new Uint8Array(data), (n) =>
    n.toString(16).padStart(2, '0'),
  ).join('');
}
export async function inspect(room: string) {
  const k = key(room),
    head = JSON.parse(localStorage.getItem(k) || '[0,""]');
  const frames: Frame[] = [];
  let last = '';
  if (!Number.isSafeInteger(head[0]) || head[0] < 0) throw Error('sequence');
  for (let i = 1; i <= head[0]; i++) {
    const row: Frame = JSON.parse(localStorage.getItem(k + ':' + i) || 'null');
    if (
      !row ||
      row.seq !== i ||
      row.room !== room ||
      row.previous !== last ||
      row.hash !== (await digest(row))
    )
      throw Error('chain');
    last = row.hash;
    frames.push(row);
  }
  if (last !== head[1] || localStorage.getItem(k + ':' + (frames.length + 1)))
    throw Error('head');
  return frames;
}
export function append(
  room: string,
  actor: string,
  event: string,
  value: string,
) {
  const at = Date.now(),
    k = key(room);
  return navigator.locks.request(k, async () => {
    const rows = await inspect(room);
    const frame = {
      seq: rows.length + 1,
      at,
      actor,
      room,
      event,
      value,
      previous: rows.at(-1)?.hash || '',
    };
    const hash = await digest(frame);
    localStorage.setItem(
      k + ':' + frame.seq,
      JSON.stringify({ ...frame, hash }),
    );
    localStorage.setItem(k, JSON.stringify([frame.seq, hash]));
    window.dispatchEvent(new Event('epo-frames'));
  });
}
