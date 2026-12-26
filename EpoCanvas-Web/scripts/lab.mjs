// Synthetic principals, loopback only. No production sessions or ECIPC extensions.
import { createServer } from 'node:http';
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { homedir } from 'node:os';
import { mailbox } from './lab-mail.mjs';
import { ledger } from './lab-ledger.mjs';
import { channelSessions, channelParent, splitChannelScope } from './lab-channel-sessions.mjs';
if (process.env.ECCP_PRODUCT_PROFILE === 'production') throw Error('NC-003');
process.umask(0o077);
const root = process.env.EPO_LAB_DIR || join(homedir(), '.epo-lab-g');
const journal = ledger(
  root,
  process.env.EPO_LAB_WITNESS || join(homedir(), '.epo-lab-g-witness'),
  process.env.EPO_LAB_ARCHIVE || undefined,
);
const token = () => randomBytes(24).toString('hex');
const ids = ['alex', 'maya', 'grace'];
const rooms = new Map([
  ['standard:alex/maya', ids.slice(0, 2)],
  ['standard:alex/grace', [ids[0], ids[2]]],
  ['standard:walk', ids],
  ['standard:meet', ids],
  ['standard:events', ids],
]);
const mail = mailbox(
  root,
  process.env.EPO_LAB_WITNESS || join(homedir(), '.epo-lab-g-witness'),
  rooms,
);
const launch = new Map(),
  sessions = new Map(),
  active = new Map();
const port = Number(process.env.PORT || 4292),
  host = '127.0.0.1:' + port;
