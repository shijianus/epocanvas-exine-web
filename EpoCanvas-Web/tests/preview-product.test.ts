import {describe,it,expect} from 'vitest';
import {createWorkbench} from '../adapters/testing/workbench';
import {SyntheticOwnerAdapter} from '../adapters/testing/synthetic-owner';

describe('product preview receives actual framed bytes',()=>{
 it('projects the received text, not an example string, and clears it on close',async()=>{
  const app=createWorkbench();app.mock.setFaults({delayMs:0});await app.initialize();
  const text='實際傳輸內容 <script>inert</script>\nSecond line, not a UI fixture.';
  app.mock.setPreviewText(text);
  await app.owner.dispatch({type:'attachment-fetch'});
  app.owner.tick(Date.now()+7100);app.owner.tick(Date.now()+8500);
  await app.owner.dispatch({type:'attachment-preview'});
  expect(app.owner.getSnapshot().attachment.previewText).toBe(text);
  expect(app.owner.getSnapshot().attachment.readReceiptCount).toBe(0);
  expect(app.getSnapshot().traces.some(t=>t.source==='ECIPC/1'&&t.label==='attachment.open')).toBe(true);
  await app.owner.dispatch({type:'attachment-close-preview'});
  expect(app.owner.getSnapshot().attachment.previewText).toBeNull();app.dispose();
 });
 it('drops the bytes when the owner retires disclosure authority',async()=>{
  const app=createWorkbench();app.mock.setFaults({delayMs:0});await app.initialize();
  await app.owner.dispatch({type:'attachment-fetch'});app.owner.tick(Date.now()+7100);app.owner.tick(Date.now()+8500);
  await app.owner.dispatch({type:'attachment-preview'});
  expect(app.owner.getSnapshot().attachment.previewText?.length).toBeGreaterThan(0);
  await app.owner.dispatch({type:'session-lock'});
  expect(app.owner.getSnapshot().attachment.previewText).toBeNull();
  expect(app.owner.getSnapshot().attachment.previewOpen).toBe(false);app.dispose();
 });
 it('rejects a late preview publication from the old generation',async()=>{
  let now=1000;const owner=new SyntheticOwnerAdapter(()=>now);
  await owner.dispatch({type:'attachment-fetch'});now+=7100;owner.tick(now);now+=1400;owner.tick(now);
  await owner.dispatch({type:'attachment-preview'});
  const before=owner.getSnapshot();
  await owner.dispatch({type:'session-lock'});
  owner.publishPreviewText('late text',before.fence.disclosureGeneration,before.attachment.generation);
  expect(owner.getSnapshot().attachment.previewText).toBeNull();owner.dispose();
 });
});

describe('synthetic Owner consent disclosure and leave',()=>{
 it('publishes the current synthetic tuple from Owner and retires local test membership',async()=>{
  const app=createWorkbench();app.mock.setFaults({delayMs:0});await app.initialize();
  await app.selectConversation('public');await app.owner.dispatch({type:'consent-request',channel:'public'});
  expect(app.owner.getSnapshot().consent.disclosure).toMatchObject({roomId:'public',authority:'synthetic-unverified',revision:'group-semipublic-risk-v2',reason:'admin_policy'});
  await app.owner.dispatch({type:'consent-confirm'});await app.saveDraft('Local departing channel draft');
  await app.owner.dispatch({type:'consent-leave'});
  expect(app.getSnapshot().conversations.some(c=>c.id==='public')).toBe(false);
  expect(app.getSnapshot().messages.some(m=>m.conversation==='public')).toBe(false);
  expect(app.getSnapshot().drafts.some(d=>d.conversation==='public')).toBe(false);
  const list=await app.client.request('conversation.list',{cursor:null,limit:20});
  expect(list.items).toHaveLength(2);
  await app.selectConversation('public');expect(app.getSnapshot().selected).not.toBe('public');
  expect(app.mock.listDrafts()).toHaveLength(0);app.dispose();
 });
});
