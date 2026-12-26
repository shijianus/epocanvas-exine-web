import { lab, labSessionAction, labSessionSnapshot, type LabChannelSnapshot } from './lab';
import type { OrganizationChange } from '../../../shared/core-ports/organization-management';
import portraits from './art/people.webp';
import { SyntheticOwnerAdapter } from '../../../adapters/testing/synthetic-owner';
import { fresh, resource } from './fixtures';
import { ensureChannel, channelKind, canPublish, projectChannel, applyChannelAction, activateDueEvents } from './channel-model';
import {
  id,
  find,
  canSee,
  type Resource,
  type ExineClient,
  type Snapshot,
  type Request,
  type Media,
} from './port';
export const defaults: Record<string, boolean> = Object.fromEntries(
  [
    'VIEW_CHANNEL',
    'SEND_MESSAGES',
    'ADD_REACTIONS',
    'send_messages',
    'send_media',
    'send_photos',
    'send_plain',
    'send_docs',
    'send_reactions',
    'send_voices',
    'send_videos',
    'CONNECT',
    'SPEAK',
    'ATTACH_FILES',
    'send_stickers',
    'send_gifs',
    'send_audios',
    'send_polls',
    'pin_messages',
    'STREAM',
    'COMMENT_ANNOUNCEMENTS',
  ].map((k) => [k, true]),
);
// Non-dialable fixtures stay inside the isolated adapter, including exact-match lookup.
const cards: Record<string,{phone:string; birthday:string; music:string}> = {
  alex:{phone:'0000-000-001',birthday:'09/12',music:'河岸夜曲'},
  maya:{phone:'0000-000-002',birthday:'03/16',music:'小城午後'},
};
const baseKey = 'epo:rebuild1:isolated:5';
const wait = (n: number) => new Promise((r) => setTimeout(r, n));
const fail = (s: string): never => {
  throw Error(s);
};
// Publishing is an explicit channel capability. Ordinary send grants never confer it.
// Clearing an editor grant falls back to a silent announcement audience.
const noticeDefaults = { ...defaults, send_messages: false };
const rulesFor = (x: Resource): Record<string, boolean> =>
  x.kind === 'channel' && x.layout === 'notice' ? noticeDefaults : defaults;

