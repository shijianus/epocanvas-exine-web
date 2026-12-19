import type { MessageProjection } from '../../../../../shared/core-ports/workbench-port';
import { localDateLabel, localDayKey } from '../../../../../shared/presentation/local-time';

/** Presentation only. Missing timestamps never become an invented date or receipt. */
export function messageDay(message: MessageProjection, timeZone?: string): string | null {
  return localDayKey(message.sentAt, timeZone);
}
export function continuesMessage(previous: MessageProjection | undefined, current: MessageProjection, timeZone?: string): boolean {
  return !!previous && previous.conversation === current.conversation && previous.author === current.author && previous.own === current.own
    && previous.sentAt !== undefined && current.sentAt !== undefined && current.sentAt >= previous.sentAt
    && current.sentAt - previous.sentAt < 5 * 60 * 1000 && messageDay(previous, timeZone) !== null
    && messageDay(previous, timeZone) === messageDay(current, timeZone);
}
export function dateLabel(message: MessageProjection, locale: string, timeZone?: string): string {
  return localDateLabel(message.sentAt, locale, timeZone);
}
