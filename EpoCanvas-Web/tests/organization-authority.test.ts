import {afterEach,describe,expect,it,vi} from 'vitest';
import {createWorkbench} from '../adapters/testing/workbench';
import {createCommunityFixture} from '../test-environment/fixtures/community';
import {TestApplicationServer} from '../demo-runtime/server/application';
import {RemoteTestApplication} from '../adapters/testing/remote-application';
import {parseOrganization,parseOrganizationControl} from '../demo-runtime/server/intent';
import {METHODS} from '../shared/generated/protocol';

const running:ReturnType<typeof createWorkbench>[]=[];
async function ready(){const w=createWorkbench({fixture:'community'});running.push(w);w.mock.setFaults({delayMs:0});await w.initialize();return w;}
const requests=(w:ReturnType<typeof createWorkbench>,method:string)=>w.getSnapshot().traces.filter(t=>t.direction==='client→core'&&t.value&&typeof t.value==='object'&&(t.value as {method?:string}).method===method);
afterEach(()=>{for(const w of running.splice(0))w.dispose();vi.unstubAllGlobals();});

describe('r29 independent Group / Space / Channel authority',()=>{
  it('admits rich history through a test authority and derives unread from actual fixture event watermarks',async()=>{
    const w=await ready();const s=w.getSnapshot();const o=s.organization!;const fixture=createCommunityFixture();
    expect(o.authority).toBe('synthetic-unverified');expect(o.groups).toHaveLength(4);expect(o.spaces.length).toBeGreaterThanOrEqual(9);expect(o.channels.length).toBeGreaterThanOrEqual(30);expect(o.contacts).toHaveLength(12);expect(s.messages.length).toBeGreaterThan(500);
    // Initial visible conversation has been opened through the Owner. Verify an unopened room against its event watermark.
    expect(s.conversations.find(c=>c.id==='dm-maya')?.unread).toBe(0);
    const c=s.conversations.find(c=>c.id==='dm-leo')!;
    expect(c.unread).toBe(fixture.messages.filter(m=>m.conversation===c.id&&m.ownerId==='alex'&&m.sender!=='alex'&&m.sequence>(fixture.lastRead.alex![c.id]??0)).length);
    expect(s.messages.some(m=>m.text.includes('河邊'))).toBe(true);expect(s.messages.some(m=>m.text.includes('\n\n'))).toBe(true);
    expect(s.messages.every(m=>!m.state)).toBe(true); // Fixture history does not forge delivery/identity facts.
  });
  it('opens a Group Master DAG as an overview with no timeline/composer or send',async()=>{
    const w=await ready();await w.organization.dispatch({type:'select-group',groupId:'harbor'});
    expect(w.getSnapshot().selected).toBe('');expect(w.getSnapshot().organization?.currentGroupId).toBe('harbor');
    expect(w.getSnapshot().organization?.groups.find(g=>g.id==='harbor')?.effectivePermissions.send.allowed).toBe(false);
    w.setComposer('harbor','Must not become a Group message');expect(w.getSnapshot().composers).toEqual([]);
    await expect(w.sendMessage('Group messages forbidden')).rejects.toThrow(/not authorized/);expect(requests(w,'message.send')).toHaveLength(0);
  });
  it('keeps Spaces display-local and rejects a Space from another Group without changing selection',async()=>{
    const w=await ready();await w.organization.dispatch({type:'select-space',groupId:'harbor',spaceId:'harbor-projects'});
    expect(w.getSnapshot().organization).toMatchObject({currentGroupId:'harbor',currentSpaceId:'harbor-projects'});
    expect(w.getSnapshot().selected).toBe('');
    await expect(w.organization.dispatch({type:'select-space',groupId:'harbor',spaceId:'weekend-plans'})).rejects.toThrow(/not authorized/);
    expect(w.getSnapshot().organization?.currentSpaceId).toBe('harbor-projects');
    expect(w.getSnapshot().organization?.spaces.every(s=>s.authority==='group-local-display-only')).toBe(true);
  });
  it('does not disclose hidden Groups, Channel names, refs, member lists or IDs anywhere in the projection or trace',async()=>{
    const w=await ready();const serialized=JSON.stringify(w.getSnapshot());
    for(const secret of ['confidential-group','Unlisted Research Circle','secret-space','unlisted-research','PRIVATE-RESEARCH-METADATA','harbor-board','PRIVATE-BOARD-METADATA'])expect(serialized).not.toContain(secret);
    expect(w.getSnapshot().organization?.groups.find(g=>g.id==='harbor')?.role).toBe('Group administrator');
    await expect(w.selectConversation('harbor-board')).rejects.toThrow(/not authorized/);
    await expect(w.organization.dispatch({type:'select-group',groupId:'confidential-group'})).rejects.toThrow(/not authorized/);
    expect(JSON.stringify(w.getSnapshot())).not.toContain('PRIVATE-BOARD-METADATA');
  });
  it('projects a discoverable non-member directory card without content, unread, members, Core handle or send rights',async()=>{
    const w=await ready();const s=w.getSnapshot();const card=s.organization!.channels.find(c=>c.id==='harbor-open-call')!;
    expect(card.membership).toBe('not-joined');expect(card.effectivePermissions.metadata.allowed).toBe(true);
    for(const key of ['read','send','viewMembers','manageMembers','managePolicy'] as const)expect(card.effectivePermissions[key].allowed).toBe(false);
    for(const field of ['unread','preview','handle','members','memberCount'])expect(card).not.toHaveProperty(field);
    expect(s.conversations.some(c=>c.id===card.id)).toBe(false);expect(s.messages.some(m=>m.conversation===card.id)).toBe(false);
    await expect(w.selectConversation(card.id)).rejects.toThrow(/not authorized/);
  });
  it('does not turn Group administration into Channel send, policy, member-list or management authority',async()=>{
    const w=await ready();const o=w.getSnapshot().organization!;
    expect(o.groups.find(g=>g.id==='harbor')?.effectivePermissions.manageMembers.allowed).toBe(true);
    const c=o.channels.find(c=>c.id==='harbor-budget')!;
    expect(c.effectivePermissions.read.allowed).toBe(true);expect(c.effectivePermissions.send.allowed).toBe(false);expect(c.members).toBeUndefined();
    await w.selectConversation(c.id);w.setComposer(c.id,'Group admin must not grant this');
    expect(w.getSnapshot().composers).toEqual([]);await expect(w.saveDraft('Not allowed')).rejects.toThrow(/independent Channel/);await expect(w.sendMessage('Not allowed')).rejects.toThrow(/independent Channel/);
    expect(requests(w,'draft.save')).toHaveLength(0);expect(requests(w,'message.send')).toHaveLength(0);
  });
  it('enforces the same independent permission at the framed Core test adapter against bypassed UI checks',async()=>{
    const w=await ready();const c=w.getSnapshot().conversations.find(c=>c.id==='harbor-budget')!;
    await expect(w.client.request('draft.save',{conversation_handle:c.handle,draft_handle:null,expected_revision:null,text:'Direct bypass attempt'})).rejects.toMatchObject({code:'V24_ADMISSION_BINDING'});
    const knownHidden=createCommunityFixture().channels.find(c=>c.id==='harbor-board')!.handle;
    await expect(w.client.request('message.read',{conversation_handle:knownHidden,message_handle:'b1'.repeat(32)})).rejects.toMatchObject({code:'V24_ADMISSION_BINDING'});
    expect(w.client.snapshot.connected).not.toBe(false);
  });
  it('scopes every capability independently and omits member lists unless that exact scope permits it',async()=>{
    const w=await ready();const o=w.getSnapshot().organization!;
    for(const [kind,records] of [['group',o.groups],['channel',o.channels]] as const)for(const record of records){
      for(const p of Object.values(record.effectivePermissions)){expect(p.scope).toEqual({kind,id:record.id});expect(p.reason.length).toBeGreaterThan(10);}
      expect(record.members!==undefined).toBe(record.effectivePermissions.viewMembers.allowed);
    }
    expect(o.channels.find(c=>c.id==='harbor-lounge')?.members?.some(m=>m.id==='alex')).toBe(true);
  });
  it('switches independent accounts only through external controls and resets all old identity disclosures',async()=>{
    const w=await ready();w.setComposer('dm-maya','Alex-only unsent text');await w.saveDraft('Alex-only saved text');
    const previousGeneration=w.getSnapshot().generation;await w.testControl.dispatch({type:'switch-principal',principalId:'sam'});
    const s=w.getSnapshot();expect(s.generation).toBeGreaterThan(previousGeneration);expect(s.organization?.principal.accountId).toBe('sam');
    expect(s.organization?.groups.map(g=>g.id)).toEqual(['harbor','weekend']);expect(s.organization?.channels.map(c=>c.id).sort()).toEqual(['harbor-announcements','harbor-lounge','harbor-open-call','weekend-saturday','independent-garden'].sort());
    expect(JSON.stringify(s)).not.toContain('Alex-only');expect(s.drafts).toEqual([]);expect(s.composers).toEqual([]);expect(w.mock.listDrafts()).toEqual([]);
    expect(w.owner.getSnapshot().session.account).toContain('Sam Rivera');expect(w.owner.getSnapshot().devices.filter(d=>d.current)).toEqual([expect.objectContaining({id:'demo-sam'})]);
    w.setComposer('harbor-lounge','Stale callback',undefined,undefined,previousGeneration);expect(s.composers).toEqual([]);
  });
  it('allows a Channel moderator without inferring Group management',async()=>{
    const w=await ready();await w.testControl.dispatch({type:'switch-principal',principalId:'maya'});const o=w.getSnapshot().organization!;
    expect(o.groups.find(g=>g.id==='harbor')?.effectivePermissions.manageMembers.allowed).toBe(false);
    expect(o.channels.find(c=>c.id==='harbor-studio')?.effectivePermissions.manageMembers.allowed).toBe(true);
    expect(o.channels.find(c=>c.id==='harbor-board')?.effectivePermissions.read.allowed).toBe(true);
    await w.selectConversation('harbor-studio');await w.sendMessage('The prints are ready for collection.');expect(w.getSnapshot().messages.at(-1)).toMatchObject({author:'Maya Chen',state:'send.source-admitted'});
  });
  it('honors an independent Channel grant without disclosing or requiring its parent Group metadata',async()=>{
    const w=await ready();await w.testControl.dispatch({type:'switch-principal',principalId:'sam'});
    const o=w.getSnapshot().organization!;const c=o.channels.find(c=>c.id==='independent-garden')!;
    expect(c).toMatchObject({groupId:null,spaceId:null,name:'herb-table'});expect(c.effectivePermissions.read.allowed).toBe(true);expect(c.effectivePermissions.send.allowed).toBe(true);
    expect(o.groups.some(g=>g.id==='cedar')).toBe(false);expect(o.spaces.some(s=>s.groupId==='cedar')).toBe(false);
    expect(JSON.stringify(o)).not.toContain('Cedar House');expect(JSON.stringify(o)).not.toContain('cedar-home');
    await w.organization.dispatch({type:'select-independent-channels'});expect(w.getSnapshot().selected).toBe('');expect(w.getSnapshot().organization?.currentGroupId).toBeNull();
    await w.selectConversation(c.id);await w.sendMessage('I can bring parsley for the shared herb table.');expect(w.getSnapshot().messages.at(-1)).toMatchObject({conversation:c.id,state:'send.source-admitted'});
    expect(w.getSnapshot().organization?.currentGroupId).toBeNull();
  });
  it('admits every seeded Channel message under an explicit write grant and gives Maya a nonrepeating two-person history',()=>{
    const fixture=createCommunityFixture();
    for(const message of fixture.messages.filter(m=>m.ownerId===undefined)){
      const channel=fixture.channels.find(c=>c.id===message.conversation)!;expect(channel.grants[message.sender]?.joined).toBe(true);expect(channel.grants[message.sender]?.permissions).toContain('send');
    }
    const maya=fixture.messages.filter(m=>m.ownerId==='alex'&&m.conversation==='dm-maya');expect(maya).toHaveLength(40);expect(new Set(maya.map(m=>m.text)).size).toBe(40);expect(new Set(maya.map(m=>m.sender))).toEqual(new Set(['alex','maya']));
    expect(fixture.messages.some(m=>m.conversation==='harbor-announcements'&&m.sender==='alex')).toBe(false);
    expect(new Set(fixture.channels.map(c=>c.description)).size).toBeGreaterThan(30);
  });
  it('retains admitted private history and saved drafts for the original account without exposing them to another account',async()=>{
    const w=await ready();await w.sendMessage('Alex private source-admitted history survives account return.');const original=w.getSnapshot().messages.at(-1)!;
    await w.selectConversation('dm-noah');await w.saveDraft('Alex saved draft survives account return.');await w.organization.dispatch({type:'conversation-preference',conversationId:'dm-noah',preference:'pinned',value:true});
    await w.testControl.dispatch({type:'switch-principal',principalId:'maya'});expect(JSON.stringify(w.getSnapshot())).not.toContain('Alex private source-admitted');expect(JSON.stringify(w.getSnapshot())).not.toContain('Alex saved draft');
    await w.testControl.dispatch({type:'switch-principal',principalId:'alex'});expect(w.getSnapshot().messages.find(m=>m.id===original.id)).toMatchObject({text:original.text,state:'send.source-admitted',operationHandle:original.operationHandle,own:true});
    expect(w.getSnapshot().drafts).toContainEqual(expect.objectContaining({conversation:'dm-noah',text:'Alex saved draft survives account return.'}));expect(w.getSnapshot().drafts.some(d=>d.conversation==='dm-maya')).toBe(false);
    expect(w.getSnapshot().conversations.find(c=>c.id==='dm-noah')?.pinned).toBe(true);
  });
  it('publishes actual admitted Channel events to another separately authorized account, without sharing author operation handles',async()=>{
    const w=await ready();await w.selectConversation('harbor-lounge');await w.sendMessage('Actual shared Channel record after admission.');const original=w.getSnapshot().messages.at(-1)!;
    await w.testControl.dispatch({type:'switch-principal',principalId:'sam'});const viewed=w.getSnapshot().messages.find(m=>m.id===original.id)!;
    expect(viewed).toMatchObject({text:original.text,author:'Alex Lin',own:false});expect(viewed).not.toHaveProperty('operationHandle');expect(viewed).not.toHaveProperty('state');
    expect(w.getSnapshot().conversations.find(c=>c.id==='harbor-lounge')?.preview).toBe(original.text);
    await w.testControl.dispatch({type:'revoke-channel',channelId:'harbor-lounge'});expect(JSON.stringify(w.getSnapshot())).not.toContain(original.text);
  });
  it('restores an uncertain original operation after account return and reconciles it once without a new send',async()=>{
    const w=await ready();w.setHoldSend(true);await w.sendMessage('A pending original private operation.');const original=w.getSnapshot().messages.at(-1)!;
    await w.testControl.dispatch({type:'switch-principal',principalId:'maya'});expect(JSON.stringify(w.getSnapshot())).not.toContain(original.text);
    await w.testControl.dispatch({type:'switch-principal',principalId:'alex'});expect(w.getSnapshot().messages.find(m=>m.id===original.id)).toMatchObject({state:'send.uncertain',operationHandle:original.operationHandle});
    await w.reconcile(original.id);expect(w.getSnapshot().messages.find(m=>m.id===original.id)?.state).toBe('send.source-admitted');expect(w.mock.snapshot.sendAttempts).toBe(1);expect(requests(w,'operation.query')).toHaveLength(1);
  });
  it('keeps private rooms separate and preserves authorized draft/viewport when navigating Groups',async()=>{
    const w=await ready();w.setComposer('dm-maya','私人草稿\n第二行');w.rememberViewport('dm-maya',220,false);
    await w.organization.dispatch({type:'select-group',groupId:'weekend'});await w.selectConversation('weekend-saturday');
    expect(w.getSnapshot().organization?.currentGroupId).toBe('weekend');
    await w.organization.dispatch({type:'open-contact',contactId:'maya'});
    expect(w.getSnapshot().organization?.currentGroupId).toBeNull();expect(w.getSnapshot().selected).toBe('dm-maya');
    expect(w.getSnapshot().composers.find(c=>c.conversation==='dm-maya')?.text).toBe('私人草稿\n第二行');expect(w.getSnapshot().viewports).toContainEqual({conversation:'dm-maya',scrollTop:220,atBottom:false});
  });
  it('changes only authorized local conversation preferences without a new protocol method',async()=>{
    const w=await ready();const before=w.client.snapshot.nextRequestId;
    for(const preference of ['pinned','archived','muted'] as const)await w.organization.dispatch({type:'conversation-preference',conversationId:'dm-maya',preference,value:true});
    expect(w.getSnapshot().conversations.find(c=>c.id==='dm-maya')).toMatchObject({pinned:true,archived:true,muted:true});expect(w.client.snapshot.nextRequestId).toBe(before);
    await expect(w.organization.dispatch({type:'conversation-preference',conversationId:'harbor-board',preference:'pinned',value:true})).rejects.toThrow(/not authorized/);
  });
});

