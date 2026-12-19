import {createElement,createRef} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {afterEach,describe,expect,it} from 'vitest';
import {createWorkbench} from '../adapters/testing/workbench';
import {createCommunityFixture} from '../test-environment/fixtures/community';
import {continuesMessage,messageDay,dateLabel} from '../products/web/src/features/chat/timeline';
import {Modal} from '../products/web/src/ui/primitives';
import {RiskDisclosure,SEMIPUBLIC_DISCLOSURE} from '../products/web/src/features/flows/FlowPanel';
import {OrganizationEditor,uncertainManagementResult} from '../products/web/src/features/navigation/OrganizationEditor';
import {GroupSidebar} from '../products/web/src/features/navigation/OrganizationNavigation';
import type {MessageProjection} from '../shared/core-ports/workbench-port';
const active:ReturnType<typeof createWorkbench>[]=[];
async function ready(){const w=createWorkbench({fixture:'community'});active.push(w);w.mock.setFaults({delayMs:0});await w.initialize();return w;}
afterEach(()=>{for(const w of active.splice(0))w.dispose();});
const message=(overrides:Partial<MessageProjection>={}):MessageProjection=>({id:'a',conversation:'c',author:'Maya',initials:'MC',text:'Hello',time:'12:00',own:false,sentAt:Date.UTC(2026,11,12,12),...overrides});
const noop=()=>{};
describe('2.2 product behavior and authority preservation',()=>{
 it('retains the original management continuation on transport loss, never manufactures a failed mutation',()=>{
  expect(uncertainManagementResult(new Error('Reply lost'),'review-immutable')).toEqual({status:'uncertain',operationHandle:'review-immutable',reason:'Reply lost'});
  expect(uncertainManagementResult('offline','operation-original')).toMatchObject({status:'uncertain',operationHandle:'operation-original'});
  expect(()=>uncertainManagementResult(new Error('offline'),'')).toThrow(/original/);
 });
 it('shows both complete co-normative risk copies before consent, with language semantics',()=>{
  for(const locale of ['en','zh-Hant'] as const){const html=renderToStaticMarkup(createElement(RiskDisclosure,{locale}));expect(html).toContain(SEMIPUBLIC_DISCLOSURE.en);expect(html).toContain(SEMIPUBLIC_DISCLOSURE['zh-Hant']);expect(html).toContain('lang="en"');expect(html).toContain('lang="zh-Hant"');}
 });
 it('groups only same-author nearby messages, without guessing missing time or crossing day/account/conversation boundaries',()=>{
  const a=message();expect(continuesMessage(a,message({sentAt:a.sentAt!+120000}))).toBe(true);
  for(const b of [message({sentAt:undefined}),message({sentAt:a.sentAt!-1}),message({sentAt:a.sentAt!+300001}),message({author:'Alex'}),message({conversation:'other'}),message({own:true})])expect(continuesMessage(a,b)).toBe(false);
  expect(continuesMessage(message({sentAt:Date.UTC(2026,11,12,23,59)}),message({sentAt:Date.UTC(2026,11,13)}),'UTC')).toBe(false);
  expect(messageDay(message({sentAt:undefined}))).toBeNull();expect(dateLabel(message({sentAt:undefined}),'en')).toBe('Conversation history');
 });
 it('opens the initially shown private room through Owner selection and does not fabricate message delivery states',async()=>{
  const w=await ready(),s=w.getSnapshot();expect(s.conversations.find(c=>c.id===s.selected)?.unread).toBe(0);
  expect(s.messages.every(m=>m.state===undefined)).toBe(true);
  expect(s.messages.every(m=>Number.isFinite(m.sentAt))).toBe(true);
  const fixture=createCommunityFixture();for(const m of s.messages){expect(m.sentAt).toBe(fixture.messages.find(x=>x.id===m.id)?.at);}
 });
 it('has varied ordinary latest previews while retaining rich dated history',async()=>{
  const s=(await ready()).getSnapshot();expect(s.messages.length).toBeGreaterThan(500);
  const previews=s.conversations.filter(c=>c.kind==='sovereign').map(c=>c.preview);expect(new Set(previews).size).toBe(previews.length);
  expect(new Set(s.messages.filter(m=>m.conversation==='harbor-studio').map(m=>messageDay(m,'UTC'))).size).toBe(2);
 });
 it('references one independent Channel in two Spaces with one history and one authority',async()=>{
  const w=await ready();const original=w.getSnapshot().messages.filter(m=>m.conversation==='harbor-studio').map(m=>m.id);
  for(const spaceId of ['harbor-projects','harbor-operations']){
   await w.organization.dispatch({type:'select-space',groupId:'harbor',spaceId});await w.selectConversation('harbor-studio');
   expect(w.getSnapshot().organization?.currentSpaceId).toBe(spaceId);
   expect(w.getSnapshot().messages.filter(m=>m.conversation==='harbor-studio').map(m=>m.id)).toEqual(original);
   expect(w.getSnapshot().organization?.channels.filter(c=>c.id==='harbor-studio')).toHaveLength(1);
  }
 });
 it('removes undiscoverable and revoked Channel references from every disclosed Space',async()=>{
  const w=await ready();expect(JSON.stringify(w.getSnapshot().organization?.spaces)).not.toContain('harbor-board');
  await w.testControl.dispatch({type:'revoke-channel',channelId:'harbor-studio'});
  expect(JSON.stringify(w.getSnapshot())).not.toContain('harbor-studio');
  await expect(w.selectConversation('harbor-studio')).rejects.toThrow(/not authorized/);
 });
 it('renders duplicate authorized references without leaking a hidden reference',async()=>{
  const w=await ready();await w.organization.dispatch({type:'select-group',groupId:'harbor'});
  const s=w.getSnapshot();const html=renderToStaticMarkup(createElement(GroupSidebar,{organization:s.organization!,snapshot:s,locale:'en',search:'',onSearch:noop,onOverview:noop,onChannel:noop,onSpace:noop,searchRef:createRef<HTMLInputElement>(),onIdentity:noop}));
  expect(html.match(/aria-label="summer-exhibition,/g)).toHaveLength(2);expect(html).not.toContain('PRIVATE-BOARD');
 });
 it('rejects device operations outside the disclosed account instead of reporting a successful no-op',async()=>{
  const w=await ready(),before=w.owner.getSnapshot().devices;
  for(const type of ['device-revoke','device-wipe'] as const)await expect(w.owner.dispatch({type,id:'not-a-disclosed-device'})).rejects.toThrow(/Device is not disclosed/);
  expect(w.owner.getSnapshot().devices).toEqual(before);
 });
 it('keeps the required bilingual test identity within a modal, including contextual drawers',()=>{
  const html=renderToStaticMarkup(createElement(Modal,{title:'Details',onClose:noop,variant:'drawer',children:createElement('p',null,'Current scope')}));
  expect(html).toContain('僅供演示／測試 · TEST ONLY');expect(html).toContain('Synthetic data');expect(html).toContain('aria-modal="true"');expect(html).toContain('drawer-backdrop');
 });
 it('provides a real management form without treating Group administrator status as Channel authority',async()=>{
  const w=await ready(),s=w.getSnapshot(),o=s.organization!;
  const group=o.groups.find(g=>g.id==='harbor')!,channel=o.channels.find(c=>c.id==='harbor-announcements')!;
  const render=(resource:typeof group|typeof channel)=>renderToStaticMarkup(createElement(OrganizationEditor,{resource,organization:o,locale:'en',fence:w.owner.getSnapshot().fence}));
  expect(render(group)).toContain('Invite an account');expect(render(group)).toContain('Space layout');
  expect(render(channel)).toContain('<fieldset disabled=""');expect(render(channel)).toContain('Your current scoped permissions do not permit this operation.');expect(render(channel)).not.toContain('PRIVATE-BOARD');
 });
});
