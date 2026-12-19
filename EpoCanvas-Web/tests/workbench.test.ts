import { describe, it, expect, vi } from 'vitest';
import { createWorkbench, sanitizeTerminal } from '../adapters/testing/workbench';
import type { Frame } from '../shared/generated/protocol';

function requests(workbench: ReturnType<typeof createWorkbench>, method?: string) {
  return workbench.getSnapshot().traces.filter(t=>t.source==='ECIPC/1').map(t=>t.value as Frame).filter((f): f is Extract<Frame,{type:'request'}>=>f.type==='request'&&(!method||f.method===method));
}
async function ready() { const workbench=createWorkbench();workbench.mock.setFaults({delayMs:0});await workbench.initialize();return workbench; }

describe('workbench semantic isolation',()=>{
  it('saves only new input and keeps quoted history outside ECIPC draft text',async()=>{
    const workbench=await ready();const quote={id:'m1',author:'Maya Chen',text:'Historical text must remain read-only.'};
    await workbench.sendMessage('Only my new words.',quote);
    const saves=requests(workbench,'draft.save');expect(saves).toHaveLength(1);
    expect(saves[0]).toMatchObject({method:'draft.save',params:{text:'Only my new words.'}});
    expect(JSON.stringify(saves[0])).not.toContain(quote.text);
    const last=workbench.getSnapshot().messages.at(-1);expect(last).toMatchObject({text:'Only my new words.',quote,state:'send.source-admitted'});
    expect(requests(workbench,'message.send')[0]).not.toHaveProperty('params.text');
    workbench.dispose();
  });
  it('holds an original operation, becomes uncertain at 30s, and reconciles without another send',async()=>{
    const workbench=await ready();workbench.setHoldSend(true);await workbench.sendMessage('A single immutable send.');
    const pending=workbench.getSnapshot().messages.at(-1)!;expect(pending.state).toBe('send.witness-pending');
    const before=workbench.mock.snapshot.sendAttempts;workbench.fastForwardSend();
    expect(workbench.getSnapshot().messages.at(-1)?.state).toBe('send.uncertain');
    await workbench.reconcile(pending.id);expect(workbench.getSnapshot().messages.at(-1)?.state).toBe('send.source-admitted');
    expect(workbench.mock.snapshot.sendAttempts).toBe(before);expect(requests(workbench,'message.send')).toHaveLength(1);expect(requests(workbench,'operation.query')).toHaveLength(1);
    workbench.dispose();
  });
  it('rejects oversized text with no truncation and keeps subsequent IPC working',async()=>{
    const workbench=await ready();const before=workbench.client.snapshot.nextRequestId;
    await expect(workbench.saveDraft('字'.repeat(3000))).rejects.toMatchObject({code:'V25_IPC_LIMIT'});
    expect(workbench.client.snapshot.nextRequestId).toBe(before);expect(workbench.getSnapshot().drafts).toHaveLength(0);
    await workbench.saveDraft('Still usable.');expect(workbench.getSnapshot().drafts[0]?.text).toBe('Still usable.');workbench.dispose();
  });
  it('gates semi-public send on a channel-bound synthetic owner ACK',async()=>{
    const workbench=await ready();await workbench.selectConversation('public');
    await expect(workbench.sendMessage('No consent yet')).rejects.toThrow(/Consent/);
    expect(requests(workbench,'message.send')).toHaveLength(0);
    await workbench.owner.dispatch({type:'consent-request',channel:'different-channel'});await workbench.owner.dispatch({type:'consent-confirm'});
    await expect(workbench.sendMessage('Wrong-channel ACK must not authorize')).rejects.toThrow(/Consent/);
    await workbench.owner.dispatch({type:'consent-request',channel:'public'});await workbench.owner.dispatch({type:'consent-confirm'});
    expect(workbench.owner.getSnapshot().consent.acknowledged).toBe(true);
    await workbench.sendMessage('I acknowledged the disclosed scope.');expect(requests(workbench,'message.send')).toHaveLength(1);workbench.dispose();
  });
  it('binds a late saved draft to its original conversation without treating navigation as authority',async()=>{
    const workbench=await ready();workbench.mock.setFaults({holdResponses:true});
    const saving=workbench.saveDraft('Original conversation draft');
    await Promise.resolve();const switching=workbench.selectConversation('encrypted');await Promise.resolve();workbench.mock.flushHeld();await saving;await switching;
    expect(workbench.getSnapshot().selected).toBe('encrypted');
    expect(workbench.getSnapshot().drafts).toEqual([expect.objectContaining({conversation:'sovereign',text:'Original conversation draft'})]);
    expect(workbench.getSnapshot().drafts.some(d=>d.conversation==='encrypted')).toBe(false);workbench.dispose();
  });
  it('still discards a late draft when actual disclosure authority is retired',async()=>{
    const workbench=await ready();workbench.mock.setFaults({holdResponses:true});
    const saving=workbench.saveDraft('Retired disclosure draft');const caught=expect(saving).rejects.toThrow(/stale draft|binding/i);
    await Promise.resolve();await workbench.owner.dispatch({type:'fault',name:'release',value:'runtime-blocked'});workbench.mock.flushHeld();await caught;
    expect(workbench.getSnapshot().drafts).toHaveLength(0);expect(workbench.getSnapshot().conversations).toHaveLength(0);workbench.dispose();
  });
  it('redacts transcript, drafts and frame payloads while locked and requires explicit unlock',async()=>{
    const workbench=await ready();await workbench.saveDraft('Synthetic text under disclosure lease.');
    await workbench.owner.dispatch({type:'session-lock'});
    expect(workbench.getSnapshot().messages).toHaveLength(0);expect(workbench.getSnapshot().drafts).toHaveLength(0);
    expect(JSON.stringify(workbench.getSnapshot().traces)).not.toContain('Synthetic text under disclosure lease.');
    await workbench.owner.dispatch({type:'fault',name:'locked',value:false});
    expect(workbench.getSnapshot().messages).toHaveLength(0);
    await workbench.owner.dispatch({type:'session-unlock'});expect(workbench.getSnapshot().messages.length).toBeGreaterThan(0);workbench.dispose();
  });
  it('keeps local draft saving separate from failed transport authorization',async()=>{
    const workbench=await ready();await workbench.owner.dispatch({type:'fault',name:'tls',value:'failed'});
    await workbench.saveDraft('Local draft, no network admission.');
    await expect(workbench.sendMessage('Do not transmit')).rejects.toThrow(/TLS/);
    expect(workbench.getSnapshot().drafts).toHaveLength(1);expect(requests(workbench,'message.send')).toHaveLength(0);workbench.dispose();
  });
  it('retrieves a dropped activation result without a second enrollment and then permits chat',async()=>{
    const workbench=await ready();await workbench.owner.dispatch({type:'pair-begin'});
    await expect(workbench.sendMessage('bootstrap must refuse')).rejects.toThrow(/bootstrap/);
    await workbench.owner.dispatch({type:'pair-compare'});await workbench.owner.dispatch({type:'pair-import'});await workbench.owner.dispatch({type:'pair-drop-result'});
    await workbench.owner.dispatch({type:'pair-reconcile'});
    expect(workbench.owner.getSnapshot().pairing.stage).toBe('active');expect(workbench.mock.snapshot.bootstrap).toBe(false);
    await workbench.sendMessage('Now an activated synthetic device.');expect(requests(workbench,'account.enroll')).toHaveLength(1);workbench.dispose();
  });
  it('does not invent an ECIPC attachment-fetch method or repurpose local import',async()=>{
    const workbench=await ready();await workbench.owner.dispatch({type:'attachment-fetch'});
    expect(workbench.owner.getSnapshot().attachment.stage).toBe('downloading');expect(requests(workbench,'attachment.import')).toHaveLength(0);
    expect(workbench.getSnapshot().traces.some(t=>t.source==='SyntheticOwner'&&t.label==='fetch_attachment')).toBe(true);workbench.dispose();
  });
});

