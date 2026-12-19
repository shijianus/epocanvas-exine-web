import { describe, it, expect } from 'vitest';
import { EcipcClient, assertDraft, canonicalize, decodeFrame, encodeFrame, EcipcError, FrameDecoder } from '../shared/ecipc-client';
import { decodeBase64Url, encodeBase64Url } from '../shared/ecipc-client/codec';
import { MockCoreAdapter, MockCoreStore, DEMO_HANDLES, DEMO_TEXT } from '../adapters/testing/mock-core';
import { METHODS, FRAME_TYPES, ERROR_CODES, type Frame, type ChannelContext, type Request } from '../shared/generated/protocol';
import { catalog } from '../shared/generated/catalog';
import type { EcipcTransport } from '../shared/ecipc-client/transport';

const context: ChannelContext = { v: 'ECIPC/1', ipc_session_id: 'e1'.repeat(32), runtime_id: '00000000-0000-4000-8000-000000000001', account_epoch: '1' };
const operationId = '11111111-1111-4111-8111-111111111111';
const draftParams = { conversation_handle: DEMO_HANDLES.conversations.sovereign, draft_handle: null, expected_revision: null, text: 'Hello, Quiet Exchange.' };
function ready() { const core = new MockCoreAdapter(); core.setFaults({ delayMs: 0 }); return { core, client: new EcipcClient(core) }; }
function request(id: number, text?: string): Request {
  return text === undefined ? { ...context, type: 'request', request_id: String(id), method: 'session.status', params: {} } : { ...context, type: 'request', request_id: String(id), method: 'draft.save', params: { ...draftParams, text } };
}
function raw(text: string): Uint8Array { const data = new TextEncoder().encode(text); const frame = new Uint8Array(data.length + 4); new DataView(frame.buffer).setUint32(0, data.length); frame.set(data, 4); return frame; }
function rawCore() {
  const core = new MockCoreAdapter(); core.setFaults({ delayMs: 0 }); const frames: Frame[] = [];
  core.subscribe(bytes => frames.push(decodeFrame(bytes, 'core-to-client')));
  core.send(encodeFrame({ v: 'ECIPC/1', type: 'hello', nonce: 'de'.repeat(32), mode: 'local-interactive' }, 'client-to-core'));
  return { core, frames };
}

describe('immutable contract projections', () => {
  it('keeps exactly 16 methods, 9 frames, 47 states and 128 registered codes', () => {
    expect(METHODS).toHaveLength(16); expect(FRAME_TYPES).toHaveLength(9); expect(catalog.states).toHaveLength(47); expect(ERROR_CODES).toHaveLength(128);
    expect(catalog.states.filter(s => (s.platforms as readonly string[]).includes('windows'))).toHaveLength(44);
    expect(catalog.states.filter(s => s.id.startsWith('client.'))).toHaveLength(7);
  });
  it('preserves the three mandatory honest visual mappings', () => {
    const state = (id: string) => catalog.states.find(s => s.id === id);
    expect(state('service.standard')).toMatchObject({ icon: 'settings', semantic: 'neutral' });
    expect(state('send.draft-saved')).toMatchObject({ icon: 'conversation', semantic: 'neutral' });
    expect(state('send.source-admitted')).toMatchObject({ icon: 'sent', semantic: 'pending' });
  });
});

