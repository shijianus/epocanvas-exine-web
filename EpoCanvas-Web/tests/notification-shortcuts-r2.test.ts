import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { delivery, notice } from '../products/web/rebuild/delivery';
import { isolated } from '../products/web/rebuild/isolated';
import { resource } from '../products/web/rebuild/fixtures';
import type { ExineClient, Item, Request, Snapshot } from '../products/web/rebuild/port';

// Import the real shortcut function with only the UI write boundary replaced.
// This verifies the preference patches it submits; DOM/menu checks stay separate.
const shortcuts = vi.hoisted(() => ({
  prefs: {} as Record<string, any>,
  writes: [] as Record<string, unknown>[],
}));
vi.mock('../products/web/rebuild/ui', () => ({
  p: shortcuts.prefs,
  pref: async (diff: Record<string, unknown>) => {
    shortcuts.writes.push(structuredClone(diff));
    Object.assign(shortcuts.prefs, diff);
  },
  u: {}, s: { me: 'alex' }, get: () => undefined, client: {},
  menu: () => {}, settings: () => {}, profile: () => {}, go: () => {},
  L: (value: string) => value.split('|')[0], I: () => null, B: () => null,
  toast: () => {}, error: () => {},
}));
// @ts-expect-error The rebuilt Web source is authored as JSX, without declarations.
import { setMute } from '../products/web/rebuild/shortcuts.jsx';

const now = Date.UTC(2026, 11, 24, 2, 0);
const deadline = now + 15 * 60_000;
const channel = { id: 'news', group: 'harbor' };
const dm = { id: 'maya' };
const base = { 'notice:alex': 'all', 'hide:alex': false };

afterEach(() => vi.restoreAllMocks());

describe('R2.1224b notification shortcuts — temporary mute resolves at the correct scope', () => {
  it('defaults to all messages and visible previews without a group or an override', () => {
    expect(delivery({}, 'alex', dm, now)).toEqual({ mode: 'all', hidden: false });
  });

  it.each([
    [deadline - 1, 'none'],
    [deadline, 'mentions'],
    [deadline + 1, 'mentions'],
  ])('restores the original resource preference at expiry (%i)', (time, mode) => {
    const prefs = { ...base, 'notice:news': 'mentions', 'muteUntil:news': deadline };
    expect(delivery(prefs, 'alex', channel, time).mode).toBe(mode);
    expect(prefs['notice:news']).toBe('mentions');
    expect(prefs['muteUntil:news']).toBe(deadline);
  });

  it('inherits a group timer and restores the group preference, rather than resetting to all', () => {
    const prefs = { ...base, 'notice:harbor': 'mentions', 'muteUntil:harbor': deadline };
    expect(delivery(prefs, 'alex', channel, now).mode).toBe('none');
    expect(delivery(prefs, 'alex', channel, deadline).mode).toBe('mentions');
  });

  it('inherits account mute for both direct chats and channels with no nearer preference', () => {
    const prefs = { ...base, 'notice:alex': 'mentions', 'muteUntil:alex': deadline };
    expect(delivery(prefs, 'alex', dm, now).mode).toBe('none');
    expect(delivery(prefs, 'alex', channel, now).mode).toBe('none');
    expect(delivery(prefs, 'alex', dm, deadline).mode).toBe('mentions');
    expect(delivery(prefs, 'alex', channel, deadline).mode).toBe('mentions');
  });

  it.each(['all', 'mentions', 'none'])('respects explicit child %s despite a parent/account mute', mode => {
    const prefs = { ...base, 'muteUntil:harbor': deadline, 'muteUntil:alex': deadline, 'notice:news': mode };
    expect(delivery(prefs, 'alex', channel, now).mode).toBe(mode);
  });

  it('an explicit group rule overrides account mute, while a child timer overrides that rule', () => {
    const prefs = { ...base, 'muteUntil:alex': deadline, 'notice:harbor': 'mentions' };
    expect(delivery(prefs, 'alex', channel, now).mode).toBe('mentions');
    expect(delivery({ ...prefs, 'muteUntil:news': deadline }, 'alex', channel, now).mode).toBe('none');
  });

  it('clearing a child timer resumes inheritance without changing the group timer', () => {
    const prefs = { ...base, 'muteUntil:news': deadline, 'muteUntil:harbor': deadline + 60_000 };
    const restored = { ...prefs, 'muteUntil:news': 0 };
    expect(delivery(restored, 'alex', channel, deadline).mode).toBe('none');
    expect(delivery(restored, 'alex', channel, deadline + 60_000).mode).toBe('all');
    expect(restored['muteUntil:harbor']).toBe(deadline + 60_000);
    expect(prefs['muteUntil:news']).toBe(deadline);
  });

  it('expiry or clearing a timer preserves explicit permanent mute', () => {
    const muted = { ...base, muted: ['news', 'walk'], 'muteUntil:news': deadline };
    expect(delivery(muted, 'alex', channel, deadline + 1).mode).toBe('none');
    expect(delivery({ ...muted, 'muteUntil:news': 0 }, 'alex', channel, now).mode).toBe('none');
    expect(delivery({ ...base, 'notice:news': 'none', 'muteUntil:news': deadline }, 'alex', channel, deadline + 1).mode).toBe('none');
  });

  it('keeps preview inheritance independent from delivery and temporary mute', () => {
    const prefs = { ...base, 'hide:alex': true, 'hide:harbor': true, 'hide:news': false, 'muteUntil:news': deadline };
    expect(delivery(prefs, 'alex', channel, now)).toEqual({ mode: 'none', hidden: false });
    expect(delivery(prefs, 'alex', channel, deadline)).toEqual({ mode: 'all', hidden: false });
    expect(delivery({ ...prefs, 'hide:news': null }, 'alex', channel, deadline).hidden).toBe(true);
    expect(delivery({ ...prefs, 'hide:news': null, 'hide:harbor': false }, 'alex', channel, now).hidden).toBe(false);
  });

  it('does not mutate preferences or permanent mute collections while resolving deadlines', () => {
    const prefs = Object.freeze({ ...base, muted: Object.freeze(['walk']), 'muteUntil:news': deadline, 'hide:news': true });
    const before = JSON.stringify(prefs);
    expect(delivery(prefs, 'alex', channel, now)).toEqual({ mode: 'none', hidden: true });
    expect(delivery(prefs, 'alex', channel, deadline)).toEqual({ mode: 'all', hidden: true });
    expect(JSON.stringify(prefs)).toBe(before);
  });

  it('suppresses an inbound notification until expiry, then restores its redacted preview', () => {
    const a = { ...resource('news', 'Announcements', 'channel'), group: 'harbor' };
    const m: Item = { id: 'notice-1', text: 'Announcement fixture for notification delivery',
      sender: 'grace', unreadHere: true, type: 'text', time: now };
    const view: Snapshot = { me: 'alex', device: 'notification-unit-device', list: [a],
      prefs: { ...base, 'muteUntil:news': deadline, 'hide:news': true }, online: true, network: 'normal' };
    const clock = vi.spyOn(Date, 'now').mockReturnValue(now);
    expect(notice(view, a, m)).toBeUndefined();
    clock.mockReturnValue(deadline);
    expect(notice(view, a, m)).toEqual({ name: 'Announcements', body: '' });
    expect(notice({ ...view, prefs: { ...view.prefs, 'hide:news': false } }, a, m))
      .toEqual({ name: 'Announcements', body: m.text });
  });
});