export function allowed(x: Resource, me: string, k: string, now = Date.now()) {
  const p = x.policy,
    until = p['until:' + me],
    limited = !until || until > now;
  if (!x.members.includes(me) || p['ban:' + me]) return false;
  if (k !== 'VIEW_CHANNEL' && (x.readOnly || p['mute:' + me] > now))
    return false;
  if (
    k === 'send_messages' &&
    (p['power:' + me] ?? p.level ?? 0) < (p.postLevel ?? 0)
  )
    return false;
  const individual = limited ? p[me + ':' + k] : undefined;
  const role = x.roles.find(
    (r) => r.members.includes(me) && p[r.id + ':' + k] != null,
  );
  return (
    individual ??
    (role ? p[role.id + ':' + k] : undefined) ??
    p['default:' + k] ??
    rulesFor(x)[k] ??
    false
  );
}
function retireSessionAccess(all: Resource[]) {
  for (const channel of all) if (channel.kind === 'channel' && channel.channel) {
    const parent = channel.group && all.find(x => x.id === channel.group);
    for (const room of channel.channel.rooms) if (!room.ended) {
      const permitted = (person:string) => channel.members.includes(person) &&
        (!parent || (parent.members.includes(person) && !parent.policy['ban:' + person])) &&
        allowed(channel,person,'VIEW_CHANNEL') &&
        (!['voice','video'].includes(room.mode) || allowed(channel,person,'CONNECT'));
      const prior=room.current.length;
      room.current=room.current.filter(permitted);
      room.invited=room.invited.filter(permitted);
      if(!room.current.includes(room.owner)&&room.current.length) room.owner=room.current[0];
      if(prior&&!room.current.length&&!room.event) {room.ended=Date.now();room.invited=[];}
    }
  }
}
export function audience(p: Record<string, any>, key: string, viewer: string) {
  if (p['block:' + viewer]) return false;
  const direct = p['exceptions:' + key]?.[viewer];
  if (direct) return direct === 'yes';
  const audience = p[key] || 'contacts';
  return (
    audience === 'everyone' ||
    (audience === 'contacts' &&
      (p['friend:' + viewer] ?? (viewer === 'yuna' ? 'stranger' : 'yes')) ===
        'yes')
  );
}
export const sendKeys: Partial<Record<Media, string>> = {
  file: 'send_docs',
  photo: 'send_photos',
  movie: 'send_videos',
  text: 'send_plain',
  audio: 'send_voices',
  music: 'send_audios',
  gif: 'send_gifs',
  poll: 'send_polls',
  relay: 'send_polls',
};
export function isolated(me: string, scenario: string): ExineClient {
  const key =
    baseKey +
    (['history', 'directory'].includes(scenario) ? ':' + scenario : '');
  const owner = new SyntheticOwnerAdapter();
  const dispatch = owner.dispatch.bind(owner);
  // Only the fixed synthetic text sample is eligible. Never read local user files.
  owner.dispatch = async (action) => {
    const before = owner.getSnapshot();
    await dispatch(action);
    if (
      action.type === 'attachment-preview' &&
      before.attachment.stage === 'ready' &&
      before.attachment.format === 'text'
    ) {
      owner.publishPreviewText(
        'DEMO / TEST ONLY · <河濱> · 16:00',
        before.fence.disclosureGeneration,
        before.attachment.generation,
      );
    }
  };
  const device = me === 'alex' ? 'demo-win' : 'browser-' + me;
  owner.setTestPrincipal({
    accountId: me,
    displayName: me,
    deviceId: device,
    deviceName: 'Web',
  });
  function load(): ReturnType<typeof fresh> {
    const saved =
      JSON.parse(localStorage.getItem(key) || 'null') ||
      fresh(scenario === 'history');
    if (
      scenario === 'directory' &&
      !saved.all.some((a: Resource) => a.id === 'independent-garden')
    ) {
      // Use the existing community test case. No parent identifiers enter this device.
      saved.all.push({
        ...resource('independent-garden', 'herb-table', 'channel', 'maya'),
        members: ['alex', 'maya'],
        layout: 'text',
      });
    }
    // The original sample had a hard lock. Do not activate dormant grants
    // when loading an existing workspace. Let its owner opt in from Settings.
    const legacy = saved.all.find((x: Resource) =>
      x.id === 'announce' && x.kind === 'channel' && x.layout === 'notice' && x.readOnly);
    if (legacy) {
      for (const k of Object.keys(legacy.policy)) {
        if (k.endsWith(':send_messages') && legacy.policy[k] === true)
          legacy.policy[k] = false;
      }
      delete legacy.readOnly;
      legacy.version++;
    }
    saved.covers ??= {};
    // Preserve ids/content while migrating the old media/show presentation to forums.
    // Only the pre-existing local editor role gains the equivalent explicit publisher grant.
    for (const channel of saved.all as Resource[]) if (channel.kind === 'channel') {
      if (channel.layout === 'media' || channel.layout === 'show') channel.layout = 'forum';
      const migrate = !channel.channel;
      ensureChannel(channel);
      if (migrate && channel.layout === 'notice') {
        if (channel.policy['editor:send_messages'] === true)
          channel.policy['editor:PUBLISH_ANNOUNCEMENTS'] ??= true;
        const discussionId = channel.id + ':discussion';
        if (!saved.all.some((room:Resource) => room.id === discussionId))
          saved.all.push({...resource(discussionId,channel.name+' · 留言','room',channel.admin),
            discussionOf:channel.id,group:channel.group,members:[...channel.members]});
        channel.channel!.discussion = {target:discussionId,hidden:true};
      }
      activateDueEvents(channel, Date.now());
    }
    if (!saved.all.some((x:Resource) => x.id === 'events')) {
      const events = fresh().all.find(x => x.id === 'events');
      if (events) saved.all.push(events);
    }
    for (const room of saved.all as Resource[]) if (room.discussionOf) {
      const source = saved.all.find((x:Resource) => x.id === room.discussionOf);
      room.members = source ? [...source.members] : [];
      room.group = source?.group;
    }
    // Upgrade existing test stores once, retaining user edits, ids and per-device state.
    if (!saved.views) {
      const samples = fresh().all;
      for (const t of saved.all as Resource[]) {
        const extra = samples
          .find((a) => a.id === t.id)
          ?.messages.filter((m) => m.id.startsWith('sample-'));
        if (
          !extra?.length ||
          !t.messages.length ||
          t.messages.some((m) => m.id.startsWith('sample-'))
        )
          continue;
        const offset = Math.min(
          0,
          t.messages[0].time - extra[extra.length - 1].time - 86400000,
        );
        t.messages.unshift(
          ...extra.map((m) => ({ ...m, time: m.time + offset })),
        );
      }
      saved.views = {};
    }
    // Before the last sample time of the day, future fixtures would mask
    // genuine new posts in the group preview. Shift the sample calendar as
    // one block, keeping the spacing, ids and actual user timestamps intact.
    const examples = (saved.all as Resource[]).flatMap(x =>
      x.messages.filter(m => !saved.done[m.sender + m.id] &&
        (m.id.startsWith('sample-') ||
          (m.id.startsWith(x.id) && /^\d+$/.test(m.id.slice(x.id.length))))));
    const latest = examples.reduce((max,m) => Math.max(max,m.time),0);
    const days = Math.ceil((latest - Date.now()) / 86400000);
    if (days > 0) for (const m of examples) m.time -= days * 86400000;
    retireSessionAccess(saved.all);
    return saved;
  }
  let db = load(),
    revoked = '',
    lost = '',
    offline = scenario === 'offline',
    once = scenario,
    epoch = 1;
  const listeners = new Set<() => void>(),
    notify = () => listeners.forEach((f) => f());
  const remote = new Map<string,LabChannelSnapshot>();
  const remoteDenied = new Set<string>();
  let disposed=false, refreshing=false;
  const remoteBound = (id:string) => lab.actor === me && !!lab.actor && scenario === 'normal' && ['meet','events'].includes(id);
  function acceptRemote(id:string, value:LabChannelSnapshot) {
    if(disposed || lab.actor !== me || value.actor !== me || value.room !== 'standard:'+id) fail('expired');
    if(value.serverVersion >= (remote.get(id)?.serverVersion ?? -1)) remote.set(id,value);
    remoteDenied.delete(id);
    notify();
  }
  function rejectRemote(id:string, e:unknown, reading=false) {
    const message=(e as Error)?.message || '';
    if(reading || !['lab 400','lab 403','lab 409','admin-view-required'].includes(message)) remote.delete(id);
    if(reading && message === 'lab 403') remoteDenied.add(id);
    notify();
  }
  async function refreshRemote() {
    if(refreshing || disposed || owner.getSnapshot().session.status !== 'unlocked') return;
    const ids=['meet','events'].filter(remoteBound);
    if(!ids.length) return;
    refreshing=true;
    const fence=epoch;
    await Promise.all(ids.map(async id=>{
      try {
        const value=await labSessionSnapshot('standard:'+id);
        if(!disposed&&fence===epoch) acceptRemote(id,value);
      } catch(e) {if(!disposed&&fence===epoch) rejectRemote(id,e,true);}
    }));
    refreshing=false;
  }
  function remoteError(e:unknown):never {
    const message=(e as Error)?.message || '';
    if(message==='expired' || (e as Error)?.name==='AbortError') throw e;
    if(message==='admin-view-required') throw Error(message);
    throw Error(message==='lab 403'?'denied':message==='lab 409'?'conflict':message==='lab 400'?'unsupported':message==='lab 503'?'blocked':'offline');
  }
  const save = () => {
    retireSessionAccess(db.all);
    try {
      localStorage.setItem(key, JSON.stringify(db));
    } catch {
      db = load();
      fail('quota');
    }
    notify();
  };
  const visible = (x: Resource): boolean =>
    (!remoteBound(x.id) || !remoteDenied.has(x.id)) &&
    (!x.discussionOf || db.all.some(source => source.id === x.discussionOf && !source.discussionOf && visible(source))) &&
    (remoteBound(x.id) || x.kind !== 'channel' || allowed(x, me, 'VIEW_CHANNEL')) &&
    x.id !== revoked &&
    (!x.group ||
      (x.group !== revoked &&
        db.all.some((a) => a.id === x.group && a.members.includes(me)))) &&
    (remoteBound(x.id) || (x.kind === 'chat' && x.id === 'alex'
      ? db.all.some(
          (peer) =>
            peer.id === me &&
            peer.kind === 'chat' &&
            peer.members.includes('alex'),
        )
      : x.members.includes(me))) &&
    (remoteBound(x.id) || !x.policy['ban:' + me]) &&
    (x.kind !== 'chat' ||
      (x.id !== me && (me === 'alex' || x.id === 'alex'))) &&
    !(me === 'grace' && x.id === 'design');
  const admin = (x: Resource) =>
    x.id !== lost && (x.admin === me || (x.id === 'harbor' && me === 'grace'));
  const ack = (x: Resource) => {
    const c = owner.getSnapshot().consent;
    return (
      !x.semi ||
      (c.channel === x.id &&
        c.acknowledged &&
        c.disclosure?.effectivePrivacyEpoch === String(epoch))
    );
  };
  function publishable(x: Resource) {
    return x.kind === 'chat'
      ? x.id === me
      : visible(x) &&
          admin(x) &&
          x.admin === me &&
          (x.kind === 'room' || x.kind === 'channel') &&
          ack(x);
  }
  function coverFields(x: Resource) {
    const rec = db.covers[x.id],
      self = x.id === me,
      personal = x.kind === 'chat';
    const own = db.prefs[x.id] || {};
    const allowedToRead = personal
      ? self ||
        (!db.prefs[me]?.['block:' + x.id] && audience(own, 'ProfileCover', me))
      : visible(x) && ack(x) && (rec?.scope === 'members' || publishable(x));
    return {
      ...(rec?.art && allowedToRead ? { cover: rec.art } : {}),
      ...(publishable(x)
        ? {
            coverRevision: rec?.revision ?? 0,
            coverScope: personal
              ? own.ProfileCover || 'contacts'
              : rec?.scope || 'members',
          }
        : {}),
    };
  }
  const reciprocal = (peer: string) =>
    db.prefs[me]?.readReceipts === true &&
    db.prefs[peer]?.readReceipts === true &&
    !db.prefs[me]?.['block:' + peer] &&
    !db.prefs[peer]?.['block:' + me];
  const direct = (id:string) =>
    audience(db.prefs[id] || {},'PhoneP2P',me) &&
    audience(db.prefs[me] || {},'PhoneP2P',id);
  function snapshot(): Snapshot {
    const { name, photo, bio, emoji, status, icon } = db.all.find(
      (y) => y.id === me,
    )!;
    const prefs = {
      ...db.prefs[me],
      profile: {
        name,
        photo,
        bio,
        emoji,
        status,
        icon,
        ...coverFields(db.all.find((y) => y.id === me)!),
      },
    } as Record<string, any>;
    const list = db.all.filter(x => visible(x) && !x.discussionOf).map((x) => {
      const source = x.id === 'alex' ? db.all.find((a) => a.id === me)! : x;
      const bound=remoteBound(x.id), authoritative=bound?remote.get(x.id):undefined;
      const permitted = bound ? !!authoritative?.view.canManage && x.id !== lost : admin(x);
      const policy: Record<string, any> = permitted
        ? { ...x.policy }
        : { level: x.policy.level, protect: x.policy.protect };
      if (x.kind === 'group' && x.policy.order)
        policy.order = x.policy.order.filter((k: string) =>
          db.all.some((a) => a.group === x.id && a.id === k && visible(a)),
        );
      const attribution = (key?:string) => {
        if (!key || (key!==me && (!audience(db.prefs[key] || {},'Forwards',me) || prefs['block:'+key]))) return;
        return db.all.find(a=>a.kind==='chat' && a.id===key)?.name;
      };
      const readableMessages = source.messages.filter(m => {
        if (m.recalled && prefs.hidden?.includes(m.id)) return false;
        if (source.kind === 'channel' && ['voice','event'].includes(channelKind(source))) return false;
        if (!m.announcement) return true;
        const origin = db.all.find(a => a.id === m.announcement!.source && visible(a));
        return !!origin?.messages.some(post => post.id === m.announcement!.post && canSee(post, me));
      });
      const messages = readableMessages.map(
        ({ readByPeer: _read, unreadHere: _unread, attribution: author, forwardFrom: _src, ...m }) =>
          canSee(m, me)
            ? {
                ...m,
                ...(author && {attribution:attribution(author)}),
                deleted: Object.fromEntries(
                  Object.entries(m.deleted || {}).filter(
                    ([k, v]) => k === me || v > 0,
                  ),
                ),
              }
            : {
                id: m.id,
                time: m.time,
                sender: m.sender,
                deleted: m.deleted,
                recalled: m.recalled,
                type: 'text' as const,
                text: '',
              },
      );
      const audienceOf = (field: string) =>
        x.kind !== 'chat' || (!prefs['block:'+x.id] && audience(db.prefs[x.id] || {}, field, me));
      for (const m of messages)
        if (m.sender === me && db.done[me + m.id] === x.id && canSee(m, me))
          Object.assign(m, { acceptedLocally: true });
      // Views stay private. Only authenticated local sends can acquire a shared mark.
      const views = db.views[me]?.[source.id] || {};
      const incoming = messages.filter((m) => m.sender !== me && canSee(m, me));
      const seeded = new Set(
        incoming
          .filter((m) => !db.done[m.sender + m.id])
          .slice(-x.unread || Infinity)
          .map((m) => m.id),
      );
      let unread = 0;
      for (const m of incoming) {
        if (!views[m.id] && (seeded.has(m.id) || db.done[m.sender + m.id])) {
          Object.assign(m, { unreadHere: true });
          unread++;
        }
      }
      if (x.kind === 'chat' && reciprocal(x.id))
        for (const m of messages)
          if (
            m.sender === me &&
            db.done[me + m.id] === x.id &&
            canSee(m, me) &&
            db.views[x.id]?.[source.id]?.[m.id] === 2
          )
            Object.assign(m, { readByPeer: true });
      return {
        ...x,
        channel: undefined,
        ...(x.kind !== 'chat' && { memberCards: (bound ? authoritative?.members || [] : x.members).flatMap(person => {
          if(!bound && (!allowed(x,person,'VIEW_CHANNEL') || (x.group && !db.all.some(parent=>parent.id===x.group && parent.members.includes(person) && !parent.policy['ban:'+person])))) return [];
          const profile=db.all.find(candidate=>candidate.kind==='chat' && candidate.id===person);
          if(!profile) return [];
          const showPhoto=person===me || (!prefs['block:'+person] && audience(db.prefs[person] || {},'ProfilePhoto',me));
          return [{id:person,kind:'chat' as const,name:profile.name,...(showPhoto && {photo:profile.photo,icon:profile.icon})}];
        }) }),
        ...(x.kind === 'channel' && { channelView: bound ? authoritative?.view : projectChannel(x, {
          actor: me, now: Date.now(), id: '', all: db.all, visible,
          allowed: (r, actor, key) => r.id !== lost && allowed(r, actor, key),
          owner: (r, actor) => r.id !== lost && r.admin === actor,
        }) }),
        unread,
        ...(bound && {version:authoritative?.version ?? 0,members:authoritative?.members || []}),
        ...coverFields(x),
        ...(x.kind === 'chat' ? {
          members:[me,x.id],directAllowed:direct(x.id),
          discoverable:audienceOf('AddedByPhone'),
          publicDetails: cards[x.id] ? {
            ...(audienceOf('PhoneNumber') && {phone:cards[x.id].phone}),
            ...(audienceOf('Birthday') && {birthday:cards[x.id].birthday}),
            ...(audienceOf('SavedMusic') && {music:cards[x.id].music}),
          } : undefined,
        } : {localHelp:{
          enabled:!!x.policy.commands && (x.policy.rules || []).filter((rule:{cmd:string}) =>
            rule.cmd.trim()==='/help').every((rule:{role:string}) =>
              x.roles.some(role=>role.id===rule.role && role.members.includes(me))),
          mentions:!!x.policy.bot,
          role:x.roles.find(y=>y.members.includes(me))?.name
        }}),
        ...(!audienceOf('About') && { bio: '' }),
        ...((!audienceOf('StatusTimestamp') ||
          (x.kind === 'chat' && !audience(prefs, 'StatusTimestamp', x.id))) && {
          status: '',
          emoji: '',
        }),
        ...(!audienceOf('ProfilePhoto') && {
          photo: undefined,
          icon: undefined,
        }),
        power: x.policy['power:' + me] ?? x.policy.level,
        defaults: rulesFor(x),
        policy:bound ? {...(authoritative?.policy || {}),level:25} : policy,
        roles:bound ? authoritative?.roles || [] : permitted ? x.roles : [],
        audit:bound ? [] : permitted ? x.audit : [],
        messages,
        admin: permitted ? me : '',
        canIcon:
          !bound && permitted && me === x.admin && ['room', 'channel'].includes(x.kind),
        canWrite:
          (bound ? !!authoritative?.canWrite : source.kind === 'channel' && channelKind(source) === 'notice'
            ? x.id !== lost && canPublish(source, me, allowed) && (source.admin === me || allowed(source, me, 'send_messages')) && !source.readOnly && !(source.policy['mute:' + me] > Date.now())
            : allowed(source, me, 'send_messages')) &&
          ack(x) &&
          !prefs['block:' + x.id] &&
          !db.prefs[x.id]?.['block:' + me],
      };
    });
    for (const parent of list.filter((a) => a.kind === 'group'))
      parent.unread = list.reduce(
        (n, c) => n + (c.group === parent.id ? c.unread : 0),
        0,
      );
    const roster = Object.fromEntries(
      list
        .filter((a) => a.canWrite)
        .map((a) => [
          a.id,
          a.members.slice(0, 6).map((id, i) => ({
            id,
            activity: (
              [undefined, 'mid', 'high', 'muted', undefined, 'silent'] as const
            )[i],
            network: i === 4 ? ('weak' as const) : undefined,
          })),
        ]),
    );
    return {
      list,
      coverEditing: true,
      testCase: ['history', 'directory'].includes(scenario)
        ? scenario
        : 'standard',
      ...(scenario === 'directory' && list.some((x) => x.id === 'harbor')
        ? {
            directory: [{ group: 'harbor', name: 'open-call' }],
            references: list.some(
              (x) =>
                x.id === 'design' &&
                x.group === 'harbor' &&
                x.space !== '日常交流',
            )
              ? [{ id: 'design', space: '日常交流' }]
              : [],
          }
        : {}),
      portraits,
      prefs,
      device,
      me,
      roster,
      online: !offline,
      network: offline
        ? 'offline'
        : scenario === 'weak'
          ? 'weak'
          : scenario === 'poor'
            ? 'poor'
            : 'normal',
      incoming: once === 'incoming' ? list[0]?.id : undefined,
    };
  }
  function fault(s: string, r = 'design') {
    // Fault injection stays inside the isolated adapter and cannot grant authority.
    const state = owner.getSnapshot();
    if (
      s === 'runtime-blocked' ||
      s === 'unqualified' ||
      s === 'update-required' ||
      s === 'update-rejected'
    )
      void owner.dispatch({ type: 'fault', name: 'release', value: s });
    if (s === 'stale')
      void owner.dispatch({ type: 'fault', name: 'policy', value: 'stale' });
    if (s === 'hardened' || s === 'recovery')
      void owner.dispatch({ type: 'fault', name: 'ssr', value: s });
    if (s === 'pair-drop-result' && state.pairing.stage === 'ready')
      void owner.dispatch({ type: 'pair-drop-result' });
    if (s === 'pair-expire' && state.session.status === 'bootstrap')
      void owner.dispatch({ type: 'pair-expire' });
    if (s === 'no-uv' || s === 'uv')
      void owner.dispatch({ type: 'fault', name: 'uv', value: s === 'uv' });
    if (s === 'revoke') {
      revoked = r;
      delete db.prefs[me]?.['draft:' + r];
      owner.retireTestAuthority();
    }
    if (s === 'lose') lost = r;
    if (s === 'epoch') {
      epoch++;
      owner.setTestConsentContext('intro', {
        effectivePrivacyEpoch: String(epoch),
        postureEventId: 'event-' + epoch,
        revision: 'group-semipublic-risk-v2',
      });
      delete db.prefs[me]?.['draft:intro'];
    }
    if (s === 'online' || s === 'offline') {
      offline = s === 'offline';
      void owner.dispatch({ type: 'fault', name: 'offline', value: offline });
    }
    if (s === 'revoke' || s === 'epoch') {
      save();
    }
    once = s;
    notify();
  }
  // A launch-time loss has no target yet. Explicit fault events still retire
  // the named resource immediately. Reading a room must not consume this test.
  if (scenario !== 'lose') fault(scenario === 'revoke' ? 'normal' : scenario);
  owner.setTestConsentContext('intro', {
    effectivePrivacyEpoch: '1',
    postureEventId: 'event-1',
    revision: 'group-semipublic-risk-v2',
  });
  const onStorage = (e: StorageEvent) => {
    if (e.key === key || e.key === null) {
      db = load();
      notify();
    }
  };
  const events = (e: Event) => {
    const a = (e as CustomEvent).detail;
    fault(a.scenario, a.resource);
  };
  window.addEventListener('epo-scenario', events);
  window.addEventListener('storage', onStorage);
  const tick = setInterval(() => {
    owner.tick();
    const due = db.all.some(x => x.kind === 'channel' && x.channel?.events.some(ev =>
      (ev.status === 'scheduled' && ev.startsAt <= Date.now()) ||
      (ev.status === 'live' && ev.startsAt + ev.duration * 60000 <= Date.now())));
    if (due) { db = load(); save(); }
  }, 500);
  const remoteTick=setInterval(()=>void refreshRemote(),1500);
  const sub = owner.subscribe(notify);
  const client: ExineClient = {
    owner,
    snapshot,
    markViewed(resource, ids) {
      if (owner.getSnapshot().session.status !== 'unlocked') return;
      db = load();
      const target = snapshot().list.find((a) => a.id === resource);
      if (!target || target.kind === 'group' || !ack(target)) return;
      const source = resource === 'alex' ? me : resource;
      const views = ((db.views[me] ??= {})[source] ??= {});
      let changed = false;
      for (const m of target.messages) {
        if (!m.unreadHere || !ids.includes(m.id) || views[m.id]) continue;
        views[m.id] =
          target.kind === 'chat' && !offline && reciprocal(resource) ? 2 : 1;
        changed = true;
      }
      if (changed) save();
    },
    subscribe(f) {
      listeners.add(f);
      return () => listeners.delete(f);
    },
    async search(q, k, t, src, d, page, signal) {
      await wait(scenario === 'slow' ? 1500 : 110);
      signal.throwIfAborted();
      const view=snapshot();
      const results=find(view,q,k,t,src,d,page);
      if (!t && !d && page===1 && (!k || k==='chat')) {
        const peer=view.list.find(x=>x.discoverable && (!src || src===x.id) && cards[x.id]?.phone===q);
        if(peer && !results.some(y=>y.resource===peer.id && !y.anchor)) results.unshift({resource:peer.id});
      }
      return results;
    },
    async upload(file, r, signal) {
      if (file.size > 1500000) fail('quota');
      if (
        !owner.authorizesBusiness() ||
        !snapshot().list.find((x) => x.id === r)?.canWrite
      )
        fail('denied');
      const type: Media =
        file.name === 'voice.webm'
          ? 'audio'
          : file.type === 'image/gif'
            ? 'gif'
            : /^image\/(jpeg|png|webp)$/.test(file.type)
              ? 'photo'
              : file.type.startsWith('audio/')
                ? 'music'
                : file.type.startsWith('video/')
                  ? 'movie'
                  : 'file';
      const url = await new Promise<string>((ok, no) => {
        const fr = new FileReader();
        fr.onload = () => ok(String(fr.result));
        fr.onerror = no;
        fr.readAsDataURL(file);
      });
      signal.throwIfAborted();
      return { url, bytes: file.size, type };
    },
    async reconcile(op) {
      await wait(200);
      return offline ? 'unknown' : db.done[me + op] ? 'accepted' : 'absent';
    },
    async submit(a: Request, signal?: AbortSignal) {
      const r = a.resource,
        fence = epoch;
      if (a.actor !== me || a.device !== device) fail('denied');
      if (a.type !== 'prefer') await wait(scenario === 'slow' ? 2200 : 330);
      signal?.throwIfAborted();
      if (fence !== epoch || owner.getSnapshot().session.status !== 'unlocked')
        fail('expired');
      const { faults } = owner.getSnapshot();
      if (['runtime-blocked', 'unqualified'].includes(faults.release))
        fail('blocked');
      if (a.type !== 'prefer' && !owner.authorizesBusiness())
        fail(offline ? 'offline' : 'blocked');
      db = load();
      const p = (db.prefs[me] ??= {});
      if (a.type === 'prefer') {
        for (const k in a.data.diff)
          if (
            k.startsWith('draft:') &&
            a.data.diff[k] &&
            !snapshot().list.some((x) => x.id === k.slice(6) && x.canWrite)
          )
            fail('denied');
        // Legacy local covers are never promoted by preference writes.
        const patch = a.data.diff;
        if (Object.keys(patch).some((k) => k.startsWith('cover:')))
          fail('denied');
        if (
          'ProfileCover' in patch &&
          patch.ProfileCover !== 'everyone' &&
          patch.ProfileCover !== 'contacts' &&
          patch.ProfileCover !== 'nobody'
        )
          fail('invalid');
        if (
          'exceptions:ProfileCover' in patch &&
          (!patch['exceptions:ProfileCover'] ||
            Object.values(patch['exceptions:ProfileCover']).some(
              (v) => !['', 'yes', 'no'].includes(String(v)),
            ))
        )
          fail('invalid');
        if ('ProfileCover' in patch || 'exceptions:ProfileCover' in patch) {
          const record = (db.covers[me] ??= {
            art: null,
            scope: 'contacts',
            revision: 0,
          });
          record.revision++;
          if (
            patch.ProfileCover === 'everyone' ||
            patch.ProfileCover === 'contacts' ||
            patch.ProfileCover === 'nobody'
          )
            record.scope = patch.ProfileCover;
        }
        if ('readReceipts' in patch) {
          if (typeof patch.readReceipts !== 'boolean') fail('invalid');
          if (!patch.readReceipts) {
            for (const [actor, threads] of Object.entries(db.views))
              for (const [peer, views] of Object.entries(threads))
                if (
                  actor === me ||
                  (me === 'alex' ? actor === peer : peer === me)
                )
                  for (const id of Object.keys(views)) views[id] = 1;
          }
        }
        Object.assign(p, a.data.diff);
        save();
        return r;
      }
      if (offline) fail('offline');
      if (!remoteBound(r) && db.done[me + a.op]) return db.done[me + a.op];
      if (once === 'reject' || once === 'failure') {
        const e = once;
        once = '';
        fail(e === 'reject' ? 'denied' : 'failed');
      }
      if (once === 'lose' && !lost && r &&
          ['policy','rename','move','icon','role','member','publishCover'].includes(a.type)) {
        fault('lose', r);
        once = '';
        fail('lost');
      }
      let x = db.all.find((y) => y.id === r);
      if (remoteBound(r) && a.type === 'publishCover') fail('unsupported');
      if (a.type === 'publishCover') {
        if (!x || !publishable(x) || lost === r || revoked === r)
          throw Error('denied');
        const current = db.covers[r]?.revision ?? 0;
        if (a.version !== current || once === 'conflict') {
          once = '';
          fail('conflict');
        }
        const { art, scope } = a.data;
        const personal = x.kind === 'chat';
        if (
          !(
            personal ? ['contacts', 'everyone', 'nobody'] : ['members', 'owner']
          ).includes(scope)
        )
          fail('denied');
        if (art !== null) {
          if (typeof art === 'string') {
            if (
              art.length > 900000 ||
              !/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+=*$/.test(art)
            )
              fail('invalid');
          } else if (
            !art ||
            ![art.shape, art.tone, art.seed].every(
              (n) => Number.isSafeInteger(n) && n >= 0,
            ) ||
            art.shape > 5 ||
            art.tone > 4
          )
            fail('invalid');
        }
        const clean =
          art && typeof art === 'object'
            ? { shape: art.shape, tone: art.tone, seed: art.seed }
            : art;
        db.covers[r] = { art: clean, scope, revision: current + 1 };
        if (personal) p.ProfileCover = scope;
        delete p['cover:' + r];
        db.done[me + a.op] = r;
        save();
        return r;
      }
      if (a.type === 'join') {
        const room = db.all.find((y) =>
          y.policy.links?.some((l: any) => l.code === a.data.code),
        );
        const link = room?.policy.links.find(
          (l: any) => l.code === a.data.code,
        );
        if (
          !room ||
          !link ||
          link.expiry < Date.now() ||
          link.used >= link.limit ||
          room.policy.pause ||
          room.policy['ban:' + me] ||
          (room.group && !db.all.some((y) => y.id === room.group && visible(y)))
        )
          throw Error('denied');
        if (!room.members.includes(me)) {
          if (link.approval || room.policy.approval) {
            room.policy['requestLink:' + me] = link.code;
            room.policy.requests = [
              ...new Set([...(room.policy.requests || []), me]),
            ];
            room.version++;
            save();
            return 'pending';
          }
          room.members.push(me);
          link.used++;
          room.version++;
        }
        db.done[me + a.op] = room.id;
        save();
        return room.id;
      }
      if (a.type === 'create') {
        if (
          a.data.kind === 'channel' &&
          (!x || !visible(x) || !admin(x) || x.kind !== 'group')
        )
          throw Error('denied');
        const n = resource(id(), a.data.name, a.data.kind, me);
        n.members = [me];
        if (n.kind === 'channel') {
          n.group = r;
          if (!['text','voice','forum','notice','event'].includes(a.data.layout || 'text')) fail('invalid');
          n.layout = a.data.layout || 'text';
          ensureChannel(n);
          n.space = a.data.space;
        }
        db.all.push(n);
        db.done[me + a.op] = n.id;
        save();
        return n.id;
      }
      if (a.type === 'profile') {
        const profile = db.all.find((y) => y.id === me)!;
        const { name, bio, emoji, icon } = a.data;
        Object.assign(profile, {
          name,
          bio,
          emoji,
          ...(icon !== undefined && { icon }),
        });
        save();
        return me;
      }
      if (!x || !visible(x)) throw Error('lost');
      const now = Date.now();
      if (a.type === 'accept') {
        if (!x.semi || !owner.getSnapshot().consent.requested) fail('expired');
        await owner.dispatch({ type: 'consent-confirm' });
        if (!ack(x)) fail('denied');
        return r;
      }
      if (remoteBound(r) && ['channelAction','policy','member'].includes(a.type)) {
        if (!ack(x) || lost === r) fail('denied');
        let data: Record<string,unknown>;
        if (a.type === 'channelAction') data=a.data;
        else if (a.type === 'policy') data={action:'policy.update',diff:a.data.diff};
        else if (a.type === 'member') {
          const {id:member,action}=a.data;
          if (action==='kick') data={action:'member.remove',member};
          else if (action==='approve') data={action:'member.add',member};
          else if (['ban','unban'].includes(action)) data={action:'policy.update',diff:{['ban:'+member]:action==='ban'}};
          else if (['mute','unmute'].includes(action)) data={action:'policy.update',diff:{['mute:'+member]:action==='mute'?now+3600000:0}};
          else fail('unsupported');
        } else return fail('unsupported');
        try {
          const result=await labSessionAction('standard:'+r,data!,a.op,a.version);
          signal?.throwIfAborted();
          if(fence!==epoch||owner.getSnapshot().session.status!=='unlocked') fail('expired');
          acceptRemote(r,result);
          return r;
        } catch(e) { rejectRemote(r,e); void refreshRemote(); return remoteError(e); }
      }
      if(remoteBound(r) && ['rename','role','icon','move','leave','publishCover'].includes(a.type)) fail('unsupported');
      if (a.type === 'channelAction') {
        if (!ack(x)) fail('denied');
        if (a.version !== undefined && a.version !== x.version) fail('conflict');
        applyChannelAction(x, a.data, { actor: me, now, id: a.op, all: db.all, visible,
          allowed: (r, actor, key) => r.id !== lost && allowed(r, actor, key),
          owner: (r, actor) => r.id !== lost && r.admin === actor });
        db.done[me + a.op] = r;
        save();
        return r;
      }
      if (a.type === 'call') {
        if(remoteBound(r)) {
          try {acceptRemote(r,await labSessionSnapshot('standard:'+r));}
          catch(e) {rejectRemote(r,e,true); return remoteError(e);}
          if(fence!==epoch||owner.getSnapshot().session.status!=='unlocked') fail('expired');
        }
        if (x.kind === 'channel') {
          if (!['voice','event'].includes(channelKind(x))) fail('denied');
          const rooms=remoteBound(r)?remote.get(r)?.view.rooms:x.channel?.rooms;
          const session = rooms?.find(room => room.id === a.data.session && !room.ended && room.current.includes(me));
          if (!session || !['voice','video'].includes(session.mode)) fail('denied');
        }
        if (
          x.kind === 'chat' &&
          a.data.action !== 'reject' &&
          (!direct(x.id) || !audience(db.prefs[x.id] || {}, 'PhoneCall', me))
        )
          fail('denied');
        if (a.data.action === 'reject') once = '';
        else if (x.kind === 'channel') {
          if (!snapshot().list.find(y => y.id === r)?.channelView?.canParticipate) fail('denied');
        } else if (
          !snapshot().list.find((y) => y.id === r)?.canWrite ||
          !allowed(x.id === 'alex' ? db.all.find(y=>y.id===me)! : x, me, 'CONNECT')
        ) fail('denied');
        once = '';
        return r;
      }
      if (a.type === 'leave') {
        if (x.admin === me && x.members.length > 1) fail('hierarchy');
        x.members = x.members.filter((y) => y !== me);
        delete p['draft:' + r];
        save();
        return r;
      }
      if (a.type === 'report') {
        p.reports = [
          ...(p.reports || []),
          { r, reason: a.data.reason, time: now },
        ];
        save();
        return r;
      }
      if (
        ['move', 'policy', 'rename', 'icon', 'role', 'member'].includes(a.type)
      ) {
        if (!admin(x) || x.kind === 'chat') fail('denied');
        if (once === 'conflict') {
          once = '';
          x.policy.level = 40;
          x.version++;
          save();
          fail('conflict');
        }
        if (a.version !== x.version) fail('conflict');
        let changes: string[] = [];
        switch (a.type) {
          case 'move': {
            const target = db.all.find(
              (y) => y.id === a.data.channel && y.group === r && visible(y),
            );
            if (x.kind !== 'group' || !target || !a.data.space.trim())
              throw Error('denied');
            target.space = a.data.space;
            target.version++;
            changes = ['space'];
            break;
          }
          case 'policy':
            for (const [k, v] of Object.entries(a.data.diff)) {
              if (
                ['__proto__', 'constructor', 'prototype'].includes(k) ||
                k.startsWith(me + ':') ||
                k.startsWith('ban:') ||
                k.startsWith('mute:') ||
                k.startsWith(x.admin + ':')
              )
                fail('hierarchy');
              if (
                (k === 'level' ||
                  k === 'postLevel' ||
                  k.startsWith('power:')) &&
                ((!(v === null && k.startsWith('power:')) &&
                  !Number.isInteger(v)) ||
                  Number(v) < 0 ||
                  Number(v) > 100 ||
                  me !== x.admin)
              )
                fail('hierarchy');
              if (k === 'privacyProposal') {
                const proposal = v as Extract<
                  OrganizationChange,
                  { kind: 'privacy-proposal' }
                >;
                if (
                  x.kind !== 'channel' ||
                  x.admin !== me ||
                  x.policy.privacyProposal ||
                  proposal?.kind !== 'privacy-proposal' ||
                  proposal.channelId !== x.id ||
                  proposal.target !== (x.semi ? 'group-e2ee' : 'semi-public') ||
                  typeof proposal.reason !== 'string' ||
                  !proposal.reason.trim() ||
                  proposal.reason.length > 256 ||
                  /[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/u.test(
                    proposal.reason,
                  )
                )
                  fail('denied');
                x.policy.privacyProposal = {
                  kind: proposal.kind,
                  target: proposal.target,
                  channelId: x.id,
                  reason: proposal.reason.trim(),
                };
                changes.push(k);
                continue;
              }
              if (k === 'order') {
                // Match the visible projection exactly. A partial projection may
                // permute its own slots but may never erase an undisclosed slot.
                if (x.kind !== 'group' || !Array.isArray(v))
                  throw Error('denied');
                const old: string[] = x.policy.order || [];
                const children = db.all
                  .filter((ch) => ch.group === x!.id)
                  .sort((a, b) => old.indexOf(a.id) - old.indexOf(b.id));
                const allowed = new Set(
                  children.filter(visible).map((ch) => ch.id),
                );
                if (
                  v.length !== allowed.size ||
                  new Set(v).size !== v.length ||
                  v.some((id) => !allowed.has(id))
                )
                  fail('conflict');
                let index = 0;
                x.policy.order = children.map((ch) =>
                  allowed.has(ch.id) ? v[index++] : ch.id,
                );
                changes.push('order');
                continue;
              }
              if (k === 'power:' + me || k === 'power:' + x.admin)
                fail('hierarchy');
              changes.push(
                k +
                  ' · ' +
                  JSON.stringify(x.policy[k] ?? null) +
                  ' → ' +
                  JSON.stringify(v),
              );
              if (v === null) delete x.policy[k];
              else x.policy[k] = v;
            }
            break;
          case 'icon':
            if (x.kind === 'group' || me !== x.admin) fail('denied');
            x.icon = a.data.icon;
            break;
          case 'rename':
            x.name = a.data.name;
            x.bio = a.data.bio;
            break;
          case 'role':
            if (
              me !== x.admin ||
              a.data.roles.some(
                (y) =>
                  y.members.includes(me) ||
                  y.members.some((k) => !x!.members.includes(k)) ||
                  !y.name.trim(),
              )
            )
              fail('hierarchy');
            x.roles = a.data.roles;
            changes = a.data.roles.map(
              (y) => y.name + ' · ' + y.members.length,
            );
            break;
          case 'member': {
            const { id: u, action } = a.data;
            if (
              u === x.admin ||
              u === me ||
              (u === 'grace' && x.kind === 'group') ||
              me !== x.admin
            )
              fail('hierarchy');
            if (action === 'approve') {
              const link = x.policy.links?.find(
                (l: any) => l.code === x!.policy['requestLink:' + u],
              );
              if (
                !link ||
                x.policy.pause ||
                link.used >= link.limit ||
                link.expiry < now ||
                !x.policy.requests?.includes(u) ||
                x.policy['ban:' + u] ||
                x.members.includes(u)
              )
                fail('expired');
              x.members.push(u);
              link.used++;
            }
            if (['approve', 'reject'].includes(action))
              x.policy.requests = x.policy.requests.filter(
                (n: string) => n !== u,
              );
            if (['kick', 'ban'].includes(action)) {
              x.members = x.members.filter((n) => n !== u);
              for (const role of x.roles)
                role.members = role.members.filter((n) => n !== u);
              delete db.prefs[u]?.['draft:' + r];
            }
            if (['ban', 'unban'].includes(action))
              x.policy['ban:' + u] = action === 'ban';
            if (['mute', 'unmute'].includes(action))
              x.policy['mute:' + u] = action === 'mute' ? now + 3600000 : 0;
            changes = [u + ' · ' + action];
            break;
          }
        }
        x.audit.unshift({ actor: me, time: now, type: a.type, changes });
        x.version++;
      } else {
        const thread = x.id === 'alex' ? db.all.find((a) => a.id === me)! : x;
        if (
          a.type !== 'delete' &&
          !snapshot().list.find((y) => y.id === r)?.canWrite
        )
          fail('denied');
        if (a.type === 'send') {
          if (x.kind === 'group' || x.discussionOf ||
            (x.kind === 'channel' && ['voice','forum','event'].includes(channelKind(x)))) fail('denied');
          if (x.kind === 'channel' && channelKind(x) === 'notice' && !canPublish(x, me, allowed)) fail('denied');
          const {forwardFrom,attribution:_untrusted,...m} = a.data;
          let author:string|undefined;
          if(forwardFrom){
            const origin=db.all.find(y=>y.id===forwardFrom.resource && visible(y));
            const thread=origin?.id==='alex'?db.all.find(y=>y.id===me):origin;
            const original=thread?.messages.find(y=>y.id===forwardFrom.id);
            if(!origin || origin.policy.protect || origin.semi || !original || !canSee(original,me)
              || original.text!==m.text || original.url!==m.url || original.type!==m.type ||
              original.caption!==m.caption || original.bytes!==m.bytes) throw Error('denied');
            author=original.attribution || original.sender;
          }
          if(x.kind==='chat' && m.text) {
            const code=m.text.trim();
            const source=db.all.find(y=>y.policy.links?.some((l:any)=>l.code===code));
            const link=source?.policy.links.find((l:any)=>l.code===code);
            if(source && (!visible(source) || source.policy.pause || link.expiry<now ||
              link.used>=link.limit || source.policy['ban:'+x.id] ||
              !audience(db.prefs[x.id]||{},'ChatInvite',me))) fail('denied');
          }
          const k = sendKeys[m.type || 'text'];
          if (
            m.type === 'audio' &&
            x.kind === 'chat' &&
            !audience(db.prefs[x.id] || {}, 'VoiceMessages', me)
          )
            fail('denied');
          if (
            (k && !allowed(thread, me, k)) ||
            ((['file', 'audio', 'photo', 'movie', 'music', 'gif'].includes(
              m.type || '',
            ) ||
              m.url) &&
              !allowed(thread, me, 'send_media'))
          )
            fail('denied');
          if (
            x.policy.slow &&
            thread.messages.some(
              (y) => y.sender === me && now - y.time < 1000 * x!.policy.slow,
            )
          )
            fail('cooldown');
          if (
            x.policy.filter &&
            x.policy.words
              ?.split(',')
              .some(
                (w: string) =>
                  w.trim() &&
                  (m.text + ' ' + (m.caption || '')).includes(w.trim()),
              )
          )
            fail('blocked');
          thread.messages.push({
            ...m,
            ...(author && {attribution:author}),
            id: a.op,
            time: now,
            text: m.text || '',
            type: m.type || 'text',
            sender: me,
          });
        } else {
          if (!('id' in a.data)) throw Error('unsupported');
          const mid = a.data.id;
          const m = thread.messages.find((y) => y.id === mid);
          if (!m || !canSee(m, me)) throw Error('expired');
          if (['edit', 'recall', 'end'].includes(a.type) && m.sender !== me)
            fail('denied');
          switch (a.type) {
            case 'delete':
              (m.deleted ??= {})[me] = now;
              if (!a.data.notify) {
                (p.hidden ??= []).push(m.id);
                m.deleted[me] = -now;
              }
              break;
            case 'recall':
              m.recalled = now;
              m.text = '';
              delete m.url;
              delete m.caption;
              delete m.options;
              delete m.votes;
              break;
            case 'edit':
              if (!['text', 'link'].includes(m.type) || !a.data.text.trim())
                fail('denied');
              m.text = a.data.text;
              m.edited = true;
              break;
            case 'react':
              if (!allowed(thread, me, 'send_reactions')) fail('denied');
              (m.reactions ??= {})[me] =
                m.reactions?.[me] === a.data.emoji ? '' : a.data.emoji;
              break;
            case 'pin':
              if (!allowed(thread, me, 'pin_messages')) fail('denied');
              m.pin = !m.pin;
              break;
            case 'vote':
              if (
                !m.votes ||
                (m.type === 'poll' && !m.options?.includes(a.data.option)) ||
                m.closed
              )
                fail('expired');
              (m.votes ??= {})[me] = a.data.option;
              break;
            case 'end':
              m.closed = true;
          }
        }
      }
      db.done[me + a.op] = r;
      save();
      // Acceptance and receipt availability are separate in this isolated exercise.
      if (once === 'delayed' && a.type === 'send') {
        once = '';
        await wait(32000);
        if (
          fence !== epoch ||
          owner.getSnapshot().session.status !== 'unlocked'
        )
          fail('expired');
      }
      if (once === 'uncertain' && (a.type === 'send' || a.type === 'member')) {
        once = '';
        fail('uncertain');
      }
      return r;
    },
    dispose() {
      disposed=true;remote.clear();remoteDenied.clear();
      sub();
      clearInterval(tick);
      clearInterval(remoteTick);
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('epo-scenario', events);
      owner.dispose();
    },
  };
  void refreshRemote();
  return client;
}
// Blank synthetic exercise. Never hydrate the application database or an existing session.
export const practiceOwner = () => new SyntheticOwnerAdapter();
export function reset() {
  for (const k of Object.keys(sessionStorage))
    if (k.startsWith('epo:active-call:')) sessionStorage.removeItem(k);
  for (const k of Object.keys(localStorage))
    if (
      [baseKey, baseKey + ':history', baseKey + ':directory'].includes(k) ||
      ['epo:layout:', 'epo:sheet:', 'epo:frames:e:'].some((p) =>
        k.startsWith(p),
      )
    )
      localStorage.removeItem(k);
}