describe('framed JCS and strict preflight', () => {
  it('writes a real big-endian prefix and byte-exact JCS', () => {
    const value = request(1); const bytes = encodeFrame(value, 'client-to-core');
    expect(new DataView(bytes.buffer).getUint32(0, false)).toBe(bytes.length - 4);
    expect(new TextDecoder().decode(bytes.slice(4))).toBe(canonicalize(value));
    expect(decodeFrame(bytes, 'client-to-core')).toEqual(value);
  });
  it('supports arbitrary transport segmentation with bounded parsing', () => {
    const bytes = encodeFrame(request(1), 'client-to-core'); const decoder = new FrameDecoder('client-to-core');
    expect(decoder.feed(bytes.slice(0, 2))).toEqual([]);
    expect(decoder.feed(bytes.slice(2, 30))).toEqual([]);
    expect(decoder.feed(bytes.slice(30))).toEqual([request(1)]);
  });
  it.each([
    '{"v":"ECIPC/1","type":"hello","nonce":"' + 'de'.repeat(32) + '","mode":"local-interactive"}',
    '{"mode":"local-interactive","nonce":"' + 'de'.repeat(32) + '","type":"hello","v":"ECIPC/1","v":"ECIPC/1"}',
    ' {"mode":"local-interactive","nonce":"' + 'de'.repeat(32) + '","type":"hello","v":"ECIPC/1"}',
  ])('rejects non-JCS, duplicates and leading whitespace', text => expect(() => decodeFrame(raw(text), 'client-to-core')).toThrow(EcipcError));
  it('rejects BOM, invalid UTF-8 and trailing bytes', () => {
    expect(() => decodeFrame(raw('\ufeff{}'), 'client-to-core')).toThrow();
    expect(() => decodeFrame(new Uint8Array([0, 0, 0, 2, 0xc0, 0xaf]), 'client-to-core')).toThrow();
    const good = encodeFrame(request(1), 'client-to-core'); const bad = new Uint8Array(good.length + 1); bad.set(good);
    expect(() => decodeFrame(bad, 'client-to-core')).toThrow();
  });
  it('rejects zero/oversize declared lengths before payload allocation', () => {
    const decoder = new FrameDecoder('client-to-core');
    expect(() => decoder.feed(new Uint8Array([0, 1, 0, 0]))).toThrow();
    expect(() => new FrameDecoder('core-to-client').feed(new Uint8Array(4))).toThrow();
  });
  it('rejects depth greater than 16 before parse', () => expect(() => decodeFrame(raw('['.repeat(17) + '0' + ']'.repeat(17)), 'client-to-core', false)).toThrow());
  it('rejects unknown fields, forbidden methods, error-name invention and wrong directions', () => {
    expect(() => encodeFrame({ ...request(1), extra: true }, 'client-to-core')).toThrow();
    expect(() => encodeFrame({ ...request(1), method: 'trust.status' }, 'client-to-core')).toThrow();
    expect(() => encodeFrame({ ...context, type: 'error', request_id: '1', errcode: 'V25_INVENTED', retry_class: 'none' }, 'core-to-client')).toThrow();
    expect(() => encodeFrame(request(1), 'core-to-client')).toThrow();
  });
  it('counts ASCII, three-byte CJK and four-byte scalar budgets exactly', () => {
    expect(assertDraft('a'.repeat(8192))).toBe(8192); expect(assertDraft('字'.repeat(2730))).toBe(8190); expect(assertDraft('😀'.repeat(2048))).toBe(8192);
    expect(() => assertDraft('字'.repeat(2731))).toThrowError(/8,192/); expect(() => assertDraft('😀'.repeat(2049))).toThrow();
    expect(() => assertDraft('\ud800')).toThrow(); expect(() => assertDraft('\udc00')).toThrow();
  });
  it('keeps worst-case JCS escape expansion within the complete request limit', () => {
    const bytes = encodeFrame(request(1, '\u0000'.repeat(8192)), 'client-to-core');
    expect(bytes.length).toBeGreaterThan(49_152); expect(bytes.length).toBeLessThanOrEqual(65_536);
  });
  it('keeps U64 decimal identity precise beyond binary64 safe integer', () => {
    const frame = { ...request(1), request_id: '18446744073709551615' };
    expect(decodeFrame(encodeFrame(frame, 'client-to-core'), 'client-to-core')).toEqual(frame);
    expect(() => encodeFrame({ ...frame, request_id: '18446744073709551616' }, 'client-to-core')).toThrow();
    expect(() => encodeFrame({ ...frame, request_id: '01' }, 'client-to-core')).toThrow();
  });
});

