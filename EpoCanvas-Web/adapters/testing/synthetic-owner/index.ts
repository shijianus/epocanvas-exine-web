import type { OwnerAction, OwnerEvent, OwnerSnapshot, SourceProofProjection, UiOwnerPort, FaultState, ConsentDisclosureProjection } from '../../../shared/core-ports/ui-owner';
import { nextDisclosure, sameFence } from '../../../shared/view-model/fence';

/** Deliberately test-only authority input. Unsupported disclosure revisions never grant consent. */
interface SyntheticConsentContext { effectivePrivacyEpoch: string; postureEventId: string; revision: string; }
function sameConsentDisclosure(a: ConsentDisclosureProjection | undefined, b: ConsentDisclosureProjection | undefined): boolean {
  return Boolean(a && b && a.authority === b.authority && a.accountId === b.accountId && a.deviceId === b.deviceId && a.roomId === b.roomId && a.effectivePrivacyEpoch === b.effectivePrivacyEpoch && a.postureEventId === b.postureEventId && a.revision === b.revision && a.operator === b.operator && a.recipientScope === b.recipientScope && a.reason === b.reason);
}

const defaultFaults = (): FaultState => ({ tls: 'valid', crl: 'current', release: 'test-only', policy: 'current', ssr: 'standard', backlog: false, uv: true, locked: false, offline: false });
export function sourceProjection(variant: SourceProofProjection['variant']): SourceProofProjection {
  const base: SourceProofProjection = { variant, binding: 'match', signature: 'valid', signer: 'accepted', history: 'complete_for_declared_refs', auxiliary: 'not_checked', verdict: 'verified', failureReason: null };
  if (variant === 'revoked') return { ...base, signer: 'revoked', verdict: 'untrusted', failureReason: null };
  if (variant === 'mismatch') return { ...base, binding: 'mismatch', auxiliary: 'candidate_found', verdict: 'failed', failureReason: 'PV_ASSET_MISMATCH' };
  if (variant === 'partial') return { ...base, history: 'partial', verdict: 'verified', failureReason: null };
  if (variant === 'absent') return { variant, binding: 'not_checked', signature: 'not_checked', signer: 'unknown', history: 'not_declared', auxiliary: 'not_checked', verdict: 'absent', failureReason: null };
  return base;
}
/** Test adapter only. Use the same denial before issuing a transport request
 * and again at the mutation boundary. Never turn a local unlock into enrollment. */
export function sessionDenied(s: OwnerSnapshot, action: OwnerAction): boolean {
  const a=action.type, f=s.faults, status=s.session.status;
  if (status==='logged-out') return !['session-logout','fault','reset-faults','demo-boundary'].includes(a);
  if (a==='session-unlock') return status!=='locked';
  if (a.startsWith('pair-') && a!=='pair-expire' || a==='session-existing') {
    if (s.devices.some(d=>d.current && d.status==='retired') || f.locked || f.offline || f.tls!=='valid' ||
        f.release!=='test-only' || f.policy!=='current' || f.crl!=='current' || f.ssr!=='standard') return true;
    if (a==='session-existing') return status!=='unlocked';
    if (a==='pair-begin') return status!=='unlocked' && !(status==='bootstrap' && s.pairing.stage==='expired');
    return status!=='bootstrap';
  }
  return status==='bootstrap' && !['pair-expire','session-lock','session-logout','fault','reset-faults','demo-boundary'].includes(a);
}

function initial(): OwnerSnapshot {
  return {
    mode: 'synthetic-owner', fence: { accountEpoch: 1, contextGeneration: 1, disclosureGeneration: 1 }, faults: defaultFaults(),
    session: { status: 'unlocked', login: 'idle', account: 'Alex Lin · synthetic account', credentialPurpose: 'No real credentials accepted' },
    pairing: { stage: 'idle', ceremony: 'none', deadline: null, remaining: 300, compared: false, imported: false, dropped: false, originalResultAvailable: false },
    migration: { step: 0, choice: 'add', status: 'idle', formalSession: false, importProgress: 0, outbox: 'unknown' },
    devices: [
      { id: 'demo-win-01', name: 'This Windows workstation', kind: 'windows', current: true, status: 'mature', daysRemaining: 0, wipe: 'none' },
      { id: 'demo-android-02', name: 'Pixel · companion device', kind: 'android', current: false, status: 'observation', daysRemaining: 23, wipe: 'none' },
      { id: 'demo-ios-03', name: 'iPhone · deferred native profile', kind: 'ios', current: false, status: 'observation', daysRemaining: 30, wipe: 'none' },
    ],
    mnemonic: { mode: 'genesis', stage: 'idle', secondsRemaining: 60, deadline: null, question: 0, activeIdentityPreserved: false, seedGeneration: 0 },
    attachment: { stage: 'placeholder', progress: 0, previewOpen: false, previewText: null, readReceiptCount: 0, format: 'text', generation: 1 },
    source: sourceProjection('verified'), export: { stage: 'idle', legacy: false, output: null },
    backup: { stage: 'idle', progress: 0, shbf: 'default', mihr: 'idle' },
    consent: { requested: false, accepted: false, acknowledged: false, channel: null }, events: [], notice: '',
  };
}

