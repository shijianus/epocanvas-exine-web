import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { isolated, allowed, audience } from '../products/web/rebuild/isolated';
import { resource } from '../products/web/rebuild/fixtures';
import {
  find,
  connect,
  type Request,
  type ExineClient,
} from '../products/web/rebuild/port';
import catalog from '../products/web/rebuild/permissions.json';
import matrix from '../handoff/Permissions.csv?raw';
let c: ExineClient;
let seq = 0;
function as(actor = 'alex', mode = 'normal') {
  c?.dispose();
  c = isolated(actor, mode);
}
function get(key = 'walk') {
  return c.snapshot().list.find((a) => a.id === key)!;
}
function fire(scenario: string, resource = 'walk') {
  window.dispatchEvent(
    new CustomEvent('epo-scenario', { detail: { scenario, resource } }),
  );
}
function submit(
  type: string,
  data: unknown,
  resource = 'walk',
  op = String(++seq),
  version = get(resource)?.version,
) {
  const { me: actor, device } = c.snapshot();
  return c.submit({
    type,
    data,
    actor,
    device,
    op,
    resource,
    version,
  } as Request);
}
beforeEach(() => {
  const kv = new Map();
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => kv.get(k),
    setItem: (k: string, v: string) => kv.set(k, v),
  });
  vi.stubGlobal('window', new EventTarget());
  as();
});
afterEach(() => {
  c.dispose();
  vi.unstubAllGlobals();
});
it('launch-time edit revocation targets the resource being saved and preserves persisted policy', async () => {
  as('alex', 'lose');
  const oldLevel = get().policy.level, version = get().version;
  expect(get().admin).toBeTruthy();
  expect(get('design').admin).toBeTruthy();
  await submit('prefer', { diff: { newline: true } });
  await expect(submit('policy', { diff: { level: 24 } })).rejects.toThrow('lost');
  expect(get().admin).toBeFalsy();
  expect(get('design').admin).toBeTruthy();
  await expect(submit('policy', { diff: { level: 24 } })).rejects.toThrow('denied');
  as();
  expect(get().policy.level).toBe(oldLevel);
  expect(get().version).toBe(version);
});
it('unbound integration remains closed', async () => {
  await expect(connect()).rejects.toThrow('unbound');
});
it('DC 52, Telegram roles, exceptions and privacy rows', () => {
  const rows = matrix.split(/\r?\n/);
  expect(
    new Set(
      rows.filter((r) => r.startsWith('DC,3.')).map((r) => r.split(',')[2]),
    ).size,
  ).toBe(52);
  for (const [key, n] of [
    ['3.1', 18],
    ['3.2', 17],
    ['4.1', 32],
    ['4.2', 44],
    ['8.1', 14],
  ] as const)
    expect(rows.filter((r) => r.startsWith('TG,' + key + ','))).toHaveLength(n);
  expect(new Set(catalog.map((v) => v.key)).size).toBe(catalog.length);
});
describe('local rules / no external policy inheritance', () => {
  it.each(catalog)(
    '$key default, role and individual precedence',
    ({ key: k }) => {
      const a = resource('one', 'Local', 'room');
      a.policy['default:' + k] = true;
      expect(allowed(a, 'grace', k)).toBe(true);
      a.policy['editor:' + k] = false;
      expect(allowed(a, 'grace', k)).toBe(false);
      a.policy['grace:' + k] = true;
      expect(allowed(a, 'grace', k)).toBe(true);
      a.policy['until:grace'] = 1234;
      expect(allowed(a, 'grace', k, 1235)).toBe(false);
      expect(allowed(a, 'nobody', k)).toBe(false);
    },
  );
  it('DC P09 S10 organisation manager cannot search design or modify it', async () => {
    as('grace');
    expect(get('harbor').admin).toBe('grace');
    expect(get('design')).toBeUndefined();
    expect(find(c.snapshot(), '光線很適合', '', '', '', '', 1)).toEqual([]);
    await expect(submit('icon', { icon: 'star' }, 'design')).rejects.toThrow(
      'lost',
    );
  });
  it('DC P10 C06 C07 no preview after independent view revocation', async () => {
    await submit('policy', { diff: { 'maya:VIEW_CHANNEL': false } }, 'design');
    as('maya');
    expect(get('design')).toBeUndefined();
    expect(get('general')).toBeDefined();
  });
  it('TG 1 2 3 P11 media exceptions and sending gate', async () => {
    await submit('policy', {
      diff: { 'default:send_media': false, 'maya:send_media': true },
    });
    await expect(submit('send', { type: 'photo' })).rejects.toThrow('denied');
    as('maya');
    await expect(submit('send', { type: 'photo' })).resolves.toBe('walk');
    as();
    await submit('policy', { diff: { 'maya:send_messages': false } });
    as('maya');
    await expect(submit('send', { type: 'photo' })).rejects.toThrow('denied');
  });
  it('P14 H01 H07 H09 moderation, authority floor, expired mute', async () => {
    await expect(
      submit('member', { action: 'mute', id: 'alex' }),
    ).rejects.toThrow('hierarchy');
    await submit('member', { action: 'mute', id: 'maya' });
    const a = get();
    expect(allowed(a, 'maya', 'send_messages')).toBe(false);
    expect(allowed(a, 'maya', 'send_messages', Date.now() + 3700000)).toBe(
      true,
    );
    as('maya');
    await expect(submit('role', { roles: [] })).rejects.toThrow('denied');
  });
  it('DC S04 TG 8 10 S02 invitation review, pause and ban', async () => {
    await submit('member', { action: 'kick', id: 'maya' });
    await submit('policy', {
      diff: {
        links: [
          {
            code: 'invite',
            expiry: Date.now() + 60000,
            used: 0,
            limit: 2,
            approval: true,
          },
        ],
        pause: true,
      },
    });
    as('maya');
    await expect(submit('join', { code: 'invite' })).rejects.toThrow('denied');
    as();
    await submit('policy', { diff: { pause: false } });
    as('maya');
    expect(await submit('join', { code: 'invite' })).toBe('pending');
    await expect(submit('send', { text: 'blocked' })).rejects.toThrow('lost');
    as();
    await submit('member', { action: 'approve', id: 'maya' });
    expect(get().members).toContain('maya');
    await submit('member', { action: 'ban', id: 'maya' });
    as('maya');
    await expect(submit('join', { code: 'invite' })).rejects.toThrow('denied');
  });
  it('TG 9 slow mode and content filter', async () => {
    await submit('policy', { diff: { filter: true, words: 'blocked' } });
    await expect(submit('send', { text: 'blocked' })).rejects.toThrow(
      'blocked',
    );
    await submit('send', { text: 'first' });
    await submit('policy', { diff: { slow: 60 } });
    await expect(submit('send', { text: 'second' })).rejects.toThrow(
      'cooldown',
    );
  });
  it('TG 14 audience and exceptions', () => {
    for (const k of [
      'PhoneNumber',
      'PhoneCall',
      'ProfilePhoto',
      'Forwards',
      'StatusTimestamp',
      'VoiceMessages',
      'About',
      'ChatInvite',
      'PhoneP2P',
      'Birthday',
      'SavedMusic',
      'AddedByPhone',
    ]) {
      expect(
        audience(
          { [k]: 'contacts', ['exceptions:' + k]: { maya: 'no' } },
          k,
          'maya',
        ),
      ).toBe(false);
      expect(
        audience(
          { [k]: 'nobody', ['exceptions:' + k]: { maya: 'yes' } },
          k,
          'maya',
        ),
      ).toBe(true);
    }
  });
  it('rebase with member and threshold checks', async () => {
    as('alex', 'conflict');
    expect(get().policy.level).toBe(25);
    await expect(submit('policy', { diff: { level: 50 } })).rejects.toThrow(
      'conflict',
    );
    expect(get().policy.level).toBe(40);
    await submit('policy', {
      diff: { level: 50, postLevel: 42, 'power:maya': 30 },
    });
    expect(get().policy.level).toBe(50);
    as('maya');
    expect(get().canWrite).toBe(false);
  });
  it('unknown response replay is stable', async () => {
    as('alex', 'uncertain');
    const data = { text: 'exactly once' };
    await expect(submit('send', data, 'walk', 'same')).rejects.toThrow(
      'uncertain',
    );
    expect(await c.reconcile('same')).toBe('accepted');
    await submit('send', data, 'walk', 'same');
    expect(get().messages.filter((m) => m.text === data.text)).toHaveLength(1);
  });
  it('fail closed on identity change, disclosure rotation, revocation and lock', async () => {
    const task = submit('send', { text: 'sensitive' });
    fire('epoch');
    await expect(task).rejects.toThrow('expired');
    const next = submit('icon', { icon: 'star' });
    fire('revoke');
    await expect(next).rejects.toThrow('lost');
    expect(get()).toBeUndefined();
    await c.owner.dispatch({ type: 'session-lock' });
    await expect(
      submit('prefer', { diff: { lang: 'en' } }, 'maya'),
    ).rejects.toThrow('expired');
  });
});