describe('request ID, bounded refusal and typed client', () => {
  it('preflights an oversized draft without writing a frame or consuming an ID', async () => {
    const { core, client } = ready(); await client.connect();
    await expect(client.request('draft.save', { ...draftParams, text: '字'.repeat(3000) })).rejects.toMatchObject({ code: 'V25_IPC_LIMIT' });
    expect(client.snapshot.nextRequestId).toBe('1'); expect(core.snapshot.nextRequestId).toBe('1');
    await expect(client.request('session.status', {})).resolves.toMatchObject({ final_authorization: false });
    client.close();
  });
  it('consumes bounded over-limit raw draft ID and keeps the channel alive', () => {
    const { core, frames } = rawCore();
    core.send(encodeFrame(request(1, '字'.repeat(3000)), 'client-to-core', false));
    expect(frames.at(-1)).toMatchObject({ type: 'error', errcode: 'V25_IPC_LIMIT', request_id: '1' });
    core.send(encodeFrame(request(2), 'client-to-core'));
    expect(frames.at(-1)).toMatchObject({ type: 'result', request_id: '2' }); expect(core.snapshot.closed).toBe(false);
    core.close();
  });
  it('admits 32, consumes refused ID 33, then accepts ID 34', () => {
    const { core, frames } = rawCore(); core.setFaults({ holdResponses: true });
    for (let id = 1; id <= 33; id++) core.send(encodeFrame(request(id), 'client-to-core'));
    expect(core.snapshot.outstanding).toBe(32); expect(core.snapshot.nextRequestId).toBe('34');
    expect(frames.at(-1)).toMatchObject({ type: 'error', errcode: 'V25_IPC_LIMIT', request_id: '33' });
    core.flushHeld(); core.send(encodeFrame(request(34), 'client-to-core'));
    expect(frames.at(-1)).toMatchObject({ type: 'result', request_id: '34' }); expect(core.snapshot.closed).toBe(false); core.close();
  });
  it.each([0, 2])('closes a replay/gap %i without executing a request', id => {
    const { core } = rawCore(); core.send(encodeFrame({ ...request(1), request_id: String(id) }, 'client-to-core', false));
    expect(core.snapshot.closed).toBe(true); expect(core.snapshot.operations).toBe(0);
  });
  it('rejects unknown parameters even when a draft also exceeds its byte budget', () => {
    const { core } = rawCore();
    core.send(encodeFrame({ ...request(1, '字'.repeat(3000)), params: { ...draftParams, text: '字'.repeat(3000), path: '/etc/passwd' } }, 'client-to-core', false));
    expect(core.snapshot.closed).toBe(true); expect(core.snapshot.drafts).toBe(0);
  });
  it('publishes actual serialized traffic to the protocol monitor', async () => {
    const { client } = ready(); const records: Array<{ direction: string; bytes: number }> = []; client.subscribeMonitor(record => records.push(record));
    await client.request('session.status', {});
    expect(records.map(r => r.direction)).toEqual(['client→core', 'core→client', 'client→core', 'core→client']);
    expect(records.every(r => r.bytes > 4)).toBe(true); client.close();
  });
});

