import validateFrame from '../generated/validate-frame.js';
import { ERROR_CODES, type Frame, type ErrorCode } from '../generated/protocol';

export const LIMITS = Object.freeze({ clientFrame: 65_536, coreFrame: 262_144, depth: 16, draftBytes: 8_192, outstanding: 32, requestQueue: 2_097_152, responseQueue: 1_048_576, streams: 4, streamBlock: 65_536, streamWindow: 4, streamBytes: 1_048_576 });
export type Direction = 'client-to-core' | 'core-to-client';
export class EcipcError extends Error {
  readonly code: ErrorCode;
  readonly retryClass: 'none' | 'same-owner-query' | 'new-authorized-attempt' | 'recovery-required';
  readonly terminal: boolean;
  constructor(code: ErrorCode, message = code as string, terminal = false, retryClass: EcipcError['retryClass'] = 'none') {
    super(message); this.name = 'EcipcError'; this.code = code; this.terminal = terminal; this.retryClass = retryClass;
  }
}
const invalid = (message: string): never => { throw new EcipcError('V25_IPC_SCHEMA_INVALID', message, true); };
const encoder = new TextEncoder();
const decoder = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });
const errorCodes = new Set<string>(ERROR_CODES);

export function strictUtf8(text: string): Uint8Array {
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    if (code >= 0xd800 && code <= 0xdbff) {
      const next = text.charCodeAt(++i);
      if (!(next >= 0xdc00 && next <= 0xdfff)) invalid('Unpaired high surrogate');
    } else if (code >= 0xdc00 && code <= 0xdfff) invalid('Unpaired low surrogate');
  }
  return encoder.encode(text);
}

export function assertDraft(text: string): number {
  const bytes = strictUtf8(text).length;
  if (bytes > LIMITS.draftBytes || Array.from(text).length > LIMITS.draftBytes) {
    throw new EcipcError('V25_IPC_LIMIT', 'Draft exceeds 8,192 UTF-8 bytes or Unicode scalars; text was not truncated and no request ID was consumed.');
  }
  return bytes;
}

/** RFC 8785 serialization uses ECMAScript number serialization and UTF-16 key sorting. */
export function canonicalize(value: unknown, depth = 0): string {
  if (depth > LIMITS.depth) invalid('Maximum JSON nesting depth exceeded');
  if (value === null) return 'null';
  if (typeof value === 'string') { strictUtf8(value); return JSON.stringify(value); }
  if (typeof value === 'number') { if (!Number.isFinite(value)) invalid('Non-finite number'); return JSON.stringify(value); }
  if (typeof value === 'boolean') return value ? 'true' : 'false';
  if (Array.isArray(value)) return `[${value.map(item => canonicalize(item, depth + 1)).join(',')}]`;
  if (typeof value === 'object' && value !== null) {
    const proto = Object.getPrototypeOf(value);
    if (proto !== Object.prototype && proto !== null) invalid('Only plain JSON objects are supported');
    const object = value as Record<string, unknown>;
    return `{${Object.keys(object).sort().map(key => { strictUtf8(key); return `${JSON.stringify(key)}:${canonicalize(object[key], depth + 1)}`; }).join(',')}}`;
  }
  return invalid('Unsupported JSON value');
}

function preparseDepth(text: string): void {
  let inString = false; let escaped = false; let depth = 0;
  for (const char of text) {
    if (inString) {
      if (escaped) escaped = false;
      else if (char === '\\') escaped = true;
      else if (char === '"') inString = false;
    } else if (char === '"') inString = true;
    else if (char === '{' || char === '[') { if (++depth > LIMITS.depth) invalid('Maximum JSON nesting depth exceeded before parse'); }
    else if (char === '}' || char === ']') { if (--depth < 0) invalid('Unbalanced JSON'); }
  }
}

export function assertFrame(value: unknown): asserts value is Frame {
  if (!validateFrame(value)) invalid(`Closed ECIPC/1 shape rejected: ${validateFrame.errors?.[0]?.keyword ?? 'schema'}`);
  const checked = value as Frame;
  if (checked.type === 'error' && !errorCodes.has(checked.errcode)) invalid('Error name is not in the central registry');
}

