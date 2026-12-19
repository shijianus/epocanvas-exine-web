import { assertDraft, assertFrame, canonicalize, decodeBase64Url, EcipcError, encodeFrame, FrameDecoder, LIMITS } from './codec';
import type { EcipcTransport } from './transport';
import type { ChannelContext, Frame, Method, Request, RequestMap, ResultMap, RuntimeChanged, StreamAck, ErrorCode } from '../generated/protocol';

export interface ProtocolRecord {
  id: number; at: number; direction: 'client→core' | 'core→client' | 'local';
  frame: Frame | { type: 'local'; code: string; message: string }; bytes: number; note?: string;
}
interface Pending { method: Method; resolve: (value: unknown) => void; reject: (error: Error) => void; bytes: number; generation: number }
interface Stream {
  requestId: string; generation: number; expected: bigint; received: bigint; sequence: bigint; credit: number;
  chunks: Uint8Array[]; reading: boolean; finished: boolean; text?: string;
  resolve: (text: string) => void; reject: (error: Error) => void; promise: Promise<string>;
}
export interface ClientSnapshot { connected: boolean; nextRequestId: string; outstanding: number; runtimeId: string | null; accountEpoch: string | null; generation: number; streams: number; qualification: EcipcTransport['qualification'] }

/** Strict byte-channel client. Owner authorization is always rechecked by the core. */
export class EcipcClient {
  private context: ChannelContext | null = null;
  private counter = 1n;
  private generation = 0;
  private readonly pending = new Map<string, Pending>();
  private readonly streams = new Map<string, Stream>();
  private readonly decoder = new FrameDecoder('core-to-client');
  private readonly monitorListeners = new Set<(record: ProtocolRecord) => void>();
  private readonly runtimeListeners = new Set<(event: RuntimeChanged) => void>();
  private monitorId = 0;
  private nonce: string | null = null;
  private connectPromise: Promise<void> | null = null;
  private connectResolve: (() => void) | null = null;
  private connectReject: ((error: Error) => void) | null = null;
  private disposed = false;
  private readonly unsubscribe: () => void;
  constructor(readonly transport: EcipcTransport) {
    this.unsubscribe = transport.subscribe(bytes => this.receive(bytes), reason => this.fail(new EcipcError('V25_IPC_SCHEMA_INVALID', reason, true)));
  }
  get snapshot(): ClientSnapshot { return { connected: !!this.context, nextRequestId: this.counter.toString(), outstanding: this.pending.size, runtimeId: this.context?.runtime_id ?? null, accountEpoch: this.context?.account_epoch ?? null, generation: this.generation, streams: this.streams.size, qualification: this.transport.qualification }; }
  subscribeMonitor(listener: (record: ProtocolRecord) => void): () => void { this.monitorListeners.add(listener); return () => this.monitorListeners.delete(listener); }
  subscribeRuntime(listener: (event: RuntimeChanged) => void): () => void { this.runtimeListeners.add(listener); return () => this.runtimeListeners.delete(listener); }
  private monitor(direction: ProtocolRecord['direction'], frame: ProtocolRecord['frame'], bytes: number, note?: string): void {
    const record: ProtocolRecord = { id: ++this.monitorId, at: Date.now(), direction, frame, bytes, ...(note ? { note } : {}) };
    for (const listener of this.monitorListeners) listener(record);
  }
  connect(mode: 'local-interactive' | 'metadata-only' = 'local-interactive'): Promise<void> {
    if (this.connectPromise) return this.connectPromise;
    if (this.disposed) return Promise.reject(new EcipcError('V25_IPC_SCHEMA_INVALID', 'Channel was closed', true));
    this.nonce = this.transport.createHandshakeNonce();
    this.connectPromise = new Promise<void>((resolve, reject) => { this.connectResolve = resolve; this.connectReject = reject; });
    try { this.write({ v: 'ECIPC/1', type: 'hello', nonce: this.nonce, mode }); }
    catch (error) { this.fail(error instanceof Error ? error : new Error(String(error))); }
    return this.connectPromise;
  }
  async request<M extends Method>(method: M, params: RequestMap[M]): Promise<ResultMap[M]> {
    await this.connect();
    if (!this.context || this.disposed) throw new EcipcError('V25_IPC_SCHEMA_INVALID', 'No live channel', true);
    try {
      if (method === 'draft.save') assertDraft((params as RequestMap['draft.save']).text);
      if (this.counter > 18_446_744_073_709_551_615n) { this.close(); throw new EcipcError('V25_IPC_SCHEMA_INVALID', 'Request ID exhausted', true); }
      // Client-side backpressure consumes no wire ID. The core independently consumes ID 33 on a raw capacity refusal.
      if (this.pending.size >= LIMITS.outstanding) throw new EcipcError('V25_IPC_LIMIT', 'Client request queue is full; no frame written.');
      const request = { ...this.context, type: 'request', request_id: this.counter.toString(), method, params } as Request<M>;
      assertFrame(request);
      const bytes = encodeFrame(request, 'client-to-core');
      const queuedBytes = [...this.pending.values()].reduce((n, item) => n + item.bytes, 0);
      if (queuedBytes + bytes.length > LIMITS.requestQueue) throw new EcipcError('V25_IPC_LIMIT', 'Client request-byte queue is full; no frame written.');
      this.counter++;
      return await new Promise<ResultMap[M]>((resolve, reject) => {
        this.pending.set(request.request_id, { method, bytes: bytes.length, generation: this.generation, resolve: value => resolve(value as ResultMap[M]), reject });
        try { this.monitor('client→core', request, bytes.length); this.transport.send(bytes); }
        catch (error) { const failure=error instanceof Error?error:new Error(String(error));this.pending.delete(request.request_id);reject(failure);this.fail(failure); }
      });
    } catch (error) {
      if (error instanceof EcipcError) this.monitor('local', { type: 'local', code: error.code, message: error.message }, 0);
      throw error;
    }
  }
  private write(frame: Frame): void { const bytes = encodeFrame(frame, 'client-to-core'); this.monitor('client→core', frame, bytes.length); this.transport.send(bytes); }
  private receive(bytes: Uint8Array): void {
    if (this.disposed) return;
    try {
      for (const frame of this.decoder.feed(bytes)) {
        this.monitor('core→client', frame, encodeFrame(frame, 'core-to-client').length);
        this.accept(frame);
      }
    } catch (error) { this.fail(error instanceof Error ? error : new Error(String(error))); }
  }
  private accept(frame: Frame): void {
    if (frame.type === 'hello-result') {
      if (this.context || frame.nonce !== this.nonce) throw new EcipcError('V25_IPC_SCHEMA_INVALID', 'Handshake nonce/context mismatch', true);
      this.context = { v: 'ECIPC/1', ipc_session_id: frame.ipc_session_id, runtime_id: frame.runtime_id, account_epoch: frame.account_epoch };
      this.connectResolve?.(); this.connectResolve = null; this.connectReject = null; return;
    }
    if (!this.context || !('ipc_session_id' in frame) || frame.ipc_session_id !== this.context.ipc_session_id || frame.runtime_id !== this.context.runtime_id || frame.account_epoch !== this.context.account_epoch) {
      throw new EcipcError('V25_IPC_SCHEMA_INVALID', 'Foreign or stale channel/runtime/epoch frame', true);
    }
    if (frame.type === 'runtime-changed') {
      this.generation++;
      this.invalidate(new EcipcError('V24_ADMISSION_BINDING', 'Owner generation changed; previous releases retired.'));
      this.context = { ...this.context, runtime_id: frame.next_runtime_id, account_epoch: frame.next_account_epoch };
      for (const listener of this.runtimeListeners) listener(frame);
      return;
    }
    if (frame.type === 'result' || frame.type === 'error') {
      const pending = this.pending.get(frame.request_id);
      if (!pending || pending.generation !== this.generation) throw new EcipcError('V25_IPC_SCHEMA_INVALID', 'Unsolicited/replayed/stale response', true);
      if (frame.type === 'error') { this.pending.delete(frame.request_id); pending.reject(new EcipcError(frame.errcode as ErrorCode, frame.errcode, false, frame.retry_class)); return; }
      if (frame.method !== pending.method) throw new EcipcError('V25_IPC_SCHEMA_INVALID', 'Response method differs from original intent', true);
      if (frame.method === 'message.read' || frame.method === 'attachment.open') this.createStream(frame.result.stream_id, frame.request_id, frame.result.total_bytes);
      this.pending.delete(frame.request_id); pending.resolve(frame.result); return;
    }
    if (frame.type === 'stream-data' || frame.type === 'stream-end') {
      const stream = this.streams.get(frame.stream_id);
      if (!stream || stream.finished || stream.generation !== this.generation || stream.requestId !== frame.request_id) throw new EcipcError('V25_IPC_SCHEMA_INVALID', 'Unbound stream frame', true);
      if (frame.type === 'stream-data') {
        if (BigInt(frame.sequence) !== stream.sequence || stream.credit <= 0) throw new EcipcError('V25_IPC_SCHEMA_INVALID', 'Stream sequence/credit violation', true);
        const decoded = decodeBase64Url(frame.data_b64, frame.decoded_bytes);
        const totalBuffered = [...this.streams.values()].reduce((n, s) => n + s.chunks.reduce((m, c) => m + c.length, 0), 0);
        if (totalBuffered + decoded.length > LIMITS.streamBytes) throw new EcipcError('V25_IPC_LIMIT', 'Bounded demo text-reader buffer exceeded', true);
        stream.received += BigInt(decoded.length);
        if (stream.received > stream.expected) throw new EcipcError('V25_IPC_SCHEMA_INVALID', 'Stream exceeded immutable total length', true);
        stream.chunks.push(decoded); stream.sequence++; stream.credit--;
        if (stream.reading) this.ack(frame.stream_id, stream);
      } else {
        if (BigInt(frame.next_sequence) !== stream.sequence || BigInt(frame.total_bytes) !== stream.expected || stream.received !== stream.expected) throw new EcipcError('V25_IPC_SCHEMA_INVALID', 'Stream final length/sequence mismatch', true);
        stream.finished = true;
        const joined = new Uint8Array(Number(stream.received)); let position = 0;
        for (const chunk of stream.chunks) { joined.set(chunk, position); position += chunk.length; chunk.fill(0); }
        stream.chunks = [];
        try { stream.text = new TextDecoder('utf-8', { fatal: true }).decode(joined); } finally { joined.fill(0); }
        stream.resolve(stream.text);
        if (stream.reading) this.streams.delete(frame.stream_id);
      }
      return;
    }
    throw new EcipcError('V25_IPC_SCHEMA_INVALID', 'Unexpected inbound frame', true);
  }
  private createStream(id: string, requestId: string, bytes: string): void {
    if (this.streams.size >= LIMITS.streams || this.streams.has(id)) throw new EcipcError('V25_IPC_LIMIT', 'Stream slot limit exceeded', true);
    let resolve!: (text: string) => void; let reject!: (error: Error) => void;
    const promise = new Promise<string>((yes, no) => { resolve = yes; reject = no; });
    void promise.catch(() => undefined);
    this.streams.set(id, { requestId, generation: this.generation, expected: BigInt(bytes), received: 0n, sequence: 0n, credit: 1, chunks: [], reading: false, finished: false, resolve, reject, promise });
  }
  private ack(id: string, stream: Stream): void {
    // The owner-declared length is immutable. Once all bytes arrived there is
    // no further data to authorize; on a real asynchronous socket a final ACK
    // could otherwise arrive after stream-end retired the owner's stream.
    // stream-end still validates final sequence/length before publishing text.
    if (!this.context || stream.sequence === 0n || stream.credit !== 0 || stream.finished || stream.received === stream.expected) return;
    const frame: StreamAck = { ...this.context, type: 'stream-ack', request_id: stream.requestId, stream_id: id, acknowledged_sequence: (stream.sequence - 1n).toString(), window_blocks: 1 };
    stream.credit = 1; this.write(frame);
  }
  readStream(streamId: string): Promise<string> {
    const stream = this.streams.get(streamId);
    if (!stream || stream.generation !== this.generation) return Promise.reject(new EcipcError('V24_ADMISSION_BINDING', 'Stream no longer belongs to this owner generation'));
    stream.reading = true;
    if (stream.finished) this.streams.delete(streamId); else this.ack(streamId, stream);
    return stream.promise;
  }
  private invalidate(error: Error): void {
    for (const pending of this.pending.values()) pending.reject(error);
    this.pending.clear();
    for (const stream of this.streams.values()) { for (const chunk of stream.chunks) chunk.fill(0); delete stream.text; stream.reject(error); }
    this.streams.clear();
  }
  private fail(error: Error): void {
    if (this.disposed) return;
    this.monitor('local', { type: 'local', code: error instanceof EcipcError ? error.code : 'V25_IPC_SCHEMA_INVALID', message: error.message }, 0);
    this.connectReject?.(error); this.connectReject = null; this.connectResolve = null;
    this.invalidate(error); this.context = null; this.decoder.reset(); this.disposed = true; this.transport.close();
  }
  close(): void { this.fail(new EcipcError('V25_IPC_SCHEMA_INVALID', 'Channel closed', true)); this.unsubscribe(); }
  /** Useful for nonsecret protocol inspection; never log real protected payloads in a qualified build. */
  serializeForInspector(record: ProtocolRecord): string { return canonicalize(record.frame); }
}