describe('R2.1224b preference writes — scoped restore and typed input settings', () => {
  const clients: ExineClient[] = [];
  let sequence = 0;
  beforeEach(() => {
    const values = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
      removeItem: (key: string) => values.delete(key),
    });
    vi.stubGlobal('window', new EventTarget());
    sequence = 0;
  });
  afterEach(() => {
    clients.splice(0).forEach(c => c.dispose());
    vi.unstubAllGlobals();
  });
  const account = (actor: string) => {
    const c = isolated(actor, 'notification-shortcuts-r2');
    clients.push(c);
    return c;
  };
  const save = (c: ExineClient, diff: Record<string, unknown>) => {
    const snapshot = c.snapshot();
    const target = snapshot.list.find(v => v.kind === 'chat') || snapshot.list[0];
    const request: Request = { type: 'prefer', data: { diff }, resource: target.id, actor: snapshot.me,
      device: snapshot.device, version: target.version, op: 'notification-pref-' + ++sequence };
    return c.submit(request);
  };

  it('restores one conversation without changing another resource or another account', async () => {
    const alex = account('alex');
    const maya = account('maya');
    await save(maya, { 'notice:maya': 'mentions', 'muteUntil:news': deadline + 1000, 'hide:news': true });
    await save(alex, { ...base, 'notice:news': 'mentions', 'muteUntil:news': deadline, 'hide:news': true,
      'muteUntil:walk': deadline + 60_000, 'notice:walk': 'mentions', muted: ['walk'] });
    const otherBefore = structuredClone(maya.snapshot().prefs);
    const actorBefore = structuredClone(alex.snapshot().prefs);
    await save(alex, { 'notice:news': null, 'muteUntil:news': 0, 'hide:news': null,
      muted: (actorBefore.muted || []).filter((id: string) => id !== 'news') });
    const actorAfter = alex.snapshot().prefs;
    expect(maya.snapshot().prefs).toEqual(otherBefore);
    expect(actorAfter['muteUntil:walk']).toBe(actorBefore['muteUntil:walk']);
    expect(actorAfter['notice:walk']).toBe(actorBefore['notice:walk']);
    expect(actorAfter.muted).toEqual(['walk']);
    expect(delivery(actorAfter, 'alex', channel, now)).toEqual({ mode: 'all', hidden: false });
  });

  it('saves and reopens scoped input values as boolean or null, never select strings', async () => {
    const alex = account('alex');
    await save(alex, { newline: true, 'newline:maya': false, 'newline:walk': true });
    let prefs = alex.snapshot().prefs;
    expect(prefs.newline).toBe(true);
    expect(prefs['newline:maya']).toBe(false);
    expect(prefs['newline:walk']).toBe(true);
    expect(prefs['newline:maya'] ?? prefs.newline ?? false).toBe(false);
    await save(alex, { 'newline:maya': null });
    prefs = alex.snapshot().prefs;
    expect(prefs['newline:maya']).toBeNull();
    expect(prefs['newline:maya'] ?? prefs.newline ?? false).toBe(true);
    expect(prefs['newline:walk']).toBe(true);
    alex.dispose();
    const reopened = account('alex').snapshot().prefs;
    expect(reopened['newline:maya']).toBeNull();
    expect(reopened['newline:walk']).toBe(true);
    expect(reopened.newline).toBe(true);
  });
});


