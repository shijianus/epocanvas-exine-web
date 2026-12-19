import { describe, it, expect } from 'vitest';
import { SyntheticOwnerAdapter, sourceProjection } from '../adapters/testing/synthetic-owner';
import { sameFence } from '../shared/view-model/fence';

function setup() {
  let now = 1_000;
  const owner = new SyntheticOwnerAdapter(() => now);
  return { owner, advance: (ms: number) => { now += ms; owner.tick(now); } };
}
describe('Synthetic owner qualification boundary', () => {
  it('refuses real-key import without entering recovery or initiating login', async () => {
    const { owner } = setup();
    const session = owner.getSnapshot().session;
    await owner.dispatch({ type: 'demo-boundary', attempt: 'real-key-import' });
    expect(owner.getSnapshot().session).toEqual(session);
    expect(owner.getSnapshot().notice).toContain('is forbidden');
    expect(owner.getSnapshot().events.at(-1)?.state).toBe('failed');
  });
  it('never presents the synthetic instance as a native qualified core', () => {
    const { owner } = setup();
    expect(owner.kind).toBe('synthetic-owner');
    expect(owner.getSnapshot().faults.release).toBe('test-only');
  });
  it('keeps the four trust concerns independent', async () => {
    const { owner } = setup();
    await owner.dispatch({ type: 'fault', name: 'tls', value: 'failed' });
    expect(owner.getSnapshot().faults.release).toBe('test-only');
    expect(owner.getSnapshot().faults.crl).toBe('current');
    expect(owner.getSnapshot().devices[0]?.status).toBe('mature');
  });
  it('refuses new DASW authority before creating any valid source claim', async () => {
    const { owner } = setup();
    await owner.dispatch({ type: 'unqualified-intent', flow: 'dasw' });
    expect(owner.getSnapshot().notice).toContain('PV_GENERATION_UNQUALIFIED');
    expect(owner.getSnapshot().events.at(-1)?.state).toBe('failed');
  });
});
describe('NSL bounded pairing', () => {
  it('does not grant attachment or history authority to pairing bootstrap', async () => {
    const { owner } = setup();
    await owner.dispatch({ type: 'pair-begin' });
    await owner.dispatch({ type: 'attachment-fetch' });
    await owner.dispatch({ type: 'backup-verify' });
    expect(owner.getSnapshot().attachment.stage).toBe('placeholder');
    expect(owner.getSnapshot().backup.stage).toBe('idle');
  });
  it('does not confer chat authority at bootstrap and does not extend its deadline', async () => {
    const { owner, advance } = setup();
    await owner.dispatch({ type: 'pair-begin' });
    const deadline = owner.getSnapshot().pairing.deadline;
    expect(owner.getSnapshot().session.status).toBe('bootstrap');
    advance(299_000);
    await owner.dispatch({ type: 'pair-compare' });
    expect(owner.getSnapshot().pairing.deadline).toBe(deadline);
    advance(1_001);
    expect(owner.getSnapshot().pairing.stage).toBe('expired');
    await owner.dispatch({ type: 'pair-finish' });
    expect(owner.getSnapshot().session.status).toBe('bootstrap');
  });
  it('recovers the same activation after a lost response without a second ceremony', async () => {
    const { owner } = setup();
    await owner.dispatch({ type: 'pair-begin' });
    const ceremony = owner.getSnapshot().pairing.ceremony;
    await owner.dispatch({ type: 'pair-compare' });
    await owner.dispatch({ type: 'pair-import' });
    await owner.dispatch({ type: 'pair-drop-result' });
    expect(owner.getSnapshot().pairing.stage).toBe('result-lost');
    await owner.dispatch({ type: 'pair-reconcile' });
    expect(owner.getSnapshot().pairing.ceremony).toBe(ceremony);
    expect(owner.getSnapshot().pairing.stage).toBe('active');
  });
  it('will not activate a prepared bootstrap after disclosure lock', async () => {
    const { owner } = setup();
    await owner.dispatch({ type: 'pair-begin' }); await owner.dispatch({ type: 'pair-compare' }); await owner.dispatch({ type: 'pair-import' });
    await owner.dispatch({ type: 'session-lock' }); await owner.dispatch({ type: 'pair-finish' });
    expect(owner.getSnapshot().pairing.stage).toBe('ready');
    expect(owner.getSnapshot().session.status).toBe('locked');
  });
});
describe('Disclosure and consent fences', () => {
  it('does not unlock the vault merely because an OS-lock fault clears', async () => {
    const { owner } = setup();
    await owner.dispatch({ type: 'fault', name: 'locked', value: true });
    await owner.dispatch({ type: 'fault', name: 'locked', value: false });
    expect(owner.getSnapshot().session.status).toBe('locked');
    await owner.dispatch({ type: 'attachment-fetch' });
    expect(owner.getSnapshot().attachment.stage).toBe('placeholder');
    await owner.dispatch({ type: 'session-unlock' });
    expect(owner.getSnapshot().session.status).toBe('unlocked');
  });
  it('invalidates previous-generation disclosure on lock and account logout', async () => {
    const { owner } = setup(); const first = owner.getSnapshot().fence;
    await owner.dispatch({ type: 'session-lock' });
    expect(sameFence(first, owner.getSnapshot().fence)).toBe(false);
    expect(owner.getSnapshot().attachment.previewOpen).toBe(false);
    await owner.dispatch({ type: 'session-logout' });
    expect(owner.getSnapshot().fence.accountEpoch).toBe(2);
  });
  it('does not unlock consent until the exact owner acknowledgment', async () => {
    const { owner } = setup();
    await owner.dispatch({ type: 'consent-request', channel: 'lounge' });
    const pending = owner.dispatch({ type: 'consent-confirm' });
    expect(owner.getSnapshot().consent.acknowledged).toBe(false);
    await pending;
    expect(owner.getSnapshot().consent.acknowledged).toBe(true);
    await owner.dispatch({ type: 'consent-request', channel: 'another-channel' });
    expect(owner.getSnapshot().consent.acknowledged).toBe(false);
  });
  it('rejects an old consent ACK after another channel disclosure replaces the tuple', async () => {
    const { owner } = setup();
    await owner.dispatch({ type: 'consent-request', channel: 'old-room' });
    const pending = owner.dispatch({ type: 'consent-confirm' });
    await owner.dispatch({ type: 'consent-request', channel: 'new-room' });
    await pending;
    expect(owner.getSnapshot().consent.channel).toBe('new-room');
    expect(owner.getSnapshot().consent.acknowledged).toBe(false);
  });
  it('discards consent acknowledgment after a lock changes generation', async () => {
    const { owner } = setup();
    await owner.dispatch({ type: 'consent-request', channel: 'lounge' });
    const pending = owner.dispatch({ type: 'consent-confirm' });
    await owner.dispatch({ type: 'session-lock' });
    await pending;
    expect(owner.getSnapshot().consent.acknowledged).toBe(false);
  });
});
describe('Mnemonic synthetic lifecycle', () => {
  it('pauses the 60-second reading clock during a five-question quiz', async () => {
    const { owner, advance } = setup();
    await owner.dispatch({ type: 'mnemonic-begin', mode: 'genesis' }); advance(20_000);
    expect(owner.getSnapshot().mnemonic.secondsRemaining).toBe(40);
    await owner.dispatch({ type: 'mnemonic-quiz' }); advance(120_000);
    expect(owner.getSnapshot().mnemonic.stage).toBe('quiz');
    expect(owner.getSnapshot().mnemonic.secondsRemaining).toBe(40);
    for (let i = 0; i < 5; i++) await owner.dispatch({ type: 'mnemonic-answer', correct: true });
    expect(owner.getSnapshot().mnemonic.stage).toBe('passed');
    expect(owner.getSnapshot().events.some(e => e.intent.includes('answer'))).toBe(false);
  });
  it('discards unused genesis state but preserves active identity on failed review', async () => {
    const { owner } = setup();
    await owner.dispatch({ type: 'mnemonic-begin', mode: 'genesis' }); await owner.dispatch({ type: 'mnemonic-quiz' }); await owner.dispatch({ type: 'mnemonic-answer', correct: false });
    expect(owner.getSnapshot().mnemonic.activeIdentityPreserved).toBe(false);
    await owner.dispatch({ type: 'mnemonic-begin', mode: 'review' }); await owner.dispatch({ type: 'mnemonic-quiz' }); await owner.dispatch({ type: 'mnemonic-answer', correct: false });
    expect(owner.getSnapshot().mnemonic.activeIdentityPreserved).toBe(true);
  });
  it('blocks sensitive disclosure without independent UV', async () => {
    const { owner } = setup();
    await owner.dispatch({ type: 'fault', name: 'uv', value: false });
    await owner.dispatch({ type: 'mnemonic-begin', mode: 'review' });
    expect(owner.getSnapshot().mnemonic.stage).toBe('idle');
  });
  it('removes the reading view after the absolute soft cap and on lock', async () => {
    const { owner, advance } = setup();
    await owner.dispatch({ type: 'mnemonic-begin', mode: 'genesis' }); advance(60_001);
    expect(owner.getSnapshot().mnemonic.stage).toBe('closed');
    await owner.dispatch({ type: 'mnemonic-begin', mode: 'review' }); await owner.dispatch({ type: 'session-lock' });
    expect(owner.getSnapshot().mnemonic.stage).toBe('closed');
  });
});
describe('APR, provenance and explicit export', () => {
  it('does not publish at 100% download before validation and does not mark read', async () => {
    const { owner, advance } = setup();
    await owner.dispatch({ type: 'attachment-fetch' }); advance(7_100);
    expect(owner.getSnapshot().attachment.stage).toBe('verifying');
    await owner.dispatch({ type: 'attachment-preview' }); expect(owner.getSnapshot().attachment.previewOpen).toBe(false);
    advance(1_300); await owner.dispatch({ type: 'attachment-preview' });
    expect(owner.getSnapshot().attachment.stage).toBe('ready');
    expect(owner.getSnapshot().attachment.previewOpen).toBe(true);
    expect(owner.getSnapshot().attachment.readReceiptCount).toBe(0);
  });
  it('pause/resume retains progress and cancellation cannot resurrect publication', async () => {
    const { owner, advance } = setup();
    await owner.dispatch({ type: 'attachment-fetch' }); advance(2_100);
    await owner.dispatch({ type: 'attachment-pause' }); const progress = owner.getSnapshot().attachment.progress;
    advance(60_000); expect(owner.getSnapshot().attachment.progress).toBe(progress);
    await owner.dispatch({ type: 'attachment-resume' }); advance(1_000);
    expect(owner.getSnapshot().attachment.progress).toBeGreaterThan(progress);
    await owner.dispatch({ type: 'attachment-cancel' }); advance(60_000);
    expect(owner.getSnapshot().attachment.stage).toBe('cancelled');
  });
  it('requires PV-012 disclosure before publishing a historical export pair', async () => {
    const { owner, advance } = setup();
    await owner.dispatch({ type: 'attachment-fetch' }); advance(7_100); advance(1_300);
    await owner.dispatch({ type: 'export-begin', legacy: true }); await owner.dispatch({ type: 'export-confirm' });
    expect(owner.getSnapshot().export.stage).toBe('identity-disclosure');
    expect(owner.getSnapshot().export.output).toBeNull();
    await owner.dispatch({ type: 'export-confirm' }); expect(owner.getSnapshot().export.stage).toBe('confirmed');
  });
  it('never allows watermark evidence to override binding failure', () => {
    const source = sourceProjection('mismatch');
    expect(source.auxiliary).toBe('candidate_found'); expect(source.verdict).toBe('failed'); expect(source.failureReason).toBe('PV_ASSET_MISMATCH');
  });
  it('keeps revoked, partial history and absent independently honest', () => {
    expect(sourceProjection('revoked').verdict).toBe('untrusted');
    expect(sourceProjection('partial')).toMatchObject({ verdict: 'verified', history: 'partial' });
    expect(sourceProjection('absent')).toMatchObject({ binding: 'not_checked', signature: 'not_checked', signer: 'unknown', history: 'not_declared', auxiliary: 'not_checked', verdict: 'absent', failureReason: null });
  });
});
describe('Migration and remote outcomes', () => {
  it('starts bulk history only after formal session, never resends old unknown outbox', async () => {
    const { owner, advance } = setup();
    await owner.dispatch({ type: 'migration-inspect' }); advance(30_000);
    expect(owner.getSnapshot().migration.importProgress).toBe(0);
    await owner.dispatch({ type: 'migration-new-device' }); await owner.dispatch({ type: 'migration-choice', choice: 'replace' });
    expect(owner.getSnapshot().migration.status).toBe('cutover-pending');
    await owner.dispatch({ type: 'migration-cutover' }); advance(5_000);
    expect(owner.getSnapshot().migration.formalSession).toBe(true);
    expect(owner.getSnapshot().migration.importProgress).toBeGreaterThan(0);
    expect(owner.getSnapshot().devices.find(d => d.id === 'demo-android-02')?.status).toBe('retired');
    await owner.dispatch({ type: 'migration-reconcile' });
    expect(owner.getSnapshot().notice).toContain('Nothing was resent');
  });
  it('shows wipe requested then outcome unknown, never physically erased', async () => {
    const { owner, advance } = setup();
    await owner.dispatch({ type: 'device-wipe', id: 'demo-android-02' });
    expect(owner.getSnapshot().devices[1]?.wipe).toBe('wipe_requested');
    advance(3_000); expect(owner.getSnapshot().devices[1]?.wipe).toBe('wipe_outcome_unknown');
  });
});


