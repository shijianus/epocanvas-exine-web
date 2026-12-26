import type { ChannelAction, ChannelData, ChannelView } from './channel-model';
import type { UiOwnerPort } from '../../../shared/core-ports/ui-owner';
export type Kind = 'chat' | 'room' | 'group' | 'channel';
export type Media =
  | 'text'
  | 'file'
  | 'photo'
  | 'movie'
  | 'audio'
  | 'music'
  | 'gif'
  | 'location'
  | 'poll'
  | 'relay'
  | 'link';
export interface Item {
  announcement?: { source: string; post: string; title: string };
  forwardFrom?: {resource:string; id:string};
  attribution?: string;
  readByPeer?: boolean;
  unreadHere?: boolean;
  id: string;
  sender: string;
  time: number;
  text: string;
  type: Media;
  url?: string;
  reply?: string;
  deleted?: Record<string, number>;
  recalled?: number;
  options?: string[];
  votes?: Record<string, string>;
  closed?: boolean;
  edited?: boolean;
  reactions?: Record<string, string>;
  caption?: string;
  bytes?: number;
  pin?: boolean;
}
// UI-side capability. No change to protocol methods or the production transport.
export type CoverArt = string | { shape: number; tone: number; seed: number };
export type CoverAudience =
  'everyone' | 'contacts' | 'nobody' | 'members' | 'owner';
export interface CoverRecord {
  art: CoverArt | null;
  revision: number;
  scope: CoverAudience;
}
export interface Resource {
  channel?: ChannelData;
  channelView?: ChannelView;
  discussionOf?: string;
  // Only the minimal identity already disclosed by this resource's membership.
  // These cards do not grant profile, presence, contact, or message access.
  memberCards?: { id: string; kind: 'chat'; name: string; photo?: number; icon?: string }[];
  publicDetails?: {phone?:string; birthday?:string; music?:string};
  discoverable?: boolean;
  directAllowed?: boolean;
  localHelp?: {enabled:boolean; mentions:boolean; role?:string};
  cover?: CoverArt;
  coverRevision?: number;
  coverScope?: CoverAudience;
  defaults?: Record<string, boolean>;
  id: string;
  kind: Kind;
  name: string;
  photo?: number;
  icon?: string;
  group?: string;
  space?: string;
  layout?: string;
  semi?: boolean;
  members: string[];
  messages: Item[];
  admin: string;
  power: number;
  version: number;
  policy: Record<string, any>;
  roles: { id: string; name: string; members: string[] }[];
  audit: { actor: string; time: number; changes: string[]; type: string }[];
  readOnly?: boolean;
  canIcon: boolean;
  canWrite: boolean;
  unread: number;
  bio?: string;
  status?: string;
  emoji?: string;
}
export interface Snapshot {
  testCase?: string;
  // Optional disclosed navigation metadata. Neither array conveys membership.
  references?: { id: string; space: string }[];
  directory?: { group: string; name: string }[];
  coverEditing?: boolean;
  portraits?: string;
  me: string;
  device: string;
  list: Resource[];
  prefs: Record<string, any>;
  roster?: Record<
    string,
    {
      id: string;
      activity?: 'silent' | 'mid' | 'high' | 'muted';
      network?: 'weak' | 'poor' | 'offline';
    }[]
  >;
  online: boolean;
  network: 'normal' | 'weak' | 'poor' | 'offline';
  incoming?: string;
}
type Writes = {
  channelAction: ChannelAction;
  move: { channel: string; space: string };
  send: Partial<Item>;
  edit: { id: string; text: string };
  delete: { id: string; notify: boolean };
  recall: { id: string };
  react: { id: string; emoji: string };
  pin: { id: string };
  vote: { id: string; option: string };
  end: { id: string };
  policy: { diff: Record<string, unknown> };
  icon: { icon: string };
  rename: { name: string; bio: string };
  role: { roles: Resource['roles'] };
  member: { id: string; action: string };
  create: { name: string; kind: Kind; space?: string; layout?: string };
  join: { code: string };
  leave: {};
  accept: {};
  call: { action: string; session?: string };
  report: { reason: string };
  profile: { icon?: string; name: string; bio: string; emoji: string };
  publishCover: { art: CoverArt | null; scope: CoverAudience };
  prefer: { diff: Record<string, unknown> };
};
export type Request = {
  [K in keyof Writes]: { type: K; data: Writes[K] };
}[keyof Writes] & {
  resource: string;
  op: string;
  version?: number;
  actor: string;
  device: string;
};
export type Failure =
  | 'offline'
  | 'denied'
  | 'conflict'
  | 'lost'
  | 'uncertain'
  | 'expired'
  | 'unsupported'
  | 'failed'
  | 'quota'
  | 'blocked'
  | 'hierarchy'
  | 'cooldown';
