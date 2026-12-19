import type { errorRegistry } from '../generated/errors';

/** Local semantic owner contract. This is NOT an ECIPC/1 extension or an RPC wire. */
export type Locale = 'en' | 'zh-Hant';
export type FlowRoute = 'startup' | 'settings/client' | 'account/create' | 'account/login' | 'account/recover' | 'security/unlock' | 'security/recovery-key' | 'security/devices' | 'security/device' | 'chats' | 'conversation' | 'conversation/settings' | 'group/overview' | 'group/space' | 'group/consent' | 'backup' | 'backup/restore' | 'account/migrate' | 'attachment' | 'attachment/provenance' | 'managed/recovery';
export type ViewState = 'boot' | 'loading' | 'ready' | 'empty' | 'offline' | 'stale' | 'disabled' | 'permission_denied' | 'error';
export type OperationState = 'idle' | 'preparing' | 'pending' | 'confirmed' | 'failed' | 'uncertain';
export type UiIntent = 'edit_draft' | 'send' | 'fetch_attachment' | 'mark_read' | 'request_consent' | 'begin_flow' | 'confirm' | 'reconcile' | 'cancel';
export type UiFlow = 'account_genesis' | 'account_login' | 'account_recovery' | 'device_pair' | 'device_revoke' | 'device_wipe' | 'mnemonic' | 'backup' | 'restore' | 'account_migration' | 'shbf_migration' | 'mihr' | 'history_policy' | 'dasw';
export interface OwnerFence { readonly accountEpoch: number; readonly contextGeneration: number; readonly disclosureGeneration: number; }
export interface FaultState {
  tls: 'valid' | 'failed'; crl: 'current' | 'expired'; release: 'test-only' | 'unqualified' | 'update-required' | 'update-rejected' | 'runtime-blocked' | 'installation-verified';
  policy: 'current' | 'stale'; ssr: 'standard' | 'hardened' | 'recovery'; backlog: boolean; uv: boolean; locked: boolean; offline: boolean;
}
export type FaultAction = { [K in keyof FaultState]: { type: 'fault'; name: K; value: FaultState[K] } }[keyof FaultState];
export interface OwnerEvent { id: number; at: number; source: 'SyntheticOwnerAdapter' | 'QualifiedNativeOwner'; intent: string; state: OperationState; detail: string; generation: number; }
export interface PairingSnapshot { stage: 'idle' | 'provision' | 'compare' | 'import' | 'ready' | 'result-lost' | 'active' | 'expired'; ceremony: string; deadline: number | null; remaining: number; compared: boolean; imported: boolean; dropped: boolean; originalResultAvailable: boolean; }
export interface DeviceProjection { id: string; name: string; kind: 'windows' | 'android' | 'ios'; current: boolean; status: 'mature' | 'observation' | 'retired'; daysRemaining: number; wipe: 'none' | 'wipe_requested' | 'wipe_command_delivered' | 'wipe_outcome_unknown'; }
/** Exact fifteen existing PV diagnostics from the generated central registry. */
export type SourceDiagnostic = Extract<(typeof errorRegistry)[number]['code'], `PV_${string}`>;
export interface SourceProofProjection {
  variant: 'verified' | 'revoked' | 'mismatch' | 'partial' | 'absent';
  binding: 'match' | 'mismatch' | 'not_checked'; signature: 'valid' | 'invalid' | 'not_checked';
  signer: 'accepted' | 'unknown' | 'revoked' | 'status_unavailable';
  history: 'not_declared' | 'complete_for_declared_refs' | 'partial' | 'budget_exceeded';
  auxiliary: 'not_checked' | 'candidate_found' | 'not_found' | 'unsupported';
  verdict: 'verified' | 'failed' | 'untrusted' | 'unavailable' | 'absent';
  failureReason: SourceDiagnostic | null;
}
/** Source-owned test disclosure; never a verified signature or production consent. */
export interface ConsentDisclosureProjection {
 readonly authority:'synthetic-unverified'; readonly accountId:string; readonly deviceId:string; readonly roomId:string;
 readonly effectivePrivacyEpoch:string; readonly postureEventId:string; readonly operator:string; readonly recipientScope:string;
 readonly reason:'member_cap_exceeded'|'admin_policy'; readonly revision:'group-semipublic-risk-v2';
}
export interface OwnerSnapshot {
  readonly mode: 'synthetic-owner' | 'qualified-native-owner'; readonly fence: OwnerFence; readonly faults: FaultState;
  readonly session: { status: 'unlocked' | 'locked' | 'bootstrap' | 'logged-out'; login: 'idle' | 'proof' | 'result-lost' | 'confirmed'; account: string; credentialPurpose: string; };
  readonly pairing: PairingSnapshot;
  readonly migration: { step: 0 | 1 | 2 | 3; choice: 'add' | 'replace'; status: 'idle' | 'inspected' | 'new-device' | 'cutover-pending' | 'complete'; formalSession: boolean; importProgress: number; outbox: 'unknown' | 'reconciled'; };
  readonly devices: readonly DeviceProjection[];
  readonly mnemonic: { mode: 'genesis' | 'review'; stage: 'idle' | 'reading' | 'quiz' | 'passed' | 'failed' | 'closed'; secondsRemaining: number; deadline: number | null; question: number; activeIdentityPreserved: boolean; seedGeneration: number; };
  readonly attachment: { stage: 'placeholder' | 'downloading' | 'paused' | 'verifying' | 'ready' | 'cancelled' | 'unsupported'; progress: number; previewOpen: boolean; /** Owner-released bounded inert text; cleared at disclosure retirement. */ previewText?: string | null; readReceiptCount: 0; format: 'text' | 'pdf'; generation: number; };
  readonly source: SourceProofProjection;
  readonly export: { stage: 'idle' | 'warning' | 'identity-disclosure' | 'confirmed' | 'cancelled'; legacy: boolean; output: string | null; };
  readonly backup: { stage: 'idle' | 'verifying' | 'verified' | 'restore-confirm' | 'restored'; progress: number; shbf: 'default' | 'eligible' | 'blocked'; mihr: 'idle' | 'requested' | 'unavailable'; };
  readonly consent: { requested: boolean; accepted: boolean; acknowledged: boolean; channel: string | null; disclosure?: ConsentDisclosureProjection; };
  readonly events: readonly OwnerEvent[];
  readonly notice: string;
}
export type OwnerAction = FaultAction
  | { type: 'demo-boundary'; attempt: 'production-login' | 'real-key-import' | 'real-credential-input' }
  | { type: 'session-existing' | 'session-drop-result' | 'session-reconcile' | 'session-unlock' | 'session-lock' | 'session-recover' | 'session-logout' }
  | { type: 'pair-begin' | 'pair-compare' | 'pair-import' | 'pair-finish' | 'pair-drop-result' | 'pair-reconcile' | 'pair-expire' }
  | { type: 'migration-inspect' | 'migration-new-device' | 'migration-cutover' | 'migration-reconcile' }
  | { type: 'migration-choice'; choice: 'add' | 'replace' }
  | { type: 'device-revoke' | 'device-wipe'; id: string }
  | { type: 'mnemonic-begin'; mode: 'genesis' | 'review' }
  | { type: 'mnemonic-quiz' | 'mnemonic-close' }
  | { type: 'mnemonic-answer'; correct: boolean }
  | { type: 'attachment-fetch' | 'attachment-pause' | 'attachment-resume' | 'attachment-cancel' | 'attachment-preview' | 'attachment-close-preview' | 'attachment-unsupported' }
  | { type: 'source-variant'; variant: SourceProofProjection['variant'] }
  | { type: 'export-begin'; legacy: boolean }
  | { type: 'export-confirm' | 'export-cancel' | 'backup-verify' | 'backup-restore' | 'backup-confirm-restore' | 'shbf-check' | 'mihr-request' | 'reset-faults' }
  | { type: 'consent-request'; channel: string }
  | { type: 'consent-confirm' | 'consent-cancel' | 'consent-leave' }
  | { type: 'unqualified-intent'; flow: 'dasw' | 'asset_consent' };
export interface UiOwnerPort {
  readonly kind: 'synthetic-owner' | 'qualified-native-owner';
  getSnapshot(): OwnerSnapshot;
  subscribe(listener: () => void): () => void;
  dispatch(action: OwnerAction): Promise<void>;
  tick(now?: number): void;
  dispose(): void;
}
