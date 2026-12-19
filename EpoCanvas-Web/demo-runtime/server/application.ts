import { createWorkbench } from '../../adapters/testing/workbench';
import { EcipcError } from '../../shared/ecipc-client/codec';
import { parseIntent, parseOrganizationControl } from './intent';

export interface BuildIdentity {version:string;buildId:string;commit:string;os:string;sourceDirty?:boolean;sourceFingerprint?:string}
const qualification='SYNTHETIC-BACKEND-ONLY' as const;
const TTL=15*60_000, BODY_LIMIT=65_536;
type Services=ReturnType<typeof createWorkbench>;
interface Session {id:string;token:string;controlToken:string|null;services:Services;revision:number;expiresAt:number;listeners:Set<()=>void>;unsub:()=>void;busy:boolean;controlBusy:boolean;requests:number;windowStart:number}
function opaque(){return Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,'0')).join('');}
function equal(a:string,b:string){if(a.length!==b.length)return false;let difference=0;for(let i=0;i<a.length;i++)difference|=a.charCodeAt(i)^b.charCodeAt(i);return difference===0;}
const json=(value:unknown,status=200)=>new Response(JSON.stringify(value),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'}});
const error=(status:number,code:string,message:string)=>json({error:{code,message},qualification},status);

/** Isolated application-service process. Its HTTP protocol is never ECIPC/1. */
export class TestApplicationServer {
  private sessions=new Map<string,Session>();
  constructor(readonly build:BuildIdentity,private now:()=>number=Date.now){}
  private envelope(s:Session){return {snapshot:s.services.getSnapshot(),owner:s.services.owner.getSnapshot(),revision:s.revision,build:this.build,qualification};}
  private active(s:Session){return this.sessions.get(s.id)===s&&s.expiresAt>this.now();}
  private close(s:Session){if(this.sessions.get(s.id)!==s)return;s.unsub();s.services.dispose();this.sessions.delete(s.id);for(const fn of s.listeners)fn();s.listeners.clear();s.token='';s.controlToken=null;}
  tick(){for(const s of this.sessions.values()){if(s.expiresAt<=this.now())this.close(s);else {s.services.owner.tick();s.services.advance();}}}
  dispose(){for(const s of this.sessions.values())this.close(s);}
  get sessionCount(){return this.sessions.size;}
  private async body(req:Request){
    if(!req.headers.get('content-type')?.startsWith('application/json'))throw Error('JSON content type required.');
    if(Number(req.headers.get('content-length')??0)>BODY_LIMIT)throw Error('Request exceeds bounded test API limit.');
    if(!req.body)throw Error('JSON body required.');
    const reader=req.body.getReader();let count=0;const chunks:Uint8Array[]=[];
    try {for(;;){const {done,value}=await reader.read();if(done)break;count+=value.length;if(count>BODY_LIMIT){await reader.cancel();throw Error('Request exceeds bounded test API limit.');}chunks.push(value);}}
    finally {reader.releaseLock();}
    const bytes=new Uint8Array(count);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length;}
    return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)) as unknown;
  }
  async fetch(req:Request):Promise<Response>{
    const url=new URL(req.url);const origin=req.headers.get('origin');
    if(origin&&origin!==url.origin)return error(403,'TEST_ORIGIN_REFUSED','Cross-origin test service access is disabled.');
    if(req.headers.get('sec-fetch-site')==='cross-site')return error(403,'TEST_ORIGIN_REFUSED','Cross-site access is disabled.');
    this.tick();
    if(url.pathname==='/v1/health'&&req.method==='GET')return json({...this.build,profile:'synthetic',qualification});
    if(url.pathname==='/v1/sessions'&&req.method==='POST'){
      let body:unknown;try{body=await this.body(req);}catch(e){return error(400,'TEST_SCHEMA',String(e));}
      if(!body||typeof body!=='object'||Array.isArray(body))return error(400,'TEST_SCHEMA','Expected session configuration.');
      const config=body as Record<string,unknown>;
      if(Object.keys(config).some(k=>!['profile','fixture','testControls'].includes(k))||config.profile!=='synthetic'||!['standard','empty','community'].includes(String(config.fixture??'standard'))||(config.testControls!==undefined&&typeof config.testControls!=='boolean'))return error(403,'TEST_PROFILE_ONLY','Only explicitly synthetic test sessions are available. Production is not a test profile.');
      if(this.sessions.size>=32)return error(429,'TEST_CAPACITY','Test session capacity reached; wait for an idle session to expire.');
      const services=createWorkbench({fixture:config.fixture==='community'?'community':config.fixture==='empty'?'empty':'standard'});
      const s:Session={id:opaque(),token:opaque(),controlToken:config.testControls===true?opaque():null,services,revision:1,expiresAt:this.now()+TTL,listeners:new Set(),unsub:()=>{},busy:false,controlBusy:false,requests:0,windowStart:this.now()};
      const notify=()=>{s.revision++;for(const fn of s.listeners)fn();};
      const off1=services.subscribe(notify),off2=services.owner.subscribe(notify);s.unsub=()=>{off1();off2();};
      this.sessions.set(s.id,s);await services.initialize();
      if(!services.getSnapshot().ready){this.close(s);return error(503,'TEST_START_FAILED','The actual test application did not initialize.');}
      return json({...this.envelope(s),sessionId:s.id,sessionToken:s.token,...(s.controlToken?{controlToken:s.controlToken}:{}),expiresAt:s.expiresAt},201);
    }
    const match=url.pathname.match(/^\/v1\/sessions\/([a-f0-9]{64})(?:\/(intents|events|controls))?$/);
    if(!match)return error(404,'TEST_ROUTE','No such test endpoint.');
    const s=this.sessions.get(match[1]!);
    if(!s||(match[2]==='controls'&&!s.controlToken)||!equal(req.headers.get('authorization')??'',`Bearer ${match[2]==='controls'?s.controlToken:s.token}`))return error(401,'TEST_SESSION','Session missing, expired, or unauthorized. Reconnect explicitly; no automatic operation replay.');
    s.expiresAt=this.now()+TTL;
    if(this.now()-s.windowStart>=60_000){s.windowStart=this.now();s.requests=0;}
    if(++s.requests>600)return error(429,'TEST_RATE','Bounded test request rate exceeded.');
    if(req.method==='DELETE'&&!match[2]){this.close(s);return new Response(null,{status:204});}
    if(req.method==='GET'&&!match[2])return json(this.envelope(s));
    if(req.method==='GET'&&match[2]==='events'){
      if(s.listeners.size>=4)return error(429,'TEST_SUBSCRIBERS','At most four event subscribers per test session.');
      let off=()=>{};
      const stream=new ReadableStream<Uint8Array>({start:controller=>{
        const send=()=>{if(!this.sessions.has(s.id)){off();try{controller.close();}catch{}return;}if((controller.desiredSize??0)<=0){off();controller.error(Error('Slow event reader; fetch a current snapshot.'));return;}controller.enqueue(new TextEncoder().encode(`event: snapshot\ndata: ${JSON.stringify(this.envelope(s))}\n\n`));};
        off=()=>s.listeners.delete(send);s.listeners.add(send);req.signal.addEventListener('abort',()=>{off();try{controller.close();}catch{}},{once:true});send();
      },cancel:()=>off()});
      return new Response(stream,{headers:{'Content-Type':'text/event-stream','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
    }
    if(req.method==='POST'&&match[2]==='controls'){
      if(s.controlBusy)return error(409,'TEST_BUSY','Another isolated authority control is executing.');
      s.controlBusy=true;
      try{
        let action;try{action=parseOrganizationControl(await this.body(req));}catch(e){return error(400,'TEST_SCHEMA',e instanceof Error?e.message:String(e));}
        if(!this.active(s)||req.signal.aborted)return error(401,'TEST_SESSION','Control session retired.');
        await s.services.testControl.dispatch(action);
        if(!this.active(s)||req.signal.aborted)return error(401,'TEST_SESSION','Control result retired.');
        return json(this.envelope(s));
      }catch{return error(409,'TEST_CONTROL_REJECTED','The isolated authority rejected this control.');}
      finally{s.controlBusy=false;}
    }
    if(req.method==='POST'&&match[2]==='intents'){
      if(s.busy)return error(409,'TEST_BUSY','Another intent is executing. Do not replay a send automatically.');
      // Reserve before the first await, including slow/malformed bodies. A second
      // request must never pass admission while the first is still being parsed.
      s.busy=true;
      const admittedGeneration=s.services.getSnapshot().generation;
      try {
        let intent;try{intent=parseIntent(await this.body(req));}catch(e){return error(400,'TEST_SCHEMA',e instanceof Error?e.message:String(e));}
        if(!this.active(s)||req.signal.aborted)return error(401,'TEST_SESSION','Test session retired while the intent was pending. Reconnect explicitly; no operation was replayed.');
        const p=s.services;
        if(p.getSnapshot().generation!==admittedGeneration)return error(409,'TEST_CONTEXT_RETIRED','Authority changed while the original intent body was pending. This operation was not executed.');
        // Optional TEST-service preconditions bind a remote UI intent to its
        // original projection. These are HTTP harness guards, never ECIPC fields.
        const expectedGeneration=req.headers.get('x-epocanvas-test-generation');
        const expectedConversation=req.headers.get('x-epocanvas-test-conversation');
        if(expectedGeneration!==null&&(!/^[1-9][0-9]*$/.test(expectedGeneration)||!Number.isSafeInteger(Number(expectedGeneration)))||expectedConversation!==null&&(expectedGeneration===null||expectedConversation.length>256))return error(400,'TEST_SCHEMA','Invalid test projection precondition.');
        const current=p.getSnapshot();
        if(expectedGeneration!==null&&Number(expectedGeneration)!==current.generation||expectedConversation!==null&&expectedConversation!==current.selected)return error(409,'TEST_CONTEXT_RETIRED','The original conversation or disclosure generation changed. Review the current context; this operation was not executed.');
        switch(intent.type){
          case 'select-conversation':if(!p.getSnapshot().conversations.some(c=>c.id===intent.id))return error(403,'TEST_CONTEXT','Conversation is unavailable in this disclosure generation.');await p.selectConversation(intent.id);break;
          case 'compose':p.setComposer(intent.conversation,intent.text,intent.quote);break;
          case 'save-draft':await p.saveDraft(intent.text);break;
          case 'send-message':if(p.getSnapshot().messages.filter(message=>message.operationId).length>=400)return error(429,'TEST_CAPACITY','Session message budget reached. Reset the isolated test session.');await p.sendMessage(intent.text,intent.quote);break;
          case 'reconcile':await p.reconcile(intent.id);break;
          case 'owner':await p.owner.dispatch(intent.action);break;
          case 'organization':await p.organization.dispatch(intent.action);break;
          case 'clear-notice':p.clearNotice();break;
          case 'hold-send':p.setHoldSend(intent.value);break;
          case 'advance-send-clock':p.fastForwardSend();break;
        }
        if(!this.active(s)||req.signal.aborted)return error(401,'TEST_SESSION','Test session retired before its result could be disclosed. Reconnect explicitly; do not replay an uncertain operation.');
        return json(this.envelope(s));
      }catch(e){return error(e instanceof EcipcError&&e.code==='V25_IPC_LIMIT'?413:409,e instanceof EcipcError?e.code:'TEST_INTENT_REJECTED',e instanceof Error?e.message:String(e));}
      finally{s.busy=false;}
    }
    return error(405,'TEST_METHOD','Method not accepted.');
  }
}
