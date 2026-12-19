import {localManagement} from '../organization/management';
import {sameFence} from '../../../shared/view-model/fence';
import { seedConversations, seedMessages } from '../../../test-environment/fixtures/conversations';
import { EcipcClient, EcipcError } from '../../../shared/ecipc-client';
import { MockCoreAdapter, DEMO_HANDLES } from '../mock-core';
import { sessionDenied, SyntheticOwnerAdapter } from '../synthetic-owner';
import { SyntheticOrganizationAuthority, type OrganizationTestControl, type OrganizationTestAction } from '../organization';
import type { OrganizationAction, OrganizationPort } from '../../../shared/core-ports/organization';
import type { ProductServices } from '../../../shared/core-ports/product-services';
import type { UiOwnerPort, OwnerAction } from '../../../shared/core-ports/ui-owner';
import type { WorkbenchSnapshot, ConversationProjection, MessageProjection, TraceProjection, TerminalResult, DraftProjection, QuoteProjection } from '../../../shared/core-ports/workbench-port';

/** Text-only terminal output. Never hands strings to a terminal emulator or HTML parser. */
export function sanitizeTerminal(value:string):string {
  return value.replace(/(?:\x1b\]|\u009d)[\s\S]*?(?:\x07|\x1b\\|\u009c|$)/g,'[terminal control removed]')
    .replace(/(?:\x1b\[|\u009b)[0-?]*[ -/]*[@-~]/g,'')
    .replace(/[\x00-\x08\x0b-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069]/g,'');
}

