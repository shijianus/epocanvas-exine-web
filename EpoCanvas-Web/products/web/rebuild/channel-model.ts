import type { Item, Resource } from './port';

/** Web application semantics. These do not add wire methods to frozen ECCP. */
export type ChannelKind = 'text' | 'voice' | 'forum' | 'notice' | 'event';
export type RoomMode = 'voice' | 'video' | 'text' | 'watch';
export type ThreadReply = Item & { kind: 'subgesture' | 'boost'; parent?: string };
export interface Gesture {
  id: string; title: string; body: string; author: string; time: number;
  tags: string[]; closed: boolean; replies: ThreadReply[];
  media?: { text: string; url: string; type: string; bytes?: number };
}
export interface ChannelRoom {
  id: string; slot: number; title: string; owner: string; mode: RoomMode;
  started: number; ended?: number; current: string[]; invited: string[];
  attended: string[]; messages: Item[]; event?: string;
  playback?: {playing:boolean;position:number;updated:number;by:string};
}
export interface ChannelEvent {
  id: string; title: string; description: string; author: string;
  startsAt: number; mode: RoomMode; status: 'scheduled' | 'live' | 'ended' | 'cancelled';
  attendees: string[]; room?: string; duration: number;
}
export interface ChannelData {
  revision: number; posts: Gesture[]; rooms: ChannelRoom[]; events: ChannelEvent[];
  discussion?: { target: string; hidden: boolean };
}
export interface ChannelView {
  revision: number; posts: Gesture[]; rooms: ChannelRoom[]; events: ChannelEvent[];
  canManage: boolean; canPublish: boolean; canParticipate: boolean; canCreateEvents: boolean; canManageEvents: boolean; canControlPlayback: boolean;
  comments: Item[]; discussionEnabled: boolean; discussionLabel?: string;
  discussionTarget?: string; ownHistory: ChannelRoom[];
  discussionConfig?: {enabled:boolean;target?:string;hidden:boolean};
}
export type ChannelAction =
  | { action: 'post.create'; title: string; body: string; tags: string[] }
  | { action: 'post.reply'; id: string; text: string; kind: 'subgesture' | 'boost'; parent?: string }
  | { action: 'post.close'; id: string; closed: boolean }
  | { action: 'post.remove'; id: string }
  | { action: 'room.claim'; slot: number; title: string; mode: RoomMode }
  | { action: 'room.invite'; id: string; member: string }
  | { action: 'room.join' | 'room.leave' | 'room.end'; id: string }
  | { action: 'room.send'; id: string; text: string }
  | { action: 'room.playback'; id: string; playing: boolean; position: number }
  | { action: 'notice.comment'; id: string; text: string; reply?: string }
  | { action: 'notice.link'; target?: string; hidden: boolean; enabled: boolean }
  | { action: 'event.create' | 'event.edit'; id?: string; title: string; description: string; startsAt: number; mode: RoomMode; duration: number }
  | { action: 'event.rsvp' | 'event.start' | 'event.cancel' | 'event.end'; id: string };
export type ChannelContext = {
  actor: string; now: number; id: string;
  all: Resource[]; visible: (r: Resource) => boolean;
  allowed: (r: Resource, actor: string, key: string) => boolean;
  owner?: (r: Resource, actor: string) => boolean;
};
const reject = (s = 'denied'): never => { throw Error(s); };
const clean = (s: string, limit: number) => {
  if (typeof s !== 'string' || !s.trim() || s.length > limit || /[\u0000\u202a-\u202e\u2066-\u2069]/u.test(s)) reject('invalid');
  return s.trim();
};
export const channelKind = (r: Resource): ChannelKind =>
  r.layout === 'media' || r.layout === 'show' ? 'forum' :
  ['voice', 'forum', 'notice', 'event'].includes(r.layout || '') ? r.layout as ChannelKind : 'text';
