import type { ChannelProjection, EffectivePermissions, GroupProjection, MemberProjection, OrganizationProjection, PermissionName } from '../../../shared/core-ports/organization';
import type { ConversationProjection, MessageProjection } from '../../../shared/core-ports/workbench-port';
import { createCommunityFixture, type CommunityFixture, type FixtureGrant, type FixtureMessage } from '../../../test-environment/fixtures/community';

type AdmittedEvent=FixtureMessage&{state?:MessageProjection['state'];operationId?:string;operationHandle?:string;sentAt?:number;quote?:MessageProjection['quote']};
const permissions: readonly PermissionName[]=['metadata','read','send','viewMembers','manageMembers','managePolicy'];
export type OrganizationTestAction =
  | {type:'switch-principal';principalId:string}
  | {type:'revoke-channel';channelId:string;principalId?:string};
export interface OrganizationTestControl { dispatch(action:OrganizationTestAction):Promise<void>; }

/** In-memory Owner test authority. Its grants are intentionally independent per DAG. */
export class SyntheticOrganizationAuthority {
  private principalId='alex';
  private revision=1;
  private currentGroupId:string|null=null;
  private currentSpaceId:string|null=null;
  private outgoing:AdmittedEvent[]=[];
  private readonly preferences=new Map<string,{pinned?:boolean;archived?:boolean;muted?:boolean}>();
  constructor(private readonly fixture:CommunityFixture=createCommunityFixture()){}
  get principal(){return this.fixture.principals[this.principalId]!;}
  private decision(kind:'group'|'channel'|'sovereign',id:string,grant:FixtureGrant|undefined):EffectivePermissions {
    return Object.fromEntries(permissions.map(permission=>{
      const allowed=!!grant?.permissions.includes(permission)&&(permission==='metadata'||!!grant.joined)&&(kind!=='group'||permission!=='send');
      const reason=allowed?'Explicit permission from this object’s synthetic authority.':kind==='group'&&permission==='send'?'Groups organize independent Channels and have no message timeline.':!grant?.joined?'Separate membership in this Channel is required.':permission==='send'?'Your Channel membership does not grant sending.':`Your ${kind==='group'?'Group':'Channel'} role does not grant this operation.`;
      return [permission,{allowed,reason,scope:{kind,id}}];
    })) as unknown as EffectivePermissions;
  }
  private members(grants:Record<string,FixtureGrant|undefined>):readonly MemberProjection[]{
    return Object.entries(grants).filter(([,grant])=>grant?.joined).flatMap(([id,grant])=>{const person=this.fixture.principals[id];const contact=this.fixture.contacts.find(c=>c.id===id);return person||contact?[{id,name:person?.displayName??contact!.name,initials:person?.initials??contact!.initials,role:grant!.role}]:[];});
  }
  projection():OrganizationProjection {
    const groups:GroupProjection[]=this.fixture.groups.filter(g=>g.grants[this.principalId]?.discover).map(g=>{
      const grant=g.grants[this.principalId]!;const effectivePermissions=this.decision('group',g.id,grant);
      return {id:g.id,name:g.name,initials:g.initials,description:g.description,membership:grant.joined?'joined':'not-joined',role:grant.role,effectivePermissions,...(effectivePermissions.viewMembers.allowed?{members:this.members(g.grants)}:{})};
    });
    const visibleGroups=new Set(groups.map(g=>g.id));
    const channels:ChannelProjection[]=this.fixture.channels.filter(c=>c.grants[this.principalId]?.discover).map(c=>{
      const grant=c.grants[this.principalId]!;const effectivePermissions=this.decision('channel',c.id,grant);
      return {id:c.id,groupId:visibleGroups.has(c.groupId)?c.groupId:null,spaceId:visibleGroups.has(c.groupId)?c.spaceId:null,name:c.name,description:c.description,kind:c.kind,membership:grant.joined?'joined':'not-joined',role:grant.role,effectivePermissions,...(effectivePermissions.viewMembers.allowed?{members:this.members(c.grants)}:{})};
    });
    // A Group-local Space may be disclosed by its Group state, without revealing hidden Channel refs/counts.
    const spaces=this.fixture.spaces.filter(s=>visibleGroups.has(s.groupId)).map(s=>({...s,channelIds:(s.channelIds??this.fixture.channels.filter(c=>c.spaceId===s.id).map(c=>c.id)).filter(id=>channels.some(c=>c.id===id&&c.groupId===s.groupId)),authority:'group-local-display-only' as const}));
    const contacts=this.fixture.contacts.filter(c=>c.accounts.includes(this.principalId)&&c.id!==this.principalId).map(c=>({id:c.id,name:c.name,initials:c.initials,conversationId:c.conversationId,canStart:{allowed:true,reason:'An existing Sovereign room is explicitly authorized by the synthetic account Owner.',scope:{kind:'sovereign' as const,id:c.conversationId}}}));
    return {authority:'synthetic-unverified',revision:this.revision,currentGroupId:this.currentGroupId,currentSpaceId:this.currentSpaceId,principal:{...this.principal},groups,spaces,channels,contacts};
  }
  canRead(id:string):boolean {return this.projection().channels.some(c=>c.id===id&&c.effectivePermissions.read.allowed)||this.projection().contacts.some(c=>c.conversationId===id&&c.canStart.allowed);}
  canSend(id:string):boolean {return this.projection().channels.some(c=>c.id===id&&c.effectivePermissions.send.allowed)||this.projection().contacts.some(c=>c.conversationId===id&&c.canStart.allowed);}
  selectIndependentChannels():void {this.currentGroupId=null;this.currentSpaceId=null;}
  selectGroup(id:string):void {if(!this.projection().groups.some(g=>g.id===id&&g.effectivePermissions.read.allowed))throw Error('V24_ADMISSION_DENIED: This organization is not authorized.');this.currentGroupId=id;this.currentSpaceId=null;}
  selectSpace(groupId:string,spaceId:string|null):void {
    if(!this.projection().groups.some(g=>g.id===groupId&&g.effectivePermissions.read.allowed)||spaceId!==null&&!this.projection().spaces.some(s=>s.id===spaceId&&s.groupId===groupId))throw Error('V24_ADMISSION_DENIED: This display scope is not authorized.');
    this.currentGroupId=groupId;this.currentSpaceId=spaceId;
  }
  selectConversation(id:string):void {
    if(!this.canRead(id))throw Error('V24_ADMISSION_DENIED: This conversation is not authorized.');
    const projection=this.projection();const channel=projection.channels.find(c=>c.id===id);
    const retainedSpace=projection.spaces.find(s=>s.id===this.currentSpaceId&&s.groupId===channel?.groupId&&s.channelIds?.includes(id));
    this.currentGroupId=channel?.groupId??null;this.currentSpaceId=retainedSpace?.id??channel?.spaceId??null;
    const last=this.events().filter(m=>m.conversation===id).at(-1);if(last)this.fixture.lastRead[this.principalId]![id]=last.sequence;
  }
  applyControl(action:OrganizationTestAction):void {
    if(action.type==='switch-principal'){
      if(!Object.hasOwn(this.fixture.principals,action.principalId))throw Error('Unknown isolated test account.');
      this.principalId=action.principalId;this.currentGroupId=null;this.currentSpaceId=null;
    }else{
      const channel=this.fixture.channels.find(c=>c.id===action.channelId);const principal=action.principalId??this.principalId;
      if(!channel||!Object.hasOwn(this.fixture.principals,principal))throw Error('Unknown isolated test authority target.');
      // Revocation removes directory metadata as well as membership. No stale member names remain.
      delete channel.grants[principal];
    }
    this.revision++;
  }
  private readonly queued=new Set<string>();
  prepare(change:import('../../../shared/core-ports/organization-management').OrganizationChange){
    const view=this.projection();
    const scope='scope' in change?change.scope:change.kind==='space-layout'?'group':'channel';
    const id='resourceId' in change?change.resourceId:change.kind==='space-layout'?change.groupId:change.channelId;
    const obj=(scope==='group'?view.groups:view.channels).find(r=>r.id===id);
    if(!obj||obj.membership!=='joined'||!obj.effectivePermissions.read.allowed)return;
    const principal=this.principalId;
    const plan=(detail:string,effect:string,edit:()=>void)=>({scope:scope+' · '+obj.name,detail,effect,apply:()=>{edit();this.revision++;}});
    const text=(s:string,max=256)=>typeof s==='string'&&!!s.trim()&&s.length<=max&&!/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/u.test(s);
    const target=(scope==='group'?this.fixture.groups:this.fixture.channels).find(r=>r.id===id)!;
    if(change.kind==='member-leave'){
      if(obj.effectivePermissions.managePolicy.allowed)return;
      return plan('Leave this '+scope+' only. / 僅退出此項。','Left this scope. / 已退出。',()=>{
        delete target.grants[principal];
        if(scope==='group'&&this.currentGroupId===id){this.currentGroupId=null;this.currentSpaceId=null;}
      });
    }
    // Admission list for this test account and these concrete resources only.
    if(principal!=='alex'||!(scope==='group'&&id==='harbor'||scope==='channel'&&id==='harbor-website'))return;
    if(change.kind==='member-invite'||change.kind==='member-remove'){
      if(!obj.effectivePermissions.manageMembers.allowed||!obj.members)return;
      if(change.kind==='member-invite'){
        const contact=view.contacts.find(c=>c.id===change.accountReference&&c.canStart.allowed);
        if(!contact||obj.members.some(m=>m.id===contact.id))return;
        const key=JSON.stringify([principal,id,change]);
        if(this.queued.has(key))return;
        return plan('Invite / 邀請 · '+contact.name,'Invitation recorded locally. No membership granted. / 已在本機記錄邀請，未授予成員資格。',()=>this.queued.add(key));
      }
      const member=obj.members.find(m=>m.id===change.memberId&&m.id!==principal);
      if(!member||!text(change.reason)||target.grants[member.id]?.permissions.includes('managePolicy'))return;
      return plan('Remove / 移除 · '+member.name+' · '+change.reason,'Removed from this scope only. / 僅從本項移除。',()=>{delete target.grants[member.id];});
    }
    if(!obj.effectivePermissions.managePolicy.allowed)return;
    if(change.kind==='space-layout'){
      const space=this.fixture.spaces.find(s=>s.id===change.spaceId&&s.groupId===id);
      const visible=view.channels.filter(c=>c.groupId===id);
      if(!space||!text(change.name,128)||!Number.isInteger(change.ordering)||Math.abs(change.ordering)>2147483648||change.ordering>2147483647||!Array.isArray(change.channelIds)||new Set(change.channelIds).size!==change.channelIds.length||!change.channelIds.every(ref=>visible.some(c=>c.id===ref)))return;
      const keep=(space.channelIds??this.fixture.channels.filter(c=>c.spaceId===space.id).map(c=>c.id)).filter(ref=>!visible.some(c=>c.id===ref));
      const names=change.channelIds.map(ref=>visible.find(c=>c.id===ref)!.name);
      return plan(space.name+' → '+change.name+' · '+change.ordering+' · '+(names.join(', ')||'∅'),'Space updated. Channel rights unchanged. / 已更新空間，頻道權限不變。',()=>{
        space.name=change.name;
        space.channelIds=[...change.channelIds,...keep];
        const others=this.fixture.spaces.filter(s=>s!==space&&s.groupId===id);
        others.splice(Math.max(0,Math.min(change.ordering,others.length)),0,space);
        this.fixture.spaces=this.fixture.spaces.map(s=>s.groupId===id?others.shift()!:s);
      });
    }
    const channel=this.fixture.channels.find(c=>c.id===id)!;
    if(change.kind==='channel-details'&&text(change.name,128)&&(!change.topic||text(change.topic,1024))){
      return plan(change.name+' · '+change.topic,'Channel details updated. / 已更新頻道資料。',()=>{channel.name=change.name;channel.description=change.topic;});
    }
    if(change.kind==='privacy-proposal'&&['semi-public','group-e2ee'].includes(change.target)&&change.target!==channel.kind&&text(change.reason)){
      const key=JSON.stringify([principal,id,change]);
      if(this.queued.has(key))return;
      return plan(channel.kind+' → '+change.target+' · '+change.reason,'Proposal recorded locally. Privacy did not change. / 已記錄本機提案，保密模式尚未變更。',()=>this.queued.add(key));
    }
    return;
  }
  private events():AdmittedEvent[]{
    const all:AdmittedEvent[]=[...this.fixture.messages,...this.outgoing];
    return all.filter(m=>(m.ownerId===undefined||m.ownerId===this.principalId)&&(m.state===undefined||m.sender===this.principalId||m.state==='send.source-admitted')).sort((a,b)=>a.at-b.at);
  }
  /** Records an actual application submission/result, never a preselected success scenario. */
  recordMessage(message:MessageProjection,sender=this.principalId):void {
    const old=this.outgoing.find(m=>m.id===message.id);
    if(old&&old.sender!==sender)throw Error('Owner record binding mismatch.');
    const privateRoom=this.fixture.contacts.some(c=>c.conversationId===message.conversation);
    const record:AdmittedEvent={id:message.id,conversation:message.conversation,sender,text:message.text,at:message.sentAt??Date.now(),sequence:old?.sequence??Math.max(0,...[...this.fixture.messages,...this.outgoing].filter(m=>m.conversation===message.conversation&&(m.ownerId===undefined||m.ownerId===sender)).map(m=>m.sequence))+1,
      ...(privateRoom?{ownerId:sender}:{}),state:message.state,operationId:message.operationId,operationHandle:message.operationHandle,sentAt:message.sentAt,quote:message.quote?{...message.quote}:undefined};
    this.outgoing=[...this.outgoing.filter(m=>m.id!==record.id),record];
  }
  setPreference(conversationId:string,preference:'pinned'|'archived'|'muted',value:boolean):void {
    if(!this.canRead(conversationId))throw Error('V24_ADMISSION_DENIED: This conversation is not authorized.');
    const key=`${this.principalId}:${conversationId}`;this.preferences.set(key,{...this.preferences.get(key),[preference]:value});
  }
  conversations():ConversationProjection[]{
    const projection=this.projection();
    const palette=['sage','mauve','slate','blue','amber'];
    const items=[...projection.contacts.map((c,i)=>{const record=this.fixture.contacts.find(r=>r.id===c.id)!;return {id:record.conversationId,handle:record.handle,name:record.name,initials:record.initials,kind:'sovereign' as const,subtitle:'Private conversation',hue:palette[i%palette.length]!};}),...projection.channels.filter(c=>c.effectivePermissions.read.allowed).map((c,i)=>({id:c.id,handle:this.fixture.channels.find(r=>r.id===c.id)!.handle,name:c.name,initials:c.name.slice(0,2).toUpperCase(),kind:c.kind,subtitle:c.kind==='semi-public'?'Server-readable Channel':'Encrypted Channel',hue:palette[i%palette.length]!,groupId:c.groupId,spaceId:c.spaceId}))];
    return items.map(c=>{
      const events=this.events().filter(m=>m.conversation===c.id);const last=events.at(-1);const lastRead=this.fixture.lastRead[this.principalId]?.[c.id]??0;
      return {...c,...this.preferences.get(`${this.principalId}:${c.id}`),...(last?.sender===this.principalId&&last.state?{latestSendState:last.state}:{}),unread:events.filter(m=>m.sequence>lastRead&&m.sender!==this.principalId).length,preview:last?.text??'',time:last?new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'UTC'}).format(last.at):'',activityAt:last?.at??0};
    });
  }
  messages():MessageProjection[]{
    const readable=new Set(this.conversations().map(c=>c.id));
    return this.events().filter(m=>readable.has(m.conversation)).map(m=>{
      const person=this.fixture.principals[m.sender];const contact=this.fixture.contacts.find(c=>c.id===m.sender);
      return {id:m.id,conversation:m.conversation,author:person?.displayName??contact?.name??'Member',initials:person?.initials??contact?.initials??'M',text:m.text,time:new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'UTC'}).format(m.at),sentAt:m.at,own:m.sender===this.principalId,...(m.sender===this.principalId&&m.state?{state:m.state,operationId:m.operationId,operationHandle:m.operationHandle,quote:m.quote}:{}),...(m.attachment?{attachment:true}:{})};
    });
  }
  coreConversations(){return this.conversations().map(c=>({handle:c.handle,label:c.name,lastMessageAt:c.activityAt??0,canSend:this.canSend(c.id),text:this.events().filter(m=>m.conversation===c.id).at(-1)?.text??''}));}
}
