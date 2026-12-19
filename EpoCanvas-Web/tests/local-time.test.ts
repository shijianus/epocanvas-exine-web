import { afterEach, describe, expect, it, vi } from 'vitest';
import { createWorkbench } from '../adapters/testing/workbench';
import type { MessageProjection } from '../shared/core-ports/workbench-port';
import { conversationTime, localClockTime, localDateTime, localDayKey, timestampISO } from '../shared/presentation/local-time';
import { continuesMessage, dateLabel, messageDay } from '../products/web/src/features/chat/timeline';

const message = (instant: string): MessageProjection => ({
  id: 'm', conversation: 'c', author: 'Maya', initials: 'MC', own: false,
  text: '我們在北門碰面。', time: '22:11', sentAt: Date.parse(instant),
});
const observed = message('2026-12-13T22:11:15.504Z');
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllEnvs(); });

describe('Local GUI time from canonical timestamps', () => {
  it.each([
    ['Asia/Taipei', '2026-12-14', '06:11', 'December 14, 2026', 'GMT+08:00'],
    ['America/Los_Angeles', '2026-12-13', '14:11', 'December 13, 2026', 'GMT-08:00'],
    ['UTC', '2026-12-13', '22:11', 'December 13, 2026', 'GMT'],
  ])('presents the actual online incident consistently in %s', (zone, day, clock, label, offset) => {
    expect(messageDay(observed, zone)).toBe(day);
    expect(localClockTime(observed.sentAt, observed.time, zone)).toBe(clock);
    expect(conversationTime({ activityAt: observed.sentAt, time: '22:11' }, zone)).toBe(clock);
    expect(dateLabel(observed, 'en', zone)).toBe(label);
    expect(localDateTime(observed.sentAt, 'en', observed.time, zone)).toContain(offset);
    expect(timestampISO(observed.sentAt)).toBe('2026-12-13T22:11:15.504Z');
  });
  it('uses the actual device zone by default, independent of legacy server strings', () => {
    vi.stubEnv('TZ', 'Asia/Taipei');
    expect(messageDay(observed)).toBe('2026-12-14');
    expect(localClockTime(observed.sentAt, 'WRONG SERVER TIME')).toBe('06:11');
    expect(localDateTime(observed.sentAt, 'zh-Hant')).toContain('GMT+08:00');
    expect(dateLabel(observed, 'zh-Hant')).toBe('2026年12月14日');
  });
  it('splits consecutive messages at local midnight even within one UTC day', () => {
    const before = message('2026-12-13T15:59:30Z'), after = message('2026-12-13T16:00:30Z');
    expect(messageDay(before, 'Asia/Taipei')).toBe('2026-12-13');
    expect(messageDay(after, 'Asia/Taipei')).toBe('2026-12-14');
    expect(continuesMessage(before, after, 'Asia/Taipei')).toBe(false);
    expect(continuesMessage(before, after, 'UTC')).toBe(true);
  });
  it('keeps one local day across UTC midnight without changing chronology', () => {
    const before = message('2026-12-13T23:59:30Z'), after = message('2026-12-14T00:00:30Z');
    expect(messageDay(before, 'America/Los_Angeles')).toBe('2026-12-13');
    expect(messageDay(after, 'America/Los_Angeles')).toBe('2026-12-13');
    expect(continuesMessage(before, after, 'America/Los_Angeles')).toBe(true);
    expect(continuesMessage(after, before, 'America/Los_Angeles')).toBe(false);
  });
  it('shows the real DST jump and disambiguates repeated wall times by offset in details', () => {
    const springA = Date.parse('2026-03-08T09:59:00Z'), springB = Date.parse('2026-03-08T10:00:00Z');
    expect(localClockTime(springA, '', 'America/Los_Angeles')).toBe('01:59');
    expect(localClockTime(springB, '', 'America/Los_Angeles')).toBe('03:00');
    const fallA = Date.parse('2026-11-01T08:30:00Z'), fallB = Date.parse('2026-11-01T09:30:00Z');
    expect(localClockTime(fallA, '', 'America/Los_Angeles')).toBe('01:30');
    expect(localClockTime(fallB, '', 'America/Los_Angeles')).toBe('01:30');
    expect(localDateTime(fallA, 'en', '', 'America/Los_Angeles')).toContain('GMT-07:00');
    expect(localDateTime(fallB, 'en', '', 'America/Los_Angeles')).toContain('GMT-08:00');
  });
  it.each([null, Number.NaN, Number.POSITIVE_INFINITY, 8.64e15 + 1, -8.64e15 - 1, '1765750275504'])('does not invent a date for an invalid timestamp %s', value => {
    expect(localDayKey(value)).toBeNull();
    expect(localClockTime(value, '22:11')).toBe('');
    expect(localDateTime(value, 'en', '22:11')).toBe('Time unavailable');
    expect(timestampISO(value)).toBeUndefined();
  });
  it('distinguishes missing legacy time, valid epoch zero and empty conversation activity', () => {
    expect(localClockTime(undefined, '22:11')).toBe('22:11');
    expect(localDateTime(undefined, 'en', '22:11')).toBe('22:11');
    expect(localDayKey(undefined)).toBeNull();
    expect(timestampISO(0)).toBe('1970-01-01T00:00:00.000Z');
    expect(conversationTime({ activityAt: 0, time: '22:11' }, 'UTC')).toBe('');
    expect(conversationTime({ time: '22:11' }, 'UTC')).toBe('22:11');
  });
  it('retains the same local date, message time and list time after isolated Owner send and reselection', async () => {
    vi.stubEnv('TZ', 'Asia/Taipei');
    vi.spyOn(Date, 'now').mockReturnValue(observed.sentAt!);
    const workbench = createWorkbench({ fixture: 'community' });
    try {
      workbench.mock.setFaults({ delayMs: 0 });
      await workbench.initialize();
      const selected = workbench.getSnapshot().selected;
      await workbench.sendMessage('週六我會帶相機。\n我們在北門碰面。');
      const sent = workbench.getSnapshot().messages.at(-1)!;
      expect(sent).toMatchObject({ sentAt: observed.sentAt, state: 'send.source-admitted' });
      expect(localClockTime(sent.sentAt, sent.time)).toBe('06:11');
      await workbench.selectConversation('dm-noah');
      await workbench.selectConversation(selected);
      const reselected = workbench.getSnapshot().messages.find(item => item.id === sent.id)!;
      expect(reselected.sentAt).toBe(sent.sentAt);
      expect(localClockTime(reselected.sentAt, reselected.time)).toBe('06:11');
      expect(messageDay(reselected)).toBe('2026-12-14');
      expect(conversationTime(workbench.getSnapshot().conversations.find(item => item.id === selected)!)).toBe('06:11');
    } finally { workbench.dispose(); }
  });
});