describe('interactive CLI safety semantics',()=>{
  it('removes OSC 52, OSC 8, C1 equivalents and unterminated payloads',()=>{
    expect(sanitizeTerminal('before\x1b]52;c;SECRET\x07after')).toBe('before[terminal control removed]after');
    expect(sanitizeTerminal('\x1b]8;;https://attacker.invalid\x07label\x1b]8;;\x07')).not.toContain('https://');
    expect(sanitizeTerminal('\u009d52;c;SECRET\u009cafter')).toBe('[terminal control removed]after');
    expect(sanitizeTerminal('safe\x1b]52;c;unterminated')).toBe('safe[terminal control removed]');
    expect(sanitizeTerminal('\x1b[31mred\x1b[0m')).toBe('red');
  });
  it('refuses silent plaintext from --json, pipe and redirected mode before IPC',async()=>{
    const workbench=await ready();const before=workbench.client.snapshot.nextRequestId;
    for(const command of ['epocanvas draft save "private" --json','epocanvas message send "private" | cat','epocanvas account login --json']) {
      const result=await workbench.executeCommand(command,{ssh:false,metadataOnly:false});expect(result.kind).toBe('warning');expect(result.lines.join('\n')).toContain('cli.metadata-only');
    }
    expect(workbench.client.snapshot.nextRequestId).toBe(before);workbench.dispose();
  });
  it('refuses SSH high-sensitivity prompting and never invokes a shell',async()=>{
    const workbench=await ready();const before=workbench.client.snapshot.nextRequestId;
    const result=await workbench.executeCommand('epocanvas account unlock',{ssh:true,metadataOnly:false});
    expect(result.kind).toBe('warning');expect(result.lines.join('\n')).toContain('No secret was collected');expect(workbench.client.snapshot.nextRequestId).toBe(before);
    const unknown=await workbench.executeCommand('rm -rf /',{ssh:false,metadataOnly:false});expect(unknown.kind).toBe('error');expect(unknown.lines.join('\n')).toContain('never runs an OS shell');workbench.dispose();
  });
  it('emits four separate metadata axes with no aggregate score',async()=>{
    const workbench=await ready();const result=await workbench.executeCommand('epocanvas security status --json',{ssh:false,metadataOnly:false});
    const axes=JSON.parse(result.lines.join('\n')) as Record<string,string>;
    expect(Object.keys(axes)).toEqual(['Release','TLS','Session','Rollback']);expect(axes.Release).toContain('UNQUALIFIED');workbench.dispose();
  });
  it('runs core commands through typed owner or real framed ECIPC paths',async()=>{
    const workbench=await ready();const context={ssh:false,metadataOnly:false};
    for(const command of ['help','epocanvas security status','epocanvas account login','epocanvas account lock','epocanvas account unlock','epocanvas chat','epocanvas draft save "A CLI fixture"','epocanvas draft list','epocanvas message send','epocanvas operation status','epocanvas device list','epocanvas backup verify','epocanvas migrate --inspect','epocanvas-recovery verify','demo osc52','demo osc8']) {
      const result=await workbench.executeCommand(command,context);expect(result.kind,command).not.toBe('error');expect(result.lines.length,command).toBeGreaterThan(0);
    }
    expect(requests(workbench,'message.send')).toHaveLength(1);expect(requests(workbench,'draft.save').length).toBeGreaterThan(0);workbench.dispose();
  });
});