describe('authority retirement, disclosure and original operation invariants',()=>{
  it('binds semi-public consent to each actual Channel and current account/device',async()=>{
    const w=await ready();await w.selectConversation('harbor-introductions');await expect(w.sendMessage('blocked')).rejects.toThrow(/Consent/);
    await w.owner.dispatch({type:'consent-request',channel:'harbor-introductions'});await w.owner.dispatch({type:'consent-confirm'});
    expect(w.owner.getSnapshot().consent.disclosure).toMatchObject({accountId:'alex',deviceId:'demo-win',roomId:'harbor-introductions',authority:'synthetic-unverified'});
    await w.sendMessage('Hello, I’m bringing the tea.');await w.selectConversation('harbor-workshop');await expect(w.sendMessage('Different Channel')).rejects.toThrow(/Consent/);
    await w.testControl.dispatch({type:'switch-principal',principalId:'maya'});await w.selectConversation('harbor-introductions');await expect(w.sendMessage('Old account ACK')).rejects.toThrow(/Consent/);
    await w.owner.dispatch({type:'consent-request',channel:'harbor-introductions'});expect(w.owner.getSnapshot().consent.disclosure).toMatchObject({accountId:'maya',deviceId:'demo-maya'});
    await expect(w.owner.dispatch({type:'consent-request',channel:'not-authorized'})).rejects.toThrow(/not authorized/);
  });
  it('removes revoked content, member metadata, selection, drafts, composers, traces and Core access atomically',async()=>{
    const w=await ready();await w.selectConversation('harbor-studio');w.setComposer('harbor-studio','Revoked private draft');await w.saveDraft('Revoked saved draft');w.rememberViewport('harbor-studio',400,false);
    const handle=w.getSnapshot().conversations.find(c=>c.id==='harbor-studio')!.handle;const oldGeneration=w.getSnapshot().generation;
    await w.testControl.dispatch({type:'revoke-channel',channelId:'harbor-studio'});const s=w.getSnapshot();
    expect(s.generation).toBeGreaterThan(oldGeneration);expect(s.selected).toBe('');expect(s.organization?.currentGroupId).toBe('harbor');
    for(const secret of ['harbor-studio','summer-exhibition','Revoked private draft','Revoked saved draft',handle])expect(JSON.stringify(s)).not.toContain(secret);
    expect(s.composers).toEqual([]);expect(s.viewports).toEqual([]);expect(w.mock.listDrafts()).toEqual([]);
    await expect(w.client.request('draft.save',{conversation_handle:handle,draft_handle:null,expected_revision:null,text:'Old scope'})).rejects.toMatchObject({code:'V24_ADMISSION_BINDING'});
  });
  it('fences a held draft acknowledgement after Channel revocation without sending or leaking late trace data',async()=>{
    const w=await ready();await w.selectConversation('harbor-lounge');w.mock.setFaults({holdResponses:true});
    const saving=w.saveDraft('Held text from revoked Channel');const caught=expect(saving).rejects.toThrow(/BINDING|retired|stale/);
    await Promise.resolve();await w.testControl.dispatch({type:'revoke-channel',channelId:'harbor-lounge'});w.mock.flushHeld();await caught;
    expect(w.getSnapshot().drafts).toEqual([]);expect(JSON.stringify(w.getSnapshot())).not.toContain('Held text from revoked Channel');expect(requests(w,'message.send')).toHaveLength(0);
  });
  it('fences a held send result and does not replay or re-encrypt the original operation after revocation',async()=>{
    const w=await ready();await w.selectConversation('harbor-lounge');
    w.client.subscribeMonitor(event=>{if(event.frame.type==='request'&&event.frame.method==='message.send')w.mock.setFaults({holdResponses:true});});
    const sending=w.sendMessage('Original revoked operation');const caught=expect(sending).rejects.toThrow(/BINDING|retired|stale/);
    await vi.waitFor(()=>expect(w.mock.snapshot.sendAttempts).toBe(1));await w.testControl.dispatch({type:'revoke-channel',channelId:'harbor-lounge'});w.mock.flushHeld();await caught;
    expect(w.mock.snapshot.sendAttempts).toBe(1);expect(w.getSnapshot().lastOperation).toBeNull();expect(JSON.stringify(w.getSnapshot())).not.toContain('Original revoked operation');
  });
  it('keeps an unrelated Channel functional after a revocation and keeps frozen methods unchanged',async()=>{
    const w=await ready();await w.testControl.dispatch({type:'revoke-channel',channelId:'harbor-lounge'});await w.selectConversation('weekend-saturday');await w.sendMessage('Meet at the park entrance?');
    expect(w.getSnapshot().messages.at(-1)).toMatchObject({conversation:'weekend-saturday',state:'send.source-admitted'});expect(METHODS).toHaveLength(16);
    for(const trace of w.getSnapshot().traces){const value=trace.value as {type?:string;method?:string}|null;if(value?.type==='request')expect(METHODS).toContain(value.method);}
  });
  it('redacts the organization, principal and selected context during lock and restores only authorized facts',async()=>{
    const w=await ready();await w.owner.dispatch({type:'session-lock'});expect(w.getSnapshot().organization).toBeUndefined();expect(w.getSnapshot().selected).toBe('');
    expect(JSON.stringify(w.getSnapshot())).not.toContain('Harbor Collective');await w.owner.dispatch({type:'session-unlock'});expect(w.getSnapshot().organization?.groups).toHaveLength(4);
  });
  it('rejects cross-conversation quote fabrication while preserving the original readonly authorized message',async()=>{
    const w=await ready();const original=w.getSnapshot().messages.find(m=>m.conversation==='dm-maya')!;
    await w.selectConversation('harbor-lounge');w.setComposer('harbor-lounge','Quote here',{id:original.id,author:original.author,text:original.text});expect(w.getSnapshot().composers).toEqual([]);
    await expect(w.sendMessage('Quote here',{id:original.id,author:original.author,text:original.text})).rejects.toThrow(/Reply context/);expect(requests(w,'message.send')).toHaveLength(0);
  });
});