class Workbench implements ProductServices {
  readonly mock=new MockCoreAdapter();
  readonly client=new EcipcClient(this.mock);
  readonly synthetic=new SyntheticOwnerAdapter();
  readonly owner:UiOwnerPort;
  readonly organization:OrganizationPort;
  readonly management?:ProductServices['management'];
  readonly testControl:OrganizationTestControl;
  private organizationAuthority:SyntheticOrganizationAuthority|null=null;
  private readonly requestGenerations=new Map<string,number>();
  private listeners=new Set<()=>void>();
  private state:WorkbenchSnapshot={ready:false,connection:'connecting',nextRequestId:'1',outstanding:0,selected:'sovereign',conversations:seedConversations.map(c=>({...c})),messages:seedMessages.map(m=>({...m})),drafts:[],composers:[],viewports:[],pendingSends:[],traces:[],notice:'',holdSend:false,lastOperation:null,generation:1};
  private seq=0; private opSeq=0; private timeOffset=0; private start:Promise<void>|null=null; private seenOwnerEvent=0; private loginHandle:string|null=null; private lastFaultKey='';
  private runtimeLocked=false;
  private lastOwnerFence='1:1:unlocked:false:false';
  private readonly draftWrites=new Map<string,Promise<DraftProjection>>();
  private redactedFor:WorkbenchSnapshot|null=null;
  private redacted:WorkbenchSnapshot|null=null;
  constructor(options:{fixture?:'standard'|'empty'|'community'}={}){
    if(options.fixture==='community'){
      this.organizationAuthority=new SyntheticOrganizationAuthority();
      const authority=this.organizationAuthority;
      this.management=localManagement(authority,f=>{
        const {fence,faults,devices}=this.synthetic.getSnapshot();
        return this.localAuthorized()&&sameFence(fence,f)&&faults.release==='test-only'&&!faults.offline&&faults.tls==='valid'&&faults.crl==='current'&&faults.policy==='current'&&faults.ssr==='standard'&&faults.uv&&devices.some(d=>d.current&&d.status==='mature');
      },change=>{
        if(change.kind==='member-leave'){
          this.refreshAuthority(authority,false);
          return;
        }
        const fresh=authority.conversations();
        this.patch({organization:authority.projection(),conversations:this.state.conversations.map(c=>({...c,name:fresh.find(row=>row.id===c.id)?.name??c.name}))});
      });
      this.mock.setTestConversations(this.organizationAuthority.coreConversations());
      this.synthetic.setTestPrincipal(this.organizationAuthority.principal);
      this.state={...this.state,selected:'dm-maya',conversations:this.organizationAuthority.conversations(),messages:this.organizationAuthority.messages(),organization:this.organizationAuthority.projection()};
    }
    this.organization={dispatch:action=>this.dispatchOrganization(action)};
    this.testControl={dispatch:action=>this.dispatchTestControl(action)};
    if(options.fixture==='empty'){this.mock.setEmptyFixture(true);this.state={...this.state,selected:'',conversations:[],messages:[]};}
    this.owner={kind:'synthetic-owner',getSnapshot:()=>this.synthetic.getSnapshot(),subscribe:(fn)=>this.synthetic.subscribe(fn),tick:(now)=>this.synthetic.tick(now),dispose:()=>this.synthetic.dispose(),dispatch:(action)=>this.dispatchOwner(action)};
    this.client.subscribeMonitor(event=>{
      const frame=event.frame;
      const requestId='request_id' in frame?String(frame.request_id):null;
      if(frame.type==='request'&&requestId)this.requestGenerations.set(requestId,this.state.generation);
      if(requestId&&this.requestGenerations.get(requestId)!==this.state.generation){this.trace('ECIPC/1',event.direction,'retired authority frame',event.bytes,{type:frame.type,request_id:requestId,redacted:true});if(frame.type==='result'||frame.type==='error'||frame.type==='stream-end')this.requestGenerations.delete(requestId);return;}
      const value=typeof frame==='object'&&frame!==null?frame as Record<string,unknown>:{};
      const label=String(value.method??value.type??event.note??'transport');
      this.trace('ECIPC/1',event.direction,label,event.bytes,frame);
      if(requestId&&(frame.type==='error'||frame.type==='stream-end'||frame.type==='result'&&frame.method!=='message.read'&&frame.method!=='attachment.open'))this.requestGenerations.delete(requestId);
    });
    this.client.subscribeRuntime(event=>{
      this.runtimeLocked=true;
      this.retireDisclosure(`${event.state}: previous disclosure generation retired.`);
    });
    const initialOwner=this.synthetic.getSnapshot();
    this.lastOwnerFence=`${initialOwner.fence.accountEpoch}:${initialOwner.fence.disclosureGeneration}:${initialOwner.session.status}:${initialOwner.faults.locked}:${initialOwner.faults.release==='runtime-blocked'||initialOwner.faults.release==='unqualified'}`;
    this.synthetic.subscribe(()=>{
      const s=this.synthetic.getSnapshot();
      const fenceKey=`${s.fence.accountEpoch}:${s.fence.disclosureGeneration}:${s.session.status}:${s.faults.locked}:${s.faults.release==='runtime-blocked'||s.faults.release==='unqualified'}`;
      if(fenceKey!==this.lastOwnerFence){this.lastOwnerFence=fenceKey;this.retireDisclosure();}
      const admitted=(id:string)=>this.state.conversations.find(c=>c.id===id)?.kind!=='semi-public'||s.consent.acknowledged&&s.consent.channel===id;
      if(this.state.composers.some(c=>!admitted(c.conversation)))this.patch({composers:this.state.composers.filter(c=>admitted(c.conversation))});
      for(const event of s.events){if(event.id>this.seenOwnerEvent){this.trace('SyntheticOwner','owner → view',event.intent,0,event);this.seenOwnerEvent=event.id;}}
      const key=JSON.stringify(s.faults)+s.session.status;
      if(key!==this.lastFaultKey){
        this.lastFaultKey=key;
        this.mock.setFaults({offline:s.faults.offline,tlsFailure:s.faults.tls==='failed',locked:s.faults.locked||s.session.status==='locked'||s.session.status==='bootstrap'||s.session.status==='logged-out',sendPending:this.state.holdSend||s.faults.ssr==='hardened'||s.faults.backlog,policyStale:s.faults.policy==='stale',updateBlocked:s.faults.release!=='test-only',recoveryFrozen:s.faults.ssr==='recovery'});
      }
    });
  }
  getSnapshot=()=>{
    const owner=this.synthetic.getSnapshot();
    if(!this.runtimeLocked&&!owner.faults.locked&&owner.session.status==='unlocked'&&owner.faults.release!=='runtime-blocked'&&owner.faults.release!=='unqualified')return this.state;
    if(this.redactedFor!==this.state){this.redactedFor=this.state;this.redacted={...this.state,selected:'',organization:undefined,lastOperation:null,conversations:[],messages:[],drafts:[],composers:[],viewports:[],pendingSends:[],notice:'',traces:this.state.traces.map(t=>({...t,value:{redacted:'Locked/bootstrap disclosure generation: metadata only.'}}))};}
    return this.redacted!;
  };
  subscribe=(fn:()=>void)=>{this.listeners.add(fn);return()=>this.listeners.delete(fn);};
  private patch(data:Partial<WorkbenchSnapshot>){
    const next={...this.state,...data};
    if(data.composers||data.drafts){
      next.conversations=next.conversations.map(c=>{
        const composer=next.composers.find(item=>item.conversation===c.id);
        const saved=next.drafts.find(item=>item.conversation===c.id);
        const text=composer?.text??saved?.text??'';
        const {draftStatus:_status,draftPreview:_preview,...plain}=c;
        if(!text&&!composer?.quote)return plain;
        return {...plain,draftStatus:saved?.text===text&&!composer?.quote?'saved' as const:'editing' as const,draftPreview:text};
      });
    }
    this.state=next;for(const fn of this.listeners)fn();
  }
  private retireDisclosure(notice=''){
    this.patch({generation:this.state.generation+1,composers:[],viewports:[],pendingSends:[],notice,
      traces:this.state.traces.map(t=>{const value=t.value!==null&&typeof t.value==='object'?t.value as Record<string,unknown>:{};return {...t,value:{...(typeof value.type==='string'?{type:value.type}:{}),...(typeof value.method==='string'?{method:value.method}:{}),...(typeof value.request_id==='string'?{request_id:value.request_id}:{}),redacted:'Previous disclosure generation retired.'}};})});
  }
  private localAuthorized(){const s=this.synthetic.getSnapshot();return !this.runtimeLocked&&!s.faults.locked&&s.session.status==='unlocked'&&s.faults.release!=='runtime-blocked'&&s.faults.release!=='unqualified';}
  private trace(source:TraceProjection['source'],direction:string,label:string,bytes:number,value:unknown){const snap=this.client.snapshot;this.patch({traces:[...this.state.traces,{id:++this.seq,at:Date.now(),source,direction,label,bytes,value}].slice(-300),nextRequestId:snap.nextRequestId,outstanding:snap.outstanding});}
  private opId(){return `90000000-0000-4000-8000-${(++this.opSeq).toString(16).padStart(12,'0')}`;}
  private fail(error:unknown):never{const text=error instanceof EcipcError?`${error.code}: ${error.message}`:error instanceof Error?error.message:String(error);this.patch({notice:text});throw error;}
  initialize(){if(!this.start)this.start=(async()=>{try{await this.client.connect();await this.client.request('session.status',{});await this.client.request('conversation.list',{cursor:null,limit:20});this.patch({ready:true,connection:'ready'});if(this.organizationAuthority&&this.localAuthorized()&&this.state.selected)await this.selectConversation(this.state.selected);}catch(e){this.patch({connection:'error',notice:String(e)});}})();return this.start;}
  async selectConversation(id:string){
    if(!this.localAuthorized()||!this.state.conversations.some(c=>c.id===id)){if(this.organizationAuthority)throw Error('V24_ADMISSION_DENIED: This conversation is not authorized.');return;}
    const generation=this.state.generation;
    if(this.organizationAuthority){this.organizationAuthority.selectConversation(id);this.patch({organization:this.organizationAuthority.projection()});}
    // A view selection is not a change in cryptographic/account authority.
    this.patch({selected:id,notice:'',conversations:this.state.conversations.map(c=>c.id===id?{...c,unread:0}:c)});
    if(!this.state.ready)return;
    try{const item=this.state.conversations.find(c=>c.id===id)!;const result=await this.client.request('message.read',{conversation_handle:item.handle,message_handle:DEMO_HANDLES.messages.welcome});await this.client.readStream(result.stream_id);if(generation!==this.state.generation||!this.state.conversations.some(c=>c.id===id))throw Error('V24_ADMISSION_BINDING: Retired message read.');}catch(e){if(generation===this.state.generation&&this.state.selected===id&&this.localAuthorized())this.patch({notice:String(e)});}
  }
  setComposer(conversation:string,text:string,quote?:Readonly<QuoteProjection>,expectedRevision?:number,expectedGeneration=this.state.generation){
    if(expectedGeneration!==this.state.generation||!this.localAuthorized())return;
    if(!this.state.conversations.some(c=>c.id===conversation)||this.organizationAuthority&&!this.organizationAuthority.canSend(conversation))return;
    const s=this.synthetic.getSnapshot();
    if(this.state.conversations.find(c=>c.id===conversation)?.kind==='semi-public'&&(!s.consent.acknowledged||s.consent.channel!==conversation))return;
    if(this.organizationAuthority&&quote&&!this.state.messages.some(m=>m.id===quote.id&&m.conversation===conversation))return;
    const previous=this.state.composers.find(c=>c.conversation===conversation);
    if(expectedRevision!==undefined&&(previous?.revision??0)!==expectedRevision)return;
    const safeQuote=quote?Object.freeze({id:quote.id,author:quote.author,text:quote.text}):undefined;
    this.patch({composers:[...this.state.composers.filter(c=>c.conversation!==conversation),{conversation,text,quote:safeQuote,revision:(previous?.revision??0)+1}]});
  }
  rememberViewport(conversation:string,scrollTop:number,atBottom:boolean,expectedGeneration=this.state.generation){
    if(expectedGeneration!==this.state.generation||!this.localAuthorized()||!this.state.conversations.some(c=>c.id===conversation)||!Number.isFinite(scrollTop))return;
    const previous=this.state.viewports.find(v=>v.conversation===conversation);
    const top=Math.max(0,scrollTop);
    if(previous?.scrollTop===top&&previous.atBottom===atBottom)return;
    this.patch({viewports:[...this.state.viewports.filter(v=>v.conversation!==conversation),{conversation,scrollTop:top,atBottom}]});
  }
  private allowed(action:'draft'|'send'='send',conversation=this.state.selected){
    const s=this.synthetic.getSnapshot();
    if(!this.localAuthorized())throw new Error('V24_ADMISSION_BINDING: local disclosure is locked, restricted or bootstrap-only.');
    if(!this.state.conversations.some(c=>c.id===conversation))throw new Error('V24_ADMISSION_BINDING: conversation is not authorized.');
    if(this.organizationAuthority&&!this.organizationAuthority.canSend(conversation))throw new Error('V24_ADMISSION_DENIED: Your independent Channel permission does not allow sending or composition.');
    if(action==='send'&&s.devices.some(d=>d.current&&d.status==='retired'))throw new Error('V24_ADMISSION_DENIED: current device is retired; local read does not authorize a new send.');
    if(action==='send'&&s.faults.offline)throw new Error('V24_ROLLBACK_PREFLIGHT_REQUIRED: source service unreachable; preserve local draft.');
    if(action==='send'&&s.faults.backlog)throw new Error('New sends paused on this device. Save a local draft and check again later.');
    if(action==='send'&&s.faults.tls==='failed')throw new Error('Transport TLS failed. Sending is blocked.');
    if(action==='send'&&(s.faults.release!=='test-only'||s.faults.policy==='stale'||s.faults.ssr==='recovery'))throw new Error('Owner policy blocks this action. Reconcile the named prerequisite.');
    if(this.state.conversations.find(c=>c.id===conversation)?.kind==='semi-public'&&(!s.consent.acknowledged||s.consent.channel!==conversation))throw new Error('Consent requires an owner acknowledgement before sending.');
  }
  private async writeDraft(conversation:string,text:string,generation:number):Promise<DraftProjection>{
    // Serialize revisions for this conversation, while allowing unrelated conversations to proceed.
    const previousWrite=this.draftWrites.get(conversation);
    const writing=(async()=>{
      if(previousWrite)try{await previousWrite;}catch{/* A rejected predecessor does not authorize this write. */}
      if(generation!==this.state.generation)throw new Error('V24_ADMISSION_BINDING: stale draft context was retired.');
      this.allowed('draft',conversation);
      const c=this.state.conversations.find(x=>x.id===conversation)!;
      const previous=this.state.drafts.find(x=>x.conversation===conversation);
      const result=await this.client.request('draft.save',{conversation_handle:c.handle,draft_handle:previous?.handle??null,expected_revision:previous?.revision??null,text});
      if(generation!==this.state.generation)throw new Error('V24_ADMISSION_BINDING: stale draft result discarded after authority change.');
      this.allowed('draft',conversation);
      const draft={handle:result.draft_handle,revision:result.revision,conversation,text};
      this.patch({drafts:[...this.state.drafts.filter(d=>d.conversation!==conversation),draft],...(this.state.selected===conversation?{notice:'send.draft-saved'}:{})});
      this.trace('ViewModel','projection','send.draft-saved',0,{state:'send.draft-saved',icon:'conversation',semantic:'neutral',encrypted:false,qualification:'mock-only'});
      return draft;
    })();
    this.draftWrites.set(conversation,writing);
    try{return await writing;}finally{if(this.draftWrites.get(conversation)===writing)this.draftWrites.delete(conversation);}
  }
  async saveDraft(text:string){try{await this.writeDraft(this.state.selected,text,this.state.generation);}catch(e){this.fail(e);}}
  async sendMessage(text:string,quote?:MessageProjection['quote']){
    const conversation=this.state.selected;const generation=this.state.generation;const sender=this.organizationAuthority?.principal.accountId;
    const composerRevision=this.state.composers.find(c=>c.conversation===conversation)?.revision??0;
    if(this.state.pendingSends.includes(conversation))throw new Error('The original send request is still being submitted. Wait for its result.');
    try{
      if(!text.trim())throw new Error('Enter a new message first.');
      this.allowed('send',conversation);
      if(this.organizationAuthority&&quote&&!this.state.messages.some(m=>m.id===quote.id&&m.conversation===conversation&&m.text===quote.text&&m.author===quote.author))throw Error('V24_ADMISSION_BINDING: Reply context is not authorized for this conversation.');
      this.patch({pendingSends:[...this.state.pendingSends,conversation]});
      const draft=await this.writeDraft(conversation,text,generation);
      if(generation!==this.state.generation)throw new Error('V24_ADMISSION_BINDING: stale send discarded before intent.');
      this.allowed('send',conversation);
      const operationId=this.opId();const localId=`send-${this.opSeq}`;const sentAt=Date.now()+this.timeOffset;
      const message:MessageProjection={id:localId,conversation,author:this.organizationAuthority?.principal.displayName??'You',initials:this.organizationAuthority?.principal.initials??'AL',text,time:new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit'}).format(new Date()),own:true,state:'send.witness-pending',operationId,sentAt,quote:quote?{...quote}:undefined};
      this.organizationAuthority?.recordMessage(message,sender);
      this.patch({messages:[...this.state.messages,message],notice:'',conversations:this.state.conversations.map(c=>c.id===conversation?{...c,preview:text,time:message.time,activityAt:sentAt,latestSendState:'send.witness-pending'}:c)});
      const result=await this.client.request('message.send',{draft_handle:draft.handle,draft_revision:draft.revision,client_operation_id:operationId});
      if(generation!==this.state.generation)throw new Error('V24_ADMISSION_BINDING: stale send response discarded after authority change.');
      this.allowed('draft',conversation);
      const ownerAdmitted=this.mock.operationSnapshot().some(op=>op.handle===result.operation_handle&&op.state==='committed');
      const sendState=ownerAdmitted?'send.source-admitted':this.synthetic.getSnapshot().faults.backlog?'send.backlog':'send.witness-pending';
      if(ownerAdmitted)this.trace('SyntheticOwner','owner → view','synthetic source admission',0,{operationId,fact:'accepted_by_service',delivery_state:'not-asserted',scope:'synthetic fixture, not inferred from ECIPC committed'});
      this.organizationAuthority?.recordMessage({...message,operationHandle:result.operation_handle,state:sendState},sender);
      this.patch({lastOperation:result.operation_handle,messages:this.state.messages.map(m=>m.id===localId?{...m,operationHandle:result.operation_handle,state:sendState}:m),drafts:this.state.drafts.filter(d=>d.conversation!==conversation),conversations:this.state.conversations.map(c=>c.id===conversation?{...c,latestSendState:sendState}:c)});
      // Only clear the exact submitted transient revision, never newer typing.
      this.setComposer(conversation,'',undefined,composerRevision,generation);
    }catch(e){this.fail(e);}finally{if(generation===this.state.generation)this.patch({pendingSends:this.state.pendingSends.filter(c=>c!==conversation)});}
  }
  async reconcile(id:string){
    const m=this.state.messages.find(m=>m.id===id);if(!m)return;
    if(!m.operationHandle)throw new Error('Original operation reference is not available yet. Wait for the original result; do not send again.');
    try{
      this.allowed('draft',m.conversation);const generation=this.state.generation;this.mock.settleOperations();
      const result=await this.client.request('operation.query',{operation_handle:m.operationHandle});
      if(generation!==this.state.generation)throw new Error('V24_ADMISSION_BINDING: stale reconciliation discarded.');
      this.allowed('draft',m.conversation);
      if(result.state==='committed'&&this.mock.operationSnapshot().some(op=>op.handle===result.operation_handle&&op.state==='committed')){
        this.trace('SyntheticOwner','owner → view','original source admission reconciled',0,{operationId:m.operationId,operationHandle:m.operationHandle,delivery_state:result.delivery_state,newSend:false});
        this.organizationAuthority?.recordMessage({...m,state:'send.source-admitted'});
        this.patch({messages:this.state.messages.map(row=>row.id===id?{...row,state:'send.source-admitted'}:row),conversations:this.state.conversations.map(c=>c.id===m.conversation?{...c,latestSendState:'send.source-admitted'}:c),notice:'Original operation reconciled. No new send, no re-encryption.'});
      }
    }catch(e){this.fail(e);}
  }
  setHoldSend(value:boolean){this.patch({holdSend:value});const f=this.synthetic.getSnapshot().faults;this.mock.setFaults({sendPending:value||f.backlog||f.ssr==='hardened'});}
  fastForwardSend(){this.timeOffset+=31000;this.trace('ViewModel','demo clock','Advance send clock +31 s',0,{syntheticClock:true});this.advance();}
  advance(){const now=Date.now()+this.timeOffset;let changed=false;const messages=this.state.messages.map(m=>{if((m.state==='send.witness-pending'||m.state==='send.backlog')&&m.sentAt&&now-m.sentAt>=30000){changed=true;const retired={...m,state:'send.uncertain' as const};this.organizationAuthority?.recordMessage(retired);return retired;}return m;});if(changed){this.patch({messages,conversations:this.state.conversations.map(c=>{const latest=messages.filter(m=>m.conversation===c.id&&m.own).at(-1);return latest?.state?{...c,latestSendState:latest.state}:c;})});this.trace('ViewModel','projection','30s → send.uncertain',0,{reEncrypted:false,newSend:false});}}
  clearNotice(){this.patch({notice:''});}
  clearTraces(){this.patch({traces:[]});}
  async dispatchOwner(action:OwnerAction){
    try{
      await this.initialize();
      this.synthetic.tick();
      const state=this.synthetic.getSnapshot();
      if(sessionDenied(state, action)) throw Error('V24_ADMISSION_DENIED: This session or device is not authorized.');
      if(action.type==='export-confirm'&&(!this.synthetic.authorizesBusiness()||state.attachment.stage!=='ready'))throw Error('V24_ADMISSION_DENIED: Export requires current attachment authority.');
      if(action.type==='session-logout')this.loginHandle=null;
      const generation=this.state.generation;
      if(this.organizationAuthority&&action.type==='consent-request'&&!this.state.conversations.some(c=>c.id===action.channel&&c.kind==='semi-public'))throw Error('V24_ADMISSION_DENIED: This disclosure scope is not authorized.');
      let previewText:string|null=null;
      if(action.type==='session-existing'){this.mock.setFaults({locked:false});const r=await this.client.request('account.login',{source_origin:'https://demo.epocanvas.invalid',intent:'existing-device'});this.loginHandle=r.login_handle;}
      if(action.type==='pair-begin'){this.mock.setFaults({locked:false});const r=await this.client.request('account.login',{source_origin:'https://demo.epocanvas.invalid',intent:'new-device'});this.loginHandle=r.login_handle;}
      if((action.type==='pair-finish'||action.type==='pair-drop-result')&&state.pairing.stage==='ready'&&this.loginHandle)await this.client.request('account.enroll',{login_handle:this.loginHandle});
      if(action.type==='session-lock')await this.client.request('account.lock',{});
      if(action.type==='fault'&&action.name==='locked'&&action.value===true)await this.client.request('account.lock',{});
      if(action.type==='session-unlock'){this.mock.setFaults({locked:false});await this.client.request('account.unlock',{});}
      if(action.type==='session-logout')await this.client.request('account.logout',{});
      if(action.type==='session-recover')await this.client.request('account.recover',{source_origin:'https://demo.epocanvas.invalid',recovery_mode:'registered-recovery'});
      // APR download progress has no frozen ECIPC method. It stays a named
      // synthetic fetch_attachment flow; attachment.import is not repurposed.
      if(action.type==='attachment-preview'&&state.attachment.stage==='ready'&&state.attachment.format==='text'){const result=await this.client.request('attachment.open',{attachment_handle:DEMO_HANDLES.attachment});previewText=await this.client.readStream(result.stream_id);if(generation!==this.state.generation)throw Error('V24_ADMISSION_BINDING: Retired attachment disclosure.');}
      if(action.type==='export-confirm'&&(state.export.stage==='identity-disclosure'||(state.export.stage==='warning'&&!state.export.legacy)))await this.client.request('attachment.export',{attachment_handle:DEMO_HANDLES.attachment,client_operation_id:this.opId()});
      if(action.type==='consent-leave'&&state.consent.channel&&this.organizationAuthority){await this.dispatchTestControl({type:'revoke-channel',channelId:state.consent.channel});return;}
      if(action.type==='consent-leave'&&state.consent.channel){
        const channel=state.consent.channel;const old=this.state.conversations.find(c=>c.id===channel);
        if(old){
          this.mock.retireTestConversation(old.handle);
          const remaining=this.state.conversations.filter(c=>c.id!==channel);
          this.patch({conversations:remaining,selected:this.state.selected===channel?(remaining[0]?.id??''):this.state.selected,messages:this.state.messages.filter(m=>m.conversation!==channel),drafts:this.state.drafts.filter(d=>d.conversation!==channel),composers:this.state.composers.filter(c=>c.conversation!==channel),viewports:this.state.viewports.filter(v=>v.conversation!==channel),pendingSends:this.state.pendingSends.filter(c=>c!==channel),traces:[]});
        }
      }
      await this.synthetic.dispatch(action);
      if(previewText!==null)this.synthetic.publishPreviewText(previewText,state.fence.disclosureGeneration,state.attachment.generation);
      if((action.type==='session-unlock'||action.type==='session-existing'||action.type==='pair-finish'||action.type==='pair-reconcile'||action.type==='reset-faults')&&this.synthetic.getSnapshot().session.status==='unlocked')this.runtimeLocked=false;
      this.patch({});
    }catch(e){this.patch({notice:e instanceof Error?e.message:String(e)});throw e;}
  }
  private async dispatchOrganization(action:OrganizationAction):Promise<void>{
    const generation=this.state.generation;
    await this.initialize();
    if(generation!==this.state.generation||!this.localAuthorized())throw Error('V24_ADMISSION_BINDING: This organization context was retired.');
    const authority=this.organizationAuthority;
    if(!authority)throw Error('Organization Owner is unavailable in this legacy test profile.');
    if(action.type==='select-independent-channels'){authority.selectIndependentChannels();this.patch({selected:'',organization:authority.projection(),notice:''});return;}
    if(action.type==='select-group'){
      authority.selectGroup(action.groupId);this.patch({selected:'',organization:authority.projection(),notice:''});return;
    }
    if(action.type==='select-space'){
      authority.selectSpace(action.groupId,action.spaceId);this.patch({selected:'',organization:authority.projection(),notice:''});return;
    }
    if(action.type==='open-contact'){
      const contact=authority.projection().contacts.find(c=>c.id===action.contactId);
      if(!contact?.conversationId||!contact.canStart.allowed)throw Error('V24_ADMISSION_DENIED: This contact is not authorized.');
      await this.selectConversation(contact.conversationId);return;
    }
    if(!authority.canRead(action.conversationId))throw Error('V24_ADMISSION_DENIED: This conversation is not authorized.');
    authority.setPreference(action.conversationId,action.preference,action.value);
    this.patch({conversations:this.state.conversations.map(c=>c.id===action.conversationId?{...c,[action.preference]:action.value}:c)});
  }
  private async dispatchTestControl(action:OrganizationTestAction):Promise<void>{
    const authority=this.organizationAuthority;
    if(!authority)throw Error('This isolated fixture has no organization controls.');
    const switching=action.type==='switch-principal';
    if(switching){for(const message of this.state.messages)if(message.own&&(message.state==='send.witness-pending'||message.state==='send.backlog')){const original=this.mock.operationSnapshot().find(op=>op.clientId===message.operationId);authority.recordMessage({...message,state:'send.uncertain',operationHandle:message.operationHandle??original?.handle});}}
    authority.applyControl(action);
    this.refreshAuthority(authority,switching);
  }
  private refreshAuthority(authority:SyntheticOrganizationAuthority,switching:boolean){
    const admitted=authority.conversations();const readable=new Set(admitted.map(c=>c.id));
    // Fence before any awaited I/O or observer notification. No old identity metadata survives selection.
    this.patch({generation:this.state.generation+1,selected:!switching&&readable.has(this.state.selected)?this.state.selected:'',
      conversations:switching?[]:admitted.map(c=>{const old=this.state.conversations.find(row=>row.id===c.id);return old?{...c,pinned:old.pinned,archived:old.archived,muted:old.muted}:c;}),
      organization:switching?undefined:authority.projection(),
      messages:switching?[]:this.state.messages.filter(m=>readable.has(m.conversation)),
      drafts:switching?[]:this.state.drafts.filter(d=>readable.has(d.conversation)),composers:[],viewports:[],pendingSends:[],lastOperation:null,traces:[],notice:''});
    if(switching)this.mock.switchTestAccount(authority.principal.accountId);
    this.mock.setTestConversations(authority.coreConversations());
    if(switching){
      this.mock.changeEpoch('account-changed');this.synthetic.setTestPrincipal(authority.principal);this.runtimeLocked=false;
      const drafts=this.mock.listDrafts().flatMap(d=>{const c=admitted.find(c=>c.handle===d.conversation);return c?[{handle:d.handle,revision:d.revision,conversation:c.id,text:d.text}]:[];});
      this.patch({selected:admitted[0]?.id??'',conversations:admitted,messages:authority.messages(),drafts,organization:authority.projection(),traces:[],notice:''});
    }else{
      this.synthetic.retireTestAuthority();this.patch({organization:authority.projection(),traces:[],notice:''});
    }
  }
  async executeCommand(command:string,context:{ssh:boolean;metadataOnly:boolean}):Promise<TerminalResult>{
    const clean=sanitizeTerminal(command.trim());const output=(lines:string[],kind:TerminalResult['kind']='info'):TerminalResult=>({command:clean,lines:lines.map(sanitizeTerminal),kind});
    const json=context.metadataOnly||/--json\b/.test(clean)||clean.includes('|');
    const high=/account (?:login|unlock|recover)|epocanvas-recovery/.test(clean);
    if(context.ssh&&high)return output(['SSH / redirected TTY: high-sensitivity input refused.','Use the locally attached protected owner TTY. No secret was collected.'],'warning');
    if(json&&/draft save|message (?:send|read)|account (?:login|unlock|recover)|epocanvas-recovery/.test(clean))return output(['cli.metadata-only: plaintext/secret action refused in --json or pipe mode.','Metadata output never silently releases plaintext.'],'warning');
    try{
      if(clean==='help'||clean==='epocanvas --help')return output(['EpoCanvas / Ubuntu CLI — DEMO / TEST ONLY','help · clear · demo osc52 · demo osc8','epocanvas security status [--json]','epocanvas account login | lock | unlock','epocanvas chat [1|2|3]','epocanvas draft save "your demo message"','epocanvas draft list','epocanvas message send ["your demo message"]','epocanvas operation status','epocanvas device list','epocanvas backup verify','epocanvas migrate --inspect','epocanvas-recovery verify','Tab completes · Up/Down history · Ctrl+L clears · Ctrl+C cancels input']);
      if(clean==='demo osc52'||clean==='demo osc8'){const payload=clean.endsWith('52')?'\x1b]52;c;U0VDUkVU\x07safe visible text':'\x1b]8;;https://attacker.invalid\x07untrusted label\x1b]8;;\x07';return output(['cli.sanitized: control sequence treated as data.',sanitizeTerminal(payload),'No clipboard write. No clickable terminal hyperlink.'],'success');}
      if(clean.startsWith('epocanvas security status')){await this.client.request('session.status',{});const s=this.synthetic.getSnapshot();const axes={Release:'TEST ONLY / UNQUALIFIED',TLS:s.faults.offline?'OFFLINE / NO TLS ASSERTION':s.faults.tls==='valid'?'SIMULATED VALID':'FAILED',Session:s.session.status,Rollback:'SYNTHETIC / NATIVE NOT QUALIFIED'};return output(json?[JSON.stringify(axes,null,2)]:Object.entries(axes).map(([k,v])=>`${k.padEnd(10)} ${v}`));}
      if(clean==='epocanvas account login'){await this.owner.dispatch({type:'session-existing'});if(this.synthetic.getSnapshot().session.status!=='unlocked')return output(['Login has not completed. Unlock the local protected owner and resolve its prerequisites. No real credential input.'],'warning');return output(['Protected core TTY (simulated): registered-device proof.','Synthetic login password: [not echoed]','Synthetic TOTP: [not echoed]','Original ceremony completed. No real credential input.'],'success');}
      if(clean==='epocanvas account lock'){await this.owner.dispatch({type:'session-lock'});return output(['Local session locked. Disclosure generation invalidated.'],'success');}
      if(clean==='epocanvas account unlock'){await this.owner.dispatch({type:'session-unlock'});if(this.synthetic.getSnapshot().session.status!=='unlocked')return output(['The protected owner still refuses unlock. Resolve the named trust prerequisite.'],'warning');return output(['Protected core TTY (simulated): second-tier password [not echoed].','Demo local session unlocked. OS unlock is a separate event.'],'success');}
      if(/^epocanvas chat(?:\s+[123])?$/.test(clean)){const choice=clean.match(/\s([123])$/)?.[1];if(choice)await this.selectConversation(seedConversations[Number(choice)-1]!.id);else await this.client.request('conversation.list',{cursor:null,limit:20});return output(this.state.conversations.map((c,i)=>`${i+1}  ${c.name.padEnd(21)} ${c.kind}${this.state.selected===c.id?'  [selected]':''}`));}
      if(clean.startsWith('epocanvas draft save')){const text=clean.replace(/^epocanvas draft save\s*/, '').replace(/^(["'])([\s\S]*)\1$/,'$2');if(!text)return output(['Usage: epocanvas draft save "demo text"'],'warning');await this.saveDraft(text);return output(['conversation / neutral — send.draft-saved','Mock local draft saved. Not sent. No ratchet position consumed.'],'success');}
      if(clean==='epocanvas draft list')return output(this.state.drafts.length?this.state.drafts.map(d=>`${d.handle.slice(0,12)}… revision=${d.revision} conversation=${d.conversation} bytes=${new TextEncoder().encode(d.text).length}`):['No saved draft. Local synthetic metadata projection; no draft.list RPC exists.']);
      if(clean.startsWith('epocanvas message send')){const text=clean.replace(/^epocanvas message send\s*/,'').replace(/^(["'])([\s\S]*)\1$/,'$2')||this.state.drafts.find(d=>d.conversation===this.state.selected)?.text||'';await this.sendMessage(text);return output(['Original send operation submitted.','delivery_state = not-asserted','Use epocanvas operation status to reconcile the same operation.'],'success');}
      if(clean==='epocanvas operation status'){if(!this.state.lastOperation)return output(['No original operation handle yet.']);const r=await this.client.request('operation.query',{operation_handle:this.state.lastOperation});return output([JSON.stringify(r,null,2)]);}
      if(clean==='epocanvas device list')return output(this.synthetic.getSnapshot().devices.map(d=>`${d.name.padEnd(22)} ${d.status} ${d.current?'[current]':''} ${d.wipe}`));
      if(clean==='epocanvas backup verify'){await this.owner.dispatch({type:'backup-verify'});return output(['Synthetic backup verification started. Progress appears in Backup & restore.','No real backup archive or recovery key was opened.'],'success');}
      if(clean==='epocanvas migrate --inspect'){await this.owner.dispatch({type:'migration-inspect'});return output(['Bounded V7.4 source plan inspected (synthetic).','History bulk import waits for formal NSP.','Old Outbox: unknown → reconcile original operations only. No automatic resend.'],'success');}
      if(clean==='epocanvas-recovery verify'){await this.owner.dispatch({type:'backup-verify'});return output(['DEMO recovery verifier: synthetic manifest accepted.','Recovery material input is disabled. Native verifier qualification: NOT EXECUTED.'],'warning');}
      return output([`Unknown demo command: ${clean}`,'Type help or press Tab. This terminal never runs an OS shell.'],'error');
    }catch(e){return output([e instanceof Error?e.message:String(e)],'error');}
  }
  dispose(){this.client.close();this.synthetic.dispose();this.listeners.clear();this.draftWrites.clear();this.state={...this.state,composers:[],viewports:[],pendingSends:[]};}
}
export const createWorkbench=(options:{fixture?:'standard'|'empty'|'community'}={})=>new Workbench(options);
