import { assertFrame, canonicalize, EcipcError, encodeBase64Url, encodeFrame, FrameDecoder, LIMITS, strictUtf8 } from '../../../shared/ecipc-client/codec';
import type { EcipcTransport } from '../../../shared/ecipc-client/transport';
import { METHODS, type ChannelContext, type ErrorCode, type Frame, type Method, type Request, type ResultMap, type StreamAck } from '../../../shared/generated/protocol';

export const DEMO_HANDLES = Object.freeze({
  account: 'a0'.repeat(32), device: 'd0'.repeat(32),
  conversations: { sovereign: 'a1'.repeat(32), encrypted: 'a2'.repeat(32), public: 'a3'.repeat(32) },
  messages: { welcome: 'b1'.repeat(32), brief: 'b2'.repeat(32), attachment: 'b3'.repeat(32) },
  attachment: 'c1'.repeat(32),
});
export const DEMO_TEXT = 'ECCP V8.0 · Quiet Exchange\n\nThis is a synthetic, inert-text preview. No real keys, cryptography or user files are used.\n\nA source receipt binds bytes and a signing identity. It does not establish that a claim is true.\n';
export interface MockFaults { offline: boolean; locked: boolean; delayMs: number; holdResponses: boolean; sendPending: boolean; tlsFailure: boolean; policyStale: boolean; updateBlocked: boolean; recoveryFrozen: boolean; rwcBacklog: boolean }
type Draft = { submitted?:boolean; handle: string; conversation: string; revision: string; text: string };
export interface TestConversationRecord { handle:string; label:string; lastMessageAt:number; canSend:boolean; text:string; }
type Operation = { conversation?:string; handle: string; intent: string; clientId: string; state: 'pending' | 'committed' | 'abandoned' | 'failed-closed' | 'unknown' };
type OutgoingStream = { id: string; request: Request; data: Uint8Array; offset: number; sequence: bigint; acknowledged: bigint; window: number; sentUnacked: number };
/** Explicit in-memory mock owner store. Share it across contract channels to test idempotency on reconnect. */
export class MockCoreStore {
  readonly drafts = new Map<string, Draft>();
  readonly operations = new Map<string, Operation>();
  readonly operationIds = new Map<string, string>();
  handleCounter = 100n;
}
/** Contract demonstration only. This adapter contains synthetic data and NO cryptography. */
export class MockCoreAdapter implements EcipcTransport {
  readonly qualification = 'mock-contract' as const;
  readonly faults: MockFaults = { offline: false, locked: false, delayMs: 24, holdResponses: false, sendPending: false, tlsFailure: false, policyStale: false, updateBlocked: false, recoveryFrozen: false, rwcBacklog: false };
  private context: ChannelContext = { v: 'ECIPC/1', ipc_session_id: 'e1'.repeat(32), runtime_id: '00000000-0000-4000-8000-000000000001', account_epoch: '1' };
  private readonly decoder = new FrameDecoder('client-to-core', false);
  private readonly listeners = new Set<(bytes: Uint8Array) => void>();
  private readonly closeListeners = new Set<(reason: string) => void>();
  private nextRequest = 1n;
  private handshake = false;
  private closed = false;
  private metadataOnly = false;
  private bootstrap = false;
  private uuidCounter = 100n;
  private readonly outstanding = new Map<string, number>();
  private readonly held: Array<() => void> = [];
  private readonly timers = new Set<ReturnType<typeof setTimeout>>();
  private readonly drafts: Map<string, Draft>;
  private readonly operations: Map<string, Operation>;
  private readonly operationIds: Map<string, string>;
  private readonly loginHandles = new Map<string, { expires: number; intent: 'existing-device' | 'new-device' }>();
  private readonly streams = new Map<string, OutgoingStream>();
  private queuedResponseBytes = 0;
  private sendAttempts = 0;
  private previewText = DEMO_TEXT;
  private emptyFixture = false;
  private testConversations:ReadonlyMap<string,TestConversationRecord>|null=null;
  private admissionGeneration=0;
  private testAccountId='alex';
  private readonly testAccounts=new Map<string,{drafts:Map<string,Draft>;operations:Map<string,Operation>;operationIds:Map<string,string>}>();
  private readonly retiredConversations=new Set<string>();
  constructor(private readonly store = new MockCoreStore()) { this.drafts = store.drafts; this.operations = store.operations; this.operationIds = store.operationIds; }
  createHandshakeNonce(): string { return 'de'.repeat(32); }
  subscribe(onBytes: (bytes: Uint8Array) => void, onClose?: (reason: string) => void): () => void {
    this.listeners.add(onBytes); if (onClose) this.closeListeners.add(onClose);
    return () => { this.listeners.delete(onBytes); if (onClose) this.closeListeners.delete(onClose); };
  }
  get snapshot() { return { closed: this.closed, nextRequestId: this.nextRequest.toString(), outstanding: this.outstanding.size, queuedResponseBytes: this.queuedResponseBytes, drafts: this.drafts.size, operations: this.operations.size, sendAttempts: this.sendAttempts, bootstrap: this.bootstrap, streams: this.streams.size, accountEpoch: this.context.account_epoch }; }
  setFaults(faults: Partial<MockFaults>): void { Object.assign(this.faults, faults); }
  /** Explicit test-fixture selection, never a production conversation mutation. */
  setEmptyFixture(empty: boolean): void { this.emptyFixture = empty; }
  /** Test Owner admission change. No new ECIPC method or real membership authority. */
  retireTestConversation(handle:string):void {
    this.retiredConversations.add(handle);
    for(const [id,draft] of this.drafts)if(draft.conversation===handle)this.drafts.delete(id);
  }
  /** Account-local synthetic Core state survives switching; never shared across account authority. */
  switchTestAccount(accountId:string):void {
    this.testAccounts.set(this.testAccountId,{drafts:new Map(this.drafts),operations:new Map(this.operations),operationIds:new Map(this.operationIds)});
    this.drafts.clear();this.operations.clear();this.operationIds.clear();
    const restored=this.testAccounts.get(accountId);
    if(restored){for(const [k,v] of restored.drafts)this.drafts.set(k,v);for(const [k,v] of restored.operations)this.operations.set(k,v);for(const [k,v] of restored.operationIds)this.operationIds.set(k,v);}
    this.testAccountId=accountId;
  }
  /** Isolated fixture authority, admitted before frozen ECIPC calls. No production RPC is added. */
  setTestConversations(records:readonly TestConversationRecord[],reset=false):void {
    this.admissionGeneration++;
    this.testConversations=new Map(records.map(record=>[record.handle,{...record}]));
    for(const [id,draft] of this.drafts)if(reset||!this.testConversations.has(draft.conversation))this.drafts.delete(id);
    for(const [id,operation] of this.operations)if(reset||operation.conversation&&!this.testConversations.has(operation.conversation)){this.operations.delete(id);this.operationIds.delete(operation.clientId);}
    for(const handle of this.testConversations.keys())this.retiredConversations.delete(handle);
  }
  private conversationAllowed(handle:string,write=false):boolean {
    if(this.retiredConversations.has(handle)||this.emptyFixture)return false;
    if(this.testConversations){const record=this.testConversations.get(handle);return !!record&&(!write||record.canSend);}
    return Object.values(DEMO_HANDLES.conversations).includes(handle);
  }
  flushHeld(): void { this.faults.holdResponses = false; for (const release of this.held.splice(0)) release(); }
  settleOperations(): void { for (const op of this.operations.values()) if (op.state === 'pending' || op.state === 'unknown') op.state = 'committed'; this.faults.sendPending = false; }
  listDrafts(): ReadonlyArray<Readonly<Draft>> { return [...this.drafts.values()].filter(d=>!d.submitted).map(d => ({ ...d })); }
  operationSnapshot(): ReadonlyArray<Readonly<Operation>> { return [...this.operations.values()].map(op => ({ ...op })); }
  /** Test-only inert text fixture; never an upload or filesystem API. */
  setPreviewText(text: string): void { if (strictUtf8(text).length > LIMITS.streamBytes) throw new EcipcError('V25_IPC_LIMIT'); this.previewText = text; }
  private handle(): string { return (++this.store.handleCounter).toString(16).padStart(64, '0'); }
  private uuid(): string { return `00000000-0000-4000-8000-${(++this.uuidCounter).toString(16).padStart(12, '0')}`; }
  send(bytes: Uint8Array): void {
    if (this.closed) throw new EcipcError('V25_IPC_SCHEMA_INVALID', 'Mock channel is closed', true);
    try { for (const frame of this.decoder.feed(bytes)) this.accept(frame, encodeFrame(frame, 'client-to-core', false).length); }
    catch (error) { this.terminate(error instanceof Error ? error.message : String(error)); }
  }
  private accept(frame: Frame, byteLength: number): void {
    if (frame.type === 'hello') {
      assertFrame(frame);
      if (this.handshake) throw new EcipcError('V25_IPC_SCHEMA_INVALID', 'Repeated handshake', true);
      this.handshake = true; this.metadataOnly = frame.mode === 'metadata-only';
      this.emit({ ...this.context, type: 'hello-result', nonce: frame.nonce, mode: frame.mode }); return;
    }
    if (!this.handshake || !('ipc_session_id' in frame) || frame.v !== 'ECIPC/1' || frame.ipc_session_id !== this.context.ipc_session_id || frame.runtime_id !== this.context.runtime_id || frame.account_epoch !== this.context.account_epoch) throw new EcipcError('V25_IPC_SCHEMA_INVALID', 'Channel binding mismatch', true);
    if (frame.type === 'stream-ack') { assertFrame(frame); this.acknowledge(frame); return; }
    if (frame.type !== 'request') throw new EcipcError('V25_IPC_SCHEMA_INVALID', 'Wrong client direction', true);
    const fields = Object.keys(frame).sort().join(',');
    if (fields !== ['v', 'ipc_session_id', 'runtime_id', 'account_epoch', 'type', 'request_id', 'method', 'params'].sort().join(',') || !METHODS.includes(frame.method) || !/^[1-9][0-9]{0,19}$/.test(frame.request_id) || BigInt(frame.request_id) !== this.nextRequest || this.nextRequest > 18_446_744_073_709_551_615n) throw new EcipcError('V25_IPC_SCHEMA_INVALID', 'Invalid envelope or request ID sequence', true);
    // This is deliberately BEFORE outstanding, text size and owner admission.
    this.nextRequest++;
    if (frame.method === 'draft.save' && typeof frame.params === 'object' && frame.params !== null && typeof frame.params.text === 'string') {
      // Verify all non-size fields first; unknown members are never turned into a harmless limit.
      assertFrame({ ...frame, params: { ...frame.params, text: '' } });
      if (strictUtf8(frame.params.text).length > LIMITS.draftBytes || Array.from(frame.params.text).length > LIMITS.draftBytes) { this.error(frame, 'V25_IPC_LIMIT'); return; }
    } else assertFrame(frame);
    const queuedBytes = [...this.outstanding.values()].reduce((n, size) => n + size, 0);
    if (this.outstanding.size >= LIMITS.outstanding || queuedBytes + byteLength > LIMITS.requestQueue) { this.error(frame, 'V25_IPC_LIMIT'); return; }
    this.outstanding.set(frame.request_id, byteLength);
    const guarded = this.guard(frame.method);
    if (guarded) { this.outstanding.delete(frame.request_id); this.error(frame, guarded); return; }
    try { this.execute(frame); }
    catch (error) { this.outstanding.delete(frame.request_id); if (error instanceof EcipcError && !error.terminal) this.error(frame, error.code, error.retryClass); else throw error; }
  }
  private guard(method: Method): ErrorCode | null {
    if (['session.status', 'account.lock', 'account.logout'].includes(method)) return null;
    if (this.faults.tlsFailure && ['account.login', 'account.enroll', 'account.recover', 'message.send'].includes(method)) return 'V24_TLS_CERTIFICATE_REJECTED';
    if (this.faults.updateBlocked && ['account.login', 'account.enroll', 'message.send'].includes(method)) return 'V24_UPDATE_SCOPE_BLOCKED';
    if (this.faults.policyStale && ['account.login', 'account.enroll', 'message.send'].includes(method)) return 'V24_UPDATE_POLICY_STALE';
    if (['account.login', 'account.enroll', 'account.recover', 'account.unlock'].includes(method)) return null;
    if (this.faults.locked) return 'V24_ADMISSION_DENIED';
    if (this.bootstrap) return 'V24_AUTH_ENROLLMENT_SCOPE';
    if (this.metadataOnly && ['message.read', 'attachment.open'].includes(method)) return 'V24_PRIVACY_OUTPUT_REQUIRES_EXPORT';
    if (method === 'message.send') {
      if (this.faults.offline) return 'V24_ROLLBACK_PREFLIGHT_REQUIRED';
      if (this.faults.recoveryFrozen) return 'V25_SERVICE_RECOVERY_REQUIRED';
      if (this.faults.rwcBacklog) return 'V24_ROLLBACK_CAPACITY';
    }
    return null;
  }
  private execute(request: Request): void {
    switch (request.method) {
      case 'session.status':
        this.result(request, { state: this.faults.locked ? 'locked' : this.faults.offline ? 'unlocked-offline' : 'unlocked-online', account_handle: DEMO_HANDLES.account, capabilities: this.faults.locked ? ['login'] : this.bootstrap ? ['login'] : ['login', 'local-read', 'draft-save', 'send', 'preview-text', 'export'], final_authorization: false }); break;
      case 'account.login': {
        const login_handle = this.handle(); const expires = Date.now() + 300_000;
        this.loginHandles.set(login_handle, { expires, intent: request.params.intent }); this.bootstrap = request.params.intent === 'new-device';
        this.result(request, { login_handle, state: this.bootstrap ? 'enrollment-required' : 'session-ready', expires_at_ms: expires }); break;
      }
      case 'account.enroll': {
        const login = this.loginHandles.get(request.params.login_handle);
        if (!login || Date.now() > login.expires) throw new EcipcError('EC_LOGIN_RESTART_REQUIRED');
        this.bootstrap = false;
        this.result(request, { state: 'device-registered', device_handle: DEMO_HANDLES.device }); break;
      }
      case 'account.recover': this.result(request, { state: 'recovery-completed', account_handle: DEMO_HANDLES.account }); break;
      case 'account.unlock': this.faults.locked = false; this.result(request, { state: 'unlocked', account_handle: DEMO_HANDLES.account }); break;
      case 'account.lock':
        this.faults.locked = true; this.result(request, { state: 'locked' }, () => this.changeEpoch('locked')); break;
      case 'account.logout':
        this.faults.locked = true; this.bootstrap = false; this.result(request, { state: 'logged-out' }, () => this.changeEpoch('logged-out')); break;
      case 'conversation.list': {
        const items = (this.emptyFixture ? [] : this.testConversations?[...this.testConversations.values()].map(c=>({conversation_handle:c.handle,label:c.label,last_message_at_ms:c.lastMessageAt})):[
          { conversation_handle: DEMO_HANDLES.conversations.sovereign, label: 'Maya Chen', last_message_at_ms: 1797000000000 },
          { conversation_handle: DEMO_HANDLES.conversations.encrypted, label: 'Product & design', last_message_at_ms: 1797000000000 },
          { conversation_handle: DEMO_HANDLES.conversations.public, label: 'Community lounge', last_message_at_ms: 1797000000000 },
        ]).filter(item=>!this.retiredConversations.has(item.conversation_handle));
        const start = request.params.cursor ? Number(request.params.cursor) : 0;
        if (!Number.isInteger(start) || start < 0 || start > items.length) throw new EcipcError('EC_INVALID_REQUEST');
        const end = Math.min(start + request.params.limit, items.length);
        this.result(request, { items: items.slice(start, end), next_cursor: end < items.length ? String(end) : null }); break;
      }
      case 'message.read': {
        if (!this.conversationAllowed(request.params.conversation_handle) || !Object.values(DEMO_HANDLES.messages).includes(request.params.message_handle)) throw new EcipcError('V24_ADMISSION_BINDING');
        const text = this.testConversations?.get(request.params.conversation_handle)?.text??(request.params.message_handle === DEMO_HANDLES.messages.welcome ? 'A quiet place for important conversations. Every state tells you exactly what we know.' : request.params.message_handle === DEMO_HANDLES.messages.brief ? 'The design brief is ready. The attachment remains encrypted until its owner authorizes a preview.' : DEMO_TEXT);
        this.startStream(request, text); break;
      }
      case 'draft.save': {
        if (!this.conversationAllowed(request.params.conversation_handle,true)) throw new EcipcError('V24_ADMISSION_BINDING');
        const existing = request.params.draft_handle ? this.drafts.get(request.params.draft_handle) : undefined;
        if (request.params.draft_handle && (!existing || existing.conversation !== request.params.conversation_handle || existing.revision !== request.params.expected_revision)) throw new EcipcError('V24_ADMISSION_STALE');
        const handle = existing?.handle ?? this.handle(); const revision = (existing ? BigInt(existing.revision) + 1n : 1n).toString();
        this.drafts.set(handle, { handle, conversation: request.params.conversation_handle, revision, text: request.params.text });
        this.result(request, { draft_handle: handle, revision }); break;
      }
      case 'message.send': {
        this.sendAttempts++;
        const intent = canonicalize({ method: request.method, draft_handle: request.params.draft_handle, draft_revision: request.params.draft_revision });
        const oldHandle = this.operationIds.get(request.params.client_operation_id); const existing = oldHandle ? this.operations.get(oldHandle) : undefined;
        if (existing) { if (existing.intent !== intent) throw new EcipcError('V24_ROLLBACK_IDEMPOTENCY_CONFLICT'); this.result(request, { operation_handle: existing.handle, state: existing.state, delivery_state: 'not-asserted' }); break; }
        const draft = this.drafts.get(request.params.draft_handle);
        if (!draft || draft.revision !== request.params.draft_revision) throw new EcipcError('V24_ADMISSION_STALE');
        if(!this.conversationAllowed(draft.conversation,true))throw new EcipcError('V24_ADMISSION_DENIED');
        const operation = this.operation(request.params.client_operation_id, intent);operation.conversation=draft.conversation;draft.submitted=true;
        this.result(request, { operation_handle: operation.handle, state: operation.state, delivery_state: 'not-asserted' }); break;
      }
      case 'operation.query':
      case 'operation.cancel': {
        const operation = this.operations.get(request.params.operation_handle);
        if (!operation) throw new EcipcError('V24_ADMISSION_BINDING');
        if (request.method === 'operation.cancel' && operation.state === 'pending') operation.state = 'abandoned';
        this.result(request, { operation_handle: operation.handle, state: operation.state, delivery_state: 'not-asserted' }); break;
      }
      case 'attachment.import': {
        if(!this.conversationAllowed(request.params.conversation_handle,true))throw new EcipcError('V24_ADMISSION_DENIED');
        const operation = this.operation(request.params.client_operation_id, canonicalize({ method: request.method, conversation_handle: request.params.conversation_handle }));
        this.result(request, { operation_handle: operation.handle, attachment_handle: DEMO_HANDLES.attachment, bytes: String(strictUtf8(DEMO_TEXT).length) }); break;
      }
      case 'attachment.open':
        if (request.params.attachment_handle !== DEMO_HANDLES.attachment) throw new EcipcError('V24_ADMISSION_BINDING');
        this.startStream(request, this.previewText); break;
      case 'attachment.export': {
        if (request.params.attachment_handle !== DEMO_HANDLES.attachment) throw new EcipcError('V24_ADMISSION_BINDING');
        const operation = this.operation(request.params.client_operation_id, canonicalize({ method: request.method, attachment_handle: request.params.attachment_handle }));
        this.result(request, { operation_handle: operation.handle, state: 'exported', receipt_handle: 'c2'.repeat(32) }); break;
      }
    }
  }
  private operation(clientId: string, intent: string): Operation {
    const oldHandle = this.operationIds.get(clientId); const existing = oldHandle ? this.operations.get(oldHandle) : undefined;
    if (existing) { if (existing.intent !== intent) throw new EcipcError('V24_ROLLBACK_IDEMPOTENCY_CONFLICT'); return existing; }
    const op: Operation = { handle: this.handle(), clientId, intent, state: this.faults.sendPending ? 'pending' : 'committed' };
    this.operations.set(op.handle, op); this.operationIds.set(clientId, op.handle); return op;
  }
  private result<M extends Method>(request: Request<M>, result: ResultMap[M], after?: () => void): void {
    const admissionGeneration=this.admissionGeneration;
    const frame = { ...this.context, type: 'result', request_id: request.request_id, method: request.method, result } as Frame;
    const bytes = encodeFrame(frame, 'core-to-client');
    if (this.queuedResponseBytes + bytes.length > LIMITS.responseQueue) throw new EcipcError('V25_IPC_LIMIT', 'Mock response buffer full');
    this.queuedResponseBytes += bytes.length;
    const release = () => {
      this.queuedResponseBytes -= bytes.length;
      if (this.closed || request.account_epoch !== this.context.account_epoch || request.runtime_id !== this.context.runtime_id) { this.outstanding.delete(request.request_id); return; }
      this.outstanding.delete(request.request_id);
      if(admissionGeneration!==this.admissionGeneration){
        for(const [id,stream] of this.streams)if(stream.request.request_id===request.request_id){stream.data.fill(0);this.streams.delete(id);}
        this.error(request,'V24_ADMISSION_BINDING');return;
      }
      for (const listener of this.listeners) listener(bytes.slice()); after?.();
    };
    if (this.faults.holdResponses) this.held.push(release);
    else if (this.faults.delayMs > 0) {
      const timer = setTimeout(() => { this.timers.delete(timer); release(); }, this.faults.delayMs); this.timers.add(timer);
    } else release();
  }
  private error(request: Request, code: ErrorCode, retryClass: 'none' | 'same-owner-query' | 'new-authorized-attempt' | 'recovery-required' = 'none'): void {
    this.emit({ ...this.context, type: 'error', request_id: request.request_id, errcode: code, retry_class: retryClass });
  }
  private emit(frame: Frame): void { const bytes = encodeFrame(frame, 'core-to-client'); for (const listener of this.listeners) listener(bytes.slice()); }
  private startStream(request: Request<'message.read' | 'attachment.open'>, text: string): void {
    if (this.streams.size >= LIMITS.streams) throw new EcipcError('V25_IPC_LIMIT');
    const data = strictUtf8(text); const id = this.uuid();
    const stream: OutgoingStream = { id, request, data, offset: 0, sequence: 0n, acknowledged: -1n, window: 1, sentUnacked: 0 };
    this.streams.set(id, stream);
    this.result(request, { stream_id: id, total_bytes: String(data.length), content_kind: 'inert-text' }, () => this.pump(stream));
  }
  private pump(stream: OutgoingStream): void {
    if (!this.streams.has(stream.id) || this.closed) return;
    while (stream.offset < stream.data.length && stream.sentUnacked < stream.window) {
      const block = stream.data.slice(stream.offset, stream.offset + LIMITS.streamBlock);
      const sequence = stream.sequence; stream.offset += block.length; stream.sequence++; stream.sentUnacked++;
      this.emit({ ...this.context, type: 'stream-data', request_id: stream.request.request_id, stream_id: stream.id, sequence: sequence.toString(), decoded_bytes: block.length, data_b64: encodeBase64Url(block) });
    }
    if (stream.offset === stream.data.length && this.streams.has(stream.id)) {
      this.streams.delete(stream.id);
      this.emit({ ...this.context, type: 'stream-end', request_id: stream.request.request_id, stream_id: stream.id, next_sequence: stream.sequence.toString(), total_bytes: String(stream.data.length) });
      stream.data.fill(0);
    }
  }
  private acknowledge(frame: StreamAck): void {
    const stream = this.streams.get(frame.stream_id);
    if (!stream || stream.request.request_id !== frame.request_id || BigInt(frame.acknowledged_sequence) <= stream.acknowledged || BigInt(frame.acknowledged_sequence) >= stream.sequence) throw new EcipcError('V25_IPC_SCHEMA_INVALID', 'Invalid/replayed stream credit', true);
    const acknowledged = BigInt(frame.acknowledged_sequence);
    stream.sentUnacked -= Number(acknowledged - stream.acknowledged); stream.acknowledged = acknowledged; stream.window = frame.window_blocks;
    if (stream.sentUnacked < 0 || stream.window > LIMITS.streamWindow) throw new EcipcError('V25_IPC_SCHEMA_INVALID', 'Invalid stream credit window', true);
    this.pump(stream);
  }
  changeEpoch(state: 'locked' | 'logged-out' | 'account-changed' | 'recovery-required' = 'account-changed'): void {
    const previous = this.context; const nextEpoch = (BigInt(previous.account_epoch) + 1n).toString();
    const nextRuntime = state === 'account-changed' ? this.uuid() : previous.runtime_id;
    this.context = { ...previous, account_epoch: nextEpoch, runtime_id: nextRuntime };
    for (const stream of this.streams.values()) stream.data.fill(0); this.streams.clear();
    this.outstanding.clear();
    this.emit({ ...previous, type: 'runtime-changed', next_runtime_id: nextRuntime, next_account_epoch: nextEpoch, state });
  }
  private terminate(reason: string): void { if (this.closed) return; this.closed = true; this.decoder.reset(); for (const timer of this.timers) clearTimeout(timer); this.timers.clear(); this.held.length = 0; this.outstanding.clear(); this.queuedResponseBytes = 0; for (const stream of this.streams.values()) stream.data.fill(0); this.streams.clear(); for (const listener of this.closeListeners) listener(reason); }
  close(): void { this.terminate('Mock channel closed'); }
}
