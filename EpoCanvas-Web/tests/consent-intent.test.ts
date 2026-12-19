import { afterEach, describe, expect, it } from 'vitest';
import { createWorkbench } from '../adapters/testing/workbench';
import { SyntheticOwnerAdapter } from '../adapters/testing/synthetic-owner';
import { consentIntent, canReviewConsent, reviewConsentMode } from '../products/web/src/features/flows/consent-intent';
const workbenches: ReturnType<typeof createWorkbench>[] = [];
async function ready() {
  const workbench = createWorkbench({ fixture:'community' }); workbenches.push(workbench);
  workbench.mock.setFaults({delayMs:0}); await workbench.initialize();
  await workbench.selectConversation('harbor-introductions'); return workbench;
}
afterEach(()=>{for(const workbench of workbenches.splice(0))workbench.dispose();});
describe('Fresh consent review after a context-producing request',()=>{
  it('accepts the newly returned disclosure without accepting the risk on behalf of the user',async()=>{
    const w=await ready(),before=w.owner.getSnapshot();
    const intent=consentIntent(w.getSnapshot(),before,'harbor-introductions')!;
    expect(intent).toBeDefined();
    await w.owner.dispatch({type:'consent-request',channel:intent.channelId});
    expect(w.owner.getSnapshot().fence.contextGeneration).toBeGreaterThan(before.fence.contextGeneration);
    expect(canReviewConsent(intent,w.getSnapshot(),w.owner.getSnapshot())).toBe(true);
    expect(w.owner.getSnapshot().consent.acknowledged).toBe(false);
    expect(w.owner.getSnapshot().consent.accepted).toBe(false);
  });
  it.each(['account','revocation','lock','navigation'] as const)('does not reopen the old intent after %s',async(change)=>{
    const w=await ready(),intent=consentIntent(w.getSnapshot(),w.owner.getSnapshot(),'harbor-introductions')!;
    await w.owner.dispatch({type:'consent-request',channel:intent.channelId});
    if(change==='account')await w.testControl.dispatch({type:'switch-principal',principalId:'maya'});
    if(change==='revocation')await w.testControl.dispatch({type:'revoke-channel',channelId:intent.channelId});
    if(change==='lock')await w.owner.dispatch({type:'session-lock'});
    if(change==='navigation')await w.selectConversation('harbor-studio');
    expect(canReviewConsent(intent,w.getSnapshot(),w.owner.getSnapshot())).toBe(false);
  });
});