describe('Reciprocal presence', () => {
  it('honors both audiences, explicit exceptions and blocking without changing preferences', async () => {
    const privacy = (diff: Record<string, unknown>) =>
      submit('prefer', { diff });
    expect(get('maya').status).toBe('online');
    await privacy({ StatusTimestamp: 'nobody' });
    expect(get('maya').status).toBe('');
    expect(get('maya').emoji).toBe('');
    as('maya');
    expect(get('alex').status).toBe('');
    as();
    await privacy({ 'exceptions:StatusTimestamp': { maya: 'yes' } });
    as('maya');
    expect(get('alex').status).toBe('online');
    await privacy({ 'exceptions:StatusTimestamp': { alex: 'no' } });
    expect(get('alex').status).toBe('');
    as();
    expect(get('maya').status).toBe('');
    as('maya');
    await privacy({
      'exceptions:StatusTimestamp': { alex: 'yes' },
      'block:alex': true,
    });
    expect(get('alex').status).toBe('');
    as();
    expect(get('maya').status).toBe('');
  });
});
describe('Isolated cover audience projection', () => {
  const art = { shape: 1, tone: 2, seed: 913571 };
  const publish = (
    id: string,
    scope: string,
    revision = 0,
    value: typeof art | null = art,
  ) => submit('publishCover', { scope, art: value }, id, undefined, revision);
  const privacy = (diff: Record<string, unknown>) => submit('prefer', { diff });
  it('removes the payload for strangers, allows specific exceptions, block wins', async () => {
    await publish('alex', 'contacts');
    await privacy({ 'friend:maya': 'stranger' });
    as('maya');
    expect(get('alex')).not.toHaveProperty('cover');
    expect(JSON.stringify(c.snapshot())).not.toContain('913571');
    as();
    await privacy({ 'exceptions:ProfileCover': { maya: 'yes' } });
    as('maya');
    expect(get('alex').cover).toEqual(art);
    as();
    await privacy({ 'block:maya': true });
    as('maya');
    expect(get('alex')).not.toHaveProperty('cover');
  });
  it('privacy updates invalidate stale drafts and deny overrides public', async () => {
    await publish('alex', 'everyone');
    await privacy({ 'exceptions:ProfileCover': { grace: 'no' } });
    await expect(publish('alex', 'everyone', 1)).rejects.toThrow('conflict');
    as('grace');
    expect(get('alex')).toBeDefined();
    expect(get('alex')).not.toHaveProperty('cover');
    as('maya');
    expect(get('alex').cover).toEqual(art);
    await expect(publish('alex', 'everyone', 2)).rejects.toThrow('denied');
  });
  it('uses independent room, channel, group and owner scopes', async () => {
    await publish('walk', 'members');
    await publish('design', 'members');
    as('maya');
    expect(get('walk').cover).toEqual(art);
    expect(get('design').cover).toEqual(art);
    await expect(publish('walk', 'members', 1)).rejects.toThrow('denied');
    as('grace');
    expect(get('harbor').admin).toBeTruthy();
    expect(get('design')).toBeUndefined();
    await expect(publish('design', 'members', 1)).rejects.toThrow('denied');
    as();
    await publish('walk', 'owner', 1);
    await publish('design', 'members', 1, null);
    as('maya');
    expect(get('walk')).not.toHaveProperty('cover');
    expect(get('design')).not.toHaveProperty('cover');
  });
  it('does not publish old preferences or allow unauthorized write channels', async () => {
    await expect(privacy({ 'cover:alex': art })).rejects.toThrow('denied');
    await expect(publish('intro', 'members')).rejects.toThrow('denied');
    await expect(publish('walk', 'everyone')).rejects.toThrow('denied');
    fire('lose');
    await expect(publish('walk', 'members')).rejects.toThrow('denied');
    as('maya');
    expect(get('walk')).not.toHaveProperty('cover');
  });
});