describe('Release qualification, local unlock and reset boundaries', () => {
  it('refuses a fabricated installation-verified claim without changing test truth', async () => {
    const { owner } = setup();
    await owner.dispatch({ type: 'fault', name: 'release', value: 'installation-verified' });
    expect(owner.getSnapshot().faults.release).toBe('test-only');
    expect(owner.getSnapshot().mode).toBe('synthetic-owner');
    expect(owner.getSnapshot().events.at(-1)?.state).toBe('failed');
  });
  it.each(['unqualified', 'update-rejected'] as const)('%s blocks new business but does not relock the local session', async release => {
    const { owner } = setup();
    await owner.dispatch({ type: 'fault', name: 'release', value: release });
    await owner.dispatch({ type: 'attachment-fetch' });
    expect(owner.getSnapshot().attachment.stage).toBe('placeholder');
    expect(owner.getSnapshot().session.status).toBe('unlocked');
  });
  it('offline starts false, blocks network business, and does not grant installation trust', async () => {
    const { owner } = setup(); expect(owner.getSnapshot().faults.offline).toBe(false);
    await owner.dispatch({ type: 'fault', name: 'offline', value: true });
    await owner.dispatch({ type: 'pair-begin' });
    expect(owner.getSnapshot().pairing.stage).toBe('idle');
    expect(owner.getSnapshot().faults.release).toBe('test-only');
  });
  it('allows explicit local unlock despite TLS failure and offline network state', async () => {
    const { owner } = setup();
    await owner.dispatch({ type: 'session-lock' });
    await owner.dispatch({ type: 'fault', name: 'tls', value: 'failed' });
    await owner.dispatch({ type: 'fault', name: 'offline', value: true });
    await owner.dispatch({ type: 'session-unlock' });
    expect(owner.getSnapshot().session.status).toBe('unlocked');
    expect(owner.getSnapshot().faults.tls).toBe('failed');
    expect(owner.getSnapshot().faults.offline).toBe(true);
  });
  it('does not change session authority or unlock by resetting injected faults', async () => {
    const { owner } = setup();
    await owner.dispatch({ type: 'session-lock' });
    await owner.dispatch({ type: 'fault', name: 'tls', value: 'failed' });
    await owner.dispatch({ type: 'reset-faults' });
    expect(owner.getSnapshot().session.status).toBe('locked');
    expect(owner.getSnapshot().faults.locked).toBe(true);
    expect(owner.getSnapshot().faults.tls).toBe('valid');
    await owner.dispatch({ type: 'session-unlock' });
    expect(owner.getSnapshot().session.status).toBe('unlocked');
  });
  it('preserves a bootstrap-only session when scenario faults reset', async () => {
    const { owner } = setup(); await owner.dispatch({ type: 'pair-begin' });
    await owner.dispatch({ type: 'reset-faults' });
    expect(owner.getSnapshot().session.status).toBe('bootstrap');
  });
  it('does not revoke the local disclosure generation merely because TLS fails', async () => {
    const { owner } = setup(); const fence = owner.getSnapshot().fence;
    await owner.dispatch({ type: 'fault', name: 'tls', value: 'failed' });
    expect(owner.getSnapshot().fence).toEqual(fence);
  });
});

