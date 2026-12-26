// Only loaded sessions launched by the local test server can exchange media.
import type { ChannelAction, ChannelData, ChannelView } from './channel-model';
type Request = Record<string, unknown>;
export const lab = {
  actor: '',
  callId: '',
  room: '',
  parent: '',
  session: '',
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
  if (!response.ok) {
    if (response.status === 409) {
      const detail = await response.json().catch(() => null);
      if (detail?.code === 'admin-view-required') throw Error('admin-view-required');
    }
    throw Error('lab ' + response.status);
  }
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
    'standard:events',
  ].includes(room) || /^standard:(meet|events)\/session\/(event-)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/.test(room);

export function sessionRoom(parent: string, session = '') {
  if (!session) return parent;
  const room = parent + '/session/' + session;
  if (!/^(event-)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/.test(session) || (lab.actor && !supports(room))) throw Error('scope');
  return room;
}
export interface LabChannelSnapshot {
  room: string; actor: string; version: number; serverVersion: number;
  members: string[]; canWrite: boolean; view: ChannelView; channel: ChannelData;
  policy?: Record<string, unknown>; roles?: {id: string; name: string; members: string[]}[];
}
function channelRequest(room: string, data: Request): Promise<LabChannelSnapshot> {
  if (!lab.actor || !['standard:meet', 'standard:events'].includes(room)) return Promise.reject(Error('scope'));
  return request({ op: 'channel', room, ...data }).then(result => {
    if (result.room !== room || result.actor !== lab.actor || !Number.isSafeInteger(result.serverVersion) || !result.view) throw Error('lab identity');
    return result;
  });
}
export function labSessionSnapshot(room: string) {
  return channelRequest(room, { action: 'snapshot' });
}
export function labSessionAction(room: string, data: ChannelAction | Record<string, unknown>, operation: string, version?: number) {
  return channelRequest(room, { action: 'action', data, operation, ...(version !== undefined && { version }) });
}