describe('Product UI V2 task continuity and disclosure fencing',()=>{
  it('retains independent transient text, readonly quote and viewport across conversation navigation',async()=>{
    const w=await ready();const quote={id:'m1',author:'Maya',text:'Original readonly history'};
    w.setComposer('sovereign','中文第一行\n第二行',quote);w.rememberViewport('sovereign',177,false);
    const generation=w.getSnapshot().generation;
    await w.selectConversation('encrypted');w.setComposer('encrypted','A different draft');
    await w.selectConversation('sovereign');
    expect(w.getSnapshot().generation).toBe(generation);
    expect(w.getSnapshot().composers.find(c=>c.conversation==='sovereign')).toMatchObject({text:'中文第一行\n第二行',quote});
    expect(w.getSnapshot().composers.find(c=>c.conversation==='encrypted')?.text).toBe('A different draft');
    expect(w.getSnapshot().viewports).toContainEqual({conversation:'sovereign',scrollTop:177,atBottom:false});
    expect(requests(w,'draft.save')).toHaveLength(0);expect(w.getSnapshot().conversations[0]).toMatchObject({draftStatus:'editing'});w.dispose();
  });
  it('clears transient composition and positions on lock, and reveals no conversation metadata',async()=>{
    const w=await ready();const generation=w.getSnapshot().generation;
    w.setComposer('sovereign','Transient private fixture',{id:'m1',author:'Maya',text:'Private quote fixture'});w.rememberViewport('sovereign',220,false);
    await w.owner.dispatch({type:'session-lock'});
    expect(w.getSnapshot().conversations).toHaveLength(0);expect(w.getSnapshot().composers).toHaveLength(0);expect(w.getSnapshot().viewports).toHaveLength(0);
    expect(JSON.stringify(w.getSnapshot())).not.toContain('Transient private fixture');expect(JSON.stringify(w.getSnapshot())).not.toContain('A quieter place');
    await w.owner.dispatch({type:'session-unlock'});
    w.setComposer('sovereign','Stale callback',undefined,undefined,generation);w.rememberViewport('sovereign',999,false,generation);
    expect(w.getSnapshot().composers).toHaveLength(0);expect(w.getSnapshot().viewports).toHaveLength(0);w.dispose();
  });
  it('does not carry an E2EE transient quote or draft into an unconsented public channel',async()=>{
    const w=await ready();w.setComposer('sovereign','Private scope',{id:'m1',author:'Maya',text:'Private history'});
    await w.selectConversation('public');w.setComposer('public','Not authorized');
    expect(w.getSnapshot().composers.some(c=>c.conversation==='public')).toBe(false);
    await w.owner.dispatch({type:'consent-request',channel:'public'});await w.owner.dispatch({type:'consent-confirm'});
    expect(w.getSnapshot().composers.some(c=>c.conversation==='public')).toBe(false);
    w.setComposer('public','Explicit fresh public text');expect(w.getSnapshot().composers.find(c=>c.conversation==='public')).not.toHaveProperty('quote.id');w.dispose();
  });
  it('keeps the original operation handle when a send result arrives after navigation',async()=>{
    const w=await ready();w.setHoldSend(true);w.setComposer('sovereign','One original send');
    w.client.subscribeMonitor(event=>{const frame=event.frame;if(frame.type==='request'&&frame.method==='message.send')w.mock.setFaults({holdResponses:true});});
    const sending=w.sendMessage('One original send');await vi.waitFor(()=>expect(w.mock.snapshot.sendAttempts).toBe(1));
    const switching=w.selectConversation('encrypted');await Promise.resolve();w.mock.flushHeld();await sending;await switching;
    const original=w.getSnapshot().messages.find(m=>m.text==='One original send')!;
    expect(original.conversation).toBe('sovereign');expect(original.operationHandle).toBeTruthy();expect(w.getSnapshot().selected).toBe('encrypted');
    w.fastForwardSend();expect(w.getSnapshot().messages.find(m=>m.id===original.id)?.state).toBe('send.uncertain');
    await w.reconcile(original.id);expect(requests(w,'operation.query')).toHaveLength(1);expect(requests(w,'message.send')).toHaveLength(1);
    expect(w.getSnapshot().messages.find(m=>m.id===original.id)?.state).toBe('send.source-admitted');w.dispose();
  });
  it('does not apply a delayed send result after a real disclosure restriction',async()=>{
    const w=await ready();w.setComposer('sovereign','Retired operation text');
    w.client.subscribeMonitor(event=>{const frame=event.frame;if(frame.type==='request'&&frame.method==='message.send')w.mock.setFaults({holdResponses:true});});
    const sending=w.sendMessage('Retired operation text');const caught=expect(sending).rejects.toThrow(/authority|binding/i);
    await vi.waitFor(()=>expect(w.mock.snapshot.sendAttempts).toBe(1));
    await w.owner.dispatch({type:'fault',name:'release',value:'runtime-blocked'});w.mock.flushHeld();await caught;
    expect(w.getSnapshot().messages).toHaveLength(0);expect(w.getSnapshot().conversations).toHaveLength(0);expect(w.getSnapshot().composers).toHaveLength(0);
    expect(w.getSnapshot().lastOperation).toBeNull();expect(JSON.stringify(w.getSnapshot())).not.toContain('Retired operation text');w.dispose();
  });
  it('retains newer typing when a previous send finishes, and updates only actual local activity',async()=>{
    const w=await ready();w.setComposer('sovereign','Submitted text');
    w.client.subscribeMonitor(event=>{const frame=event.frame;if(frame.type==='request'&&frame.method==='message.send')w.mock.setFaults({holdResponses:true});});
    const sending=w.sendMessage('Submitted text');await vi.waitFor(()=>expect(w.mock.snapshot.sendAttempts).toBe(1));
    w.setComposer('sovereign','New text typed while waiting');w.mock.flushHeld();await sending;
    expect(w.getSnapshot().composers.find(c=>c.conversation==='sovereign')?.text).toBe('New text typed while waiting');
    expect(w.getSnapshot().conversations.find(c=>c.id==='sovereign')).toMatchObject({preview:'Submitted text',latestSendState:'send.source-admitted',draftStatus:'editing',draftPreview:'New text typed while waiting',unread:2});
    expect(w.getSnapshot().conversations.find(c=>c.id==='encrypted')?.preview).toBe('The next chapter starts here.');w.dispose();
  });
  it('does not submit a second business send while the first request is outstanding',async()=>{
    const w=await ready();w.client.subscribeMonitor(event=>{const frame=event.frame;if(frame.type==='request'&&frame.method==='message.send')w.mock.setFaults({holdResponses:true});});
    const sending=w.sendMessage('First');await vi.waitFor(()=>expect(w.mock.snapshot.sendAttempts).toBe(1));
    await expect(w.sendMessage('Second')).rejects.toThrow(/original send request/);w.mock.flushHeld();await sending;
    expect(requests(w,'message.send')).toHaveLength(1);w.dispose();
  });
});

it('D04 denies linking from a retired source before an ECIPC login request',async()=>{
  const w=await ready();
  try{
    const id=w.owner.getSnapshot().devices.find(d=>d.current)!.id;
    await w.owner.dispatch({type:'device-revoke',id});await w.owner.dispatch({type:'session-unlock'});
    const count=requests(w,'account.login').length;
    await expect(w.owner.dispatch({type:'pair-begin'})).rejects.toThrow(/ADMISSION_DENIED/);
    expect(requests(w,'account.login')).toHaveLength(count);
    expect(w.owner.getSnapshot().pairing.stage).toBe('idle');
  }finally{w.dispose()}
});
