import { randomBytes } from 'node:crypto';
import { closeSync } from 'node:fs';
import { createRequire } from 'node:module';
import { Socket } from 'node:net';
import type { EcipcTransport } from '../../../shared/ecipc-client/transport';

const CLIENT_FRAME_MAX = 65_536;
const CORE_FRAME_MAX = 262_144;
const WRITE_QUEUE_MAX = 2_097_152;
const require = createRequire(import.meta.url);

export interface DescriptorEvidence {
  readonly fd: number;
  readonly domain: 'AF_UNIX';
  readonly type: 'SOCK_STREAM';
  readonly unnamedConnected: true;
  readonly closeOnExec: true;
}
interface NativeGuard { verifyInheritedSocketpair(fd: number): DescriptorEvidence }

/** Kernel checks are necessary, not a replacement for qualified launcher identity. */
function verifyDescriptor(fd: number): DescriptorEvidence {
  if (process.platform !== 'linux') throw new Error('NATIVE_FD_PLATFORM_BLOCKED: no Windows/macOS mapping is asserted.');
  if (!Number.isSafeInteger(fd) || fd < 3 || fd > 2_147_483_647) throw new Error('FD_ARGUMENT: only a deliberately inherited non-stdio descriptor is accepted.');
  // Fixed packaged native module. No environment-selected code, path-based IPC,
  // dynamic user module or "isSocket means AF_UNIX" shortcut is permitted.
  const guard = require('./descriptor_guard.node') as NativeGuard;
  const evidence = guard.verifyInheritedSocketpair(fd);
  if (evidence.fd !== fd || evidence.domain !== 'AF_UNIX' || evidence.type !== 'SOCK_STREAM' || !evidence.unnamedConnected || !evidence.closeOnExec) throw new Error('FD_NATIVE_EVIDENCE_INVALID');
  return Object.freeze(evidence);
}

/** Incremental prefix bounds, independent of socket chunking/coalescing. */
class IncomingBounds {
  private prefix = new Uint8Array(4);
  private prefixBytes = 0;
  private remaining = 0;
  accept(bytes: Uint8Array): void {
    let offset = 0;
    while (offset < bytes.byteLength) {
      if (this.remaining > 0) { const take = Math.min(this.remaining, bytes.byteLength - offset); this.remaining -= take; offset += take; continue; }
      const take = Math.min(4 - this.prefixBytes, bytes.byteLength - offset);
      this.prefix.set(bytes.subarray(offset, offset + take), this.prefixBytes); this.prefixBytes += take; offset += take;
      if (this.prefixBytes === 4) {
        const payload = new DataView(this.prefix.buffer).getUint32(0, false);
        this.prefixBytes = 0;
        if (payload === 0 || payload + 4 > CORE_FRAME_MAX) throw new Error('FD_CORE_FRAME_LIMIT: invalid inbound length prefix.');
        this.remaining = payload;
      }
    }
  }
  get partial(): boolean { return this.prefixBytes !== 0 || this.remaining !== 0; }
  clear(): void { this.prefix.fill(0); this.prefixBytes = 0; this.remaining = 0; }
}

/**
 * Concrete Node native-host byte transport over one inherited private socketpair.
 * No network connection, listener, IPC path, subprocess, business RPC or Core
 * capability is created here. EcipcClient retains exact JCS/schema/ID/epoch/credit.
 * Always native-unqualified: actual launcher/Core/Owner/U01–U11 are not supplied.
 */
export class InheritedFdTransport implements EcipcTransport {
  readonly qualification = 'native-unqualified' as const;
  readonly descriptor: DescriptorEvidence;
  private readonly socket: Socket;
  private readonly inbound = new IncomingBounds();
  private onBytes: ((bytes: Uint8Array) => void) | undefined;
  private onClose: ((reason: string) => void) | undefined;
  private subscribed = false;
  private retired = false;
  private retireReason = '';

  constructor(inheritedFd: number) {
    this.descriptor = verifyDescriptor(inheritedFd);
    try { this.socket = new Socket({ fd: inheritedFd, readable: true, writable: true, allowHalfOpen: false }); }
    catch (error) { try { closeSync(inheritedFd); } catch { /* ownership already retired */ } throw error; }
    this.socket.pause();
    this.socket.on('data', (data: Buffer) => {
      if (this.retired) return;
      try { this.inbound.accept(data); this.onBytes?.(data); }
      catch (error) { this.retire(error instanceof Error ? error.message : 'FD_INBOUND_REJECTED'); }
    });
    this.socket.on('end', () => this.retire(this.inbound.partial ? 'FD_TRUNCATED_FRAME: peer ended inside a frame.' : 'FD_PEER_CLOSED'));
    this.socket.on('error', () => this.retire('FD_IO_FAILED: inherited IPC channel closed without operation replay.'));
    this.socket.on('close', () => this.retire('FD_ENDPOINT_CLOSED'));
  }

  createHandshakeNonce(): string {
    if (this.retired) throw new Error('FD_CHANNEL_CLOSED');
    // OS CSPRNG for a nonsecret handshake nonce, in the native host only.
    return randomBytes(32).toString('hex');
  }

  send(bytes: Uint8Array): void {
    if (this.retired) throw new Error('FD_CHANNEL_CLOSED');
    if (!(bytes instanceof Uint8Array) || bytes.byteLength < 5 || bytes.byteLength > CLIENT_FRAME_MAX || new DataView(bytes.buffer, bytes.byteOffset, 4).getUint32(0, false) !== bytes.byteLength - 4) {
      this.retire('FD_CLIENT_FRAME_LIMIT: malformed or oversized outgoing frame.');
      throw new Error('FD_CLIENT_FRAME_LIMIT');
    }
    if (this.socket.writableLength + bytes.byteLength > WRITE_QUEUE_MAX) {
      this.retire('FD_WRITE_QUEUE_LIMIT: bounded byte-channel queue exhausted.');
      throw new Error('FD_WRITE_QUEUE_LIMIT');
    }
    // Own the outgoing copy; caller mutation cannot alter queued intent bytes.
    this.socket.write(Buffer.from(bytes), error => { if (error) this.retire('FD_WRITE_FAILED'); });
  }

  subscribe(onBytes: (bytes: Uint8Array) => void, onClose?: (reason: string) => void): () => void {
    if (this.subscribed) throw new Error('FD_SINGLE_CONSUMER: one ECIPC client owns one private endpoint.');
    this.subscribed = true; this.onBytes = onBytes; this.onClose = onClose;
    if (this.retired) queueMicrotask(() => this.onClose?.(this.retireReason)); else this.socket.resume();
    return () => { this.onBytes = undefined; this.onClose = undefined; this.close(); };
  }

  private retire(reason: string): void {
    if (this.retired) return;
    this.retired = true; this.retireReason = reason;
    this.inbound.clear(); this.socket.destroy();
    const listener = this.onClose; this.onBytes = undefined; this.onClose = undefined;
    listener?.(reason);
  }
  close(): void { this.retire('FD_CHANNEL_CLOSED'); }
  get closed(): boolean { return this.retired; }
  get bufferedWriteBytes(): number { return this.socket.writableLength; }
}