export function ensureChannel(r: Resource): ChannelData {
  if (!r.channel) {
    const posts = channelKind(r) === 'forum' ? r.messages.filter(m => !m.recalled).map(m => ({
      id: m.id, title: m.text.slice(0, 96), body: m.caption || m.text, author: m.sender,
      time: m.time, tags: ['分享'], closed: false, replies: [],
      ...(m.url && { media: { text: m.text, url: m.url, type: m.type, bytes: m.bytes } }),
    })) : [];
    r.channel = { revision: 1, posts, rooms: [], events: [] };
  }
  return r.channel;
}
export function canPublish(r: Resource, actor: string, allowed: ChannelContext['allowed']) {
  return r.admin === actor || allowed(r, actor, 'PUBLISH_ANNOUNCEMENTS');
}
function eventRoom(r: Resource, event: ChannelEvent, time: number) {
  const d = ensureChannel(r);
  if (event.status === 'cancelled' || event.status === 'ended') reject('expired');
  event.status = 'live';
  event.room ||= 'event-' + event.id;
  if (!d.rooms.some(room => room.id === event.room)) d.rooms.push({
    id: event.room, slot: -1, title: event.title, owner: event.author, mode: event.mode,
    started: time, current: [], invited: [], attended: [], messages: [], event: event.id,
  });
}
export function activateDueEvents(r: Resource, time: number) {
  const d = ensureChannel(r);
  for (const ev of d.events) {
    if (ev.status === 'scheduled' && ev.startsAt <= time) eventRoom(r, ev, ev.startsAt);
    if (ev.status === 'live' && ev.startsAt + ev.duration * 60000 <= time) {
      ev.status = 'ended';
      const room = d.rooms.find(room => room.id === ev.room);
      if (room) { room.ended = ev.startsAt + ev.duration * 60000; room.current = []; room.invited = []; }
    }
  }
}
export function projectChannel(r: Resource, ctx: ChannelContext): ChannelView {
  const d = ensureChannel(r), actor = ctx.actor;
  const owner = ctx.owner ? ctx.owner(r, actor) : r.admin === actor;
  const permitted = (person: string) => r.members.includes(person) && ctx.allowed(r, person, 'VIEW_CHANNEL');
  const copyRoom = (room: ChannelRoom, history = false): ChannelRoom => ({
    ...room,
    current: room.current.filter(permitted), invited: room.owner === actor ? room.invited.filter(permitted) : room.invited.includes(actor) ? [actor] : [],
    attended: history ? room.attended.filter(permitted) : room.current.filter(permitted),
    messages: (history || room.current.includes(actor)) ? room.messages.filter(m => !m.recalled && !m.deleted?.[actor]).map(m => ({...m})) : [],
  });
  const linked = d.discussion && ctx.all.find(x => x.id === d.discussion!.target);
  // Binding grants access only to this source's comment thread, never the target's history.
  const canComment = !!linked && ctx.allowed(r, actor, 'COMMENT_ANNOUNCEMENTS') &&
    !linked.readOnly && !linked.policy['ban:' + actor] && !(linked.policy['mute:' + actor] > ctx.now);
  const posts = new Set(r.messages.filter(m => !m.recalled && !m.deleted?.[actor]).map(m => m.id));
  return {
    revision: d.revision,
    posts: d.posts.map(post => ({ ...post, tags:[...post.tags], replies: post.replies.map(reply => ({...reply})) })),
    rooms: d.rooms.filter(room => !room.ended).map(room => copyRoom(room)),
    ownHistory: d.rooms.filter(room => !!room.ended && room.attended.includes(actor)).map(room => copyRoom(room, true)),
    events: d.events.map(ev => ({...ev, attendees: ev.attendees.filter(permitted)})),
    canManage: owner || ctx.allowed(r, actor, 'MANAGE_CHANNELS'),
    canPublish: owner || ctx.allowed(r, actor, 'PUBLISH_ANNOUNCEMENTS'),
    canCreateEvents: owner || ctx.allowed(r, actor, 'CREATE_EVENTS') || ctx.allowed(r, actor, 'MANAGE_EVENTS'),
    canManageEvents: owner || ctx.allowed(r, actor, 'MANAGE_EVENTS'),
    canParticipate: ctx.allowed(r, actor, 'CONNECT'),
    canControlPlayback: ctx.allowed(r, actor, 'STREAM'),
    comments: canComment ? linked!.messages.filter(m => m.announcement?.source === r.id && posts.has(m.announcement.post) && !m.recalled && !m.deleted?.[actor]).map(m => ({...m})) : [],
    discussionEnabled: canComment,
    ...((owner || ctx.allowed(r,actor,'MANAGE_CHANNELS')) && {discussionConfig:{
      enabled:!!d.discussion, hidden:d.discussion?.hidden ?? true,
      ...(linked && !linked.discussionOf && ctx.visible(linked) && {target:linked.id}),
    }}),
    ...((!d.discussion?.hidden && canComment && ctx.visible(linked!)) && { discussionTarget: linked!.id, discussionLabel: linked!.name }),
  };
}
export function applyChannelAction(r: Resource, data: ChannelAction, ctx: ChannelContext) {
  const { actor, now, id, allowed, all } = ctx;
  if (!ctx.visible(r) || r.kind !== 'channel') reject('lost');
  const d = ensureChannel(r), kind = channelKind(r);
  const own = ctx.owner ? ctx.owner(r, actor) : r.admin === actor;
  const manage = own || allowed(r, actor, 'MANAGE_CHANNELS');
  const manageEvents = own || allowed(r, actor, 'MANAGE_EVENTS');
  const canWrite = allowed(r, actor, 'send_messages');
  const active = () => d.rooms.find(room => !room.ended && room.current.includes(actor));
  const member = (person: string, mode: RoomMode = 'voice') => r.members.includes(person) && allowed(r, person, 'VIEW_CHANNEL') && (!['voice','video'].includes(mode) || allowed(r, person, 'CONNECT'));
  const roomFor = (rid: string) => {
    const room = d.rooms.find(room => room.id === rid);
    if (!room || room.ended) reject('expired');
    return room!;
  };
  switch (data.action) {
    case 'post.create': {
      if (kind !== 'forum' || !canWrite) reject();
      const title = clean(data.title, 120), body = clean(data.body, 12000);
      if(!Array.isArray(data.tags) || data.tags.length > 5) reject('invalid');
      const tags = [...new Set(data.tags)].map(t => clean(t, 24));
      d.posts.unshift({id, title, body, tags, author: actor, time: now, closed: false, replies: []});
      r.messages.push({ id, text: title + '\n' + body, type:'text', sender:actor, time:now });
      break;
    }
    case 'post.reply': {
      if (kind !== 'forum' || !canWrite) reject();
      const post = d.posts.find(post => post.id === data.id);
      if (!post || post.closed) reject('expired');
      if (!['subgesture', 'boost'].includes(data.kind)) reject('invalid');
      if (data.parent && !post!.replies.some(reply => reply.id === data.parent && reply.kind === 'subgesture')) reject('expired');
      const text = clean(data.text, data.kind === 'boost' ? 160 : 6000);
      post!.replies.push({id, sender:actor, time:now, text, type:'text', kind:data.kind, ...(data.parent && {parent:data.parent})});
      break;
    }
    case 'post.close':
    case 'post.remove': {
      const post = d.posts.find(post => post.id === data.id);
      if (kind !== 'forum' || !post || (!manage && post.author !== actor)) reject();
      if (data.action === 'post.close') {if(typeof data.closed !== 'boolean') reject('invalid');post!.closed = data.closed;}
      else {
        d.posts = d.posts.filter(post => post.id !== data.id);
        const msg = r.messages.find(m => m.id === data.id);
        if (msg) { msg.recalled = now; msg.text = ''; delete msg.url; }
      }
      break;
    }
    case 'room.claim': {
      if (kind !== 'voice' || !member(actor)) reject();
      if (active() || !Number.isInteger(data.slot) || data.slot < 1 || data.slot > 4) reject('conflict');
      if (d.rooms.some(room => !room.ended && room.slot === data.slot)) reject('conflict');
      if (!['voice','video'].includes(data.mode)) reject('invalid');
      d.rooms.push({ id, slot:data.slot, title:clean(data.title,80), owner:actor, mode:data.mode,
        started:now, current:[actor], invited:[], attended:[actor], messages:[] });
      break;
    }
    case 'room.invite': {
      const room = roomFor(data.id);
      if (room.owner !== actor || !member(data.member,room.mode)) reject();
      room.invited = [...new Set([...room.invited,data.member])];
      break;
    }
    case 'room.join': {
      const room = roomFor(data.id);
      if (!member(actor, room.mode)) reject();
      if (active() && active()!.id !== room.id) reject('conflict');
      if (!room.event && room.owner !== actor && !room.invited.includes(actor) && !room.current.includes(actor)) reject();
      room.current = [...new Set([...room.current,actor])];
      room.attended = [...new Set([...room.attended,actor])];
      room.invited = room.invited.filter(person => person !== actor);
      break;
    }
    case 'room.leave': {
      const room = roomFor(data.id);
      if (!room.current.includes(actor)) reject();
      room.current = room.current.filter(person => person !== actor);
      if (room.owner === actor && room.current.length) room.owner = room.current[0];
      if (!room.current.length && !room.event) { room.ended = now; room.invited = []; }
      break;
    }
    case 'room.end': {
      const room = roomFor(data.id);
      if (room.event ? !manageEvents && !(room.owner === actor && allowed(r,actor,'CREATE_EVENTS')) : room.owner !== actor && !manage) reject();
      room.ended = now; room.current = []; room.invited = [];
      if (room.event) {
        const event = d.events.find(ev => ev.id === room.event);
        if (event) event.status = 'ended';
      }
      break;
    }
    case 'room.send': {
      const room = roomFor(data.id);
      if (!room.current.includes(actor) || !member(actor, room.mode) || !canWrite) reject();
      room.messages.push({ id, text:clean(data.text,6000), type:'text', sender:actor, time:now });
      break;
    }
    case 'room.playback': {
      const room = roomFor(data.id);
      if (room.mode !== 'watch' || !room.current.includes(actor) || !member(actor, room.mode) || !allowed(r,actor,'STREAM')) reject();
      if (typeof data.playing !== 'boolean' || !Number.isFinite(data.position) || data.position < 0 || data.position > 36000) reject('invalid');
      room.playback = {playing:data.playing,position:data.position,updated:now,by:actor};
      break;
    }
    case 'notice.link': {
      if (kind !== 'notice' || !manage) reject();
      if(typeof data.enabled !== 'boolean' || typeof data.hidden !== 'boolean') reject('invalid');
      if (!data.enabled) { delete d.discussion; break; }
      let target: Resource | undefined = data.target ? all.find(t => t.id === data.target && t.id !== r.id) : undefined;
      if (target) {
        if (!ctx.visible(target) || target.kind === 'group' || target.kind === 'chat' ||
          (target.kind === 'channel' && channelKind(target) !== 'text') || !(ctx.owner ? ctx.owner(target, actor) : target.admin === actor) || target.discussionOf) reject();
      } else if (data.target) reject();
      else {
        const targetId = r.id + ':discussion';
        target = all.find(t => t.id === targetId);
        if (!target) {
          target = { ...r, id:targetId, name:r.name + ' · 留言', kind:'room', discussionOf:r.id,
            layout:'text', group:r.group, members:[...r.members], messages:[], audit:[], roles:[],
            policy:{level:25}, channel:undefined, unread:0 };
          all.push(target);
        }
      }
      d.discussion = { target:target!.id, hidden:!!data.hidden };
      break;
    }
    case 'notice.comment': {
      if (kind !== 'notice' || !allowed(r, actor, 'COMMENT_ANNOUNCEMENTS')) reject();
      const post = r.messages.find(m => m.id === data.id && !m.recalled && !m.deleted?.[actor]);
      const target = all.find(t => t.id === d.discussion?.target);
      if (!post || !target || target.readOnly || target.policy['ban:' + actor] || target.policy['mute:' + actor] > now) reject();
      if (data.reply && !target!.messages.some(m => m.id === data.reply && !m.recalled && m.announcement?.source === r.id && m.announcement.post === data.id)) reject('expired');
      target!.messages.push({id, sender:actor, time:now, text:clean(data.text,6000), type:'text',
        ...(data.reply && {reply:data.reply}), announcement:{source:r.id,post:data.id,title:post!.text.slice(0,100)}});
      break;
    }
    case 'event.create':
    case 'event.edit': {
      if (kind !== 'event' || (!manageEvents && !allowed(r,actor,'CREATE_EVENTS'))) reject();
      if (!['text','voice','video','watch'].includes(data.mode) || !Number.isFinite(data.startsAt) ||
          data.startsAt < now - 60000 || !Number.isInteger(data.duration) || data.duration < 5 || data.duration > 1440) reject('invalid');
      const title = clean(data.title,120), description = clean(data.description,2000);
      const event = data.action === 'event.edit' ? d.events.find(ev=>ev.id===data.id) : undefined;
      if (data.action === 'event.edit' && (!event || event.status !== 'scheduled' || (!manageEvents && event.author!==actor))) reject();
      const patch = {title,description,startsAt:data.startsAt,mode:data.mode,duration:data.duration};
      if (event) Object.assign(event,patch);
      else d.events.push({id,author:actor,status:'scheduled',attendees:[actor],...patch});
      activateDueEvents(r,now);
      break;
    }
    case 'event.rsvp': {
      const ev = d.events.find(ev=>ev.id===data.id);
      if (kind !== 'event' || !ev || ['ended','cancelled'].includes(ev.status)) reject('expired');
      ev!.attendees = ev!.attendees.includes(actor) ? ev!.attendees.filter(p=>p!==actor) : [...ev!.attendees,actor];
      break;
    }
    case 'event.start':
    case 'event.cancel':
    case 'event.end': {
      const ev = d.events.find(ev=>ev.id===data.id);
      if (kind !== 'event' || !ev || (!manageEvents && !(ev.author===actor && allowed(r,actor,'CREATE_EVENTS')))) reject();
      if (['ended','cancelled'].includes(ev!.status)) reject('expired');
      if (data.action === 'event.start') { if(ev!.status!=='scheduled') reject('conflict'); ev!.startsAt=now; eventRoom(r,ev!,now); }
      else {
        ev!.status = data.action === 'event.cancel' ? 'cancelled' : 'ended';
        const room = d.rooms.find(room=>room.id===ev!.room);
        if(room) {room.ended=now;room.current=[];room.invited=[];}
      }
      break;
    }
    default: reject('unsupported');
  }
  d.revision++;
  r.version++;
  r.audit.unshift({actor,time:now,type:data.action,changes:[data.action, 'id' in data ? data.id || id : id]});
}
