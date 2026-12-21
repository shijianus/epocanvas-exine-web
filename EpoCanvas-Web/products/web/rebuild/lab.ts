// Only loaded sessions launched by the local test server can exchange media.
type Request = Record<string, unknown>;
export const lab = {
  actor: '',
  callId: '',
  room: '',
  nonce: '',
  key: '',
  publicKey: '',
};
let queue: Promise<unknown> = Promise.resolve();
export async function request(body: Request) {
  const response = await fetch('/lab', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: lab.key },
    cache: 'no-store',
    keepalive: body.op === 'leave' || body.op === 'event',
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(5500),
  });
  if (!response.ok) throw Error('lab ' + response.status);
  return response.json();
}
export function ordered(body: Request) {
  const payload = { room: lab.room, nonce: lab.nonce, ...body };
  const next = queue.then(() => request(payload));
  queue = next.catch(() => undefined);
  return next;
}
export async function enter() {
  if (
    import.meta.env.MODE !== 'isolated' ||
    location.hostname !== '127.0.0.1' ||
    !location.hash.startsWith('#lab=')
  )
    return;
  const key = location.hash.slice(5);
  history.replaceState(null, '', '/');
  const result = await request({ op: 'enter', key });
  lab.publicKey = result.publicKey;
  lab.actor = result.actor;
  lab.key = result.key;
}
export const supports = (room: string) =>
  [
    'standard:alex/maya',
    'standard:alex/grace',
    'standard:walk',
    'standard:meet',
  ].includes(room);
