import {afterEach,describe,expect,it,vi} from 'vitest';
import {TestApplicationServer} from '../demo-runtime/server/application';
import {RemoteTestApplication} from '../adapters/testing/remote-application';

const origin='http://127.0.0.1:47831';
const identity={version:'2.0.0',buildId:'race-test',commit:'test-only',os:'unit/node'};
let app=new TestApplicationServer(identity);
afterEach(()=>{app.dispose();vi.useRealTimers();vi.unstubAllGlobals();app=new TestApplicationServer(identity);});
const call=(path:string,method='GET',body?:unknown,headers:Record<string,string>={})=>app.fetch(new Request(origin+path,{method,headers:{...(body!==undefined?{'Content-Type':'application/json'}:{}),...headers},...(body!==undefined?{body:JSON.stringify(body)}:{})}));
async function session(){const r=await call('/v1/sessions','POST',{profile:'synthetic'});const value=await r.json();return {data:value,path:`/v1/sessions/${value.sessionId}`,auth:{Authorization:`Bearer ${value.sessionToken}`}};}
function pendingBody(){let controller!:ReadableStreamDefaultController<Uint8Array>;return {body:new ReadableStream<Uint8Array>({start(c){controller=c;}}),finish(value:unknown){controller.enqueue(new TextEncoder().encode(JSON.stringify(value)));controller.close();}};}