const origin='http://127.0.0.1:47831';
describe('isolated application service and external Site controls',()=>{
  it('strictly separates closed organization intentions from test controls and new wire methods',()=>{
    expect(parseOrganization({type:'select-group',groupId:'harbor'})).toEqual({type:'select-group',groupId:'harbor'});
    for(const action of [{type:'switch-principal',principalId:'maya'},{type:'select-group',groupId:'harbor',inheritPermissions:true},{type:'channel.grant',all:true}])expect(()=>parseOrganization(action)).toThrow();
    expect(()=>parseOrganizationControl({type:'switch-principal',principalId:'production'})).toThrow();
  });
  it('executes community selection/send through actual HTTP business paths and retains independent session isolation',async()=>{
    const app=new TestApplicationServer({version:'test',commit:'test-only',buildId:'organization-test',os:'node'});
    const call=(path:string,method='GET',body?:unknown,token?:string)=>app.fetch(new Request(origin+path,{method,headers:{...(body?{'Content-Type':'application/json'}:{}),...(token?{Authorization:`Bearer ${token}`}:{})},...(body?{body:JSON.stringify(body)}:{})}));
    try{
      const create=await call('/v1/sessions','POST',{profile:'synthetic',fixture:'community',testControls:true});expect(create.status).toBe(201);const a=await create.json();const path=`/v1/sessions/${a.sessionId}`;
      expect(a.snapshot.organization.groups).toHaveLength(4);expect(a.controlToken).not.toBe(a.sessionToken);
      expect((await call(path+'/controls','POST',{type:'switch-principal',principalId:'sam'},a.sessionToken)).status).toBe(401);
      expect((await call(path+'/intents','POST',{type:'organization',action:{type:'select-group',groupId:'harbor'}},a.sessionToken)).status).toBe(200);
      expect((await call(path+'/intents','POST',{type:'select-conversation',id:'harbor-lounge'},a.sessionToken)).status).toBe(200);
      const sent=await call(path+'/intents','POST',{type:'send-message',text:'Actual community service operation'},a.sessionToken);expect(sent.status).toBe(200);expect((await sent.json()).snapshot.messages.at(-1).state).toBe('send.source-admitted');
      const switched=await call(path+'/controls','POST',{type:'switch-principal',principalId:'sam'},a.controlToken);expect(switched.status).toBe(200);const fresh=await switched.json();expect(fresh.snapshot.organization.principal.accountId).toBe('sam');const shared=fresh.snapshot.messages.find((m:{text:string})=>m.text==='Actual community service operation');expect(shared).toMatchObject({author:'Alex Lin',own:false});expect(shared).not.toHaveProperty('operationHandle');
      const other=await (await call('/v1/sessions','POST',{profile:'synthetic',fixture:'community'})).json();expect(other.controlToken).toBeUndefined();expect(other.snapshot.organization.principal.accountId).toBe('alex');expect(JSON.stringify(other.snapshot)).not.toContain('Actual community service operation');
      expect((await call(path+'/controls','POST',{type:'switch-principal',principalId:'alex'},other.sessionToken)).status).toBe(401);
    }finally{app.dispose();}
  });
  it('rejects an old account request body after a concurrent external authority change even without optional headers',async()=>{
    const app=new TestApplicationServer({version:'test',commit:'test-only',buildId:'organization-body-fence',os:'node'});
    const call=(path:string,method='GET',body?:unknown,token?:string)=>app.fetch(new Request(origin+path,{method,headers:{...(body?{'Content-Type':'application/json'}:{}),...(token?{Authorization:`Bearer ${token}`}:{})},...(body?{body:JSON.stringify(body)}:{})}));
    try{
      const a=await (await call('/v1/sessions','POST',{profile:'synthetic',fixture:'community',testControls:true})).json();const path=`/v1/sessions/${a.sessionId}`;
      let controller!:ReadableStreamDefaultController<Uint8Array>;
      const body=new ReadableStream<Uint8Array>({start(c){controller=c;}});
      const pending=app.fetch(new Request(origin+path+'/intents',{method:'POST',headers:{Authorization:`Bearer ${a.sessionToken}`,'Content-Type':'application/json'},body,duplex:'half'} as RequestInit));
      expect((await call(path+'/controls','POST',{type:'switch-principal',principalId:'sam'},a.controlToken)).status).toBe(200);
      controller.enqueue(new TextEncoder().encode(JSON.stringify({type:'send-message',text:'An old account must not send this as Sam.'})));controller.close();
      const rejected=await pending;expect(rejected.status).toBe(409);expect((await rejected.json()).error.code).toBe('TEST_CONTEXT_RETIRED');
      const state=await (await call(path,'GET',undefined,a.sessionToken)).json();expect(state.snapshot.organization.principal.accountId).toBe('sam');expect(JSON.stringify(state.snapshot)).not.toContain('An old account must not send this as Sam.');
    }finally{app.dispose();}
  });
  it('runs the same remote ProductServices and keeps its control object outside the product port',async()=>{
    const app=new TestApplicationServer({version:'test',commit:'test-only',buildId:'organization-remote-test',os:'node'});vi.stubGlobal('fetch',(url:string,init?:RequestInit)=>app.fetch(new Request(new URL(url,origin),init)));
    const controlled=await RemoteTestApplication.connectControlled();try{
      expect(controlled.services).not.toHaveProperty('testControl');expect(controlled.services.getSnapshot().organization?.principal.accountId).toBe('alex');
      await controlled.services.organization.dispatch({type:'select-group',groupId:'weekend'});expect(controlled.services.getSnapshot().selected).toBe('');
      await controlled.services.selectConversation('weekend-saturday');controlled.services.setComposer('weekend-saturday','Remote composer');
      await controlled.testControl.dispatch({type:'switch-principal',principalId:'sam'});expect(controlled.services.getSnapshot().organization?.principal.accountId).toBe('sam');expect(JSON.stringify(controlled.services.getSnapshot())).not.toContain('Remote composer');
    }finally{controlled.services.dispose();app.dispose();}
  });
});
