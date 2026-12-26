// Authoritative loopback-only channel sessions. No ECIPC or production bindings.
import { DatabaseSync } from 'node:sqlite';
import { createHash, randomUUID } from 'node:crypto';
import { join } from 'node:path';
import { applyChannelAction, projectChannel, activateDueEvents } from '../products/web/rebuild/channel-model.ts';

const principals = ['alex', 'maya', 'grace'];
const parents = ['standard:meet', 'standard:events'];
const uuid = '[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}';
const sessionPattern = new RegExp('^(?:event-)?' + uuid + '$');
const scopePattern = new RegExp('^(standard:(?:meet|events))/session/((?:event-)?' + uuid + ')$');
const capability = new Set(['VIEW_CHANNEL', 'CONNECT', 'send_messages', 'SPEAK', 'STREAM', 'CREATE_EVENTS', 'MANAGE_EVENTS']);
const ordinary = new Set(['VIEW_CHANNEL', 'CONNECT', 'send_messages', 'SPEAK', 'STREAM']);
const reject = (status = 403) => { throw status; };
export const channelParent = room => parents.includes(room);
export function splitChannelScope(scope) {
  const match = typeof scope === 'string' && scope.match(scopePattern);
  return match ? { parent: match[1], session: match[2] } : null;
}
export function channelScope(parent, session) {
  if (!channelParent(parent) || !sessionPattern.test(session)) reject(403);
  return parent + '/session/' + session;
}
const canonical = value => JSON.stringify(value);
const digest = value => createHash('sha256').update(canonical(value)).digest('hex');
const seed = (room) => ({
  id: room.slice(9), kind: 'channel', name: room.endsWith('meet') ? '會客空間' : '活動日曆',
  layout: room.endsWith('meet') ? 'voice' : 'event', admin: 'alex',
  members: [...principals], policy: {}, roles: [], version: 1, power: 25,
  messages: [], audit: [], canWrite: true, canIcon: false, unread: 0,
  channel: { revision: 1, rooms: [], events: [], posts: [] },
});