describe('Asynchronous TEST service authority and conversation fences',()=>{
 it('reserves the intent slot before reading a delayed request body',async()=>{
  const s=await session(),body=pendingBody();
  const waiting=app.fetch(new Request(origin+s.path+'/intents',{method:'POST',headers:{...s.auth,'Content-Type':'application/json'},body:body.body,duplex:'half'} as RequestInit));
  const concurrent=await call(s.path+'/intents','POST',{type:'clear-notice'},s.auth);
  body.finish({type:'clear-notice'});const first=await waiting;
  expect(first.status).toBe(200);expect(concurrent.status).toBe(409);
  expect((await concurrent.json()).error.code).toBe('TEST_BUSY');
 });
 it('does not project a retired session after its delayed intent body arrives',async()=>{
  const s=await session(),body=pendingBody();
  const waiting=app.fetch(new Request(origin+s.path+'/intents',{method:'POST',headers:{...s.auth,'Content-Type':'application/json'},body:body.body,duplex:'half'} as RequestInit));
  expect((await call(s.path,'DELETE',undefined,s.auth)).status).toBe(204);
  body.finish({type:'compose',conversation:'sovereign',text:'Retired private text'});
  const late=await waiting;expect(late.status).toBe(401);expect((await late.json()).error.code).toBe('TEST_SESSION');
 });
 it('releases the admission slot after malformed input and rejects mismatched server projection preconditions',async()=>{
  const s=await session();
  expect((await call(s.path+'/intents','POST',{type:'unknown'},s.auth)).status).toBe(400);
  expect((await call(s.path+'/intents','POST',{type:'select-conversation',id:'encrypted'},s.auth)).status).toBe(200);
  const headers={...s.auth,'X-EpoCanvas-Test-Generation':String(s.data.snapshot.generation),'X-EpoCanvas-Test-Conversation':'sovereign'};
  const stale=await call(s.path+'/intents','POST',{type:'send-message',text:'Original recipient only'},headers);
  expect(stale.status).toBe(409);expect((await stale.json()).error.code).toBe('TEST_CONTEXT_RETIRED');
  const snapshot=await (await call(s.path,'GET',undefined,s.auth)).json();
  expect(snapshot.snapshot.messages.some((m:{text:string})=>m.text==='Original recipient only')).toBe(false);
  expect((await call(s.path+'/intents','POST',{type:'clear-notice'},{...s.auth,'X-EpoCanvas-Test-Generation':'NaN'})).status).toBe(400);
  expect((await call(s.path+'/intents','POST',{type:'clear-notice'},s.auth)).status).toBe(200);
 });
 it('rejects a queued send captured before a conversation switch, never sending it to the new conversation',async()=>{
  vi.stubGlobal('fetch',(url:string,init?:RequestInit)=>app.fetch(new Request(new URL(url,origin),init)));
  const port=await RemoteTestApplication.connect();try{
   port.setComposer('sovereign','Private message for Maya');
   const switching=port.selectConversation('encrypted');
   const sending=port.sendMessage('Private message for Maya');
   const result=await Promise.allSettled([switching,sending]);
   expect(result[0].status).toBe('fulfilled');expect(result[1].status).toBe('rejected');
   expect(port.getSnapshot().messages.some(m=>m.text==='Private message for Maya')).toBe(false);
  }finally{port.dispose();}
 });
 it('rejects queued draft work from a retired disclosure generation and does not resurrect it after unlock',async()=>{
  vi.stubGlobal('fetch',(url:string,init?:RequestInit)=>app.fetch(new Request(new URL(url,origin),init)));
  const port=await RemoteTestApplication.connect();try{
   port.setComposer('sovereign','Old generation text');
   const locking=port.owner.dispatch({type:'session-lock'});
   const saving=port.saveDraft('Old generation text');
   const result=await Promise.allSettled([locking,saving]);
   expect(result[0].status).toBe('fulfilled');expect(result[1].status).toBe('rejected');
   await port.owner.dispatch({type:'session-unlock'});
   expect(port.getSnapshot().drafts.some(d=>d.text==='Old generation text')).toBe(false);
   expect(port.getSnapshot().composers.some(d=>d.text==='Old generation text')).toBe(false);
  }finally{port.dispose();}
 });
 it('preserves local history position across service snapshots but retires it on lock',async()=>{
  vi.stubGlobal('fetch',(url:string,init?:RequestInit)=>app.fetch(new Request(new URL(url,origin),init)));
  const port=await RemoteTestApplication.connect();try{
   port.rememberViewport('sovereign',124,false,port.getSnapshot().generation);
   await port.owner.dispatch({type:'backup-verify'});
   expect(port.getSnapshot().viewports).toContainEqual({conversation:'sovereign',scrollTop:124,atBottom:false});
   await port.owner.dispatch({type:'session-lock'});expect(port.getSnapshot().viewports).toEqual([]);
   await port.owner.dispatch({type:'session-unlock'});expect(port.getSnapshot().viewports).toEqual([]);
  }finally{port.dispose();}
 });
 it('does not restore an unacknowledged semi-public local composer over an Owner projection',async()=>{
  vi.stubGlobal('fetch',(url:string,init?:RequestInit)=>app.fetch(new Request(new URL(url,origin),init)));
  const port=await RemoteTestApplication.connect();try{
   await port.selectConversation('public');port.setComposer('public','Cannot compose yet');expect(port.getSnapshot().composers).toEqual([]);
   await port.owner.dispatch({type:'consent-request',channel:'public'});await port.owner.dispatch({type:'consent-confirm'});
   port.setComposer('public','Consent-bound local text');expect(port.getSnapshot().composers.at(-1)?.text).toBe('Consent-bound local text');
   await port.owner.dispatch({type:'consent-leave'});expect(port.getSnapshot().composers).toEqual([]);
  }finally{port.dispose();}
 });
 it('wipes cached disclosure and refuses replay after the service retires its token',async()=>{
  let failRead=false,intents=0;
  vi.stubGlobal('fetch',(url:string,init?:RequestInit)=>{
   if(url.endsWith('/intents'))intents++;
   if(failRead&&(!init?.method||init.method==='GET'))return Promise.resolve(new Response(JSON.stringify({error:{code:'TEST_SESSION',message:'Expired'}}),{status:401,headers:{'Content-Type':'application/json'}}));
   return app.fetch(new Request(new URL(url,origin),init));
  });
  const port=await RemoteTestApplication.connect();try{
   await port.saveDraft('Cached disclosure must disappear');
   expect(port.getSnapshot().drafts).not.toHaveLength(0);
   failRead=true;await vi.waitFor(()=>expect(port.getSnapshot()).toMatchObject({connection:'error',messages:[],drafts:[],composers:[]}),{timeout:1500});
   expect(port.getSnapshot().traces.every(t=>JSON.stringify(t.value).includes('redacted'))).toBe(true);
   const before=intents;await expect(port.sendMessage('No replay')).rejects.toThrow('Test session closed');expect(intents).toBe(before);
  }finally{port.dispose();}
 });
 it('does not publish an in-flight poll after disposal, even if the fetch implementation returns it late',async()=>{
  let holdRead=false,release!:(response:Response)=>void,pending:Response|undefined;
  vi.stubGlobal('fetch',async(url:string,init?:RequestInit)=>{
   const response=await app.fetch(new Request(new URL(url,origin),init));
   if(holdRead&&(!init?.method||init.method==='GET')){pending=response;return await new Promise<Response>(resolve=>{release=resolve;});}
   return response;
  });
  const port=await RemoteTestApplication.connect();holdRead=true;await vi.waitFor(()=>expect(pending).toBeDefined(),{timeout:1500});
  port.dispose();release(pending!);await new Promise(resolve=>setTimeout(resolve,0));
  expect(port.getSnapshot()).toMatchObject({connection:'error',conversations:[],messages:[],composers:[],drafts:[]});
 });
});