describe('owner method behavior and idempotency', () => {
  it('executes all 16 frozen methods without any extension', async () => {
    const { client } = ready(); const methods = new Set<string>(); client.subscribeMonitor(r => { if (r.frame.type === 'request') methods.add(r.frame.method); });
    await client.request('session.status', {});
    const login = await client.request('account.login', { source_origin: 'https://demo.invalid', intent: 'new-device' });
    await expect(client.request('conversation.list', { cursor: null, limit: 100 })).rejects.toMatchObject({ code: 'V24_AUTH_ENROLLMENT_SCOPE' });
    await client.request('account.enroll', { login_handle: login.login_handle });
    await client.request('account.recover', { source_origin: 'https://demo.invalid', recovery_mode: 'registered-recovery' });
    await client.request('account.unlock', {});
    expect((await client.request('conversation.list', { cursor: null, limit: 100 })).items).toHaveLength(3);
    const message = await client.request('message.read', { conversation_handle: DEMO_HANDLES.conversations.sovereign, message_handle: DEMO_HANDLES.messages.welcome });
    expect(await client.readStream(message.stream_id)).toContain('Every state');
    const draft = await client.request('draft.save', draftParams);
    const operation = await client.request('message.send', { draft_handle: draft.draft_handle, draft_revision: draft.revision, client_operation_id: operationId });
    expect(operation.delivery_state).toBe('not-asserted');
    await client.request('operation.query', { operation_handle: operation.operation_handle });
    expect((await client.request('operation.cancel', { operation_handle: operation.operation_handle })).state).toBe('committed');
    const imported = await client.request('attachment.import', { conversation_handle: DEMO_HANDLES.conversations.sovereign, client_operation_id: '22222222-2222-4222-8222-222222222222' });
    const preview = await client.request('attachment.open', { attachment_handle: imported.attachment_handle });
    expect(await client.readStream(preview.stream_id)).toBe(DEMO_TEXT);
    await client.request('attachment.export', { attachment_handle: imported.attachment_handle, client_operation_id: '33333333-3333-4333-8333-333333333333' });
    await client.request('account.lock', {}); await client.request('account.logout', {});
    expect([...methods].sort()).toEqual([...METHODS].sort()); client.close();
  });
  it('reuses the same owner operation and rejects changed intent under the same UUID', async () => {
    const { client, core } = ready(); const draft = await client.request('draft.save', draftParams);
    const intent = { draft_handle: draft.draft_handle, draft_revision: draft.revision, client_operation_id: operationId };
    const first = await client.request('message.send', intent); const second = await client.request('message.send', intent);
    expect(second).toEqual(first); expect(core.snapshot.operations).toBe(1);
    await expect(client.request('message.send', { ...intent, draft_revision: '2' })).rejects.toMatchObject({ code: 'V24_ROLLBACK_IDEMPOTENCY_CONFLICT' }); client.close();
  });
  it('preserves business idempotency across a new framed channel to the same mock owner store', async () => {
    const store = new MockCoreStore(); const core1 = new MockCoreAdapter(store); core1.setFaults({ delayMs: 0 }); const client1 = new EcipcClient(core1);
    const draft = await client1.request('draft.save', draftParams); const intent = { draft_handle: draft.draft_handle, draft_revision: draft.revision, client_operation_id: operationId };
    const first = await client1.request('message.send', intent); client1.close();
    const core2 = new MockCoreAdapter(store); core2.setFaults({ delayMs: 0 }); const client2 = new EcipcClient(core2);
    expect(await client2.request('message.send', intent)).toEqual(first); expect(core2.snapshot.operations).toBe(1); client2.close();
  });
  it('reconciles a pending owner without another send, and cancel does not undo committed work', async () => {
    const { client, core } = ready(); core.setFaults({ sendPending: true }); const draft = await client.request('draft.save', draftParams);
    const op = await client.request('message.send', { draft_handle: draft.draft_handle, draft_revision: draft.revision, client_operation_id: operationId });
    expect(op.state).toBe('pending'); core.settleOperations();
    expect(await client.request('operation.query', { operation_handle: op.operation_handle })).toMatchObject({ state: 'committed', delivery_state: 'not-asserted' });
    expect(core.snapshot.sendAttempts).toBe(1); client.close();
  });
  it('keeps draft-save available offline but refuses a new send', async () => {
    const { client, core } = ready(); core.setFaults({ offline: true }); const draft = await client.request('draft.save', draftParams);
    await expect(client.request('message.send', { draft_handle: draft.draft_handle, draft_revision: draft.revision, client_operation_id: operationId })).rejects.toMatchObject({ code: 'V24_ROLLBACK_PREFLIGHT_REQUIRED' }); client.close();
  });
  it('rejects plaintext stream release in metadata-only mode', async () => {
    const { client } = ready(); await client.connect('metadata-only');
    await expect(client.request('attachment.open', { attachment_handle: DEMO_HANDLES.attachment })).rejects.toMatchObject({ code: 'V24_PRIVACY_OUTPUT_REQUIRES_EXPORT' }); client.close();
  });
  it('increments epoch on lock and rejects pending stale releases', async () => {
    const { client, core } = ready(); await client.connect(); core.setFaults({ holdResponses: true });
    const pending = client.request('session.status', {}); const caught = expect(pending).rejects.toMatchObject({ code: 'V24_ADMISSION_BINDING' });
    await Promise.resolve(); core.changeEpoch('locked'); await caught; core.flushHeld();
    expect(client.snapshot.accountEpoch).toBe('2'); expect(client.snapshot.outstanding).toBe(0); expect(client.snapshot.connected).toBe(true); client.close();
  });
  it.each([
    [{ tlsFailure: true }, 'V24_TLS_CERTIFICATE_REJECTED'],
    [{ updateBlocked: true }, 'V24_UPDATE_SCOPE_BLOCKED'],
    [{ policyStale: true }, 'V24_UPDATE_POLICY_STALE'],
  ] as const)('fails closed under the configured network/release owner fault', async (fault, code) => {
    const { client, core } = ready(); core.setFaults(fault);
    await expect(client.request('account.login', { source_origin: 'https://demo.invalid', intent: 'existing-device' })).rejects.toMatchObject({ code }); client.close();
  });
});