function assertDirection(value: unknown, direction: Direction): void {
  if (typeof value !== 'object' || value === null || !('type' in value)) invalid('Frame must be an object with a type');
  const kind = (value as {type: unknown}).type;
  const allowed = direction === 'client-to-core' ? ['hello', 'request', 'stream-ack'] : ['hello-result', 'result', 'error', 'stream-data', 'stream-end', 'runtime-changed'];
  if (typeof kind !== 'string' || !allowed.includes(kind)) invalid('Frame direction rejected');
}

export function encodeFrame(value: unknown, direction: Direction, validate = true): Uint8Array {
  if (validate) assertFrame(value);
  assertDirection(value, direction);
  const payload = strictUtf8(canonicalize(value));
  const maximum = direction === 'client-to-core' ? LIMITS.clientFrame : LIMITS.coreFrame;
  if (!payload.length || payload.length + 4 > maximum) invalid('Complete frame byte limit exceeded');
  const framed = new Uint8Array(payload.length + 4);
  new DataView(framed.buffer).setUint32(0, payload.length, false);
  framed.set(payload, 4);
  return framed;
}

export function decodeFrame(bytes: Uint8Array, direction: Direction, validate = true): Frame {
  const maximum = direction === 'client-to-core' ? LIMITS.clientFrame : LIMITS.coreFrame;
  if (bytes.length < 5 || bytes.length > maximum) invalid('Invalid frame length');
  const declared = new DataView(bytes.buffer, bytes.byteOffset, 4).getUint32(0, false);
  if (declared === 0 || declared + 4 !== bytes.length || declared + 4 > maximum) invalid('Length prefix mismatch');
  let text: string;
  try { text = decoder.decode(bytes.subarray(4)); } catch { return invalid('Invalid UTF-8'); }
  if (text.charCodeAt(0) === 0xfeff) invalid('BOM rejected');
  preparseDepth(text);
  let value: unknown;
  try { value = JSON.parse(text) as unknown; } catch { return invalid('Invalid JSON'); }
  if (canonicalize(value) !== text) invalid('Noncanonical JSON/JCS, duplicate keys or trailing data rejected');
  assertDirection(value, direction);
  if (validate) assertFrame(value);
  return value as Frame;
}

/** Bounded incremental framed parser. The declared size is checked before payload allocation. */
export class FrameDecoder {
  private buffer = new Uint8Array(0);
  constructor(private readonly direction: Direction, private readonly validate = true) {}
  reset(): void { this.buffer.fill(0); this.buffer = new Uint8Array(0); }
  feed(chunk: Uint8Array): Frame[] {
    if (chunk.length + this.buffer.length > LIMITS.responseQueue) invalid('Input queue byte budget exceeded');
    const combined = new Uint8Array(this.buffer.length + chunk.length);
    combined.set(this.buffer); combined.set(chunk, this.buffer.length);
    const frames: Frame[] = []; let offset = 0;
    while (combined.length - offset >= 4) {
      const length = new DataView(combined.buffer, combined.byteOffset + offset, 4).getUint32(0, false);
      const maximum = this.direction === 'client-to-core' ? LIMITS.clientFrame : LIMITS.coreFrame;
      if (length === 0 || length + 4 > maximum) invalid('Declared frame length rejected before payload parsing');
      if (combined.length - offset < length + 4) break;
      frames.push(decodeFrame(combined.subarray(offset, offset + length + 4), this.direction, this.validate));
      offset += length + 4;
    }
    this.buffer = combined.slice(offset);
    return frames;
  }
}

export function encodeBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 8192) binary += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}
export function decodeBase64Url(text: string, expected: number): Uint8Array {
  if (!/^[A-Za-z0-9_-]+$/.test(text) || expected < 1 || expected > LIMITS.streamBlock) invalid('Invalid stream block');
  let binary: string;
  try { binary = atob(text.replace(/-/g, '+').replace(/_/g, '/')); } catch { return invalid('Invalid Base64URL'); }
  const bytes = Uint8Array.from(binary, char => char.charCodeAt(0));
  if (bytes.length !== expected || encodeBase64Url(bytes) !== text) invalid('Noncanonical Base64URL or decoded length mismatch');
  return bytes;
}