/** Synthetic GUI facts which are deliberately absent from the frozen ECIPC wire.
 * No keys, OS access, plaintext database or cryptographic implementation live here.
 * Timer-driven updates are bounded by disclosure/context fences.
 */
export class SyntheticOwnerAdapter implements UiOwnerPort {
  readonly kind = 'synthetic-owner' as const;
  private snapshot = initial();
  private readonly listeners = new Set<() => void>();
  private sequence = 0;
  private ceremonySequence = 0;
  private downloadAt: number | null = null;
  private verificationAt: number | null = null;
  private backupAt: number | null = null;
  private migrationAt: number | null = null;
  private downloadStartProgress = 0;
  private wipeDeadlines = new Map<string, number>();
  private disposed = false;
  private testPrincipalId:string|null=null;
  private readonly testConsentContexts = new Map<string, SyntheticConsentContext>();
  constructor(private readonly clock: () => number = () => Date.now()) {}
  getSnapshot = (): OwnerSnapshot => this.snapshot;
  subscribe = (listener: () => void): (() => void) => { this.listeners.add(listener); return () => this.listeners.delete(listener); };
  dispose(): void { this.disposed = true; this.listeners.clear(); this.downloadAt = null; this.verificationAt = null; this.backupAt = null; this.migrationAt = null; this.wipeDeadlines.clear(); this.testConsentContexts.clear(); this.snapshot = initial(); }
  private commit(patch: Partial<OwnerSnapshot>): void {
    if (this.disposed) return;
    const previousFence = this.snapshot.fence;
    this.snapshot = { ...this.snapshot, ...patch };
    // Retiring disclosure/account authority also retires its projected consent. A UI repaint cannot restore it.
    if (previousFence.accountEpoch !== this.snapshot.fence.accountEpoch || previousFence.disclosureGeneration !== this.snapshot.fence.disclosureGeneration) this.snapshot = { ...this.snapshot, consent: initial().consent };
    if(!this.snapshot.attachment.previewOpen||this.snapshot.session.status!=='unlocked'||this.snapshot.faults.locked||this.snapshot.faults.release!=='test-only')this.snapshot={...this.snapshot,attachment:{...this.snapshot.attachment,previewText:null}};
    this.listeners.forEach(listener => listener());
  }
  /** Isolated test account selection; deliberately absent from UiOwnerPort and ordinary product actions. */
  setTestPrincipal(principal:{accountId?:string;displayName:string;deviceId:string;deviceName:string}):void {
    const previous=this.snapshot.fence;this.testPrincipalId=principal.accountId??null;
    this.testConsentContexts.clear();
    this.downloadAt=null;this.verificationAt=null;this.backupAt=null;this.migrationAt=null;this.wipeDeadlines.clear();
    const fresh=initial();
    this.commit({...fresh,fence:{accountEpoch:previous.accountEpoch+1,contextGeneration:previous.contextGeneration+1,disclosureGeneration:previous.disclosureGeneration+1},
      session:{...fresh.session,account:`${principal.displayName} · synthetic account`},
      devices:[{...fresh.devices[0]!,id:principal.deviceId,name:principal.deviceName},...(principal.accountId==='alex'&&principal.deviceId==='demo-win'?[fresh.devices[1]!]:[])],events:[]});
  }
  /** Retire account-local disclosures after a test authority change without granting a capability. */
  retireTestAuthority():void {
    const fresh=initial();this.downloadAt=null;this.verificationAt=null;this.backupAt=null;this.migrationAt=null;
    this.commit({fence:nextDisclosure(this.snapshot.fence),consent:fresh.consent,attachment:fresh.attachment,export:fresh.export,events:[],notice:''});
  }
  /** Isolated authority change for regression tests only; absent from UiOwnerPort, ECIPC and the product controls. */
  setTestConsentContext(channel: string, context: SyntheticConsentContext): void {
    if (!channel || !/^[1-9][0-9]*$/.test(context.effectivePrivacyEpoch) || !context.postureEventId || !context.revision) throw Error('Invalid isolated consent context.');
    const previous = this.testConsentContexts.get(channel);
    if (previous?.effectivePrivacyEpoch === context.effectivePrivacyEpoch && previous.postureEventId === context.postureEventId && previous.revision === context.revision) return;
    this.testConsentContexts.set(channel, { ...context });
    if (this.snapshot.consent.channel === channel) this.commit({ fence: nextDisclosure(this.snapshot.fence), consent: initial().consent });
  }
  private currentConsentDisclosure(channel: string): ConsentDisclosureProjection | undefined {
    const s = this.snapshot, device = s.devices.find(d => d.current);
    if (!device || device.status === 'retired' || s.faults.locked || s.session.status !== 'unlocked' || s.faults.release === 'runtime-blocked' || s.faults.release === 'unqualified') return;
    const context = this.testConsentContexts.get(channel) ?? { effectivePrivacyEpoch: '7', postureEventId: `demo-posture-${s.fence.accountEpoch}-${channel}`, revision: 'group-semipublic-risk-v2' };
    if (context.revision !== 'group-semipublic-risk-v2') return;
    return { authority: 'synthetic-unverified', accountId: this.testPrincipalId ?? s.session.account, deviceId: device.id, roomId: channel, effectivePrivacyEpoch: context.effectivePrivacyEpoch, postureEventId: context.postureEventId, operator: 'Demo community operator', recipientScope: 'Invited channel members (synthetic)', reason: 'admin_policy', revision: context.revision };
  }
  /** Test application binding only: bytes came from an actual acknowledged ECIPC stream. */
  publishPreviewText(text:string,disclosureGeneration:number,attachmentGeneration:number):void {
    const s=this.snapshot;
    if(s.fence.disclosureGeneration!==disclosureGeneration||s.attachment.generation!==attachmentGeneration||!s.attachment.previewOpen||s.attachment.stage!=='ready'||s.session.status!=='unlocked'||s.faults.locked||s.faults.release!=='test-only')return;
    if(new TextEncoder().encode(text).length>262144)throw Error('Bounded native text projection exceeded.');
    this.commit({attachment:{...s.attachment,previewText:text}});
  }
  private event(intent: string, detail: string, state: OwnerEvent['state'] = 'confirmed'): void {
    const entry: OwnerEvent = { id: ++this.sequence, at: this.clock(), source: 'SyntheticOwnerAdapter', intent, detail, state, generation: this.snapshot.fence.contextGeneration };
    this.commit({ events: [...this.snapshot.events.slice(-199), entry], notice: detail });
  }
  private lock(): void {
    this.downloadAt = null; this.verificationAt = null; this.backupAt = null;
    this.commit({ fence: nextDisclosure(this.snapshot.fence), faults: { ...this.snapshot.faults, locked: true },
      session: { ...this.snapshot.session, status: 'locked' },
      backup: { ...(['verifying','restore-confirm'].includes(this.snapshot.backup.stage) ? initial().backup : this.snapshot.backup), shbf:'default' },
      consent: { ...this.snapshot.consent, accepted: false, acknowledged: false },
      export: initial().export,
      mnemonic: { ...this.snapshot.mnemonic, stage: 'closed', deadline: null, question: 0 },
      attachment: { ...this.snapshot.attachment, previewOpen: false, stage: this.snapshot.attachment.stage === 'downloading' || this.snapshot.attachment.stage === 'verifying' ? 'paused' : this.snapshot.attachment.stage, generation: this.snapshot.attachment.generation + 1 },
    });
  }
  private mayAct(): boolean {
    const f = this.snapshot.faults;
    return !f.locked && this.snapshot.session.status !== 'locked' && this.snapshot.session.status !== 'logged-out' && f.tls === 'valid' && !f.offline && f.release === 'test-only' && f.policy === 'current' && f.crl==='current' && f.ssr==='standard';
  }
  private requireAvailable(): boolean {
    if (this.mayAct()) return true;
    this.event('permission_denied', 'The affected owner operation is blocked by the active lock, TLS, release or policy prerequisite.', 'failed');
    return false;
  }
  authorizesBusiness():boolean{
    return this.mayAct()&&this.snapshot.session.status==='unlocked'&&!this.snapshot.devices.some(d=>d.current&&d.status==='retired');
  }
  private requireBusiness(): boolean {
    if (!this.requireAvailable()) return false;
    if(this.snapshot.devices.some(d=>d.current&&d.status==='retired')){
      this.event('permission_denied','This device has been revoked. Only authorized local reading remains.','failed');
      return false;
    }
    if (this.snapshot.session.status === 'unlocked') return true;
    this.event('permission_denied', 'Bootstrap is pairing-only. This owner action requires the activated business session.', 'failed');
    return false;
  }
  private requireUv(business = true): boolean {
    if (business ? !this.requireBusiness() : !this.requireAvailable()) return false;
    if (business && !this.snapshot.devices.some(d=>d.current && d.status==='mature')) {
      this.event('permission_denied','A mature current device is required for this operation.','failed');return false;
    }
    if (this.snapshot.faults.uv) return true;
    this.event('permission_denied', 'Independent user verification is unavailable. A second-tier password alone cannot authorize this sensitive release.', 'failed');
    return false;
  }
  async dispatch(action: OwnerAction): Promise<void> {
    if (this.disposed) return;
    this.tick();
    const s = this.snapshot;
    if (sessionDenied(s,action)) {
      this.event('permission_denied','The current device or session cannot perform this action.','failed'); return;
    }
    switch (action.type) {
      case 'demo-boundary': this.event('permission_denied', `DEMO / TEST ONLY: ${action.attempt} is forbidden on this test surface. No credential was collected and no recovery/login was initiated.`, 'failed'); return;
      case 'fault': {
        if (action.name === 'release' && action.value === 'installation-verified') { this.event('permission_denied', 'Synthetic owner cannot assert client.installation-verified. Real installation qualification is unavailable in this test build.', 'failed'); return; }
        const faults = { ...s.faults, [action.name]: action.value } as FaultState;
        this.commit({ faults, backup:{...s.backup,shbf:'default'} });
        if (action.name === 'locked' && action.value === true) this.lock();
        if (action.name === 'release' && action.value === 'runtime-blocked') {
          this.commit({ fence: nextDisclosure(this.snapshot.fence), attachment: { ...this.snapshot.attachment, previewOpen: false }, mnemonic: { ...this.snapshot.mnemonic, stage: 'closed', deadline: null } });
        }
        this.event('fault', `Synthetic ${action.name} = ${String(action.value)}. No native qualification is asserted.`);
        return;
      }
      case 'reset-faults': this.commit({ backup:{...s.backup,shbf:'default'}, faults: { ...defaultFaults(), locked: s.faults.locked || s.session.status === 'locked' || s.session.status === 'logged-out' }, session: s.session, fence: nextDisclosure(s.fence) }); this.event('reset', 'Scenario faults cleared; current session lock and authority remain unchanged. Use explicit local unlock if needed.'); return;
      case 'session-existing':
        if (!this.requireAvailable()) return;
        this.commit({ session: { ...s.session, login: 'confirmed', status: 'unlocked', credentialPurpose: 'Registered-device proof → login password → TOTP (all simulated)' } });
        this.event('begin_flow:account_login', 'Synthetic registered-device proof accepted before simulated password/TOTP. No secret was collected.'); return;
      case 'session-drop-result': this.commit({ session: { ...s.session, login: 'result-lost' } }); this.event('begin_flow:account_login', 'Original login result retained in this synthetic runtime; response delivery was lost.', 'uncertain'); return;
      case 'session-reconcile':
        if (s.session.login !== 'result-lost') { this.event('reconcile', 'No lost original login result exists.'); return; }
        this.commit({ session: { ...s.session, login: 'confirmed', status: 'unlocked' } }); this.event('reconcile', 'Recovered the same original login result. No repeated KDF/TOTP consumption; no new login.'); return;
      case 'session-lock': this.lock(); this.event('confirm', 'EpoCanvas is locked. Your conversations are hidden. Unlocking the operating system does not unlock EpoCanvas.'); return;
      case 'session-unlock':
        if (s.faults.release === 'runtime-blocked' || s.faults.policy === 'stale') { this.event('confirm', 'Local disclosure is blocked by runtime integrity or the current explicit policy. Resolve that local prerequisite before unlocking.', 'failed'); return; }
        this.commit({ faults: { ...s.faults, locked: false }, session: { ...s.session, status: !['idle','active'].includes(s.pairing.stage)?'bootstrap':'unlocked', credentialPurpose: 'Simulated second-tier password: local unlock only' }, fence: nextDisclosure(s.fence) }); this.event('confirm', 'EpoCanvas is unlocked on this device.'); return;
      case 'session-recover': this.event('begin_flow:account_recovery', 'Recovery is simulated. A real 24-word RK cannot be entered in this test workbench. Protected native owner is still unqualified.'); return;
      case 'session-logout': this.lock();
        this.migrationAt=null;this.wipeDeadlines.clear();this.testConsentContexts.clear();
        this.commit({ ...initial(), devices:[],faults:this.snapshot.faults, fence: { ...this.snapshot.fence, accountEpoch: this.snapshot.fence.accountEpoch + 1 }, session: { ...s.session, status: 'logged-out', login: 'idle' }, consent: { requested: false, accepted: false, acknowledged: false, channel: null } }); this.event('confirm', 'Account epoch changed; old context callbacks are invalid.'); return;
      case 'pair-begin':
        if (!this.requireAvailable()) return;
        this.backupAt=null;this.commit({ backup:initial().backup,consent:initial().consent,pairing: { stage: 'provision', ceremony: `DEMO-NSL-${++this.ceremonySequence}`, deadline: this.clock() + 300_000, remaining: 300, compared: false, imported: false, dropped: false, originalResultAvailable: false }, session: { ...s.session, status: 'bootstrap' } });
        this.event('begin_flow:device_pair', 'Restricted bootstrap provisioned. No chat, history or prekey privileges; deadline is absolute 300 seconds.', 'pending'); return;
      case 'pair-compare':
        if (!this.requireAvailable()) return;
        if (!['provision', 'compare'].includes(s.pairing.stage)) return;
        this.commit({ pairing: { ...s.pairing, compared: true, stage: 'import' } }); this.event('confirm', 'Original ceremony SAS / out-of-band comparison acknowledged.'); return;
      case 'pair-import':
        if (!s.pairing.compared || s.pairing.stage !== 'import') return;
        if (!this.requireUv(false)) return;
        this.commit({ pairing: { ...s.pairing, imported: true, stage: 'ready' } }); this.event('confirm', 'Synthetic protected-owner transfer completed. No RK entered the renderer.'); return;
      case 'pair-drop-result':
        if (!this.requireAvailable()) return;
        if (s.pairing.stage !== 'ready') return;
        this.commit({ pairing: { ...s.pairing, dropped: true, originalResultAvailable: true, stage: 'result-lost' } }); this.event('confirm', 'Activation committed inside the synthetic owner; its original result response was dropped.', 'uncertain'); return;
      case 'pair-finish':
        if (!this.requireAvailable()) return;
        if (s.pairing.stage !== 'ready' || !s.pairing.compared || !s.pairing.imported) return;
        this.commit({ devices:s.devices.map(d=>d.current?{...d,status:'observation',daysRemaining:30}:d), pairing: { ...s.pairing, stage: 'active', originalResultAvailable: true, deadline: null }, session: { ...s.session, status: 'unlocked' } }); this.event('confirm', 'Fresh synthetic device activated. Maturity starts from zero.'); return;
      case 'pair-reconcile':
        if (!this.requireAvailable()) return;
        if (s.pairing.stage !== 'result-lost' || !s.pairing.originalResultAvailable || !s.pairing.deadline || this.clock() >= s.pairing.deadline) return;
        this.commit({ devices:s.devices.map(d=>d.current?{...d,status:'observation',daysRemaining:30}:d), pairing: { ...s.pairing, stage: 'active', deadline: null }, session: { ...s.session, status: 'unlocked' } }); this.event('reconcile', 'Same ceremony, runtime and key; fresh proof retrieves the original activation. Deadline was not extended.'); return;
      case 'pair-expire': this.commit({ pairing: { ...s.pairing, stage: 'expired', remaining: 0, deadline: null, originalResultAvailable: false } }); this.event('cancel', 'Login expired. A new ceremony is required; historical data is not declared lost.', 'failed'); return;
      case 'migration-inspect':
        if (!this.requireBusiness()) return;
        this.commit({ migration: { ...s.migration, step: 1, status: 'inspected', formalSession: false, importProgress: 0 } }); this.event('begin_flow:account_migration', 'Bounded plan inspected: source identity, account continuity, authenticated history, 3 old operations with unknown outcomes. No bulk bootstrap import.'); return;
      case 'migration-new-device':
        if (!this.requireAvailable()) return;
        if (s.migration.step !== 1) return;
        this.commit({ migration: { ...s.migration, step: 2, status: 'new-device' } }); this.event('confirm', 'Fresh V8 device plan created. No live V7.4 ratchets, prekeys or maturity are reused.'); return;
      case 'migration-choice':
        this.commit({ migration: { ...s.migration, choice: action.choice, status: s.migration.step >= 2 && action.choice === 'replace' ? 'cutover-pending' : s.migration.status } }); this.event('edit_draft', `Migration plan choice: ${action.choice}. No side effect yet.`); return;
      case 'migration-cutover':
        if (s.migration.step !== 2 || !this.requireUv()) return;
        this.migrationAt = this.clock();
        this.commit({ migration: { ...s.migration, step: 3, status: 'complete', formalSession: true, importProgress: 0 }, devices: s.migration.choice === 'replace' ? s.devices.map(d => d.id === 'demo-android-02' ? { ...d, status: 'retired' as const } : d) : s.devices });
        this.event('confirm', s.migration.choice === 'replace' ? 'Synthetic atomic cutover retired the explicitly named source. Formal session now exists; history imports asynchronously.' : 'Fresh companion device activated. Formal session now exists; history imports asynchronously.'); return;
      case 'migration-reconcile': this.commit({ migration: { ...s.migration, outbox: 'reconciled' } }); this.event('reconcile', 'Original source operation inspected. One source admission found, two outcomes remain unknown. Nothing was resent or re-encrypted.'); return;
      case 'device-revoke':
        if(!s.devices.some(d=>d.id===action.id))throw new Error('V24_ADMISSION_BINDING: Device is not disclosed in this account.');
        if (!this.requireUv()) return;
        this.commit({ devices: s.devices.map(d => d.id === action.id ? { ...d, status: 'retired' as const } : d) });
        if (s.devices.some(d => d.id === action.id && d.current)) this.lock();
        this.event('begin_flow:device_revoke', `Synthetic device ${action.id} retired. Remote data deletion is not asserted.`); return;
      case 'device-wipe':
        if(!s.devices.some(d=>d.id===action.id))throw new Error('V24_ADMISSION_BINDING: Device is not disclosed in this account.');
        if (!this.requireUv()) return;
        if(s.devices.some(d=>d.id===action.id&&d.wipe!=='none'))return;
        this.wipeDeadlines.set(action.id, this.clock() + 2_000);
        this.commit({ devices: s.devices.map(d => d.id === action.id ? { ...d, status:'retired' as const, wipe: 'wipe_requested' as const } : d) });
        if (s.devices.some(d => d.id === action.id && d.current)) this.lock();
        this.event('begin_flow:device_wipe', 'Wipe request queued. Physical deletion on the remote device cannot be established.', 'pending'); return;
      case 'mnemonic-begin':
        if (!this.requireUv()) return;
        this.commit({ mnemonic: { mode: action.mode, stage: 'reading', secondsRemaining: 60, deadline: this.clock() + 60_000, question: 0, activeIdentityPreserved: action.mode === 'review', seedGeneration: s.mnemonic.seedGeneration + (action.mode === 'genesis' ? 1 : 0) } });
        this.event('begin_flow:mnemonic', `Synthetic ${action.mode} demonstration opened. Only invalid DEMO-WORD labels exist; no mnemonic words or answers enter event logs.`); return;
      case 'mnemonic-quiz':
        if (s.mnemonic.stage !== 'reading') return;
        this.commit({ mnemonic: { ...s.mnemonic, stage: 'quiz', deadline: null, question: 0 } }); return;
      case 'mnemonic-answer':
        if (s.mnemonic.stage !== 'quiz') return;
        if (!action.correct) this.commit({ mnemonic: { ...s.mnemonic, stage: 'failed', deadline: null, question: 0, activeIdentityPreserved: s.mnemonic.mode === 'review' } });
        else if (s.mnemonic.question >= 4) this.commit({ mnemonic: { ...s.mnemonic, stage: 'passed', deadline: null, question: 0, activeIdentityPreserved: true } });
        else this.commit({ mnemonic: { ...s.mnemonic, question: s.mnemonic.question + 1 } });
        return; // Deliberately do not log quiz indices, choices or values.
      case 'mnemonic-close': this.commit({ mnemonic: { ...s.mnemonic, stage: 'closed', deadline: null, question: 0 } }); return;
      case 'attachment-fetch':
        if (!this.requireBusiness()) return;
        this.downloadAt = this.clock(); this.downloadStartProgress = 0; this.verificationAt = null;
        this.commit({ attachment: { ...s.attachment, stage: 'downloading', progress: 0, format: 'text', previewOpen: false, generation: s.attachment.generation + 1 } }); this.event('fetch_attachment', 'Synthetic APR v2 byte transfer began. Download and preview do not create a read receipt.', 'pending'); return;
      case 'attachment-pause':
        if (s.attachment.stage !== 'downloading') return;
        this.downloadAt = null; this.commit({ attachment: { ...s.attachment, stage: 'paused' } }); this.event('cancel', 'Transfer paused at a verified chunk boundary; no partial content is published.'); return;
      case 'attachment-resume':
        if (s.attachment.stage !== 'paused' || !this.requireBusiness()) return;
        this.downloadStartProgress = s.attachment.progress; this.downloadAt = this.clock();
        this.commit({ attachment: { ...s.attachment, stage: 'downloading' } }); this.event('fetch_attachment', 'Original attachment transfer resumed. No read acknowledgment was emitted.', 'pending'); return;
      case 'attachment-cancel': this.downloadAt = null; this.verificationAt = null; this.commit({ attachment: { ...s.attachment, stage: 'cancelled', previewOpen: false, generation: s.attachment.generation + 1 } }); this.event('cancel', 'Transfer cancelled. Previous-generation completion cannot republish the asset.'); return;
      case 'attachment-preview':
        if (s.attachment.stage !== 'ready' || !this.requireBusiness()) return;
        this.commit({ attachment: { ...s.attachment, previewOpen: true } }); this.event('confirm', 'Escaped synthetic text opened in the constrained preview shell. OS sandbox qualification is not asserted.'); return;
      case 'attachment-close-preview': this.commit({ attachment: { ...s.attachment, previewOpen: false } }); return;
      case 'attachment-unsupported': this.downloadAt = null; this.verificationAt = null; this.commit({ attachment: { ...s.attachment, stage: 'unsupported', format: 'pdf', previewOpen: false } }); this.event('confirm', 'Unqualified PDF viewer refused. No host program, external protocol or fallback opener was called.', 'failed'); return;
      case 'source-variant': this.commit({ source: sourceProjection(action.variant) }); this.event('reconcile', `Synthetic SourceReceiptV1 projection: ${action.variant}. Five independent axes; no cryptographic verification performed by the renderer.`); return;
      case 'export-begin':
        if (s.attachment.stage !== 'ready' || !this.requireBusiness()) { this.event('confirm', 'An attachment must be fully validated before explicit export.', 'failed'); return; }
        this.commit({ export: { stage: 'warning', legacy: action.legacy, output: null } }); this.event('begin_flow', 'Export requested. Plaintext leaves the protected owner only after explicit confirmation.'); return;
      case 'export-confirm':
        if (!this.requireBusiness() || s.attachment.stage!=='ready') return;
        if (s.export.stage === 'warning' && s.export.legacy) { this.commit({ export: { ...s.export, stage: 'identity-disclosure' } }); return; }
        if (s.export.stage !== 'warning' && s.export.stage !== 'identity-disclosure') return;
        this.commit({ export: { ...s.export, stage: 'confirmed', output: 'DEMO export pair: asset.bin + source-receipt.json. Synthetic fixture only; not a cryptographic receipt.' } }); this.event('confirm', 'Synthetic export pair prepared together. Signed historical bytes are not rewritten; omitting a sidecar cannot promise anonymity.'); return;
      case 'export-cancel': this.commit({ export: { ...s.export, stage: 'cancelled', output: null } }); this.event('cancel', 'Export cancelled; no output pair published.'); return;
      case 'backup-verify':
        if (!this.requireBusiness()) return;
        this.backupAt = this.clock(); this.commit({ backup: { ...s.backup, stage: 'verifying', progress: 0 } }); this.event('begin_flow:backup', 'Synthetic authenticated backup inspection started. No filesystem or real recovery material is accessed.', 'pending'); return;
      case 'backup-restore': if(!this.requireBusiness()) return; if (s.backup.stage !== 'verified') { this.event('begin_flow:restore', 'Verify the selected backup before requesting restore.', 'failed'); return; } this.commit({ backup: { ...s.backup, stage: 'restore-confirm' } }); return;
      case 'backup-confirm-restore': if (s.backup.stage !== 'restore-confirm' || !this.requireUv()) return; this.lock(); this.commit({ backup: { ...s.backup, stage: 'restored',shbf:'default' } }); this.event('confirm', 'Synthetic restore completed into a locked context. Old live ratchets and maturity are not restored.'); return;
      case 'shbf-check': this.commit({ backup: { ...s.backup, shbf: this.mayAct() && s.session.status==='unlocked' && s.faults.uv && s.faults.crl==='current' && s.faults.ssr==='standard' && s.devices.some(d=>d.current&&d.status==='mature') ? 'eligible' : 'blocked' } }); this.event('reconcile', 'Only local prerequisites were checked. Server and account eligibility remain unconfirmed. Temporary hosting is not a general trust claim.'); return;
      case 'mihr-request': this.commit({ backup: { ...s.backup, mihr: 'unavailable' } }); this.event('begin_flow:mihr', 'MIHR belongs to a separately qualified managed recovery profile. This public test renderer cannot grant managed recovery.', 'failed'); return;
      case 'consent-request': {
        const disclosure = this.currentConsentDisclosure(action.channel);
        if (!disclosure) {
          this.commit({ fence: { ...s.fence, contextGeneration: s.fence.contextGeneration + 1 }, consent: initial().consent });
          this.event('request_consent', 'The current account, device or disclosure is unavailable. Sending remains blocked.', 'failed');
          return;
        }
        // Viewing the same authoritative disclosure is idempotent, including while its original ACK is pending.
        // Only a new tuple/ceremony retires the old context; a Details button is not a privacy transition.
        if (s.consent.requested && s.consent.channel === action.channel && sameConsentDisclosure(s.consent.disclosure, disclosure)) return;
        this.commit({ fence: { ...s.fence, contextGeneration: s.fence.contextGeneration + 1 }, consent: { requested: true, accepted: false, acknowledged: false, channel: action.channel, disclosure } });
        this.event('request_consent', 'Server-readable channel disclosure requires explicit consent before composer access.', 'pending'); return;
      }
      case 'consent-confirm': {
        const disclosure = s.consent.disclosure;
        if (!s.consent.requested || !s.consent.channel || !sameConsentDisclosure(disclosure, this.currentConsentDisclosure(s.consent.channel)) || !this.requireBusiness()) return;
        if (s.consent.acknowledged) return;
        const fence = { ...s.fence }, channel = s.consent.channel;
        this.commit({ consent: { ...s.consent, accepted: true } });
        await Promise.resolve();
        const current = this.snapshot;
        if (!sameFence(fence, current.fence) || !current.consent.requested || !current.consent.accepted || current.consent.channel !== channel || !sameConsentDisclosure(disclosure, current.consent.disclosure) || !sameConsentDisclosure(disclosure, this.currentConsentDisclosure(channel)) || !this.mayAct()) return;
        if (current.consent.acknowledged) return;
        this.commit({ consent: { ...current.consent, acknowledged: true } }); this.event('confirm', 'Synthetic owner ACK received for this exact server-readable channel. Composer may now be enabled.'); return;
      }
      case 'consent-leave': this.commit({ fence: nextDisclosure(s.fence), consent: { requested: false, accepted: false, acknowledged: false, channel: null } }); this.event('cancel', 'Synthetic channel membership removed; local synthetic disclosure cleared. No remote native purge or physical deletion is asserted.'); return;
      case 'consent-cancel': this.commit({ fence: { ...s.fence, contextGeneration: s.fence.contextGeneration + 1 }, consent: { ...s.consent, accepted: false, acknowledged: false, requested: false } }); this.event('cancel', 'Consent declined. The server-readable channel composer stays locked.'); return;
      case 'unqualified-intent': this.event('begin_flow', 'PV_GENERATION_UNQUALIFIED: new DASW generation and asset-consent authority are not implemented by this renderer.', 'failed'); return;
    }
  }
  tick(now = this.clock()): void {
    if (this.disposed) return;
    let s = this.snapshot;
    const p = s.pairing;
    if (p.deadline !== null && !['active', 'expired'].includes(p.stage)) {
      const remaining = Math.max(0, Math.ceil((p.deadline - now) / 1000));
      if (remaining !== p.remaining) this.commit({ pairing: { ...p, remaining, ...(remaining === 0 ? { stage: 'expired' as const, deadline: null, originalResultAvailable: false } : {}) } });
    }
    s = this.snapshot;
    if (s.mnemonic.stage === 'reading' && s.mnemonic.deadline !== null) {
      const secondsRemaining = Math.max(0, Math.ceil((s.mnemonic.deadline - now) / 1000));
      if (secondsRemaining !== s.mnemonic.secondsRemaining) this.commit({ mnemonic: { ...s.mnemonic, secondsRemaining, ...(secondsRemaining === 0 ? { stage: 'closed' as const, deadline: null } : {}) } });
    }
    s = this.snapshot;
    if (s.attachment.stage === 'downloading' && this.downloadAt !== null && this.mayAct()) {
      const progress = Math.min(100, this.downloadStartProgress + Math.floor((now - this.downloadAt) / 70));
      if (progress === 100) { this.verificationAt = now; this.downloadAt = null; this.commit({ attachment: { ...s.attachment, stage: 'verifying', progress } }); }
      else if (progress !== s.attachment.progress) this.commit({ attachment: { ...s.attachment, progress } });
    }
    s = this.snapshot;
    if (s.attachment.stage === 'verifying' && this.verificationAt !== null && now - this.verificationAt >= 1200 && this.mayAct()) {
      this.verificationAt = null; this.commit({ attachment: { ...s.attachment, stage: 'ready' } }); this.event('confirm', 'Synthetic APR content validation completed. Full text publication is now permitted; read-receipt count remains zero.');
    }
    s = this.snapshot;
    if (s.backup.stage === 'verifying' && this.backupAt !== null && this.mayAct()) {
      const progress = Math.min(100, Math.floor((now - this.backupAt) / 30));
      this.commit({ backup: { ...s.backup, progress, stage: progress === 100 ? 'verified' : 'verifying' } });
      if (progress === 100) { this.backupAt = null; this.event('confirm', 'Synthetic backup structure and authority fixture verified. Real cryptography remains core-owned.'); }
    }
    s = this.snapshot;
    if (s.migration.formalSession && s.migration.importProgress < 100 && this.migrationAt !== null) this.commit({ migration: { ...s.migration, importProgress: Math.min(100, Math.floor((now - this.migrationAt) / 100)) } });
    for (const [id, deadline] of this.wipeDeadlines) {
      // This fixture simulates retrieval. Suppress it while disconnected.
      if(now>=deadline && !this.snapshot.faults.offline && this.snapshot.devices.some(d=>d.id===id&&d.wipe==='wipe_requested')){
        this.commit({devices:this.snapshot.devices.map(d=>d.id===id?{...d,wipe:'wipe_command_delivered' as const}:d)});
      }
      if(now>=deadline+900 && this.snapshot.devices.some(d=>d.id===id&&d.wipe==='wipe_command_delivered')){
        this.wipeDeadlines.delete(id);
        this.commit({devices:this.snapshot.devices.map(d=>d.id===id?{...d,wipe:'wipe_outcome_unknown' as const}:d)});
      }
    }
  }
}
