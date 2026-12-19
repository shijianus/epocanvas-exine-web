import {afterEach,describe,expect,it,vi} from 'vitest';
import {TestApplicationServer} from '../demo-runtime/server/application';
import {RemoteTestApplication} from '../adapters/testing/remote-application';
import {parseIntent} from '../demo-runtime/server/intent';

const identity={version:'2.0.0',buildId:'test-source',commit:'test-only',os:'unit/node'};
const origin='http://127.0.0.1:47831';
let clock=1000;
let app=new TestApplicationServer(identity,()=>clock);
afterEach(()=>{app.dispose();vi.unstubAllGlobals();clock=1000;app=new TestApplicationServer(identity,()=>clock);});
const call=(path:string,method='GET',body?:unknown,headers:Record<string,string>={})=>app.fetch(new Request(origin+path,{method,headers:{...(body!==undefined?{'Content-Type':'application/json'}:{}),...headers},...(body!==undefined?{body:JSON.stringify(body)}:{})}));
async function session(fixture='standard'){
 const r=await call('/v1/sessions','POST',{profile:'synthetic',fixture});expect(r.status).toBe(201);const data=await r.json();return {data,path:`/v1/sessions/${data.sessionId}`,auth:{Authorization:`Bearer ${data.sessionToken}`}};
}
describe('Product application TEST service, not production ECIPC',()=>{
 it('reports explicit actual runtime identity and rejects a production profile',async()=>{
  expect(await (await call('/v1/health')).json()).toMatchObject({...identity,qualification:'SYNTHETIC-BACKEND-ONLY'});
  expect((await call('/v1/sessions','POST',{profile:'production'})).status).toBe(403);expect(app.sessionCount).toBe(0);
 });
 it('isolates sessions and rejects missing, mismatched and expired credentials',async()=>{
  const a=await session(),b=await session();
  expect((await call(a.path)).status).toBe(401);
  expect((await call(a.path,'GET',undefined,b.auth)).status).toBe(401);
  clock+=15*60_000+1;app.tick();expect(app.sessionCount).toBe(0);
  expect((await call(a.path,'GET',undefined,a.auth)).status).toBe(401);
 });
 it('refuses cross-origin, malformed and executable/free-form intent inputs',async()=>{
  expect((await call('/v1/sessions','POST',{profile:'synthetic'},{Origin:'https://attacker.invalid'})).status).toBe(403);
  const s=await session();
  for(const intent of [{type:'shell',command:'whoami'},{type:'owner',action:{type:'session-existing',password:'not-allowed'}},{type:'owner',action:{type:'fault',name:'release',value:'installation-verified'}},{type:'send-message',text:'x',new_ecipc_method:'foo'}])expect((await call(s.path+'/intents','POST',intent,s.auth)).status).toBe(400);
  expect(()=>parseIntent({type:'owner',action:{type:'fault',name:'__proto__',value:true}})).toThrow();
 });
 it('runs actual draft/send frames and shares resulting state with a second authorized view',async()=>{
  const a=await session(),other=await session();const text='實際跨視圖測試\nline two';
  const saved=await (await call(a.path+'/intents','POST',{type:'save-draft',text},a.auth)).json();
  expect(saved.snapshot.drafts[0].text).toBe(text);
  const sent=await (await call(a.path+'/intents','POST',{type:'send-message',text},a.auth)).json();
  expect(sent.snapshot.messages.at(-1)).toMatchObject({text,state:'send.source-admitted'});
  expect(sent.snapshot.traces.some((t:{value?:{method?:string}})=>t.value?.method==='message.send')).toBe(true);
  const view2=await (await call(a.path,'GET',undefined,a.auth)).json();expect(view2.snapshot.messages.at(-1).id).toBe(sent.snapshot.messages.at(-1).id);
  const isolated=await (await call(other.path,'GET',undefined,other.auth)).json();expect(isolated.snapshot.messages.some((m:{text:string})=>m.text===text)).toBe(false);
 });
 it('keeps8193-byte rejection nonterminal and does not replay an uncertain operation',async()=>{
  const s=await session();const invoke=(v:unknown)=>call(s.path+'/intents','POST',v,s.auth);
  expect((await invoke({type:'save-draft',text:'x'.repeat(8193)})).status).toBe(413);
  expect((await invoke({type:'save-draft',text:'channel remains live'})).status).toBe(200);
  await invoke({type:'hold-send',value:true});const sent=await (await invoke({type:'send-message',text:'original operation'})).json();const id=sent.snapshot.messages.at(-1).id;
  const advanced=await (await invoke({type:'advance-send-clock'})).json();expect(advanced.snapshot.messages.at(-1).state).toBe('send.uncertain');
  const reconciled=await (await invoke({type:'reconcile',id})).json();
  const sends=reconciled.snapshot.traces.filter((t:{direction:string;value?:{method?:string}})=>t.direction==='client→core'&&t.value?.method==='message.send');expect(sends).toHaveLength(1);
 });
 it('locks all disclosure projections and leaves public consent gated until ACK',async()=>{
  const s=await session();const invoke=(v:unknown)=>call(s.path+'/intents','POST',v,s.auth);
  await invoke({type:'select-conversation',id:'public'});
  expect((await invoke({type:'send-message',text:'blocked'})).status).toBe(409);
  await invoke({type:'owner',action:{type:'consent-request',channel:'public'}});const accepted=await (await invoke({type:'owner',action:{type:'consent-confirm'}})).json();expect(accepted.owner.consent.acknowledged).toBe(true);
  expect((await invoke({type:'send-message',text:'disclosed synthetic channel'})).status).toBe(200);
  const locked=await (await invoke({type:'owner',action:{type:'session-lock'}})).json();expect(locked.snapshot.messages).toEqual([]);expect(locked.snapshot.conversations).toEqual([]);expect(locked.snapshot.composers).toEqual([]);
 });
 it('provides an empty test fixture in both the projection and framed result',async()=>{
  const s=await session('empty');expect(s.data.snapshot.messages).toEqual([]);expect(s.data.snapshot.conversations).toEqual([]);
  expect(s.data.snapshot.traces.some((t:{value?:{result?:{items?:unknown[]}}})=>Array.isArray(t.value?.result?.items)&&t.value?.result?.items?.length===0)).toBe(true);
 });
 it('closes a session and rejects any later operation instead of recreating it',async()=>{
  const s=await session();expect((await call(s.path,'DELETE',undefined,s.auth)).status).toBe(204);expect(app.sessionCount).toBe(0);
  expect((await call(s.path+'/intents','POST',{type:'send-message',text:'never replay'},s.auth)).status).toBe(401);
 });
 it('serves actual bounded SSE snapshots and removes cancelled subscriptions',async()=>{
  const s=await session();const response=await call(s.path+'/events','GET',undefined,s.auth);expect(response.headers.get('content-type')).toBe('text/event-stream');
  const reader=response.body!.getReader();const first=await reader.read();expect(new TextDecoder().decode(first.value)).toContain('event: snapshot');await reader.cancel();
  expect((await call(s.path,'GET',undefined,s.auth)).status).toBe(200);
 });
});
describe('Same product Web UI remote service adapter',()=>{
 it('executes services and keeps local drafts fenced when authority is retired',async()=>{
  vi.stubGlobal('fetch',(url:string,init?:RequestInit)=>app.fetch(new Request(new URL(url,origin),init)));
  const port=await RemoteTestApplication.connect();try{
   port.setComposer('sovereign','unsubmitted local text');expect(port.getSnapshot().composers[0]?.text).toBe('unsubmitted local text');
   await port.saveDraft('unsubmitted local text');expect(port.getSnapshot().drafts[0]?.text).toBe('unsubmitted local text');
   await port.sendMessage('unsubmitted local text');expect(port.getSnapshot().messages.at(-1)?.state).toBe('send.source-admitted');expect(port.getSnapshot().composers.find(c=>c.conversation==='sovereign')?.text??'').toBe('');
   port.setComposer('sovereign','private transient');await port.owner.dispatch({type:'session-lock'});expect(port.getSnapshot().composers).toEqual([]);expect(port.getSnapshot().messages).toEqual([]);
  }finally{port.dispose();}
 });
});