describe('Accepted disclosure review is read-only',()=>{
  it('accepts, reviews the same disclosure repeatedly, closes details and still sends through the Owner',async()=>{
    const w=await ready();
    await w.owner.dispatch({type:'consent-request',channel:'harbor-introductions'});
    await w.owner.dispatch({type:'consent-confirm'});
    const accepted=w.owner.getSnapshot();
    w.setComposer('harbor-introductions','A new message after reviewing the accepted disclosure.');
    for(let review=0;review<3;review++){
      const intent=consentIntent(w.getSnapshot(),w.owner.getSnapshot(),'harbor-introductions')!;
      expect(reviewConsentMode(intent,w.getSnapshot(),w.owner.getSnapshot())).toBe('acknowledged');
      // Legacy callers can still request the same disclosure. This is not a new authorization context.
      await w.owner.dispatch({type:'consent-request',channel:intent.channelId});
      expect(w.owner.getSnapshot().fence).toEqual(accepted.fence);
      expect(w.owner.getSnapshot().consent).toEqual(accepted.consent);
      // A close/escape/backdrop dismisses presentation only; no consent-cancel is emitted.
    }
    const text=w.getSnapshot().composers.find(c=>c.conversation==='harbor-introductions')!.text;
    await w.sendMessage(text);
    expect(w.getSnapshot().messages.at(-1)).toMatchObject({text,state:'send.source-admitted'});
  });

  it('cannot obtain sending authority by opening, dismissing or declining an unaccepted disclosure',async()=>{
    const w=await ready();
    const intent=consentIntent(w.getSnapshot(),w.owner.getSnapshot(),'harbor-introductions')!;
    expect(reviewConsentMode(intent,w.getSnapshot(),w.owner.getSnapshot())).toBe('request');
    for(let review=0;review<2;review++){
      await w.owner.dispatch({type:'consent-request',channel:intent.channelId});
      expect(reviewConsentMode(intent,w.getSnapshot(),w.owner.getSnapshot())).toBe('request');
      await expect(w.sendMessage('Not yet accepted')).rejects.toThrow(/Consent/);
      await w.owner.dispatch({type:'consent-cancel'});
      expect(w.owner.getSnapshot().consent.acknowledged).toBe(false);
      await expect(w.sendMessage('Dismissal is not acceptance')).rejects.toThrow(/Consent/);
    }
  });

  it.each(['account','revocation','lock','navigation'] as const)('does not reuse an accepted review after %s',async(change)=>{
    const w=await ready();
    await w.owner.dispatch({type:'consent-request',channel:'harbor-introductions'});
    await w.owner.dispatch({type:'consent-confirm'});
    const intent=consentIntent(w.getSnapshot(),w.owner.getSnapshot(),'harbor-introductions')!;
    if(change==='account')await w.testControl.dispatch({type:'switch-principal',principalId:'maya'});
    if(change==='revocation')await w.testControl.dispatch({type:'revoke-channel',channelId:intent.channelId});
    if(change==='lock')await w.owner.dispatch({type:'session-lock'});
    if(change==='navigation')await w.selectConversation('harbor-workshop');
    expect(reviewConsentMode(intent,w.getSnapshot(),w.owner.getSnapshot())).toBeUndefined();
    if(change==='account')await w.selectConversation('harbor-introductions');
    await expect(w.sendMessage('Old review is not authority')).rejects.toThrow();
  });

  it.each(['epoch','posture-event','disclosure-revision','device'] as const)('requires new consent when the accepted %s changes',async(change)=>{
    const w=await ready();
    await w.owner.dispatch({type:'consent-request',channel:'harbor-introductions'});
    await w.owner.dispatch({type:'consent-confirm'});
    const accepted=w.owner.getSnapshot().consent.disclosure!;
    const intent=consentIntent(w.getSnapshot(),w.owner.getSnapshot(),'harbor-introductions')!;
    if(change==='device')w.synthetic.setTestPrincipal({accountId:'alex',displayName:'Alex Lin',deviceId:'another-alex-device',deviceName:'Another device'});
    else w.synthetic.setTestConsentContext('harbor-introductions',{
      effectivePrivacyEpoch:change==='epoch'?'8':accepted.effectivePrivacyEpoch,
      postureEventId:change==='posture-event'?'different-posture-event':accepted.postureEventId,
      revision:change==='disclosure-revision'?'unsupported-disclosure-revision':accepted.revision,
    });
    expect(w.owner.getSnapshot().consent.acknowledged).toBe(false);
    expect(reviewConsentMode(intent,w.getSnapshot(),w.owner.getSnapshot())).toBeUndefined();
    await expect(w.sendMessage('The old ACK cannot transfer')).rejects.toThrow(/Consent/);
    await w.owner.dispatch({type:'consent-request',channel:'harbor-introductions'});
    expect(w.owner.getSnapshot().consent.acknowledged).toBe(false);
    if(change==='disclosure-revision'){
      await w.owner.dispatch({type:'consent-confirm'});
      expect(w.owner.getSnapshot().consent.disclosure).toBeUndefined();
      expect(w.owner.getSnapshot().consent.acknowledged).toBe(false);
    }else if(change==='epoch'||change==='posture-event'){
      await w.owner.dispatch({type:'consent-confirm'});
      await expect(w.sendMessage('Explicitly accepted the current disclosure')).resolves.toBeUndefined();
    }
  });

  it('does not turn a temporarily offline accepted disclosure into a new consent requirement',async()=>{
    const w=await ready();
    await w.owner.dispatch({type:'consent-request',channel:'harbor-introductions'});
    await w.owner.dispatch({type:'consent-confirm'});
    await w.owner.dispatch({type:'fault',name:'offline',value:true});
    const intent=consentIntent(w.getSnapshot(),w.owner.getSnapshot(),'harbor-introductions')!;
    expect(reviewConsentMode(intent,w.getSnapshot(),w.owner.getSnapshot())).toBe('acknowledged');
    await w.owner.dispatch({type:'consent-request',channel:intent.channelId});
    expect(w.owner.getSnapshot().consent.acknowledged).toBe(true);
    await expect(w.sendMessage('Offline is still a separate send prerequisite')).rejects.toThrow(/unreachable/);
  });
});