describe('R2.1224b mute shortcut transitions preserve the underlying notification rule', () => {
  beforeEach(() => {
    for (const key of Object.keys(shortcuts.prefs)) delete shortcuts.prefs[key];
    shortcuts.writes.length = 0;
    vi.spyOn(Date, 'now').mockReturnValue(now);
  });

  it.each(['all', 'mentions'])('permanent → temporary → expired restores original %s', async rule => {
    Object.assign(shortcuts.prefs, { ...base, 'notice:news': rule });
    await setMute(channel, -1);
    expect(delivery(shortcuts.prefs, 'alex', channel, now).mode).toBe('none');
    expect(shortcuts.prefs['notice:news']).toBe(rule);
    expect(shortcuts.prefs.muted).toEqual(['news']);
    await setMute(channel, 15);
    expect(shortcuts.prefs.muted).toEqual([]);
    expect(shortcuts.prefs['muteUntil:news']).toBe(deadline);
    expect(delivery(shortcuts.prefs, 'alex', channel, deadline - 1).mode).toBe('none');
    expect(delivery(shortcuts.prefs, 'alex', channel, deadline).mode).toBe(rule);
    expect(shortcuts.writes.every(diff => !('notice:news' in diff))).toBe(true);
  });

  it('temporary → permanent → unmute resumes a live inherited group rule', async () => {
    Object.assign(shortcuts.prefs, { ...base, 'notice:harbor': 'mentions', 'notice:news': null });
    await setMute(channel, 60);
    await setMute(channel, -1);
    expect(shortcuts.prefs['muteUntil:news']).toBe(0);
    expect(delivery(shortcuts.prefs, 'alex', channel, deadline + 7_200_000).mode).toBe('none');
    await setMute(channel, 0);
    expect(delivery(shortcuts.prefs, 'alex', channel, now).mode).toBe('mentions');
    expect(shortcuts.prefs['notice:news']).toBeNull();
    shortcuts.prefs['notice:harbor'] = 'all';
    expect(delivery(shortcuts.prefs, 'alex', channel, now).mode).toBe('all');
  });

  it('unmute keeps an inherited account preference instead of inventing an all override', async () => {
    Object.assign(shortcuts.prefs, { 'notice:alex': 'mentions', 'hide:alex': true });
    await setMute(dm, -1);
    await setMute(dm, 0);
    expect(delivery(shortcuts.prefs, 'alex', dm, now)).toEqual({ mode: 'mentions', hidden: true });
    expect('notice:maya' in shortcuts.prefs).toBe(false);
  });

  it('leaves explicit Nothing and an ancestor mute intact when only the local overlay is removed', async () => {
    Object.assign(shortcuts.prefs, { ...base, 'notice:news': 'none', 'muteUntil:harbor': deadline });
    await setMute(channel, 15);
    await setMute(channel, 0);
    expect(shortcuts.prefs['notice:news']).toBe('none');
    expect(shortcuts.prefs['muteUntil:harbor']).toBe(deadline);
    expect(delivery(shortcuts.prefs, 'alex', channel, deadline + 1).mode).toBe('none');
  });

  it('deduplicates permanent mute without changing other resources, previews or base levels', async () => {
    Object.assign(shortcuts.prefs, { ...base, muted: ['walk'], 'notice:news': 'mentions',
      'hide:news': true, 'hide:walk': false, 'notice:walk': 'all', 'muteUntil:walk': deadline + 1 });
    await setMute(channel, -1);
    await setMute(channel, -1);
    expect(shortcuts.prefs.muted).toEqual(['walk', 'news']);
    await setMute(channel, 0);
    expect(shortcuts.prefs.muted).toEqual(['walk']);
    expect(shortcuts.prefs['notice:news']).toBe('mentions');
    expect(shortcuts.prefs['hide:news']).toBe(true);
    expect(shortcuts.prefs['hide:walk']).toBe(false);
    expect(shortcuts.prefs['notice:walk']).toBe('all');
    expect(shortcuts.prefs['muteUntil:walk']).toBe(deadline + 1);
    expect(shortcuts.writes.every(diff => Object.keys(diff).sort().join(',') === 'muteUntil:news,muted')).toBe(true);
  });
});
