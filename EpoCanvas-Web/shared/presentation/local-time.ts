/** GUI presentation only: never alter the Owner timestamp, ordering or deadline. */
export function timestampDate(value: unknown): Date | null {
  if (typeof value !== 'number' || !Number.isFinite(value)) return null;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) ? date : null;
}

export function timestampISO(value: unknown): string | undefined {
  return timestampDate(value)?.toISOString();
}

/** Default to the device zone; an explicit IANA zone supports deterministic verification. */
export function localDayKey(value: unknown, timeZone?: string): string | null {
  const date = timestampDate(value);
  if (!date) return null;
  const parts = new Intl.DateTimeFormat('en-US', {
    year: 'numeric', month: '2-digit', day: '2-digit', calendar: 'gregory', numberingSystem: 'latn', timeZone,
  }).formatToParts(date);
  const part = (type: string) => parts.find(item => item.type === type)?.value;
  return `${part('year')}-${part('month')}-${part('day')}`;
}

export function localClockTime(value: unknown, legacy = '', timeZone?: string): string {
  if (value === undefined) return legacy;
  const date = timestampDate(value);
  return date ? new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone,
  }).format(date) : '';
}

export function conversationTime(conversation: { activityAt?: number; time: string }, timeZone?: string): string {
  // The existing projection uses zero as the absence of conversation history.
  return conversation.activityAt === 0 ? '' : localClockTime(conversation.activityAt, conversation.time, timeZone);
}

export function localDateLabel(value: unknown, locale: string, timeZone?: string): string {
  const date = timestampDate(value);
  return date ? new Intl.DateTimeFormat(locale, {
    year: 'numeric', month: 'long', day: 'numeric', timeZone,
  }).format(date) : locale === 'zh-Hant' ? '對話記錄' : 'Conversation history';
}

export function localDateTime(value: unknown, locale: string, legacy = '', timeZone?: string): string {
  if (value === undefined && legacy) return legacy;
  const date = timestampDate(value);
  return date ? new Intl.DateTimeFormat(locale, {
    year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit',
    hourCycle: 'h23', timeZoneName: 'longOffset', timeZone,
  }).format(date) : locale === 'zh-Hant' ? '時間不可用' : 'Time unavailable';
}