export function channelSessions(root, journal, options = {}) {
  const clock = options.clock || Date.now;
  const leaseMs = options.leaseMs || 18000;
  const db = new DatabaseSync(join(root, 'channel-sessions.db'));
  db.exec(`PRAGMA synchronous=FULL;
    CREATE TABLE IF NOT EXISTS channel_events(seq INTEGER PRIMARY KEY AUTOINCREMENT, operation TEXT UNIQUE NOT NULL, body TEXT NOT NULL, receipt TEXT NOT NULL);
    CREATE TRIGGER IF NOT EXISTS channel_stable BEFORE UPDATE ON channel_events BEGIN SELECT RAISE(ABORT,'append only'); END;
    CREATE TRIGGER IF NOT EXISTS channel_retain BEFORE DELETE ON channel_events BEGIN SELECT RAISE(ABORT,'append only'); END;`);
  const resources = new Map(parents.map(room => [room, seed(room)]));
  const seen = new Map(), receipts = new Map();
  let failed = false;
  function allowed(r, actor, key, at = clock()) {
    if (!r.members.includes(actor) || r.policy['ban:' + actor]) return false;
    if (key !== 'VIEW_CHANNEL' && (r.readOnly || r.policy['mute:' + actor] > at)) return false;
    const explicit = r.policy[actor + ':' + key] ?? r.policy['default:' + key];
    if (typeof explicit === 'boolean') return explicit;
    return ordinary.has(key) || (key === 'CREATE_EVENTS' && (actor === 'alex' || actor === 'grace')) ||
      (key === 'MANAGE_EVENTS' && actor === r.admin);
  }
  function context(r, actor, at, operation) {
    return { actor, now: at, id: operation, all: [...resources.values()],
      visible: value => allowed(value, actor, 'VIEW_CHANNEL', at),
      allowed: (value, person, key) => allowed(value, person, key, at),
      owner: (value, person) => value.admin === person && allowed(value, person, 'VIEW_CHANNEL', at),
    };
  }
  function retire(r, actors, at) {
    for (const room of r.channel.rooms) {
      if (room.ended) continue;
      const had = room.current.length;
      room.current = room.current.filter(actor => !actors.includes(actor));
      room.invited = room.invited.filter(actor => !actors.includes(actor));
      if (!room.current.includes(room.owner) && room.current.length) room.owner = room.current[0];
      if (had && !room.current.length && !room.event) { room.ended = at; room.invited = []; }
    }
  }
  function transition(r, actor, data, at, operation, system = false) {
    if (system) {
      if (data.action === 'system.tick') activateDueEvents(r, at);
      else if (data.action === 'system.retire') retire(r, data.members, at);
      else reject(400);
      r.channel.revision++; r.version++;
      return;
    }
    if (!allowed(r, actor, 'VIEW_CHANNEL', at)) reject();
    if (data.action === 'policy.update') {
      if (actor !== r.admin || !data.diff || Array.isArray(data.diff) || typeof data.diff !== 'object') reject();
      const entries = Object.entries(data.diff);
      if (!entries.length || entries.length > 32) reject(400);
      for (const [key, value] of entries) {
        const split = key.split(':');
        if (split.length !== 2) reject(400);
        if ((split[0] === 'default' || principals.includes(split[0])) && capability.has(split[1])) {
          if (value !== null && typeof value !== 'boolean') reject(400);
        } else if (split[0] === 'ban' && principals.includes(split[1])) {
          if (value !== null && typeof value !== 'boolean') reject(400);
        } else if (split[0] === 'mute' && principals.includes(split[1])) {
          if (value !== null && (!Number.isSafeInteger(value) || value < 0 || value > at + 31 * 86400000)) reject(400);
        } else reject(400);
      }
      for (const [key, value] of entries) {
        if (value === null) delete r.policy[key]; else r.policy[key] = value;
      }
      // transition runs against a clone before any receipt or state is committed.
      // Keep the single server administrator able to inspect and repair policy.
      if (!allowed(r, r.admin, 'VIEW_CHANNEL', at)) {
        throw Object.assign(new Error('admin-view-required'), { status: 409, code: 'admin-view-required' });
      }
      retire(r, principals.filter(person => !allowed(r, person, 'VIEW_CHANNEL', at) || !allowed(r, person, 'CONNECT', at)), at);
      r.channel.revision++; r.version++;
      return;
    }
    if (data.action === 'member.remove' || data.action === 'member.add') {
      if (actor !== r.admin || !principals.includes(data.member) || data.member === r.admin) reject();
      if (data.action === 'member.remove') {
        r.members = r.members.filter(person => person !== data.member);
        retire(r, [data.member], at);
      } else r.members = [...new Set([...r.members, data.member])];
      r.channel.revision++; r.version++;
      return;
    }
    if (!/^(room\.(claim|invite|join|leave|end|send|playback)|event\.(create|edit|rsvp|start|cancel|end))$/.test(data.action || '')) reject(400);
    try { applyChannelAction(r, data, context(r, actor, at, operation)); }
    catch (error) {
      if (typeof error === 'number') throw error;
      throw ({ denied: 403, lost: 403, conflict: 409, expired: 409, invalid: 400, unsupported: 400 })[error.message] || 400;
    }
  }
  function checked() {
    if (failed) reject(503);
    try {
      const rows = db.prepare('SELECT * FROM channel_events ORDER BY seq').all();
      const frames = [...journal.verify().values()].flat().filter(frame => frame.event === 'channel-state' && frame.origin === 'server');
      if (frames.length !== rows.length) throw Error('Incomplete channel state');
      const lookup = new Map(frames.map(frame => [frame.hash, frame]));
      for (const [index, row] of rows.entries()) {
        const body = JSON.parse(row.body), frame = lookup.get(row.receipt);
        if (row.seq !== index + 1 || canonical(body) !== row.body || body.operation !== row.operation || !frame ||
          frame.value !== digest(body) || frame.room !== body.room || frame.actor !== body.actor) throw Error('Channel receipt mismatch');
        lookup.delete(row.receipt);
      }
      if (lookup.size) throw Error('Channel rollback');
      return rows;
    } catch { failed = true; reject(503); }
  }
  function commit(room, actor, data, operation, system = false, expectedVersion) {
    const r = resources.get(room);
    if (!r) reject();
    const prior = receipts.get(operation);
    if (prior) {
      if (prior.room !== room || prior.actor !== actor || canonical(prior.data) !== canonical(data) || prior.system !== system) reject(409);
      return;
    }
    if (expectedVersion !== undefined && expectedVersion !== r.version) reject(409);
    checked();
    const at = clock(), next = structuredClone(r);
    transition(next, actor, data, at, operation, system);
    const body = { operation, room, actor, at, data, system };
    const frame = journal.append(room, actor, 'channel-state', digest(body));
    try {
      db.prepare('INSERT INTO channel_events(operation,body,receipt) VALUES(?,?,?)').run(operation, canonical(body), frame.hash);
    } catch { failed = true; reject(503); }
    resources.set(room, next); receipts.set(operation, body);
  }
  // Rebuild only from authenticated, ordered action receipts; never browser state.
  try {
    for (const row of checked()) {
      const body = JSON.parse(row.body), r = resources.get(body.room);
      if (!r || !principals.includes(body.actor)) reject(503);
      transition(r, body.actor, body.data, body.at, body.operation, body.system);
      receipts.set(body.operation, body);
    }
    // A process restart retires every ephemeral room lease before any read.
    for (const [room, r] of resources) {
      const members = [...new Set(r.channel.rooms.filter(r => !r.ended).flatMap(r => r.current))];
      if (members.length) commit(room, 'alex', { action: 'system.retire', members, reason: 'server-stop' }, randomUUID(), true);
    }
  } catch (error) { db.close(); throw error; }
  function advance() {
    checked();
    const at = clock();
    for (const [room, r] of resources) {
      const due = r.channel.events.some(event =>
        (event.status === 'scheduled' && event.startsAt <= at) ||
        (event.status === 'live' && event.startsAt + event.duration * 60000 <= at));
      if (due) commit(room, 'alex', { action: 'system.tick' }, randomUUID(), true);
      const current = resources.get(room);
      const expired = [...new Set(current.channel.rooms.filter(r => !r.ended).flatMap(r => r.current))]
        .filter(actor => !seen.has(actor) || at - seen.get(actor) > leaseMs);
      if (expired.length) commit(room, 'alex', { action: 'system.retire', members: expired, reason: 'timeout' }, randomUUID(), true);
    }
  }
  function authorize(actor, room) {
    const r = resources.get(room);
    if (!r || !principals.includes(actor) || !allowed(r, actor, 'VIEW_CHANNEL')) reject();
    return r;
  }
  function snapshot(actor, room) {
    const r = authorize(actor, room), view = projectChannel(r, context(r, actor, clock(), ''));
    return { room, actor, version: r.version, serverVersion: r.version, members: r.members.filter(person => allowed(r, person, 'VIEW_CHANNEL')),
      canWrite: allowed(r, actor, 'send_messages'), view,
      ...(actor === r.admin && { policy: structuredClone(r.policy), roles: [] }),
      channel: { revision: view.revision, posts: view.posts, rooms: [...view.rooms, ...view.ownHistory], events: view.events },
    };
  }
  return {
    handle(actor, request) {
      advance();
      if (!channelParent(request.room)) reject();
      authorize(actor, request.room);
      seen.set(actor, clock());
      if (request.action === 'snapshot') return snapshot(actor, request.room);
      if (request.action !== 'action' || !new RegExp('^' + uuid + '$').test(request.operation) || !request.data || typeof request.data !== 'object') reject(400);
      commit(request.room, actor, request.data, request.operation, false, request.version);
      return snapshot(actor, request.room);
    },
    touch(actor) { advance(); if (principals.includes(actor)) seen.set(actor, clock()); },
    sweep: advance,
    admitted(actor, parent, session, media = false) {
      const r = authorize(actor, parent), room = r.channel.rooms.find(room => room.id === session);
      if (!room || room.ended || !room.current.includes(actor)) reject();
      if (media && (!['voice', 'video'].includes(room.mode) || !allowed(r, actor, 'CONNECT'))) reject();
      return { scope: channelScope(parent, session), mode: room.mode };
    },
    history(actor, scope) {
      const parsed = splitChannelScope(scope);
      if (!parsed) reject();
      const r = authorize(actor, parsed.parent), session = r.channel.rooms.find(room => room.id === parsed.session);
      if (!session?.attended.includes(actor)) reject();
      return journal.verify().get(scope) || [];
    },
    mediaAllowed(actor, parent, key) { return allowed(authorize(actor, parent), actor, key); },
    close() { db.close(); },
  };
}
