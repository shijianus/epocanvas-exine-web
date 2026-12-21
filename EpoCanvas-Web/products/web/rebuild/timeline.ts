import { lab, ordered, supports } from './lab';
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
  callId?: string;
  origin?: string;
  signature?: string;
  reportId?: string;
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
    ...(f.signature
      ? [f.callId, f.origin, ...(f.reportId ? [f.reportId] : [])]
      : []),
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
  if (lab.actor) {
    if (!supports(room)) throw Error('scope');
    const rows: Frame[] = await ordered({ op: 'history', room });
    if (waiting(room)) throw Error('pending');
    const decode = (encoded: string) =>
      Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0));
    const key = await crypto.subtle.importKey(
      'spki',
      decode(lab.publicKey),
      'Ed25519',
      false,
      ['verify'],
    );
    let previous = '';
    for (const [i, f] of rows.entries()) {
      if (
        Object.keys(f).join(',') !==
          'seq,at,actor,room,event,value,previous,callId,origin,' +
            (f.reportId ? 'reportId,' : '') +
            'hash,signature' ||
        !f.signature ||
        !(await crypto.subtle.verify(
          'Ed25519',
          key,
          decode(f.signature),
          new TextEncoder().encode(f.hash),
        )) ||
        f.seq !== i + 1 ||
        f.room !== room ||
        f.previous !== previous ||
        f.hash !== (await digest(f))
      )
        throw Error('history');
      previous = f.hash;
    }
    return rows;
  }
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
  callId = lab.room === room ? lab.callId : '',
) {
  if (lab.actor && supports(room)) {
    if (lab.actor !== actor) throw Error('actor');
    if (callId) return deliver(room, event, value, callId);
    return ordered({ op: 'event', room, event, value }).then(() => {
      window.dispatchEvent(new Event('epo-frames'));
    });
  }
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

// The isolated outbox contains only action summaries. Never persist the
// session, invitation, nonce, media, device IDs, or message bodies.
type Report = {
  room: string;
  callId: string;
  reportId: string;
  event: string;
  value: string;
  order: number;
};
const inFlight = new Set<string>();
const volatile = new Map<string, Report>();
const prefix = () => 'epo:unsent:' + lab.publicKey + ':' + lab.actor + ':';
const signal = () => window.dispatchEvent(new Event('epo-frames'));
let order = 0;
function pending() {
  const reports = new Map(volatile);
  try {
    for (const k of Object.keys(localStorage)) {
      if (!k.startsWith(prefix())) continue;
      const r = JSON.parse(localStorage.getItem(k) || 'null');
      if (!r || !supports(r.room) || k !== prefix() + r.reportId)
        throw Error('outbox');
      reports.set(k, r);
    }
  } catch {
    throw Error('outbox unavailable');
  }
  return Array.from(reports.entries())
    .filter(([k]) => k.startsWith(prefix()))
    .sort((a, b) => a[1].order - b[1].order);
}
export function waiting(room: string) {
  try {
    return pending().filter(([, r]) => r.room === room).length;
  } catch {
    return 1;
  }
}
async function sendReport(k: string, r: Report, retry: boolean) {
  if (inFlight.has(k)) return;
  inFlight.add(k);
  try {
    const { room, event, value, callId, reportId } = r;
    const receipt = await ordered({
      op: 'event',
      room,
      event,
      value,
      callId,
      reportId,
      retry,
    });
    if (
      receipt.actor !== lab.actor ||
      receipt.room !== room ||
      receipt.callId !== callId ||
      receipt.reportId !== reportId ||
      receipt.event !== event ||
      receipt.value !== value
    )
      throw Error('unmatched report');
    const decode = (v: string) =>
      Uint8Array.from(atob(v), (c) => c.charCodeAt(0));
    const key = await crypto.subtle.importKey(
      'spki',
      decode(lab.publicKey),
      'Ed25519',
      false,
      ['verify'],
    );
    if (
      !receipt.signature ||
      receipt.hash !== (await digest(receipt)) ||
      !(await crypto.subtle.verify(
        'Ed25519',
        key,
        decode(receipt.signature),
        new TextEncoder().encode(receipt.hash),
      ))
    )
      throw Error('invalid receipt');
    localStorage.removeItem(k);
    volatile.delete(k);
  } finally {
    inFlight.delete(k);
    signal();
  }
}
function deliver(room: string, event: string, value: string, callId: string) {
  const reportId = crypto.randomUUID().replaceAll('-', '');
  order = Math.max(order + 1, Date.now() * 100);
  const r = { room, event, value, callId, reportId, order };
  const k = prefix() + reportId;
  try {
    localStorage.setItem(k, JSON.stringify(r));
  } catch {
    volatile.set(k, r);
  }
  signal();
  return sendReport(k, r, callId !== lab.callId);
}
export function retryPending() {
  if (!lab.actor || !navigator.onLine) return;
  try {
    for (const [k, r] of pending()) {
      if (!inFlight.has(k)) void sendReport(k, r, true).catch(() => {});
    }
  } catch {
    signal();
  }
}