// An unmatched start in a previous process is an interruption, never a normal exit.
for (const [room, rows] of journal.verify()) {
  const pending = new Map();
  for (const f of rows) {
    if (['invite', 'accept', 'join'].includes(f.event))
      pending.set(f.actor, f.callId);
    if (
      ['leave', 'peer-left', 'declined', 'timeout', 'server-stop', 'blocked'].includes(
        f.event,
      )
    )
      pending.delete(f.actor);
  }
  for (const [actor, id] of pending)
    journal.append(room, actor, 'server-stop', '', id);
}
const channels = channelSessions(root, journal);
const privateRoom = room => rooms.has(room) && room.includes('/');
const changes = new Set(
  'call policy send recall edit delete vote react pin role rename member icon publishCover poll-closed interrupted move resource-join resource-leave create consent'.split(
    ' ',
  ),
);
const actions = new Set(
  'stage video audio call chat focus grid width mic cam screen hidden resume output policy send recall edit delete vote react interrupted blocked end share network'.split(
    ' ',
  ),
);
function end(a, event = 'leave') {
  const r = active.get(a);
  if (!r) return;
  journal.append(r.room, a, event, '', r.callId);
  active.delete(a);
  for (const b of active.values()) b.q = b.q.filter((p) => p.nonce !== r.nonce);
  if (privateRoom(r.room))
    for (const [id, b] of active) if (b.room === r.room) end(id, 'peer-left');
}
function retireDenied() {
  for (const [actor, call] of active) {
    if (!channelParent(call.parent)) continue;
    try {
      channels.admitted(actor, call.parent, call.session, true);
      if ((call.media.audio && !channels.mediaAllowed(actor, call.parent, 'SPEAK')) ||
          ((call.media.video || call.media.screen) && !channels.mediaAllowed(actor, call.parent, 'STREAM'))) throw 403;
    } catch { end(actor, 'blocked'); }
  }
}
function handle(b, req) {
  if (b.op === 'enter') {
    const actor = launch.get(b.key);
    if (!actor) throw 403;
    launch.delete(b.key);
    const key = token();
    sessions.set(key, actor);
    return { actor, key, publicKey: journal.publicKey };
  }
  const actor = sessions.get(req.headers.authorization);
  if (!actor) throw 403;
  const { op } = b;
  let room = b.room, me = active.get(actor);
  if (op === 'mail') return mail(actor, b);
  if (op === 'channel') {
    try { return channels.handle(actor, b); }
    finally { retireDenied(); }
  }
  if (op === 'poll') {
    channels.touch(actor);
    retireDenied();
    me = active.get(actor);
    if (me) me.at = Date.now();
    const invites = [...active]
      .filter(
        ([id, x]) =>
          !me &&
          id !== actor &&
          privateRoom(x.room) &&
          rooms.get(x.room).includes(actor) &&
          !x.paired,
      )
      .map(([id, x]) => ({ id, room: x.room, video: x.video, nonce: x.nonce }));
    const peers = [...active]
      .filter(([id, x]) => me && x.room === me.room && actor !== id)
      .map(([id, x]) => ({ id, nonce: x.nonce, media: x.media }));
    return { invites, peers, nonce: me?.nonce, room: me?.room, parent: me?.parent, session: me?.session, packets: me?.q.splice(0) || [] };
  }
  channels.sweep();
  retireDenied();
  me = active.get(actor);
  const parsed = splitChannelScope(room), parent = parsed?.parent || room;
  let session = parsed?.session || b.session || '';
  if (channelParent(parent)) {
    if (op === 'join') {
      if (parsed || typeof session !== 'string' || !session) throw 403;
      room = channels.admitted(actor, parent, session, true).scope;
    } else if (parsed) {
      if (op === 'history') return channels.history(actor, room);
      channels.history(actor, room);
    } else if (op === 'history' || op === 'event') {
      channels.handle(actor, { room: parent, action: 'snapshot' });
    } else throw 403;
  } else {
    if (!rooms.get(room)?.includes(actor) || session) throw 403;
    session = '';
  }
  if (op === 'history') return journal.verify().get(room) || [];
  const other = [...active.values()].find((x) => x.room === room);
  if (op === 'join' || op === 'decline') {
    if (me) {
      journal.append(
        room,
        actor,
        'busy',
        'failed',
        me.room === room ? me.callId : randomBytes(12).toString('hex'),
      );
      throw 409;
    }
    if (privateRoom(room)) {
      if (
        (other?.nonce || '') !== (b.invite || '') ||
        (op === 'decline' && !other)
      ) {
        journal.append(
          room,
          actor,
          'expired-invite',
          'failed',
          other?.callId || randomBytes(12).toString('hex'),
        );
        throw 409;
      }
      if (op === 'decline') {
        journal.append(room, actor, 'reject', '', other.callId);
        end(other.actor, 'declined');
        return {};
      }
    } else if (op === 'decline') throw 403;
    const entry = {
      actor,
      room,
      parent,
      session,
      nonce: token(),
      callId: other?.callId || randomBytes(12).toString('hex'),
      paired: !!other,
      video: !!b.video,
      media: {},
      q: [],
      atStart: Date.now(),
      at: Date.now(),
    };
    journal.append(
      room,
      actor,
      privateRoom(room) ? (other ? 'accept' : 'invite') : 'join',
      b.video ? 'video' : 'audio',
      entry.callId,
    );
    if (other) other.paired = true;
    active.set(actor, entry);
    return { nonce: entry.nonce, callId: entry.callId, room, parent, session };
  }
  if (op === 'event') {
    if (
      (!actions.has(b.event) && !changes.has(b.event)) ||
      typeof b.value !== 'string' ||
      !/^($|true|false|ok|failed|alex|maya|grace|20%|28%|36%|[0-9]{1,8} s|connected|disconnected|closed)$/.test(
        b.value,
      )
    )
      throw 400;
    // Only the authenticated actor can re-deliver an observation from a
    // previously admitted call. Never restore a session or media privileges.
    let recovered = false;
    if (b.reportId !== undefined) {
      if (
        typeof b.reportId !== 'string' ||
        !/^[a-f0-9]{32}$/.test(b.reportId) ||
        typeof b.callId !== 'string' ||
        !/^[a-f0-9]{24}$/.test(b.callId)
      )
        throw 400;
      const rows = journal.verify().get(room) || [];
      const match = rows.find(
        (f) => f.actor === actor && f.reportId === b.reportId,
      );
      if (match) {
        if (
          match.event !== b.event ||
          match.value !== b.value ||
          match.callId !== b.callId
        )
          throw 409;
        return match;
      }
      const joined = (who) =>
        rows.some(
          (f) =>
            f.origin === 'server' &&
            f.actor === who &&
            f.callId === b.callId &&
            ['invite', 'join', 'accept'].includes(f.event),
        );
      if (!joined(actor) || (b.event === 'focus' && !joined(b.value)))
        throw 403;
      recovered = b.retry === true;
      if (!recovered && me?.callId !== b.callId) throw 403;
    }
    if (
      !recovered &&
      !changes.has(b.event) &&
      (!me || me.room !== room || b.nonce !== me.nonce)
    )
      throw 403;
    if (!recovered && b.event === 'focus' && active.get(b.value)?.room !== room)
      throw 400;
    if (['width', 'focus', 'network', 'end', 'blocked'].includes(b.event)) {
      const valid = {
        width: /^(20|28|36)%$/,
        focus: /^(alex|maya|grace)$/,
        network: /^(connected|disconnected|failed|closed)$/,
        end: /^\d{1,8} s$/,
        blocked: /^\d{1,8} s$/,
      };
      if (!valid[b.event].test(b.value)) throw 400;
    } else if (changes.has(b.event)) {
      if (!['ok', 'failed', ''].includes(b.value)) throw 400;
    } else if (!['true', 'false', 'failed', ''].includes(b.value)) throw 400;
    if (recovered)
      return journal.append(
        room,
        actor,
        b.event,
        b.value,
        b.callId,
        'recovered',
        b.reportId,
      );
    if (me?.room === room && b.nonce !== me.nonce) throw 403;
    const scope =
      me?.room === room
        ? me.callId
        : b.event === 'call'
          ? randomBytes(12).toString('hex')
          : '';
    return journal.append(
      room,
      actor,
      b.event,
      b.value,
      scope,
      'client',
      b.reportId,
    );
  }
  if (!me || me.room !== room || me.nonce !== b.nonce) throw 403;
  if (op === 'leave') {
    end(actor);
    return {};
  }
  if (op === 'media') {
    if (![b.audio, b.video, b.screen].every((v) => typeof v === 'boolean'))
      throw 400;
    if (channelParent(parent) && ((b.audio && !channels.mediaAllowed(actor, parent, 'SPEAK')) ||
      ((b.video || b.screen) && !channels.mediaAllowed(actor, parent, 'STREAM')))) throw 403;
    journal.append(
      room,
      actor,
      'media-state',
      [b.audio ? 'mic' : '', b.video ? 'cam' : '', b.screen ? 'screen' : '']
        .filter(Boolean)
        .join(' + ') || 'off',
      me.callId,
    );
    me.media = { audio: !!b.audio, video: !!b.video, screen: !!b.screen };
    for (const b of active.values())
      b.q = b.q.filter(
        (p) =>
          p.nonce !== me.nonce ||
          (p.kind === 'audio'
            ? me.media.audio
            : me.media.screen || me.media.video),
      );
    return {};
  }
  if (op === 'packets') {
    if (!Array.isArray(b.targets) || b.targets.length > ids.length) throw 400;
    if (!Array.isArray(b.batch) || b.batch.length > 24) throw 400;
    for (const packet of b.batch) {
      if (
        !['audio', 'video'].includes(packet.kind) ||
        !['key', 'delta'].includes(packet.type) ||
        !Number.isSafeInteger(packet.ts) ||
        typeof packet.data !== 'string' ||
        packet.data.length > 320000
      )
        throw 400;
    }
    for (const receiver of active.values()) {
      if (
        receiver === me ||
        receiver.room !== room ||
        !b.targets?.includes(receiver.nonce)
      )
        continue;
      receiver.q.push(
        ...b.batch
          .filter((p) =>
            p.kind === 'audio'
              ? me.media.audio
              : me.media.video || me.media.screen,
          )
          .map(({ kind, ts, type, data }) => ({
            from: actor,
            nonce: me.nonce,
            kind,
            ts,
            type,
            data,
          })),
      );
      while (receiver.q.length > 50) receiver.q.shift();
    }
    return {};
  }
  throw 400;
}
setInterval(() => {
  try { channels.sweep(); retireDenied(); }
  catch { for (const actor of active.keys()) { try { end(actor, 'blocked'); } catch { active.delete(actor); } } }
  for (const [id, x] of active)
    if (
      Date.now() - x.at > 18000 ||
      (!x.paired && privateRoom(x.room) && Date.now() - x.atStart > 60000)
    ) {
      try {
        end(id, 'timeout');
      } catch {
        console.error('Journal unavailable');
      }
    }
}, 2000).unref();
createServer(async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Content-Security-Policy', "frame-ancestors 'none'");
  try {
    if (req.headers.host !== host) throw 403;
    if (req.method === 'GET') {
      const path = req.url === '/' ? 'index.html' : req.url.slice(1);
      if (path !== 'index.html' && !/^assets\/[A-Za-z0-9_.-]+$/.test(path))
        throw 404;
      const mime = {
        html: 'text/html; charset=utf-8',
        js: 'text/javascript',
        css: 'text/css',
        webp: 'image/webp',
        png: 'image/png',
        gif: 'image/gif',
        ogg: 'audio/ogg',
        webm: 'video/webm',
        woff2: 'font/woff2',
      };
      const buf = readFileSync(join('dist/isolated', path));
      res.setHeader(
        'Content-Type',
        mime[path.split('.').pop()] || 'application/octet-stream',
      );
      return res.end(buf);
    }
    if (
      req.method !== 'POST' ||
      req.url !== '/lab' ||
      req.headers.origin !== 'http://' + host ||
      req.headers['content-type'] !== 'application/json'
    )
      throw 403;
    let body = '';
    for await (const chunk of req) {
      body += chunk;
      if (body.length > 512000) throw 413;
    }
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(handle(JSON.parse(body), req)));
  } catch (e) {
    if (e?.status === 409 && e?.code === 'admin-view-required') {
      res.statusCode = 409;
      return res.end(JSON.stringify({ code: 'admin-view-required' }));
    }
    res.statusCode = typeof e === 'number' ? e : 503;
    res.end('{}');
  }
}).listen(port, '127.0.0.1', () => {
  for (const actor of ids) {
    const k = token();
    launch.set(k, actor);
    console.log(actor, 'http://' + host + '/#lab=' + k);
  }
});