export interface ExineClient {
  markViewed?(resource: string, ids: string[]): void;
  owner: UiOwnerPort;
  snapshot(): Snapshot;
  subscribe(fn: () => void): () => void;
  submit(r: Request, signal?: AbortSignal): Promise<string>;
  reconcile(op: string): Promise<'accepted' | 'unknown' | 'absent'>;
  search(
    query: string,
    scope: string,
    type: string,
    source: string,
    day: string,
    page: number,
    signal: AbortSignal,
  ): Promise<{ resource: string; anchor?: string; space?: string }[]>;
  upload(
    file: File,
    resource: string,
    signal: AbortSignal,
  ): Promise<{ url: string; bytes: number; type: Media }>;
  dispose(): void;
}
// Integration is intentionally unbound. This boundary does not register a wire method.
export async function connect(factory?: () => Promise<ExineClient>) {
  if (!factory) throw Error('unbound');
  const c = await factory();
  if (c.owner.kind !== 'synthetic-owner') {
    c.dispose();
    throw Error('NC-003');
  }
  return c;
}
export const labels = ['全部', '私聊', 'Room', 'Group', 'Space', 'Channel'];
export const norm = (s: string) =>
  s.toLocaleLowerCase().replaceAll('滨', '濱').trim();
export const id = () => crypto.randomUUID();
export const canSee = (m: Item, me: string) => !m.recalled && !m.deleted?.[me];
export function find(
  s: Snapshot,
  q: string,
  scope: string,
  type: string,
  source: string,
  day: string,
  page: number,
) {
  let out: { resource: string; anchor?: string; space?: string }[] = [];
  const spaces = new Set<string>();
  for (const x of s.list) {
    if (source && source !== x.id) continue;
    const match = (v: string) => norm(v).includes(norm(q));
    if ((scope === 'space' || (!scope && q)) && !type && !day) {
      if (x.space && match(x.space) && !spaces.has(x.group + x.space)) {
        out.push({ resource: x.id, space: x.space });
        spaces.add(x.group + x.space);
      }
      if (scope === 'space') continue;
    }
    if (scope && scope !== x.kind) continue;
    if (!type && !day && match(x.name)) out.push({ resource: x.id });
    if (!type && !q && !day) continue;
    for (const m of [...x.messages].reverse()) {
      if (
        !canSee(m, s.me) ||
        (type && type !== m.type) ||
        !match(m.text + ' ' + (m.caption || ''))
      )
        continue;
      if (day && new Date(m.time).toLocaleDateString('sv-SE') !== day) continue;
      out.push({ resource: x.id, anchor: m.id });
    }
  }
  const times = new Map(
    s.list.flatMap((v) => v.messages.map((m) => [m.id, m.time] as const)),
  );
  const rank = (id?: string) =>
    id ? (times.get(id) ?? 0) : Number.MAX_SAFE_INTEGER;
  return out
    .sort((a, b) => rank(b.anchor) - rank(a.anchor))
    .slice(0, page * 30);
}
