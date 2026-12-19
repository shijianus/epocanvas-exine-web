/** The only byte transport accepted by EcipcClient. No paths, secrets or extra business RPC. */
export interface EcipcTransport {
  readonly qualification: 'mock-contract' | 'native-unqualified' | 'native-qualified';
  /** A qualified native owner supplies entropy. The contract Mock uses explicit demo bytes. */
  createHandshakeNonce(): string;
  send(bytes: Uint8Array): void;
  subscribe(onBytes: (bytes: Uint8Array) => void, onClose?: (reason: string) => void): () => void;
  close(): void;
}