describe('stream sequence, bytes and credit', () => {
  it('does not send late final-block credit across an asynchronous byte transport', async () => {
    const core = new MockCoreAdapter(); core.setFaults({ delayMs: 0 }); core.setPreviewText('x'.repeat(150_000));
    let closed = false;
    const transport: EcipcTransport = {
      qualification: 'mock-contract', createHandshakeNonce: () => core.createHandshakeNonce(),
      send(bytes) { const owned = bytes.slice(); queueMicrotask(() => { if (!closed) core.send(owned); }); },
      subscribe(onBytes, onClose) { return core.subscribe(bytes => { const owned = bytes.slice(); queueMicrotask(() => { if (!closed) onBytes(owned); }); }, reason => queueMicrotask(() => { if (!closed) onClose?.(reason); })); },
      close() { closed = true; core.close(); },
    };
    const client = new EcipcClient(transport); let acknowledgements = 0;
    client.subscribeMonitor(record => { if (record.direction === 'client→core' && record.frame.type === 'stream-ack') acknowledgements++; });
    const preview = await client.request('attachment.open', { attachment_handle: DEMO_HANDLES.attachment });
    expect(await client.readStream(preview.stream_id)).toBe('x'.repeat(150_000));
    expect(acknowledgements).toBe(2); // Only the two grants needed for three blocks.
    expect(core.snapshot.closed).toBe(false);
    await expect(client.request('session.status', {})).resolves.toMatchObject({ final_authorization: false });
    expect(client.snapshot.connected).toBe(true); client.close();
  });
  it('streams multiple bounded blocks and writes real acknowledgements', async () => {
    const { client, core } = ready(); const text = 'x'.repeat(150_000); core.setPreviewText(text);
    const kinds: string[] = []; client.subscribeMonitor(r => kinds.push(r.frame.type));
    const preview = await client.request('attachment.open', { attachment_handle: DEMO_HANDLES.attachment });
    expect(await client.readStream(preview.stream_id)).toBe(text);
    expect(kinds.filter(k => k === 'stream-data')).toHaveLength(3); expect(kinds).toContain('stream-ack');
    expect(client.snapshot.streams).toBe(0); client.close();
  });
  it('rejects noncanonical Base64URL and decoded-size lies', () => {
    expect(encodeBase64Url(new Uint8Array([0xff]))).toBe('_w');
    expect(() => decodeBase64Url('_x', 1)).toThrow(); expect(() => decodeBase64Url('_w==', 1)).toThrow(); expect(() => decodeBase64Url('_w', 2)).toThrow();
  });
  it('does not permit a fifth live stream', () => {
    const { core, frames } = rawCore(); core.setPreviewText('x'.repeat(150_000));
    for (let i = 1; i <= 5; i++) core.send(encodeFrame({ ...context, type: 'request', request_id: String(i), method: 'attachment.open', params: { attachment_handle: DEMO_HANDLES.attachment } }, 'client-to-core'));
    expect(core.snapshot.streams).toBe(4); expect(frames.at(-1)).toMatchObject({ type: 'error', errcode: 'V25_IPC_LIMIT', request_id: '5' }); core.close();
  });
  it('refuses an ACK that exceeds the frozen credit bound', () => {
    const { core, frames } = rawCore(); core.setPreviewText('x'.repeat(150_000));
    core.send(encodeFrame({ ...context, type: 'request', request_id: '1', method: 'attachment.open', params: { attachment_handle: DEMO_HANDLES.attachment } }, 'client-to-core'));
    const result = frames.find(f => f.type === 'result' && f.method === 'attachment.open');
    if (!result || result.type !== 'result' || result.method !== 'attachment.open') throw new Error('fixture failed');
    core.send(encodeFrame({ ...context, type: 'stream-ack', request_id: '1', stream_id: result.result.stream_id, acknowledged_sequence: '0', window_blocks: 5 }, 'client-to-core', false));
    expect(core.snapshot.closed).toBe(true);
  });
  it('closes stream capabilities when the owner epoch changes', async () => {
    const { client, core } = ready(); core.setPreviewText('x'.repeat(150_000));
    const preview = await client.request('attachment.open', { attachment_handle: DEMO_HANDLES.attachment }); core.changeEpoch('locked');
    await expect(client.readStream(preview.stream_id)).rejects.toMatchObject({ code: 'V24_ADMISSION_BINDING' }); expect(core.snapshot.streams).toBe(0); client.close();
  });
});