describe('Current-device retirement', () => {
  it('revokes disclosure immediately and never restores retirement through local unlock', async () => {
    const { owner } = setup();
    const before = owner.getSnapshot().fence;
    await owner.dispatch({ type: 'device-revoke', id: 'demo-win-01' });
    expect(owner.getSnapshot().session.status).toBe('locked');
    expect(owner.getSnapshot().faults.locked).toBe(true);
    expect(sameFence(before, owner.getSnapshot().fence)).toBe(false);
    expect(owner.getSnapshot().devices.find(d => d.current)?.status).toBe('retired');
    await owner.dispatch({ type: 'session-unlock' });
    expect(owner.getSnapshot().session.status).toBe('unlocked');
    expect(owner.getSnapshot().devices.find(d => d.current)?.status).toBe('retired');
  });
});

describe('WEB-D04 restricted transitions',()=>{
  it('clears interrupted verification and does not publish an old result on unlock',async()=>{
    const {owner,advance}=setup();
    await owner.dispatch({type:'backup-verify'});advance(210);
    expect(owner.getSnapshot().backup.stage).toBe('verifying');
    await owner.dispatch({type:'session-lock'});advance(12000);
    await owner.dispatch({type:'session-unlock'});
    expect(owner.getSnapshot().backup.stage).toBe('idle');
    await owner.dispatch({type:'backup-verify'});advance(12000);
    expect(owner.getSnapshot().backup.stage).toBe('verified');
  });
  it('ends the account scope and denies local unlock and SHBF replay after sign-out',async()=>{
    const {owner}=setup();
    await owner.dispatch({type:'shbf-check'});await owner.dispatch({type:'session-logout'});
    await owner.dispatch({type:'session-unlock'});await owner.dispatch({type:'shbf-check'});
    expect(owner.getSnapshot().session.status).toBe('logged-out');
    expect(owner.getSnapshot().backup.shbf).toBe('default');
    expect(owner.getSnapshot().devices).toHaveLength(0);
  });
  it('cannot leave bootstrap via unlock or reacquire maturity through activation',async()=>{
    const {owner}=setup();
    for(const type of ['pair-begin','session-lock','session-unlock','shbf-check'] as const)await owner.dispatch({type});
    expect(owner.getSnapshot().session.status).toBe('bootstrap');
    expect(owner.getSnapshot().backup.shbf).toBe('default');
    for(const type of ['pair-compare','pair-import','pair-finish','shbf-check'] as const)await owner.dispatch({type});
    expect(owner.getSnapshot().devices.find(x=>x.current)?.status).toBe('observation');
    expect(owner.getSnapshot().backup.shbf).toBe('blocked');
    await owner.dispatch({type:'device-revoke',id:'demo-android-02'});
    expect(owner.getSnapshot().devices[1]?.status).toBe('observation');
  });
  it('invalidates the local SHBF check after transport loss',async()=>{
    const {owner}=setup();
    await owner.dispatch({type:'shbf-check'});
    await owner.dispatch({type:'fault',name:'offline',value:true});
    expect(owner.getSnapshot().backup.shbf).toBe('default');
    await owner.dispatch({type:'shbf-check'});
    expect(owner.getSnapshot().backup.shbf).toBe('blocked');
  });
});