describe('Pending consent acknowledgement fences',()=>{
  it('does not publish a late ACK after the user chooses read-only',async()=>{
    const owner=new SyntheticOwnerAdapter();
    await owner.dispatch({type:'consent-request',channel:'lounge'});
    const pending=owner.dispatch({type:'consent-confirm'});
    expect(owner.getSnapshot().consent).toMatchObject({accepted:true,acknowledged:false});
    await owner.dispatch({type:'consent-cancel'});
    await pending;
    expect(owner.getSnapshot().consent).toMatchObject({requested:false,accepted:false,acknowledged:false});
    owner.dispose();
  });

  it('does not attach a cancelled ceremony ACK to a newly reopened request for the same room',async()=>{
    const owner=new SyntheticOwnerAdapter();
    await owner.dispatch({type:'consent-request',channel:'lounge'});
    const pending=owner.dispatch({type:'consent-confirm'});
    void owner.dispatch({type:'consent-cancel'});
    void owner.dispatch({type:'consent-request',channel:'lounge'});
    await pending;
    expect(owner.getSnapshot().consent).toMatchObject({requested:true,accepted:false,acknowledged:false});
    owner.dispose();
  });

  it('rechecks connectivity before accepting the pending Owner response',async()=>{
    const owner=new SyntheticOwnerAdapter();
    await owner.dispatch({type:'consent-request',channel:'lounge'});
    const pending=owner.dispatch({type:'consent-confirm'});
    await owner.dispatch({type:'fault',name:'offline',value:true});
    await pending;
    expect(owner.getSnapshot().consent.acknowledged).toBe(false);
    owner.dispose();
  });

  it('does not duplicate the effective grant when the same confirmation is requested twice',async()=>{
    const owner=new SyntheticOwnerAdapter();
    await owner.dispatch({type:'consent-request',channel:'lounge'});
    await Promise.all([owner.dispatch({type:'consent-confirm'}),owner.dispatch({type:'consent-confirm'})]);
    expect(owner.getSnapshot().consent.acknowledged).toBe(true);
    expect(owner.getSnapshot().events.filter(e=>e.detail.startsWith('Synthetic owner ACK'))).toHaveLength(1);
    owner.dispose();
  });

  it.each(['account','device','epoch','posture-event','disclosure-revision','revocation','lock','logout','leave'] as const)('does not restore an old pending ACK after %s',async(change)=>{
    const owner=new SyntheticOwnerAdapter();
    owner.setTestPrincipal({accountId:'alex',displayName:'Alex Lin',deviceId:'alex-device',deviceName:'This device'});
    await owner.dispatch({type:'consent-request',channel:'lounge'});
    const disclosure=owner.getSnapshot().consent.disclosure!;
    const pending=owner.dispatch({type:'consent-confirm'});
    if(change==='account'||change==='device')owner.setTestPrincipal({accountId:change==='account'?'maya':'alex',displayName:change==='account'?'Maya Chen':'Alex Lin',deviceId:change==='device'?'another-device':'alex-device',deviceName:'Current device'});
    if(change==='epoch'||change==='posture-event'||change==='disclosure-revision')owner.setTestConsentContext('lounge',{
      effectivePrivacyEpoch:change==='epoch'?'8':disclosure.effectivePrivacyEpoch,
      postureEventId:change==='posture-event'?'a-new-posture-event':disclosure.postureEventId,
      revision:change==='disclosure-revision'?'unsupported-disclosure-revision':disclosure.revision,
    });
    if(change==='revocation')owner.retireTestAuthority();
    if(change==='lock')void owner.dispatch({type:'session-lock'});
    if(change==='logout')void owner.dispatch({type:'session-logout'});
    if(change==='leave')void owner.dispatch({type:'consent-leave'});
    await pending;
    expect(owner.getSnapshot().consent.acknowledged).toBe(false);
    expect(owner.getSnapshot().events.some(e=>e.detail.startsWith('Synthetic owner ACK'))).toBe(false);
    owner.dispose();
  });

  it('does not revive a retired device consent after local unlock',async()=>{
    const owner=new SyntheticOwnerAdapter();
    await owner.dispatch({type:'consent-request',channel:'lounge'});
    const pending=owner.dispatch({type:'consent-confirm'});
    await owner.dispatch({type:'device-revoke',id:owner.getSnapshot().devices.find(d=>d.current)!.id});
    await pending;
    await owner.dispatch({type:'session-unlock'});
    await owner.dispatch({type:'consent-request',channel:'lounge'});
    await owner.dispatch({type:'consent-confirm'});
    expect(owner.getSnapshot().consent.acknowledged).toBe(false);
    owner.dispose();
  });

  it('retires accepted consent with the disclosure generation after an integrity block',async()=>{
    const owner=new SyntheticOwnerAdapter();
    await owner.dispatch({type:'consent-request',channel:'lounge'});
    await owner.dispatch({type:'consent-confirm'});
    await owner.dispatch({type:'fault',name:'release',value:'runtime-blocked'});
    expect(owner.getSnapshot().consent.acknowledged).toBe(false);
    await owner.dispatch({type:'reset-faults'});
    expect(owner.getSnapshot().consent.acknowledged).toBe(false);
    owner.dispose();
  });
});
