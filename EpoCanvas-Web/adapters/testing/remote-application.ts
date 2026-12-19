import type { OrganizationTestControl } from './organization';
import type { OrganizationPort } from '../../shared/core-ports/organization';
import type { ProductServices } from '../../shared/core-ports/product-services';
import type { OwnerSnapshot,UiOwnerPort } from '../../shared/core-ports/ui-owner';
import type { WorkbenchSnapshot,QuoteProjection,TerminalResult } from '../../shared/core-ports/workbench-port';
import type { TestIntent } from '../../demo-runtime/server/intent';

interface Envelope {snapshot:WorkbenchSnapshot;owner:OwnerSnapshot;revision:number;qualification:'SYNTHETIC-BACKEND-ONLY'}
interface IntentBinding {generation:number;conversation?:string}
function envelope(value:unknown):Envelope {
  const e=value as Partial<Envelope>|null;
  if(!e||e.qualification!=='SYNTHETIC-BACKEND-ONLY'||!e.snapshot||!e.owner||e.owner.mode!=='synthetic-owner'||!Number.isSafeInteger(e.revision)||!Number.isSafeInteger(e.snapshot.generation)||!Array.isArray(e.snapshot.messages)||!Array.isArray(e.snapshot.conversations)||!Array.isArray(e.snapshot.composers)||!Array.isArray(e.snapshot.traces)||!e.owner.fence||!e.owner.faults)throw Error('Unqualified or malformed application test service. No production fallback.');
  return e as Envelope;
}
/** Same Web UI; only the composition-root service adapter changes. Same-origin TEST ONLY. */
export class RemoteTestApplication implements ProductServices {
  readonly owner:UiOwnerPort;
  readonly organization:OrganizationPort;
  private listeners=new Set<()=>void>();
  private ownerListeners=new Set<()=>void>();
  private queue:Promise<void>=Promise.resolve();
  private polling=false;private disposed=false;private retired=false;private timer:ReturnType<typeof setInterval>;
  private lifecycle=new AbortController();
  private localComposers=new Map<string,WorkbenchSnapshot['composers'][number]>();
  private localViewports=new Map<string,WorkbenchSnapshot['viewports'][number]>();
  private composeTimer:ReturnType<typeof setTimeout>|undefined;
  private traceFloor=0;
  private constructor(private current:Envelope,private readonly sessionId:string,private token:string){
    this.organization={dispatch:async(action)=>{const context=this.context();await this.flushComposer(context);await this.intent({type:'organization',action},{generation:context.generation});}};
    this.owner={kind:'synthetic-owner',getSnapshot:()=>this.current.owner,subscribe:fn=>{this.ownerListeners.add(fn);return()=>this.ownerListeners.delete(fn);},dispatch:action=>this.intent({type:'owner',action}),tick:()=>{},dispose:()=>this.dispose()};
    this.timer=setInterval(()=>void this.refresh(),750);
  }
  static async connect(options:{fixture?:'standard'|'empty'|'community'}={}):Promise<RemoteTestApplication>{
    const response=await fetch('/v1/sessions',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({profile:'synthetic',fixture:options.fixture??'standard'}),cache:'no-store'});
    if(!response.ok)throw Error('Isolated application test service unavailable. Start the supplied runtime; no operation was replayed.');
    const value:unknown=await response.json();const e=envelope(value);const session=value as {sessionId?:unknown;sessionToken?:unknown};
    if(typeof session.sessionId!=='string'||typeof session.sessionToken!=='string'||!/^[a-f0-9]{64}$/.test(session.sessionId)||!/^[a-f0-9]{64}$/.test(session.sessionToken))throw Error('Invalid test session credentials.');
    return new RemoteTestApplication(e,session.sessionId,session.sessionToken);
  }
  /** External Site/dev harness only. The returned control is intentionally not on ProductServices. */
  static async connectControlled(options:{fixture?:'community'}={}):Promise<{services:RemoteTestApplication;testControl:OrganizationTestControl}>{
    const response=await fetch('/v1/sessions',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({profile:'synthetic',fixture:options.fixture??'community',testControls:true}),cache:'no-store'});
    if(!response.ok)throw Error('Isolated controlled test service unavailable.');
    const value:unknown=await response.json();const e=envelope(value);const session=value as {sessionId?:unknown;sessionToken?:unknown;controlToken?:unknown};
    if(typeof session.sessionId!=='string'||typeof session.sessionToken!=='string'||typeof session.controlToken!=='string'||![session.sessionId,session.sessionToken,session.controlToken].every(v=>/^[a-f0-9]{64}$/.test(v)))throw Error('Invalid isolated control session.');
    const services=new RemoteTestApplication(e,session.sessionId,session.sessionToken);const controlToken=session.controlToken;
    const testControl:OrganizationTestControl={dispatch:async(action)=>{
      if(services.disposed||services.retired)throw Error('Isolated control session closed.');
      const result=await fetch(`/v1/sessions/${services.sessionId}/controls`,{method:'POST',headers:{Authorization:`Bearer ${controlToken}`,'Content-Type':'application/json'},body:JSON.stringify(action),cache:'no-store',signal:services.lifecycle.signal});
      if(!result.ok)throw Error('The isolated test authority rejected this control.');
      services.publish(envelope(await result.json()));
    }};
    return {services,testControl};
  }
  getSnapshot=()=>this.current.snapshot;
  subscribe=(fn:()=>void)=>{this.listeners.add(fn);return()=>this.listeners.delete(fn);};
  initialize=async()=>{};
  private notify(){for(const fn of this.listeners)fn();for(const fn of this.ownerListeners)fn();}
  private publish(next:Envelope){
    if(this.disposed||this.retired)return;
    if(next.revision<this.current.revision)return;
    if(next.snapshot.generation!==this.current.snapshot.generation){this.localComposers.clear();this.localViewports.clear();}
    for(const id of this.localComposers.keys()){
      const conversation=next.snapshot.conversations.find(c=>c.id===id);
      if(!conversation||conversation.kind==='semi-public'&&(!next.owner.consent.acknowledged||next.owner.consent.channel!==id))this.localComposers.delete(id);
    }
    for(const id of this.localViewports.keys())if(!next.snapshot.conversations.some(c=>c.id===id))this.localViewports.delete(id);
    const drafts=next.snapshot.drafts;
    this.current={...next,snapshot:{...next.snapshot,traces:next.snapshot.traces.filter(t=>t.id>this.traceFloor),composers:[...next.snapshot.composers.filter(c=>!this.localComposers.has(c.conversation)),...this.localComposers.values()],viewports:[...next.snapshot.viewports.filter(v=>!this.localViewports.has(v.conversation)),...this.localViewports.values()],conversations:next.snapshot.conversations.map(c=>{const local=this.localComposers.get(c.id);if(!local)return c;const text=local.text;const saved=drafts.find(d=>d.conversation===c.id);const {draftStatus:_s,draftPreview:_p,...base}=c;return !text&&!local.quote?base:{...base,draftPreview:text,draftStatus:saved?.text===text&&!local.quote?'saved':'editing'};})}};
    this.notify();
  }
  private redact(reason:string){
    this.localComposers.clear();this.localViewports.clear();clearTimeout(this.composeTimer);this.composeTimer=undefined;
    const owner=this.current.owner;
    this.current={...this.current,owner:{...owner,attachment:{...owner.attachment,previewOpen:false,previewText:null},mnemonic:{...owner.mnemonic,stage:'closed',deadline:null},export:{...owner.export,output:null},events:[],notice:''},snapshot:{...this.current.snapshot,organization:undefined,selected:'',ready:false,connection:'error',notice:reason,conversations:[],messages:[],composers:[],drafts:[],viewports:[],pendingSends:[],lastOperation:null,traces:this.current.snapshot.traces.map(t=>({...t,value:{redacted:'Remote test disclosure unavailable.'}}))}};
    this.notify();
  }
  private async request(suffix='',intent?:TestIntent,binding?:IntentBinding){
    if(this.disposed||this.retired)throw Error('Test session closed. Reconnect explicitly; no operation was replayed.');
    const response=await fetch(`/v1/sessions/${this.sessionId}${suffix}`,{method:intent?'POST':'GET',headers:{Authorization:`Bearer ${this.token}`,...(intent?{'Content-Type':'application/json'}:{}),...(binding?{'X-EpoCanvas-Test-Generation':String(binding.generation),...(binding.conversation!==undefined?{'X-EpoCanvas-Test-Conversation':binding.conversation}:{})}:{})},...(intent?{body:JSON.stringify(intent)}:{}),cache:'no-store',signal:this.lifecycle.signal});
    const value:unknown=await response.json();
    if(!response.ok){const detail=value as {error?:{code?:string;message?:string}};const message=`${detail.error?.code??response.status}: ${detail.error?.message??'Test service rejected this operation.'}`;if(response.status===401){this.retired=true;this.token='';clearInterval(this.timer);this.lifecycle.abort();this.redact(message);}throw Error(message);}
    return envelope(value);
  }
  private async refresh(){if(this.polling||this.disposed||this.retired)return;this.polling=true;try{this.publish(await this.request());}catch(error){if(!this.disposed&&!this.retired)this.redact(String(error));}finally{this.polling=false;}}
  private context(){return {generation:this.current.snapshot.generation,conversation:this.current.snapshot.selected};}
  private intent(action:TestIntent,binding:IntentBinding={generation:this.current.snapshot.generation}){
    // Capture before queueing. A later navigation or unlock cannot silently
    // rebind an old send/draft to a new recipient or authority generation.
    const captured={...binding};
    const operation=this.queue.then(async()=>{
      if(this.disposed||this.retired)throw Error('Test session closed');
      if(captured.generation!==this.current.snapshot.generation||captured.conversation!==undefined&&captured.conversation!==this.current.snapshot.selected)throw Error('TEST_CONTEXT_RETIRED: The original conversation or disclosure generation changed. This operation was not executed.');
      const next=await this.request('/intents',action,captured);this.publish(next);
    });
    this.queue=operation.catch(()=>{});return operation;
  }
  private flushComposer(context=this.context()){if(this.composeTimer)clearTimeout(this.composeTimer);this.composeTimer=undefined;const c=this.localComposers.get(context.conversation);return c?this.intent({type:'compose',conversation:c.conversation,text:c.text,...(c.quote?{quote:c.quote}:{})},{generation:context.generation}):Promise.resolve();}
  selectConversation=async(id:string)=>{const context=this.context();await this.flushComposer(context);await this.intent({type:'select-conversation',id},{generation:context.generation});};
  setComposer=(conversation:string,text:string,quote?:Readonly<QuoteProjection>,expectedRevision?:number,expectedGeneration?:number)=>{
    const current=this.current.snapshot;const old=current.composers.find(c=>c.conversation===conversation);
    if(this.disposed||this.retired||expectedGeneration!==undefined&&expectedGeneration!==current.generation||expectedRevision!==undefined&&expectedRevision!==(old?.revision??0)||!current.conversations.some(c=>c.id===conversation))return;
    if(current.organization?.channels.some(c=>c.id===conversation&&!c.effectivePermissions.send.allowed))return;
    if(current.conversations.find(c=>c.id===conversation)?.kind==='semi-public'&&(!this.current.owner.consent.acknowledged||this.current.owner.consent.channel!==conversation))return;
    this.localComposers.set(conversation,{conversation,text,...(quote?{quote:{...quote}}:{}),revision:(old?.revision??0)+1});this.publish(this.current);
    if(this.composeTimer)clearTimeout(this.composeTimer);this.composeTimer=setTimeout(()=>void this.flushComposer({conversation,generation:current.generation}).catch(()=>this.refresh()),350);
  };
  rememberViewport=(conversation:string,scrollTop:number,atBottom:boolean,expectedGeneration?:number)=>{
    if(this.disposed||this.retired||expectedGeneration!==undefined&&expectedGeneration!==this.current.snapshot.generation||!this.current.snapshot.conversations.some(c=>c.id===conversation)||!Number.isFinite(scrollTop))return;
    const viewport={conversation,scrollTop:Math.max(0,scrollTop),atBottom};this.localViewports.set(conversation,viewport);
    this.current={...this.current,snapshot:{...this.current.snapshot,viewports:[...this.current.snapshot.viewports.filter(v=>v.conversation!==conversation),viewport]}};
  };
  saveDraft=async(text:string)=>{const context=this.context();await this.flushComposer(context);await this.intent({type:'save-draft',text},context);};
  sendMessage=async(text:string,quote?:QuoteProjection)=>{const context=this.context();const id=context.conversation;const revision=this.localComposers.get(id)?.revision;await this.flushComposer(context);await this.intent({type:'send-message',text,...(quote?{quote}:{})},context);if(this.localComposers.get(id)?.revision===revision){this.localComposers.delete(id);this.publish(await this.request());}};
  reconcile=(id:string)=>this.intent({type:'reconcile',id});
  setHoldSend=(value:boolean)=>{void this.intent({type:'hold-send',value}).catch(()=>this.refresh());};
  fastForwardSend=()=>{void this.intent({type:'advance-send-clock'}).catch(()=>this.refresh());};
  clearNotice=()=>{void this.intent({type:'clear-notice'}).catch(()=>this.refresh());};
  clearTraces=()=>{this.traceFloor=this.current.snapshot.traces.at(-1)?.id??this.traceFloor;this.publish(this.current);};
  advance=()=>{};
  executeCommand=async(command:string):Promise<TerminalResult>=>({command,kind:'error',lines:['Run the actual native CLI process. Web does not interpret CLI commands.']});
  dispose=()=>{if(this.disposed)return;this.disposed=true;clearInterval(this.timer);clearTimeout(this.composeTimer);this.lifecycle.abort();this.listeners.clear();this.ownerListeners.clear();this.redact('Test session closed.');const token=this.token;this.token='';if(token)void fetch(`/v1/sessions/${this.sessionId}`,{method:'DELETE',headers:{Authorization:`Bearer ${token}`},keepalive:true}).catch(()=>{});};
}
