import { useMemo, useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';
import type { ProductServices } from '../../../../shared/core-ports/product-services';
import type { FlowRoute, OwnerAction } from '../../../../shared/core-ports/ui-owner';
import type { ChannelProjection, GroupProjection, OrganizationAction } from '../../../../shared/core-ports/organization';
import { OrganizationEditor, type OrganizationEditorSession } from '../features/navigation/OrganizationEditor';
import { ChatView } from '../features/chat/ChatView';
import { FlowPanel, ConsentFacts, RiskDisclosure, CONSENT_ACCEPT } from '../features/flows/FlowPanel';
import { consentIntent, canReviewConsent, reviewConsentMode } from '../features/flows/consent-intent';
import { TrustInspector } from '../features/inspector/TrustInspector';
import { PrimaryNavigation, ConversationList, type ProductSection, type ConversationFilter } from '../features/navigation/ProductNavigation';
import { GroupRail, GroupSidebar, ChannelContext, GroupOverview, CurrentIdentity, AccessDetails, type AccessPage } from '../features/navigation/OrganizationNavigation';
import type { ThemePreference } from '../features/workspace/WorkspacePages';
import { chooseTheme, initialTheme, toggleHighContrast } from '../features/workspace/theme-preference';
import { SecurityHome, SecurityFlow, securityFlowRoutes } from '../features/workspace/SecurityWorkspace';
import { authorizedLocation, disclosedWorkspace, type RememberedChannel } from '../features/navigation/location-memory';
import { SettingsSidebar, PreferencePane, AccountSettings, ConnectionSettings, ClientSettings, type PreferencePage } from '../features/workspace/SettingsWorkspace';
import { Icon, IconButton, Modal, StateBadge } from '../ui/primitives';
import { translate as t, type Locale } from '../ui/catalog';

type Route=FlowRoute|'settings/overview'|'preferences'|'security-home'|'settings/connection'|'settings/account'|'settings/language'|'settings/typing'|'settings/accessibility';
export type ReadingDensity='focused'|'compact';
function useMedia(query:string){
 const [matches,setMatches]=useState(()=>window.matchMedia(query).matches);
 useEffect(()=>{const media=window.matchMedia(query);const update=()=>setMatches(media.matches);media.addEventListener('change',update);update();return()=>media.removeEventListener('change',update);},[query]);
 return matches;
}

/** Product UI depends exclusively on semantic ports. Test controls live in site/demo. */
export default function App({services}:{services:ProductServices}){
 const snapshot=useSyncExternalStore(services.subscribe,services.getSnapshot);
 const owner=useSyncExternalStore(services.owner.subscribe,services.owner.getSnapshot);
 const organization=snapshot.organization;
 const [detailsOpen,setDetailsOpen]=useState(false),[logout,setLogout]=useState(false);
 const [motion,setMotion]=useState<'system'|'reduce'>('system'),[textScale,setTextScale]=useState(100),[listWidth,setListWidth]=useState(312);
 const [connectionChoice,setConnectionChoice]=useState<'local'|'service'>(new URLSearchParams(window.location.search).get('backend')==='service'?'service':'local'),[connectionConfirmed,setConnectionConfirmed]=useState(false);
 const [entry,setEntry]=useState<FlowRoute>('account/login');
 const resizeStart=useRef<{x:number;width:number}|null>(null);
 const navigationTicket=useRef(0),consentTicket=useRef(0),consentReviewActive=useRef(false);
 const [consentPending,setConsentPending]=useState(false);
 const [consentLeaving,setConsentLeaving]=useState(false);
 const rememberedChannels=useRef(new Map<string,RememberedChannel>());
 const rememberedPrivate=useRef<string|null>(null);
 const previousWorkspace=useRef<{section:ProductSection;route:Route}>({section:'chats',route:'conversation'});
 const managementMemory=useRef(new Map<string,OrganizationEditorSession>());
 const navigationLive=(ticket:number,accountEpoch:number)=>ticket===navigationTicket.current&&services.owner.getSnapshot().fence.accountEpoch===accountEpoch&&!services.owner.getSnapshot().faults.locked;
 const [themeState,setThemeState]=useState(initialTheme);
 const theme=themeState.selected;
 const setTheme=(value:ThemePreference)=>setThemeState(current=>chooseTheme(current,value));
 const setHighContrast=(value:boolean)=>setThemeState(current=>toggleHighContrast(current,value));
 const [locale,setLocale]=useState<Locale>(()=>typeof navigator!=='undefined'&&/^zh/i.test(navigator.language)?'zh-Hant':'en');
 const [density,setDensity]=useState<ReadingDensity>('focused');
 const [section,setSection]=useState<ProductSection>('chats');
 const [route,setRoute]=useState<Route>('conversation');
 const [trust,setTrust]=useState(false),[consent,setConsent]=useState<string|null>(null),[checkState,setCheckState]=useState({scope:'',value:false});
 const [trustAxis,setTrustAxis]=useState<string|undefined>();
 const consentBinding=`${owner.fence.accountEpoch}/${owner.fence.contextGeneration}/${owner.fence.disclosureGeneration}/${owner.consent.disclosure?.roomId}/${owner.consent.disclosure?.effectivePrivacyEpoch}/${owner.consent.disclosure?.postureEventId}/${owner.consent.disclosure?.accountId}/${owner.consent.disclosure?.deviceId}/${owner.consent.disclosure?.operator}/${owner.consent.disclosure?.recipientScope}/${owner.consent.disclosure?.reason}/${owner.consent.disclosure?.revision}`;
 const checked=checkState.scope===consentBinding&&checkState.value;
 const activeConsentIntent=consent?consentIntent(snapshot,owner,consent):undefined;
 const consentAcknowledged=Boolean(activeConsentIntent&&reviewConsentMode(activeConsentIntent,snapshot,owner)==='acknowledged');
 const setChecked=(value:boolean)=>setCheckState({scope:consentBinding,value});
 const [search,setSearch]=useState(''),[filter,setFilter]=useState<ConversationFilter>('all');
 const opened=useRef(false);
 useEffect(()=>{
  const pointer=()=>{document.documentElement.dataset.lastInput='pointer';};
  const key=()=>{delete document.documentElement.dataset.lastInput;};
  document.addEventListener('pointerdown',pointer,true);document.addEventListener('keydown',key,true);
  return()=>{document.removeEventListener('pointerdown',pointer,true);document.removeEventListener('keydown',key,true);};
 },[]);
 const [listVisible,setListVisible]=useState(()=>window.matchMedia('(max-width: 799px)').matches);
 const [help,setHelp]=useState(false),[identity,setIdentity]=useState(false),[newChat,setNewChat]=useState(false),[contactQuery,setContactQuery]=useState('');
 const [access,setAccess]=useState<{kind:'group'|'channel';id:string;page?:AccessPage}|null>(null);
 const previousPairing=useRef(owner.pairing.stage);
 const [toast,setToast]=useState(''),[shortcut,setShortcut]=useState<'enter'|'mod-enter'>('enter');
 const searchRef=useRef<HTMLInputElement>(null);
 const narrow=useMedia('(max-width: 799px)'),systemDark=useMedia('(prefers-color-scheme: dark)');
 const chatSection=section==='chats'||section==='spaces';
 const currentChannel=organization?.channels.find(c=>c.id===snapshot.selected);
 const resource:GroupProjection|ChannelProjection|undefined=access?.kind==='group'?organization?.groups.find(g=>g.id===access.id):organization?.channels.find(c=>c.id===access?.id);
 const modalActive=Boolean(consent||consentPending||help||identity||newChat||access||detailsOpen||logout||trust);
 const closeConsent=useCallback(()=>{consentTicket.current++;consentReviewActive.current=false;setConsentPending(false);setConsent(null);setChecked(false);},[]);
 const closeHelp=useCallback(()=>setHelp(false),[]);
 const closeIdentity=useCallback(()=>setIdentity(false),[]);
 const closeNewChat=useCallback(()=>{setNewChat(false);setContactQuery('');},[]);
 const closeAccess=useCallback(()=>setAccess(null),[]);
 useEffect(()=>{void services.initialize();const timer=setInterval(()=>{services.owner.tick();services.advance();},250);return()=>clearInterval(timer);},[services]);
 useEffect(()=>{document.documentElement.dataset.theme=theme==='system'?(systemDark?'dark':'light'):theme;document.documentElement.lang=locale;document.documentElement.dataset.motion=motion;document.documentElement.dataset.textScale=String(textScale);document.documentElement.style.fontSize=`${textScale}%`;},[theme,locale,systemDark,motion,textScale]);
 useEffect(()=>setChecked(false),[owner.fence.contextGeneration,owner.consent.channel]);
 useEffect(()=>{if(!toast||modalActive)return;const timer=setTimeout(()=>setToast(''),6000);return()=>clearTimeout(timer);},[toast,modalActive]);
 useEffect(()=>{if(owner.faults.locked){managementMemory.current.clear();rememberedChannels.current.clear();rememberedPrivate.current=null;previousWorkspace.current={section:'chats',route:'conversation'};setDetailsOpen(false);setLogout(false);closeConsent();setTrust(false);setIdentity(false);setNewChat(false);setAccess(null);setHelp(false);}},[owner.faults.locked,closeConsent]);
 // A changed principal or authorization generation must never retain a stale member/dialog projection.
 useLayoutEffect(()=>{managementMemory.current.clear();rememberedChannels.current.clear();rememberedPrivate.current=null;previousWorkspace.current={section:'chats',route:'conversation'};setDetailsOpen(false);setLogout(false);setAccess(null);setNewChat(false);setIdentity(false);setHelp(false);closeConsent();setSearch('');setContactQuery('');setToast('');},[organization?.principal.accountId,organization?.principal.deviceId,owner.fence.disclosureGeneration,closeConsent]);
 // Account identity changes reset navigation to the currently disclosed Owner selection before paint.
 useLayoutEffect(()=>{
  navigationTicket.current++;
  const workspace=disclosedWorkspace(services.getSnapshot());
  setSection(workspace.section);setRoute(workspace.route);setListVisible(narrow);setTrust(false);setFilter('all');
  previousWorkspace.current=workspace;
 },[organization?.principal.accountId,organization?.principal.deviceId,owner.fence.accountEpoch]);
 useEffect(()=>{
   if(owner.pairing.stage==='active'&&previousPairing.current!=='active'&&owner.session.status==='unlocked')
     setToast(t(locale,'Device linked. Its observation period has started.','已連結裝置，觀察期已開始。'));
   previousPairing.current=owner.pairing.stage;
 },[owner.pairing.stage,owner.session.status,locale]);
 useEffect(()=>{if(access&&!resource)setAccess(null);},[access,resource]);
 useEffect(()=>{const listener=(event:KeyboardEvent)=>{
  if(event.isComposing||event.defaultPrevented||owner.faults.locked||document.querySelector('[aria-modal="true"]'))return;
  if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){event.preventDefault();if(!chatSection){returnToConversation();setSearch('');}setListVisible(true);requestAnimationFrame(()=>searchRef.current?.focus());}
  if(event.key==='Escape'&&chatSection){
   if(route==='attachment'||route==='conversation/settings'){event.preventDefault();returnToConversation();}
   else if(narrow)setListVisible(true);
  }
 };document.addEventListener('keydown',listener);return()=>document.removeEventListener('keydown',listener);},[owner.faults.locked,narrow,chatSection,route]);
 // A first-entry disclosure starts when the authorized selection is rendered, not after history I/O.
 // Delaying it until message.read completes lets it race with a user's first Review click.
 useLayoutEffect(()=>{
  const selected=snapshot.conversations.find(item=>item.id===snapshot.selected);
  if(selected?.kind==='semi-public'&&!consentReviewActive.current&&(!owner.consent.acknowledged||owner.consent.channel!==selected.id))openConsent(selected.id);
 },[snapshot.selected,snapshot.conversations.find(item=>item.id===snapshot.selected)?.kind,owner.fence.accountEpoch,owner.consent.acknowledged]);
 const report=(error:unknown)=>setToast(error instanceof Error?error.message:String(error));
 // Hide the old projection in the same input event, even if the isolated
 // service is queued or unavailable. Only an acknowledged lock permits unlock.
 const [barrier,setBarrier]=useState<'pending'|'unknown'|null>(null);
 const protect=useCallback(async(action:OwnerAction)=>{
  const current=services.owner.getSnapshot().devices.find(d=>d.current);
  const hide=action.type==='session-lock'||action.type==='session-logout'||action.type==='backup-confirm-restore'||
   ((action.type==='device-revoke'||action.type==='device-wipe')&&action.id===current?.id);
  if(!hide)return services.owner.dispatch(action);
  navigationTicket.current++;consentTicket.current++;
  setBarrier('pending');
  try{
   await services.owner.dispatch(action);
   const after=services.owner.getSnapshot();
   setBarrier((action.type==='session-logout'?after.session.status==='logged-out':after.faults.locked&&after.session.status==='locked')?null:'unknown');
  }catch{setBarrier('unknown');}
 },[services]);
 const screenedOwner=useMemo(()=>({...services.owner,dispatch:protect,getSnapshot:services.owner.getSnapshot,subscribe:services.owner.subscribe,tick:services.owner.tick}),[services,protect]);
 const dispatch=(action:OwnerAction)=>void protect(action).catch(report);
 const organize=async(action:OrganizationAction)=>{if(!services.organization)throw Error(t(locale,'Organization Owner is unavailable.','組織 Owner 尚不可用。'));await services.organization.dispatch(action);};
 function navigate(next:Route){rememberLocation();navigationTicket.current++;if(next==='preferences'||next.startsWith('settings/'))setSection('settings');else if(next.startsWith('security/')||next==='security-home'||next.startsWith('backup')||next==='managed/recovery')setSection('security');setRoute(next);setListVisible(false);setTrust(false);}
 function rememberLocation(){
  const current=services.getSnapshot();
  const conversation=current.conversations.find(c=>c.id===current.selected);
  if(conversation?.kind==='sovereign')rememberedPrivate.current=conversation.id;
  const channel=current.organization?.channels.find(c=>c.id===current.selected);
  if(channel?.groupId&&channel.effectivePermissions.read.allowed)rememberedChannels.current.set(channel.groupId,{channelId:channel.id,spaceId:current.organization?.currentSpaceId??channel.spaceId});
  if(chatSection&&['conversation','chats','group/overview','group/space'].includes(route))previousWorkspace.current={section,route};
 }
 function returnToConversation(){
  navigationTicket.current++;
  const prior=previousWorkspace.current;
  setSection(prior.section);setRoute(prior.route);setListVisible(false);setTrust(false);
  requestAnimationFrame(()=>document.querySelector<HTMLElement>(route==='attachment'?'.composer button,.conversation-header .header-actions button[aria-label*=ttachment]':'.conversation-title-button,.group-overview h1,.workspace-main button')?.focus({preventScroll:true}));
 }
 function changeSection(next:ProductSection){
  rememberLocation();navigationTicket.current++;setSection(next);setTrust(false);setSearch('');setListVisible(narrow);
  setRoute(next==='settings'?'settings/overview':next==='security'?'security-home':next==='spaces'?'group/overview':'conversation');
  if(next==='chats'){
   const privateChat=snapshot.conversations.find(c=>c.id===rememberedPrivate.current&&c.kind==='sovereign')??snapshot.conversations.find(c=>c.kind==='sovereign');
   if(privateChat&&privateChat.id!==snapshot.selected)void selectConversation(privateChat.id).then(()=>setListVisible(narrow));
  }
  if(next==='spaces'&&organization&&!organization.currentGroupId&&organization.groups[0])void organize({type:'select-group',groupId:organization.groups[0].id}).catch(report);
 }
 async function selectGroup(id:string){
  rememberLocation();
  const ticket=++navigationTicket.current,epoch=owner.fence.accountEpoch;
  try{await organize({type:'select-group',groupId:id});if(!navigationLive(ticket,epoch))return;setSection('spaces');setRoute('group/overview');setSearch('');setListVisible(false);setTrust(false);closeAccess();}catch(e){if(navigationLive(ticket,epoch))report(e);}
 }
 async function selectSpace(id:string|null){
  const groupId=organization?.currentGroupId;if(!groupId)return;
  const ticket=++navigationTicket.current,epoch=owner.fence.accountEpoch;
  try{await organize({type:'select-space',groupId,spaceId:id});if(!navigationLive(ticket,epoch))return;setRoute('group/overview');setListVisible(false);}catch(e){if(navigationLive(ticket,epoch))report(e);}
 }
 async function selectConversation(id:string,ticket=++navigationTicket.current,epoch=owner.fence.accountEpoch){
  try{await services.selectConversation(id);if(!navigationLive(ticket,epoch)||services.getSnapshot().selected!==id)return;const conversation=services.getSnapshot().conversations.find(c=>c.id===id);if(!conversation)return;
   const current=services.getSnapshot();const channel=current.organization?.channels.find(c=>c.id===id);
   if(conversation.kind==='sovereign')rememberedPrivate.current=id;
   else if(channel?.groupId)rememberedChannels.current.set(channel.groupId,{channelId:id,spaceId:current.organization?.currentSpaceId??channel.spaceId});
   setSection(conversation.kind==='sovereign'?'chats':'spaces');setRoute('conversation');setListVisible(false);setTrust(false);
  }catch(e){if(navigationLive(ticket,epoch))report(e);}
 }
 async function selectChannel(channel:ChannelProjection,spaceId?:string){
  const ticket=++navigationTicket.current,epoch=owner.fence.accountEpoch;
  if(!channel.effectivePermissions.read.allowed){setAccess({kind:'channel',id:channel.id,page:'access'});return;}
  if(spaceId&&channel.groupId){try{await organize({type:'select-space',groupId:channel.groupId,spaceId});}catch(e){if(navigationLive(ticket,epoch))report(e);return;}}
  if(navigationLive(ticket,epoch))void selectConversation(channel.id,ticket,epoch);
 }
 function groupOverview(){navigationTicket.current++;setRoute('group/overview');setListVisible(false);if(organization?.currentGroupId)void organize({type:'select-group',groupId:organization.currentGroupId}).catch(report);}
 function openConsent(id=snapshot.selected){
  const intent=consentIntent(services.getSnapshot(),services.owner.getSnapshot(),id);if(!intent)return;
  const request=++consentTicket.current,navigation=navigationTicket.current;
  consentReviewActive.current=true;
  setChecked(false);
  if(reviewConsentMode(intent,services.getSnapshot(),services.owner.getSnapshot())==='acknowledged'){setConsentPending(false);setConsent(id);return;}
  setConsent(null);setConsentPending(true);
  void services.owner.dispatch({type:'consent-request',channel:id}).then(()=>{
   // The old disclosure is retired normally; only the freshly returned scope can open a new review.
   if(request!==consentTicket.current||navigation!==navigationTicket.current)return;
   if(canReviewConsent(intent,services.getSnapshot(),services.owner.getSnapshot())){setCheckState({scope:'',value:false});setConsent(id);}
  }).catch(error=>{if(request===consentTicket.current&&navigation===navigationTicket.current)report(error);}).finally(()=>{if(request===consentTicket.current){setConsentPending(false);if(!canReviewConsent(intent,services.getSnapshot(),services.owner.getSnapshot()))consentReviewActive.current=false;}});
 }
 async function acceptConsent(){
  if(!checked||!consent||!owner.consent.requested||owner.consent.channel!==consent||!owner.consent.disclosure)return;
  const generation=owner.fence.contextGeneration,channel=consent;await services.owner.dispatch({type:'consent-confirm'});const now=services.owner.getSnapshot();
  if(!now.consent.acknowledged||now.consent.channel!==channel||generation!==now.fence.contextGeneration)throw Error(t(locale,'The current channel did not accept this acknowledgement. Review its latest requirements.','目前頻道未接受此確認，請檢視最新條件。'));
  closeConsent();
 }
 async function leaveConsent(){
  const channel=consent,current=services.owner.getSnapshot();
  if(!channel||consentLeaving)return;
  if(current.consent.channel!==channel)throw Error(t(locale,'This disclosure is no longer current. Open the latest channel details.','此揭露已不再有效，請開啟最新頻道詳情。'));
  const epoch=current.fence.accountEpoch,navigation=navigationTicket.current;
  setConsentLeaving(true);
  try{
   await services.owner.dispatch({type:'consent-leave'});
   if(!navigationLive(navigation,epoch))return;
   const now=services.owner.getSnapshot();
   if(services.getSnapshot().conversations.some(item=>item.id===channel)||now.consent.channel===channel)throw Error(t(locale,'Leaving this channel has not been confirmed. Your access has not been changed by this view.','尚未確認已離開此頻道；此畫面沒有自行變更你的存取權。'));
   closeConsent();groupOverview();
  }finally{setConsentLeaving(false);}
 }
 async function openContact(id:string){const ticket=++navigationTicket.current,epoch=owner.fence.accountEpoch;try{await organize({type:'open-contact',contactId:id});if(!navigationLive(ticket,epoch))return;setSection('chats');setRoute('conversation');setListVisible(false);closeNewChat();}catch(e){if(navigationLive(ticket,epoch))report(e);}}
 async function selectIndependent(){const ticket=++navigationTicket.current,epoch=owner.fence.accountEpoch;try{await organize({type:'select-independent-channels'});if(!navigationLive(ticket,epoch))return;setSection('spaces');setRoute('group/overview');setListVisible(narrow);setSearch('');}catch(e){if(navigationLive(ticket,epoch))report(e);}}
 function conversationDetails(page:AccessPage='members'){if(currentChannel)setAccess({kind:'channel',id:currentChannel.id,page});else setDetailsOpen(true);}
 useEffect(()=>{
  if(route==='settings/connection')return;
  setConnectionConfirmed(false);
  setConnectionChoice(new URLSearchParams(window.location.search).get('backend')==='service'?'service':'local');
 },[route]);
 useLayoutEffect(()=>{
  if(owner.faults.locked||owner.session.status!=='unlocked'||document.querySelector('[aria-modal=true]'))return;
  const focus=(selector:string)=>document.querySelector<HTMLElement>(selector)?.focus({preventScroll:true});
  if(narrow&&listVisible){
   opened.current=true;
   const active=document.querySelector<HTMLElement>('.channel-row.selected,.conversation-row.selected,.settings-navigation [aria-current=page]');
   if(!navigationTicket.current&&document.activeElement===document.body)return;
   if(active){active.focus({preventScroll:true});active.scrollIntoView({block:'nearest'});}
   else focus('.list-search input,.settings-navigation button');
   return;
  }
  if(route==='conversation'||route==='chats'){
   if(narrow&&opened.current&&navigationTicket.current)focus('.conversation-title-button');
   return;
  }
  const main=document.querySelector<HTMLElement>('.workspace-main');
  if(!main)return;
  main.scrollTop=0;
  const title=main.querySelector<HTMLElement>('h1,h2,.route-toolbar button');
  if(title){if(!title.matches('button'))title.tabIndex=-1;title.focus({preventScroll:true});}
 },[route,section,chatSection,listVisible,narrow,owner.session.status,owner.faults.locked]);

 const closeLabel=t(locale,'Close','關閉');
 const inspector=<TrustInspector snapshot={owner} locale={locale} initialAxis={trustAxis} onClose={()=>setTrust(false)} onDevices={()=>{setTrust(false);setSection('security');navigate('security/devices');}} onConnection={()=>{setTrust(false);setSection('settings');navigate('settings/connection');}} onClient={()=>{setTrust(false);setSection('settings');navigate('settings/client');}}/>;
 const boundary=<div className="demo-boundary" role="note"><Icon name="lab" size={17}/><strong>僅供演示／測試 · TEST ONLY <small>· D04 {t(locale,'Preview','候選')}</small></strong><span>{t(locale,'Synthetic data · Do not enter real accounts, recovery phrases, keys or private files.','合成資料 · 請勿輸入真實帳號、助記詞、密鑰或私人檔案。')}</span><IconButton icon="info" label={t(locale,'About this environment','關於此環境')} onClick={()=>setHelp(true)}/></div>;
 const remembered=organization?.currentGroupId?authorizedLocation(organization,organization.currentGroupId,rememberedChannels.current.get(organization.currentGroupId)):undefined;
 const identityFooter=organization?<CurrentIdentity organization={organization} locale={locale} onIdentity={()=>setIdentity(true)}/>:undefined;
 function privateDetails(){
   const c=snapshot.conversations.find(c=>c.id===snapshot.selected);
   return <div className="content-page task-page"><h1>{c?.name??t(locale,'Conversation','對話')}</h1><StateBadge id={c?.kind==='sovereign'?'content.sovereign':c?.kind==='semi-public'?'content.semi-public':'content.group-e2ee'} locale={locale}/><p className="context-explanation">{t(locale,'Private conversations are separate from Groups. Shared Group membership grants no access to this history.','私人對話獨立於群組；共同群組成員資格不會授予此歷史的存取權。')}</p>{c&&services.organization&&<section className="settings-section"><h2>{t(locale,'Organize this conversation','整理此對話')}</h2>{(['pinned','archived','muted'] as const).map((preference,i)=><label className="setting-row" key={preference}><span>{t(locale,['Pin to top','Archive conversation','Mute in this session'][i]!,['置頂','封存對話','在此工作階段靜音'][i]!)}</span><input type="checkbox" checked={Boolean(c[preference])} onChange={e=>void organize({type:'conversation-preference',conversationId:c.id,preference,value:e.target.checked}).catch(report)}/></label>)}<p className="context-explanation">{t(locale,'Session preferences only. They do not alter permissions, delivery or history retention.','僅為工作階段偏好，不改變權限、傳遞或歷史保留。')}</p></section>}<button className="button" onClick={()=>{setDetailsOpen(false);setTrust(true);}}>{t(locale,'View independent trust facts','查看獨立信任事實')}</button></div>;
  }
 function renderRoute(){
  if((route==='group/overview'||route==='group/space')&&organization)return <GroupOverview organization={organization} locale={locale} resume={remembered} onChannel={selectChannel} onSpace={id=>void selectSpace(id)} onManage={page=>{if(organization.currentGroupId)setAccess({kind:'group',id:organization.currentGroupId,page});}}/>;
  if(route==='conversation'||route==='chats')return <div className="chat-with-context"><ChatView port={services} snapshot={snapshot} owner={services.owner} ownerSnapshot={owner} locale={locale} onTrust={()=>{setTrustAxis(undefined);setTrust(v=>!v);}} onAttachment={()=>navigate('attachment')} onSettings={conversationDetails} onConsent={()=>openConsent()} onBack={()=>{setListVisible(true);requestAnimationFrame(()=>searchRef.current?.focus());}} mobile={narrow} sendShortcut={shortcut} onPreference={(preference,value)=>void organize({type:'conversation-preference',conversationId:snapshot.selected,preference,value}).catch(report)}/>{currentChannel&&currentChannel.kind!=='semi-public'&&<ChannelContext channel={currentChannel} locale={locale} onPage={conversationDetails}/>}</div>;
  if(route==='settings/connection')return <ConnectionSettings locale={locale} status={snapshot.connection} choice={connectionChoice} onChoice={setConnectionChoice} confirmed={connectionConfirmed} onConfirmed={setConnectionConfirmed} onReconnect={()=>{const url=new URL(window.location.href);url.searchParams.set('backend',connectionChoice);window.location.assign(url.href);}}/>;
  if(route==='settings/client')return <ClientSettings locale={locale} snapshot={owner} onTrust={()=>setTrust(true)}/>;
  if(route==='security-home')return <SecurityHome locale={locale} snapshot={owner} account={organization?.principal} onNavigate={navigate} onTrust={axis=>{setTrustAxis(axis);setTrust(true);}} onLock={()=>dispatch({type:'session-lock'})}/>;
  const preferencePage:PreferencePage|undefined=route==='preferences'?'appearance':route==='settings/overview'||route==='settings/language'||route==='settings/typing'?'general':route==='settings/accessibility'?'accessibility':undefined;
  if(preferencePage)return <PreferencePane key={preferencePage} page={preferencePage} locale={locale} theme={theme} systemTheme={systemDark?'dark':'light'} shortcut={shortcut} density={density} textScale={textScale} motion={motion} onTheme={setTheme} onHighContrast={setHighContrast} onLocale={setLocale} onShortcut={setShortcut} onDensity={setDensity} onScale={setTextScale} onMotion={setMotion} onNavigate={value=>navigate(value as Route)}/>;
  if(route==='settings/account')return <AccountSettings locale={locale} organization={organization} onIdentity={()=>setIdentity(true)} onDevices={()=>navigate('security/devices')} onRecovery={()=>navigate('account/recover')} onLock={()=>dispatch({type:'session-lock'})} onLogout={()=>setLogout(true)}/>;
  if(securityFlowRoutes.includes(route as FlowRoute)&&(route!=='account/login'||section==='security'))return <SecurityFlow key={owner.fence.accountEpoch} route={route as FlowRoute} owner={screenedOwner} snapshot={owner} locale={locale} onNavigate={navigate} onBack={()=>navigate(section==='settings'?'settings/account':'security-home')}/>;
  if(route==='conversation/settings')return privateDetails();
  return <FlowPanel embedded route={route as FlowRoute} owner={screenedOwner} snapshot={owner} locale={locale}/>;
 }
 if(barrier)return <div className="experience-app">{boundary}<main className="lock-cover">
  <Icon name="lock" size={36}/><h1 role="status">{t(locale,'Content hidden','內容已隱藏')}</h1>
  {barrier==='pending'?<p>{t(locale,'Waiting for confirmation…','等待確認中⋯')}</p>:<>
   <p role="alert">{t(locale,'Result unknown. No operation has been repeated. Request a lock to protect this session.','結果未確認，未重複執行原操作。請要求鎖定以保護此工作階段。')}</p>
   <button className="button primary" onClick={()=>dispatch({type:'session-lock'})}>{t(locale,'Request session lock','要求鎖定工作階段')}</button>
  </>}
 </main></div>;
 if(owner.session.status==='logged-out'||owner.session.status==='bootstrap')return <div className="experience-app product-ui account-entry">{boundary}<header className="account-entry-heading"><img src="/assets/original/brand/logo-mark.svg" alt=""/><h1>EpoCanvas</h1><p>{t(locale,'Make room for good conversations.','為好的交流，留一個空間。')}</p></header>{owner.session.status==='bootstrap'?<SecurityFlow key={owner.fence.accountEpoch} route="account/login" owner={screenedOwner} snapshot={owner} locale={locale} onNavigate={()=>{}} onBack={()=>setEntry('account/login')}/>:<><nav aria-label={t(locale,'Account actions','帳號操作')} className="space-tabs">{(['account/login','account/create','account/recover'] as const).map((item,i)=><button key={item} aria-current={entry===item?'page':undefined} onClick={()=>setEntry(item)}>{t(locale,['Sign in','Create identity','Recover account'][i]!,['登入','建立身分','復原帳號'][i]!)}</button>)}</nav>{entry==='account/create'&&owner.session.status==='logged-out'?<section className="entry-start"><h2>{t(locale,'Create an identity','建立身分')}</h2><p>{t(locale,'Practice recording and checking the recovery labels in a fresh, empty session. This closes the signed-out view. No account, credential or recovery key will be created.','在新的空白工作階段，練習記錄並核對復原標籤。目前的登出畫面會關閉，不會建立帳號、憑證或復原金鑰。')}</p><a className="button primary" href={'?entry=create&fixture=empty&lang='+locale}>{t(locale,'Start identity practice','開始身分建立練習')}</a></section>:securityFlowRoutes.includes(entry)?<SecurityFlow key={owner.fence.accountEpoch} route={entry} owner={screenedOwner} snapshot={owner} locale={locale} onNavigate={setEntry} onBack={()=>setEntry('account/login')}/>:<FlowPanel embedded route={entry} owner={screenedOwner} snapshot={owner} locale={locale}/>}</>}</div>;
 if(owner.faults.locked)return <div className="experience-app">{boundary}<main className="lock-cover"><Icon name="lock" size={38}/><h1>{t(locale,'Your session is locked','工作階段已鎖定')}</h1><p>{t(locale,'Disclosed content has been withdrawn. Operating-system unlock alone does not unlock this session.','已撤下揭露內容，解鎖作業系統不會自動解鎖此工作階段。')}</p><button autoFocus className="button primary" onClick={()=>dispatch({type:'session-unlock'})}>{t(locale,'Unlock session','解鎖工作階段')}</button><small>{t(locale,'Synthetic identity · native protection unqualified','合成身分 · 原生保護未合格')}</small></main></div>;
 return <div className={`experience-app product-ui platform-web ${narrow?'single-pane':''}`} data-area={section} data-density={density} style={{'--sidebar-width':`${listWidth}px`} as CSSProperties}>

  {boundary}
  {(owner.faults.crl==='expired'||owner.faults.policy==='stale'||!['test-only','installation-verified'].includes(owner.faults.release))&&<div className="active-trust-alert" role="status"><Icon name="alert" size={18}/><span>{owner.faults.crl==='expired'&&<strong>{t(locale,'Layer 0: revocation information expired.','Layer 0：撤銷資訊已過期。')}</strong>}{owner.faults.policy==='stale'&&<strong>{t(locale,'Policy: reconciliation required before sending.','政策：傳送前需要核對。')}</strong>}{!['test-only','installation-verified'].includes(owner.faults.release)&&<strong>{t(locale,`Client release: ${owner.faults.release}.`,`客戶端發行：${owner.faults.release}。`)}</strong>}</span><button className="text-button" onClick={()=>setTrust(true)}>{t(locale,'Review details','檢視詳情')}</button></div>}
  <main className="app-stage"><div className={`workspace-shell ${chatSection?'has-conversations':''} ${narrow&&listVisible?'show-list':'show-detail'}`}>
   {organization?<GroupRail organization={organization} section={section} locale={locale} onSection={changeSection} onGroup={id=>void selectGroup(id)} onOtherChannels={()=>void selectIndependent()} onAbout={()=>setHelp(true)} onIdentity={()=>setIdentity(true)}/>:<PrimaryNavigation engineering={false} section={section} locale={locale} onSection={changeSection}/>}
   {chatSection&&(!narrow||listVisible)&&(section==='spaces'&&organization?<GroupSidebar organization={organization} snapshot={snapshot} locale={locale} search={search} onSearch={setSearch} onOverview={groupOverview} onChannel={selectChannel} onSpace={id=>void selectSpace(id)} searchRef={searchRef} onIdentity={()=>setIdentity(true)}/>:<ConversationList snapshot={snapshot} locale={locale} scope="chats" search={search} onSearch={setSearch} filter={filter} onFilter={setFilter} onSelect={id=>void selectConversation(id)} onSpaceOverview={groupOverview} searchRef={searchRef} onNew={organization?()=>setNewChat(true):undefined} footer={identityFooter}/>)}
   {!chatSection&&(!narrow||listVisible)&&<SettingsSidebar values={{theme,shortcut,density,textScale}} locale={locale} section={section==='security'?'security':'settings'} route={route} onNavigate={value=>navigate(value as Route)} onBack={returnToConversation} identity={identityFooter}/>}
   {chatSection&&!narrow&&<div className="sidebar-resizer" role="separator" tabIndex={0} aria-label={t(locale,'Conversation list width','對話清單寬度')} aria-orientation="vertical" aria-valuemin={280} aria-valuemax={440} aria-valuenow={listWidth} onKeyDown={e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();setListWidth(v=>e.key==='Home'?280:e.key==='End'?440:Math.max(280,Math.min(440,v+(e.key==='ArrowLeft'?-16:16))));}}} onPointerDown={e=>{resizeStart.current={x:e.clientX,width:listWidth};e.currentTarget.setPointerCapture(e.pointerId);}} onPointerMove={e=>{if(resizeStart.current)setListWidth(Math.max(280,Math.min(440,resizeStart.current.width+e.clientX-resizeStart.current.x)));}} onPointerUp={()=>{resizeStart.current=null;}} onPointerCancel={()=>{resizeStart.current=null;}}/>}
   {!(narrow&&listVisible)&&<div className="workspace-main" data-view={route}>{chatSection&&!['conversation','chats','group/overview','group/space'].includes(route)&&<div className="route-toolbar"><button className="text-button" onClick={returnToConversation}><Icon name="chevron-left"/>{t(locale,'Back to conversation','返回對話')}</button></div>}{narrow&&!chatSection&&<div className="route-toolbar"><button className="text-button" onClick={()=>setListVisible(true)}><Icon name="chevron-left"/>{section==='security'?t(locale,'Security','安全'):t(locale,'Settings','設定')}</button></div>}{narrow&&section==='spaces'&&(route==='group/overview'||route==='group/space')&&<button className="mobile-channel-back text-button" onClick={()=>setListVisible(true)}><Icon name="chevron-left"/>{t(locale,'Channels','頻道')}</button>}{renderRoute()}</div>}

  </div></main>
  {trust&&<Modal variant="drawer" feedback={toast} title={t(locale,'Verification details','驗證詳情')} closeLabel={closeLabel} onClose={()=>setTrust(false)}>{inspector}</Modal>}
  {access&&<Modal variant="drawer" feedback={toast} title={resource?.name??t(locale,'Access withdrawn','存取權已撤回')} closeLabel={closeLabel} onClose={closeAccess}>{resource?<AccessDetails key={`${resource.id}:${access.page??'members'}`} resource={resource} locale={locale} initialPage={access.page} management={organization&&<OrganizationEditor key={`${owner.fence.accountEpoch}:${owner.fence.disclosureGeneration}:${organization.revision}:${resource.id}`} resource={resource} organization={organization} locale={locale} fence={owner.fence} port={services.management} memory={managementMemory.current}/>}/>:<p>{t(locale,'This resource is no longer disclosed to the current account.','目前帳號已無權查看此項目。')}</p>}</Modal>}
  {detailsOpen&&snapshot.conversations.some(c=>c.id===snapshot.selected)&&<Modal variant="drawer" feedback={toast} title={t(locale,'Conversation details','對話詳情')} closeLabel={closeLabel} onClose={()=>setDetailsOpen(false)}>{privateDetails()}</Modal>}
  {logout&&<Modal title={t(locale,'Sign out of this account?','登出此帳號？')} closeLabel={t(locale,'Cancel','取消')} onClose={()=>setLogout(false)}><p>{t(locale,'This session will lock and disclosed content will be removed. Unsaved text in this session will be cleared.','此工作階段會鎖定並撤下已揭露內容，尚未儲存的文字會清除。')}</p><div className="button-row"><button className="button" onClick={()=>setLogout(false)}>{t(locale,'Cancel','取消')}</button><button className="button danger" onClick={()=>dispatch({type:'session-logout'})}>{t(locale,'Sign out','登出')}</button></div></Modal>}
  {identity&&<Modal feedback={toast} title={t(locale,'Your account & current device','你的帳號與目前設備')} closeLabel={closeLabel} onClose={closeIdentity}>{organization?<><div className="identity-heading"><span className="avatar" data-face={organization.principal.accountId}>{organization.principal.initials}</span><h2>{organization.principal.displayName}</h2></div><dl className="identity-facts"><dt>{t(locale,'Account','帳號')}</dt><dd>{organization.principal.accountId}</dd><dt>{t(locale,'Current device','目前設備')}</dt><dd>{organization.principal.deviceName}</dd><dt>{t(locale,'Device reference','設備參照')}</dt><dd>{organization.principal.deviceId}</dd><dt>{t(locale,'Authority','權限來源')}</dt><dd>{organization.authority==='synthetic-unverified'?t(locale,'Synthetic account · unverified','合成帳號 · 未驗證'):organization.authority}</dd></dl><p className="context-explanation">{t(locale,'Roles belong to the selected Group or Channel. There is no account-wide administrator shortcut.','角色屬於所選群組或頻道，不存在跨帳號範圍的管理員捷徑。')}</p></>:<p>{owner.session.account}</p>}<div className="button-row"><button className="button" onClick={()=>{closeIdentity();setSection('security');navigate('security/devices');}}>{t(locale,'Manage devices','管理設備')}</button><button className="button" onClick={()=>dispatch({type:'session-lock'})}><Icon name="lock"/>{t(locale,'Lock session','鎖定工作階段')}</button></div></Modal>}
  {newChat&&organization&&<Modal feedback={toast} title={t(locale,'New private chat','新增私人對話')} closeLabel={closeLabel} onClose={closeNewChat}><p>{t(locale,'Choose an authorized contact. Joining a Group does not create a private conversation with its members.','選擇已授權的聯絡人；加入群組不會自動建立與其成員的私人對話。')}</p><label className="list-search"><Icon name="search" size={18}/><input autoFocus type="search" aria-label={t(locale,'Search authorized contacts','搜尋已授權聯絡人')} value={contactQuery} onChange={e=>setContactQuery(e.target.value)} placeholder={t(locale,'Name','姓名')}/></label><div className="contact-directory">{organization.contacts.filter(c=>c.name.toLocaleLowerCase(locale).includes(contactQuery.toLocaleLowerCase(locale))).map(c=><button key={c.id} disabled={!c.canStart.allowed} onClick={()=>void openContact(c.id)} title={c.canStart.reason}><span className="avatar" data-face={c.id}>{c.initials}</span><span><strong>{c.name}</strong><small>{c.canStart.allowed?(c.conversationId?t(locale,'Open private conversation','開啟私人對話'):t(locale,'Start authorized conversation','建立已授權對話')):c.canStart.reason}</small></span><Icon name={c.canStart.allowed?'chevron-right':'lock'} size={18}/></button>)}</div>{!organization.contacts.some(c=>c.name.toLocaleLowerCase(locale).includes(contactQuery.toLocaleLowerCase(locale)))&&<p role="status">{t(locale,'No authorized contacts match this search.','沒有符合搜尋條件的已授權聯絡人。')}</p>}</Modal>}
  {consentPending&&<Modal title={t(locale,'Preparing privacy details','正在準備隱私詳情')} closeLabel={t(locale,'Cancel','取消')} onClose={closeConsent}><p role="status">{t(locale,'Checking the current channel and its disclosure.','正在檢查目前頻道與風險揭露。')}</p></Modal>}
  {consent&&<Modal feedback={toast} title={consentAcknowledged?t(locale,'Channel privacy disclosure','頻道隱私揭露'):t(locale,'Review this channel’s privacy','檢視此頻道的隱私範圍')} onClose={closeConsent} closeLabel={closeLabel}>
   <div className="consent-heading"><Icon name="server-readable" size={24}/><div><strong>{snapshot.conversations.find(item=>item.id===consent)?.name}</strong><StateBadge id="content.semi-public" locale={locale}/></div></div>
   {consentAcknowledged&&<div className="consent-acknowledged" role="status"><Icon name="check" size={20}/><span>{t(locale,'Acknowledged for this channel and device. Reviewing these details does not change your acknowledgement.','已確認此頻道與設備的風險；檢視詳情不會變更既有確認。')}</span></div>}
   <RiskDisclosure locale={locale}/><ConsentFacts snapshot={owner} locale={locale} accountName={organization?.principal.accountId===owner.consent.disclosure?.accountId?organization?.principal.displayName:undefined} channelName={snapshot.conversations.find(item=>item.id===consent)?.name}/>
   <p className="consent-scope-note">{t(locale,'This acknowledgement applies only to this channel, device and generation.','此同意只適用於此頻道、設備與世代。')}</p>
   {!consentAcknowledged&&<label className="checkbox-label"><input type="checkbox" checked={checked} disabled={consentLeaving} onChange={e=>setChecked(e.target.checked)}/><span>{t(locale,'I understand that the server can read new messages.','我了解伺服器可以讀取新訊息。')}</span></label>}
   <div className="consent-actions">
    <button className="button danger" disabled={consentLeaving} aria-busy={consentLeaving} onClick={()=>void leaveConsent().catch(report)}>{consentLeaving?t(locale,'Leaving…','正在離開…'):t(locale,'Leave this channel','離開此頻道')}</button>
    {consentAcknowledged?<button className="button primary" onClick={closeConsent}>{t(locale,'Done','完成')}</button>:<button className="button primary consent-accept" disabled={consentLeaving||!checked||!owner.consent.requested||owner.consent.channel!==consent||!owner.consent.disclosure} onClick={()=>void acceptConsent().catch(report)}>{CONSENT_ACCEPT}{locale==='en'&&<small>Accept & continue</small>}</button>}
   </div>
   {!consentAcknowledged&&<button className="text-button" onClick={closeConsent}>{t(locale,'Continue reading only','僅維持唯讀')}</button>}
  </Modal>}
  {help&&<Modal title={t(locale,'About this environment','關於此環境')} onClose={closeHelp} closeLabel={closeLabel}><h2>EpoCanvas V8 · Product 2.2.0</h2><p>{t(locale,'This is the actual Web product UI using an isolated test backend. Accounts, permissions, messages and trust facts in this environment are synthetic. No real encryption is performed.','此為實際 Web 產品 UI，接上隔離測試後端；此環境的帳號、權限、訊息與信任事實為合成資料，不進行真實加密。')}</p><p>version27 / r29 · Web: TEST ONLY · Native security: UNQUALIFIED</p><div className="button-row"><button className="button" onClick={()=>{setHelp(false);navigate('settings/client')}} disabled={owner.session.status!=='unlocked'||!!barrier}>{t(locale,'About this build','關於此建置')}</button><a className="button" href="/web/build-identity.json" download>{t(locale,'Verification evidence','驗證證據')}</a></div></Modal>}
  {toast&&!modalActive&&<div className="toast" role="status"><Icon name="info" size={18}/><span>{toast}</span><button onClick={()=>setToast('')} aria-label={t(locale,'Dismiss','關閉通知')}>×</button></div>}
 </div>;
}
