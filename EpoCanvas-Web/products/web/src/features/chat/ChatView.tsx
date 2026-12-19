import { createPortal } from "react-dom";
import { Fragment, useEffect, useLayoutEffect, useRef, useState, type ReactNode, type TouchEvent } from 'react';
import type { WorkbenchPort, WorkbenchSnapshot, MessageProjection } from '../../../../../shared/core-ports/workbench-port';
import type { OwnerSnapshot, UiOwnerPort } from '../../../../../shared/core-ports/ui-owner';
import { ActionMenu } from '../../ui/ActionMenu';
import { Icon, IconButton, Modal, StateBadge } from '../../ui/primitives';
import { translate as t, type Locale } from '../../ui/catalog';
import { messageDay, continuesMessage, dateLabel } from './timeline';
import { localClockTime, localDateTime, timestampISO } from '../../../../../shared/presentation/local-time';
import { permissionReason } from '../../ui/organization-copy';
export interface ChatProps { port:WorkbenchPort; snapshot:WorkbenchSnapshot; owner:UiOwnerPort; ownerSnapshot:OwnerSnapshot; locale:Locale; onTrust:()=>void; onAttachment:()=>void; onSettings:(page?:'members'|'access'|'manage')=>void; onConsent:()=>void; onBack:()=>void; mobile:boolean; sendShortcut?:'enter'|'mod-enter'; onPreference?:(preference:'pinned'|'archived'|'muted',value:boolean)=>void; }
type Quote = NonNullable<MessageProjection['quote']>;
export function isComposerSubmitKey(event:{key:string;shiftKey:boolean;ctrlKey:boolean;metaKey:boolean},preference:'enter'|'mod-enter'='enter'):boolean {
  return event.key==='Enter'&&!event.shiftKey&&(preference==='enter'||event.ctrlKey||event.metaKey);
}
export function shouldFollowLatest(atBottom:boolean,newMessageOwn:boolean):boolean{return atBottom||newMessageOwn;}
/** Display the named contract error without importing a transport implementation. */
export function formatUiError(error:unknown):string {
  const code=error!==null&&typeof error==='object'&&'code' in error&&typeof error.code==='string'?error.code:undefined;
  const message=error instanceof Error?error.message:error!==null&&typeof error==='object'&&'message' in error&&typeof error.message==='string'?error.message:String(error);
  return code&&!message.includes(code)?`${code}: ${message}`:message;
}

export function immutableQuote(message: Pick<MessageProjection, 'id'|'author'|'text'>): Readonly<Quote> {
  return Object.freeze({id:message.id,author:message.author,text:message.text});
}
/** The Enter key that finishes IME composition never becomes a second send. */
export function suppressComposerEnter(event:{compositionActive:boolean;isComposing:boolean;legacyKeyCode:number;repeat:boolean;keyCycleBlocked:boolean;lastCompositionEndedAt:number;now:number}):boolean {
  return event.compositionActive||event.isComposing||event.legacyKeyCode===229||event.repeat||event.keyCycleBlocked||(event.lastCompositionEndedAt>0&&event.now-event.lastCompositionEndedAt<180);
}
export function ReadOnlyQuoteCard({quote,locale,onRemove,onJump}:{quote:Readonly<Quote>;locale:Locale;onRemove:()=>void;onJump:()=>void}) {
  return <div className="quote-card" data-testid="readonly-quote"><Icon name="source" size={18}/><button type="button" className="quote-summary" onClick={onJump}><strong>{t(locale,'Replying to','回覆')} {quote.author}</strong><span>{quote.text}</span></button><span className="sr-only">{t(locale,'Read-only quote','唯讀引用')}</span><IconButton icon="close" label={t(locale,'Remove quote','移除引用')} onClick={onRemove}/></div>;
}
function highlighted(text:string,query:string):ReactNode {
  if(!query.trim())return text;
  const index=text.toLocaleLowerCase().indexOf(query.toLocaleLowerCase());
  if(index<0)return text;
  return <>{text.slice(0,index)}<mark>{text.slice(index,index+query.length)}</mark>{text.slice(index+query.length)}</>;
}
interface Swipe {messageId:string;startX:number;startY:number;lastX:number;lastY:number;at:number;}
export function ChatView({port,snapshot,ownerSnapshot,locale,onTrust,onAttachment,onSettings,onConsent,onBack,mobile,sendShortcut='enter',onPreference}:ChatProps){
  const c=snapshot.conversations.find(item=>item.id===snapshot.selected);
  const channel=snapshot.organization?.channels.find(item=>item.id===snapshot.selected);
  const sendPermission=channel?.effectivePermissions.send;
  const group=snapshot.organization?.groups.find(item=>item.id===channel?.groupId);
  const space=snapshot.organization?.spaces.find(item=>item.id===(snapshot.organization?.currentSpaceId??channel?.spaceId)&&item.groupId===channel?.groupId);
  const composition=snapshot.composers.find(item=>item.conversation===snapshot.selected);
  const savedDraft=snapshot.drafts.find(item=>item.conversation===snapshot.selected);
  const text=composition?.text??savedDraft?.text??'';const quote=composition?.quote;
  const busy=snapshot.pendingSends.includes(snapshot.selected);
  const [localError,setLocalError]=useState('');
  const [searchOpen,setSearchOpen]=useState(false);const [query,setQuery]=useState('');const [matchIndex,setMatchIndex]=useState(0);const [swipeArmed,setSwipeArmed]=useState<string|null>(null);
  const [atBottom,setAtBottom]=useState(true);
  const [details,setDetails]=useState<string|null>(null);
  const input=useRef<HTMLTextAreaElement>(null);const composing=useRef(false);const lastComposition=useRef(0);const keyCycleBlocked=useRef(false);
  const timeline=useRef<HTMLDivElement>(null);const nearBottom=useRef(true);
  const searchInput=useRef<HTMLInputElement>(null);const searchButton=useRef<HTMLButtonElement>(null);const swipe=useRef<Swipe|null>(null);const busyRef=useRef(false);const operationToken=useRef(0);const mounted=useRef(true);
  const scope=`${snapshot.selected}/${snapshot.generation}`;
  const scopeRef=useRef(scope);scopeRef.current=scope;
  const localRead=ownerSnapshot.session.status==='unlocked'&&!ownerSnapshot.faults.locked&&ownerSnapshot.faults.release!=='runtime-blocked'&&ownerSnapshot.faults.release!=='unqualified';
  useEffect(()=>{mounted.current=true;return()=>{mounted.current=false;operationToken.current++;};},[]);
  useEffect(()=>{setDetails(null);setLocalError('');setSearchOpen(false);setQuery('');setMatchIndex(0);setSwipeArmed(null);swipe.current=null;busyRef.current=false;operationToken.current++;composing.current=false;keyCycleBlocked.current=false;lastComposition.current=0;},[scope]);
  useEffect(()=>{if(searchOpen)searchInput.current?.focus();},[searchOpen]);
  useLayoutEffect(()=>{const node=input.current;if(node){node.style.height='auto';node.style.height=`${Math.min(144,Math.max(44,node.scrollHeight))}px`;}},[text,scope]);
  const messages=localRead?snapshot.messages.filter(m=>m.conversation===c?.id):[];
  const lastMessage=messages.at(-1);
  const [menu,setMenu]=useState<{id:string;scope:string;x:number;y:number}|null>(null);
  const target=menu?.scope===scope?messages.find(m=>m.id===menu.id):undefined;
  const actions=useRef<HTMLDivElement>(null);
  const closeMenu=(restore=true)=>{
    if(restore&&target)document.getElementById('message-'+target.id)?.focus({preventScroll:true});
    setMenu(null);
  };
  useLayoutEffect(()=>{
    const panel=actions.current;
    if(!panel||!menu||!target){if(menu)setMenu(null);return;}
    const bounds=panel.getBoundingClientRect();
    panel.style.left=Math.max(8,Math.min(innerWidth-bounds.width-8,menu.x))+'px';
    panel.style.top=Math.max(8,Math.min(innerHeight-bounds.height-8,menu.y))+'px';
    panel.querySelector<HTMLButtonElement>('button:enabled')?.focus({preventScroll:true});
    const outside=(e:Event)=>{if(!panel.contains(e.target as Node))setMenu(null);};
    const hide=()=>setMenu(null);
    document.addEventListener('pointerdown',outside,true);
    document.addEventListener('focusin',outside,true);
    window.addEventListener('resize',hide);
    return()=>{document.removeEventListener('pointerdown',outside,true);document.removeEventListener('focusin',outside,true);window.removeEventListener('resize',hide);};
  },[menu,target?.id,scope]);
  const [located,setLocated]=useState('');
  useEffect(()=>{if(!located)return;const id=setTimeout(()=>setLocated(''),1600);return()=>clearTimeout(id);},[located]);
  function locate(id:string){
    const row=document.getElementById('message-'+id);
    if(!row||!timeline.current?.contains(row)){setLocalError(t(locale,'Original message unavailable in this history.','目前記錄中沒有原訊息。'));return;}
    row.scrollIntoView({block:'center'});row.focus({preventScroll:true});setLocated(id);
  }
  const previousTimeline=useRef({scope,lastId:lastMessage?.id});
  useLayoutEffect(()=>{
    const node=timeline.current;if(!node||!localRead)return;
    const selected=snapshot.selected,generation=snapshot.generation;
    const saved=port.getSnapshot().viewports.find(v=>v.conversation===selected);
    node.scrollTop=saved&&!saved.atBottom?saved.scrollTop:node.scrollHeight;
    nearBottom.current=saved?.atBottom??true;setAtBottom(nearBottom.current);
    previousTimeline.current={scope,lastId:lastMessage?.id};
    return()=>{port.rememberViewport(selected,node.scrollTop,nearBottom.current,generation);};
  },[scope,localRead,port]);
  useLayoutEffect(()=>{
    const node=timeline.current;if(!node||!localRead)return;
    const prior=previousTimeline.current;
    const changed=prior.scope===scope&&prior.lastId!==lastMessage?.id;
    previousTimeline.current={scope,lastId:lastMessage?.id};
    if(changed&&shouldFollowLatest(nearBottom.current,lastMessage?.own??false)){
      node.scrollTop=node.scrollHeight;nearBottom.current=true;setAtBottom(true);
      port.rememberViewport(snapshot.selected,node.scrollTop,true,snapshot.generation);
    }
  },[scope,lastMessage?.id,localRead,port]);
  useEffect(()=>{
    const node=timeline.current;if(!node)return;
    const resize=new ResizeObserver(()=>{if(nearBottom.current)node.scrollTop=node.scrollHeight;});
    resize.observe(node);
    return()=>resize.disconnect();
  },[scope,localRead]);
  const matches=query.trim()?messages.filter(m=>m.text.toLocaleLowerCase().includes(query.toLocaleLowerCase())):[];
  const activeMatch=matches.length?matches[((matchIndex%matches.length)+matches.length)%matches.length]:undefined;
  useEffect(()=>{if(searchOpen&&activeMatch)document.getElementById(`message-${activeMatch.id}`)?.scrollIntoView({block:'center'});},[searchOpen,activeMatch?.id]);
  useEffect(()=>{const key=(event:KeyboardEvent)=>{if(event.isComposing||document.querySelector('[aria-modal="true"]')||!localRead)return;if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='f'){event.preventDefault();setSearchOpen(true);}};document.addEventListener('keydown',key);return()=>document.removeEventListener('keydown',key);},[localRead]);
  function rememberScroll(){const node=timeline.current;if(!node)return;const bottom=node.scrollHeight-node.clientHeight-node.scrollTop<64;nearBottom.current=bottom;setAtBottom(bottom);port.rememberViewport(snapshot.selected,node.scrollTop,bottom,snapshot.generation);}
  function jumpToLatest(){const node=timeline.current;if(!node)return;node.scrollTop=node.scrollHeight;rememberScroll();}
  if(!c||!localRead){
    const release=ownerSnapshot.faults.release,session=ownerSnapshot.session.status;
    const title=!localRead
      ?release==='runtime-blocked'?t(locale,'Runtime integrity is blocked','執行階段完整性已受阻')
      :release==='unqualified'?t(locale,'This client build is unqualified','此客戶端建置尚未合格')
      :ownerSnapshot.faults.locked||session==='locked'?t(locale,'Your local session is locked','本機工作階段已鎖定')
      :session==='bootstrap'?t(locale,'Device pairing is incomplete','設備配對尚未完成')
      :t(locale,'A signed-in local session is required','需要已登入的本機工作階段')
      :t(locale,'No conversation is available','尚無可用對話');
    const reason=!localRead
      ?release==='runtime-blocked'?t(locale,'The client release owner has blocked runtime integrity. Conversation content stays unavailable until that restriction is resolved. Review the client release fact for its current scope.','客戶端發行 Owner 已封鎖執行階段完整性。在此限制解除前，不提供對話內容。請檢視客戶端發行事實及其目前適用範圍。')
      :release==='unqualified'?t(locale,'This build has not been qualified by the client release owner. Conversation content is not disclosed. Review the release requirement; this demo cannot grant itself qualification.','此建置尚未通過客戶端發行 Owner 的資格要求，因此不揭露對話內容。請檢視發行要求；此演示不能自行授予資格。')
      :ownerSnapshot.faults.locked||session==='locked'?t(locale,'Conversation content has been withdrawn from this locked session. A local-owner unlock is required before it can be shown again.','對話內容已從鎖定的工作階段撤下。再次顯示前，必須由本機 Owner 解鎖。')
      :session==='bootstrap'?t(locale,'This restricted bootstrap session does not authorize conversation access. Complete the existing device-pairing journey before opening conversations.','此受限 bootstrap 工作階段未授權對話存取。請先完成既有設備配對流程，再開啟對話。')
      :t(locale,'The owner has not granted an unlocked local session. Review the current session requirement before opening conversations.','Owner 尚未授予已解鎖的本機工作階段。開啟對話前，請檢視目前工作階段要求。')
      :t(locale,'This conversation is not available to the current account. Choose another available conversation to continue.','目前帳號無法開啟此對話，請選擇其他可用對話以繼續。');
    return <section className="chat-view"><div className="empty-state" role="status"><Icon name={localRead?'conversation':'alert'}/><h1>{title}</h1><p>{reason}</p>{localRead?<button type="button" className="button" onClick={onBack}><Icon name="conversation"/>{t(locale,'Choose a conversation','選擇對話')}</button>:<button type="button" className="button" onClick={onTrust}><Icon name="info"/>{t(locale,'Review trust details','檢視信任詳情')}</button>}</div></section>;
  }
  const bytes=new TextEncoder().encode(text).length;
  const consent=c.kind==='semi-public'&&(!ownerSnapshot.consent.acknowledged||ownerSnapshot.consent.channel!==c.id);
  const disclosureBlocked=ownerSnapshot.faults.locked||ownerSnapshot.session.status!=='unlocked'||ownerSnapshot.faults.release==='runtime-blocked'||ownerSnapshot.faults.release==='unqualified';
  const releaseAdmitted=ownerSnapshot.faults.release==='test-only'||(ownerSnapshot.mode==='qualified-native-owner'&&ownerSnapshot.faults.release==='installation-verified');
  const currentRetired=ownerSnapshot.devices.some(d=>d.current&&d.status==='retired');
  const sendBlocked=sendPermission?.allowed===false||disclosureBlocked||currentRetired||ownerSnapshot.faults.tls==='failed'||ownerSnapshot.faults.offline||!releaseAdmitted||ownerSnapshot.faults.policy==='stale'||ownerSnapshot.faults.backlog||ownerSnapshot.faults.ssr==='recovery';
  const sendRestriction=sendPermission?.allowed===false?permissionReason(sendPermission.reason,locale):currentRetired?t(locale,'This device is retired. Local reading does not authorize new sends.','此設備已退休，本機讀取不授予新傳送權限。'):ownerSnapshot.faults.offline?t(locale,'Offline · keep editing or save a local draft. Nothing will be sent.','離線 · 可繼續編輯或儲存本機草稿，不會傳送內容。'):ownerSnapshot.faults.tls==='failed'?t(locale,'TLS verification failed · local drafts remain available; sending is blocked.','TLS 驗證失敗 · 本機草稿仍可使用，已封鎖傳送。'):!releaseAdmitted?t(locale,'The client release gate blocks new sends. Your authorized local draft remains editable.','客戶端發行門禁封鎖新傳送，已授權的本機草稿仍可編輯。'):ownerSnapshot.faults.policy==='stale'?t(locale,'Policy is stale · reconcile before sending. Local drafting is still available.','政策已過期 · 傳送前須核對，本機草稿仍可使用。'):ownerSnapshot.faults.backlog?t(locale,'New sends paused on this device. Save a draft and check again later.','此設備已暫停新傳送。可先儲存草稿，稍後再查看。'):t(locale,'SSR recovery freeze · sending is paused; local drafting remains available.','SSR 恢復凍結 · 暫停傳送，本機草稿仍可使用。');
  async function send(){
    if(busyRef.current||busy||composing.current||!text.trim()||sendBlocked||consent)return;
    const ticket=++operationToken.current;const submittedScope=scopeRef.current;
    busyRef.current=true;setLocalError('');
    try{await port.sendMessage(text,quote);if(mounted.current&&ticket===operationToken.current&&submittedScope===scopeRef.current)input.current?.focus();}
    catch(e){if(mounted.current&&ticket===operationToken.current&&submittedScope===scopeRef.current)setLocalError(formatUiError(e));}
    finally{if(mounted.current&&ticket===operationToken.current)busyRef.current=false;}
  }
  async function save(){
    if(busyRef.current||busy||disclosureBlocked||consent||sendPermission?.allowed===false)return;
    const savedScope=scopeRef.current;setLocalError('');
    try{await port.saveDraft(text);}catch(e){if(mounted.current&&savedScope===scopeRef.current)setLocalError(formatUiError(e));}
  }
  const contentState=c.kind==='sovereign'?'content.sovereign':c.kind==='group-e2ee'?'content.group-e2ee':'content.semi-public';
  function reply(m:MessageProjection){if(disclosureBlocked||consent||sendPermission?.allowed===false)return;port.setComposer(snapshot.selected,text,immutableQuote(m),undefined,snapshot.generation);input.current?.focus();}
  function removeQuote(){port.setComposer(snapshot.selected,text,undefined,undefined,snapshot.generation);input.current?.focus();}
  function closeSearch(){setSearchOpen(false);setQuery('');setMatchIndex(0);searchButton.current?.focus();}
  function moveMatch(delta:number){if(matches.length)setMatchIndex(current=>(current+delta+matches.length)%matches.length);}
  function startSwipe(event:TouchEvent<HTMLElement>,m:MessageProjection){
    if(!mobile||disclosureBlocked||consent||event.touches.length!==1||event.target instanceof Element&&event.target.closest('button,a,input,textarea,select,[contenteditable]')){swipe.current=null;return;}
    const point=event.touches[0];if(!point)return;
    swipe.current={messageId:m.id,startX:point.clientX,startY:point.clientY,lastX:point.clientX,lastY:point.clientY,at:Date.now()};
  }
  function moveSwipe(event:TouchEvent<HTMLElement>){
    const current=swipe.current;const point=event.touches[0];if(!current||!point)return;
    current.lastX=point.clientX;current.lastY=point.clientY;
    const dx=current.lastX-current.startX,dy=Math.abs(current.lastY-current.startY);
    if(dy>35){swipe.current=null;setSwipeArmed(null);return;}
    setSwipeArmed(dx>64&&dy<25?current.messageId:null);
  }
  function finishSwipe(m:MessageProjection){
    const current=swipe.current;swipe.current=null;setSwipeArmed(null);
    if(!current||current.messageId!==m.id||Date.now()-current.at>800||Math.abs(current.lastY-current.startY)>=25||current.lastX-current.startX<64||globalThis.getSelection?.()?.isCollapsed===false)return;
    reply(m);
  }
  return <section className={`chat-view kind-${c.kind}`} aria-label={t(locale,'Conversation','對話')}>
    <header className="conversation-header">
     <div className="conversation-identity">{mobile&&<IconButton icon="chevron-left" label={t(locale,'Back to chats','返回對話')} onClick={onBack}/>}<span data-face={c.kind==='sovereign'?c.id.replace(/^dm-/,''):undefined} className={`avatar ${c.hue}`}>{c.kind==='sovereign'?c.initials:<Icon name={c.kind==='semi-public'?'server-readable':'scope-channel'} size={24}/>}</span><div className="conversation-heading-copy"><h1><button className="conversation-title-button" onClick={()=>onSettings()} aria-label={t(locale,`Conversation details for ${c.name}`,`${c.name} 的對話詳情`)}>{c.name}</button>{sendPermission?.allowed===false&&<span className="channel-readonly"><Icon name="lock" size={13}/>{t(locale,'Read only','唯讀')}</span>}</h1><div className="conversation-subtitle"><StateBadge id={contentState} locale={locale}/>{channel&&<span className="channel-breadcrumb" title={`${group?.name??t(locale,'Independent channel','獨立頻道')}${space?` / ${space.name}`:''}`}>{group?.name??t(locale,'Independent channel','獨立頻道')}{space&&<> / {space.name}</>}</span>}</div></div></div>
     <div className="header-actions"><button type="button" ref={searchButton} className={`icon-button ${searchOpen?'active':''}`} aria-label={t(locale,'Find a message','尋找訊息')} aria-expanded={searchOpen} disabled={!localRead} aria-controls="chat-search-bar" onClick={()=>searchOpen?closeSearch():setSearchOpen(true)}><Icon name="search"/></button>{channel&&<button className="members-header-button" onClick={()=>onSettings()} aria-label={t(locale,'Members and access','成員與權限')}><Icon name="group-members"/><span>{channel.members?t(locale,`${channel.members.length} members`,`${channel.members.length} 位成員`):t(locale,'Your access','你的權限')}</span></button>}<IconButton icon="info" label={t(locale,'Open Trust Inspector','開啟信任檢查器')} onClick={onTrust}/><ActionMenu key={scope} label={t(locale,'Conversation menu','對話選單')} actions={[
      {id:'details',icon:'person',label:t(locale,channel?'Members & access':'Conversation details',channel?'成員與權限':'對話詳情'),action:onSettings},
      {id:'search',icon:'search',label:t(locale,'Find a message','尋找訊息'),action:()=>setSearchOpen(true)},
      ...(c.kind==='sovereign'&&onPreference?[
       {id:'pin',icon:'pin',label:c.pinned?t(locale,'Unpin conversation','取消置頂'):t(locale,'Pin conversation','置頂對話'),action:()=>onPreference('pinned',!c.pinned)},
       {id:'mute',icon:'silent',label:c.muted?t(locale,'Unmute conversation','取消靜音'):t(locale,'Mute conversation','靜音對話'),action:()=>onPreference('muted',!c.muted)},
       {id:'archive',icon:'archive-tray',label:c.archived?t(locale,'Move to chats','移回對話'):t(locale,'Archive conversation','封存對話'),action:()=>onPreference('archived',!c.archived)},
      ]:[]),
      {id:'trust',icon:'info',label:t(locale,'Trust details','信任詳情'),action:onTrust},
     ]}/></div>
    </header>
    {searchOpen&&<div className="chat-search-bar" id="chat-search-bar" role="search" onKeyDown={e=>{if(!e.nativeEvent.isComposing&&e.keyCode!==229&&e.key==='Escape'){e.preventDefault();e.stopPropagation();closeSearch();}}}><Icon name="search" size={18}/><label className="sr-only" htmlFor="chat-search-input">{t(locale,'Search authorized messages in this conversation','搜尋此對話中的已授權訊息')}</label><input ref={searchInput} id="chat-search-input" type="search" value={query} autoComplete="off" placeholder={t(locale,'Find in this conversation…','搜尋此對話⋯')} onChange={e=>{setQuery(e.target.value);setMatchIndex(0);}} onKeyDown={e=>{if(e.nativeEvent.isComposing||e.keyCode===229)return;if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeSearch();}if(e.key==='Enter'){e.preventDefault();moveMatch(e.shiftKey?-1:1);}}}/><span className="search-result-count" role="status" aria-live="polite">{query.trim()?(matches.length?`${((matchIndex%matches.length)+matches.length)%matches.length+1} / ${matches.length}`:t(locale,'No matches','無符合項目')):t(locale,'Current conversation only','僅限目前對話')}</span><IconButton icon="chevron-left" label={t(locale,'Previous result','上一筆結果')} disabled={!matches.length} onClick={()=>moveMatch(-1)}/><IconButton icon="chevron-right" label={t(locale,'Next result','下一筆結果')} disabled={!matches.length} onClick={()=>moveMatch(1)}/><IconButton icon="close" label={t(locale,'Close message search','關閉訊息搜尋')} onClick={closeSearch}/></div>}
    {c.kind==='semi-public'&&<div className="scope-strip"><Icon name="server-readable" size={18}/><span><strong>🔓⚠️ 半公開大群（不可搜尋 · 伺服器可協管路由）</strong><br/>{t(locale,'The server can read messages in this channel. It is not E2EE.','伺服器可以讀取此頻道訊息；此處不是端對端加密。')}</span><button className="text-button" onClick={onConsent}>{t(locale,'Review disclosure','檢視揭露')}</button></div>}
    {!disclosureBlocked&&!consent&&sendPermission?.allowed!==false&&<button className="skip-composer" onClick={()=>input.current?.focus()}>{t(locale,'Skip to message input','跳至訊息輸入')}</button>}
    <div className="timeline-region"><div className="message-list" ref={timeline} onScroll={()=>{rememberScroll();if(menu)closeMenu(false);}} tabIndex={0} role="log" aria-live="polite" aria-relevant="additions text" aria-label={t(locale,'Messages','訊息')}>
      {messages.length===0&&<div className="conversation-empty"><Icon name={c.kind==='sovereign'?'person':'conversation'} size={28}/><h2>{t(locale,'Start a conversation','開始對話')}</h2><p>{t(locale,'Write a message to begin.','輸入訊息，開始對話。')}</p></div>}
      {messages.map((m,i)=>{const continuous=continuesMessage(messages[i-1],m);const newDay=i===0||messageDay(messages[i-1]!)!==messageDay(m);const displayTime=localClockTime(m.sentAt,m.time);return <Fragment key={m.id}>
        {newDay&&<div className="date-divider"><span>{dateLabel(m,locale)}</span></div>}
        <article id={`message-${m.id}`} tabIndex={0} aria-label={[m.author,displayTime].filter(Boolean).join(', ')} className={`message-row ${m.own?'own':''} ${continuous?'continuous':''} ${activeMatch?.id===m.id||located===m.id?'search-current':''} ${swipeArmed===m.id?'swipe-armed':''}`} onContextMenu={e=>{e.preventDefault();setMenu({scope,id:m.id,x:e.clientX,y:e.clientY});}} onKeyDown={e=>{if(e.key==='ContextMenu'||e.shiftKey&&e.key==='F10'){e.preventDefault();const r=e.currentTarget.getBoundingClientRect();setMenu({scope,id:m.id,x:r.left+24,y:r.top+20});}}} onTouchStart={e=>startSwipe(e,m)} onTouchMove={moveSwipe} onTouchEnd={()=>finishSwipe(m)} onTouchCancel={()=>{swipe.current=null;setSwipeArmed(null);}}>
          <span className={`avatar small ${m.own?'slate':c.hue}`} aria-hidden="true">{m.initials}</span>
          <div className="message-content"><div className="message-bubble">
            {!continuous&&c.kind!=='sovereign'&&<div className="message-author">{m.author}</div>}
            {m.quote&&<button className="quoted-message" onClick={()=>m.quote&&locate(m.quote.id)}><strong>{m.quote.author}</strong><span>{m.quote.text}</span></button>}
            <p className="message-text">{highlighted(m.text,searchOpen?query:'')}<time className="message-time" dateTime={timestampISO(m.sentAt)}>{displayTime}</time></p>
            {m.attachment&&<button className="attachment-inline" onClick={onAttachment}><span className="attachment-file-icon"><Icon name="attachment" size={25}/></span><span><strong>{t(locale,'Shared file','分享的檔案')}</strong><small>{t(locale,'Synthetic file · open details','合成檔案 · 開啟詳情')}</small></span><span className="download-circle"><Icon name="download" size={19}/></span></button>}
          </div>
          {m.state&&<div className="message-state message-status-summary"><StateBadge id={m.state} locale={locale}/>{m.state==='send.source-admitted'&&<button className="text-button delivery-detail" onClick={()=>setDetails(m.id)}>{t(locale,'Details','詳情')}</button>}{m.state==='send.uncertain'&&(m.operationHandle?<button className="text-button" onClick={()=>void port.reconcile(m.id).catch(e=>setLocalError(formatUiError(e)))}>{t(locale,'Check original operation','核對原操作')}</button>:<span>{t(locale,'Waiting for the original operation reference; do not send again.','等待原操作參照，請勿再次傳送。')}</span>)}</div>}
          <div className="message-actions"><button className="reply-action" title={t(locale,mobile?'Reply · or swipe right':'Reply with a read-only quote',mobile?'回覆 · 或向右滑動':'以唯讀引用回覆')} aria-label={`${t(locale,'Reply to','回覆')} ${m.author}`} onClick={()=>reply(m)} disabled={disclosureBlocked||consent||sendPermission?.allowed===false}><Icon name="reply" size={18}/></button><IconButton icon="more" label={t(locale,`Message details from ${m.author}`,`${m.author} 的訊息詳情`)} onClick={()=>setDetails(m.id)}/></div></div>
        </article>
      </Fragment>;})}
    </div>
    {!atBottom&&messages.length>0&&<button className="jump-to-latest" aria-label={t(locale,'Jump to latest','移至最新訊息')} onClick={jumpToLatest}><Icon name="chevron-down" size={18}/><span className={mobile?'sr-only':undefined}>{t(locale,'Jump to latest','移至最新訊息')}</span></button>}</div>
    <div className="composer-region"><div className="composer-measure">
      {c.kind!=='semi-public'&&<div className="posting-scope"><button onClick={()=>channel?onSettings('access'):onSettings()}><Icon name={channel?'scope-channel':'group'} size={17}/><span>{channel?t(locale,'Encrypted channel · E2EE','加密頻道・端對端加密'):t(locale,'Private 1:1 · E2EE','一對一私聊・端對端加密')}</span><Icon name="chevron-right" size={14}/></button>{channel&&<span>{sendPermission?.allowed?t(locale,'Posting allowed','可傳送'):t(locale,'Read only','唯讀')}</span>}</div>}
      {c.kind==='semi-public'&&<p className="composer-privacy" id="composer-privacy"><Icon name="server-readable" size={16}/><span>{t(locale,'Your messages can be read by the disclosed servers','下列已揭露伺服器可讀取訊息')}</span><button className="text-button" onClick={onConsent}>{t(locale,'Details','詳情')}</button></p>}
      {text&&!busy&&<span className="composition-status">{savedDraft?.text===text&&!quote?t(locale,'Saved draft · not sent','已儲存草稿 · 尚未傳送'):mobile?t(locale,'Draft','草稿'):t(locale,'Draft · kept in this session','草稿 · 保留於此工作階段')}</span>}
      {sendPermission?.allowed===false?<div className="composer-gate read-only"><Icon name="lock"/><div><strong>{t(locale,'You can read this channel','你可以閱讀此頻道')}</strong><p>{permissionReason(sendPermission.reason,locale)}</p></div><button className="text-button" onClick={()=>onSettings('access')}>{t(locale,'Your access','你的權限')}</button></div>:disclosureBlocked?<div className="composer-gate blocked"><Icon name="alert"/><div><strong>{t(locale,'This action is currently restricted','此操作目前受限')}</strong><p>{t(locale,'Review the named session, transport or policy requirement. Your text is not sent.','請檢視工作階段、傳輸層或政策條件。文字尚未傳送。')}</p></div><button className="button" onClick={onTrust}>{t(locale,'Inspect','檢查')}</button></div>:consent?<div className="composer-gate"><Icon name="server-readable" size={25}/><div><strong>{t(locale,'Understand this channel before you join in','參與前，請先了解此頻道')}</strong><p>{t(locale,'This content is readable by the server. Your acknowledgement is required.','伺服器可以讀取此頻道內容，需要你的知情同意。')}</p></div><button className="button primary" onClick={onConsent}>{t(locale,'Review & acknowledge','檢視並同意')}</button></div>:<>
      {sendBlocked&&<div className="composer-notice warning" role="status"><Icon name={ownerSnapshot.faults.offline?'offline':'alert'} size={18}/><span>{sendRestriction}</span></div>}
      {quote&&<ReadOnlyQuoteCard quote={quote} locale={locale} onRemove={removeQuote} onJump={()=>document.getElementById(`message-${quote.id}`)?.scrollIntoView({block:'center'})}/>}
      <div className={`composer ${bytes>8192?'invalid':''}`}><IconButton icon="attachment" label={t(locale,'Open attachment','開啟附件')} onClick={onAttachment}/>{/* The native browser input retains IME composition and focus. */}<textarea ref={input} value={text} onChange={e=>port.setComposer(snapshot.selected,e.target.value,quote,undefined,snapshot.generation)} onCompositionStart={()=>{composing.current=true;keyCycleBlocked.current=true;}} onCompositionEnd={()=>{composing.current=false;lastComposition.current=Date.now();keyCycleBlocked.current=false;}} onKeyDown={e=>{if(isComposerSubmitKey(e,sendShortcut)){if(suppressComposerEnter({compositionActive:composing.current,isComposing:e.nativeEvent.isComposing,legacyKeyCode:e.keyCode,repeat:e.repeat,keyCycleBlocked:keyCycleBlocked.current,lastCompositionEndedAt:lastComposition.current,now:Date.now()})){if(!composing.current&&!e.nativeEvent.isComposing&&e.keyCode!==229)e.preventDefault();return;}e.preventDefault();keyCycleBlocked.current=true;void send();}}} onKeyUp={e=>{if(e.key==='Enter'&&!composing.current)keyCycleBlocked.current=false;}} placeholder={mobile?t(locale,'Message…','新訊息⋯'):t(locale,`Message ${c.name}…`,'輸入新訊息⋯')} aria-label={t(locale,'New message text only','僅輸入新訊息文字')} aria-describedby={c.kind==='semi-public'?'composer-privacy':undefined} rows={1}/><button className="save-draft-button" aria-label={t(locale,'Save local draft','儲存本機草稿')} onClick={()=>void save()} disabled={busy||(!text.trim()&&!savedDraft?.text)} title={t(locale,'Save local draft','儲存本機草稿')}><Icon name="conversation" size={19}/></button><button className="send-button" aria-label={t(locale,'Send message','傳送訊息')} title={sendBlocked?sendRestriction:sendShortcut==='enter'?t(locale,'Send · Enter','傳送 · Enter'):t(locale,'Send · Ctrl / ⌘ + Enter','傳送 · Ctrl / ⌘ + Enter')} onClick={()=>void send()} disabled={busy||!text.trim()||sendBlocked}><Icon name={busy?'sending':'send'} size={21}/></button></div>
      {bytes>7000&&<span className={`byte-counter ${bytes>8192?'over-limit':''}`} role="status">{bytes.toLocaleString()} / 8,192 B</span>}
      </>}
      {(localError||snapshot.notice)&&<div className={`composer-notice ${localError?'error':''}`} role="status">{(localError||snapshot.notice)==='send.draft-saved'?<><StateBadge id="send.draft-saved" locale={locale}/><small>{t(locale,'Saved for this session.','已儲存於此工作階段。')}</small></>:<><Icon name="alert" size={16}/><span>{localError||snapshot.notice}</span></>}<button aria-label={t(locale,'Dismiss notice','關閉通知')} className="text-button" onClick={()=>{setLocalError('');port.clearNotice();}}>×</button></div>}
    </div></div>
    {target&&createPortal(<div ref={actions} className="folio-actions" role="menu" aria-label={t(locale,'Message actions','訊息操作')} onKeyDown={e=>{
      if(e.key==='Escape'||e.key==='Tab'){e.preventDefault();e.stopPropagation();closeMenu();return;}
      if(!['Home','End','ArrowDown','ArrowUp'].includes(e.key))return;
      e.preventDefault();
      const items=Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>('button:enabled'));
      const next=e.key==='Home'?0:e.key==='End'?items.length-1:items.indexOf(document.activeElement as HTMLButtonElement)+(e.key==='ArrowDown'?1:-1);
      items[(next+items.length)%items.length]?.focus();
    }}>
      <button role="menuitem" disabled={disclosureBlocked||consent||sendPermission?.allowed===false} onClick={()=>{closeMenu();reply(target);}}><Icon name="reply" size={18}/>{t(locale,'Reply','回覆')}</button>
      {target.quote&&<button role="menuitem" onClick={()=>{closeMenu();if(target.quote)locate(target.quote.id);}}><Icon name="reference" size={18}/>{t(locale,'Go to original','前往原訊息')}</button>}
      <button role="menuitem" onClick={()=>{closeMenu();setDetails(target.id);}}><Icon name="send-record" size={18}/>{t(locale,'Message details','訊息詳情')}</button>
    </div>,document.body)}
    {details&&<Modal title={t(locale,'Message details','訊息詳情')} closeLabel={t(locale,'Close','關閉')} onClose={()=>setDetails(null)}>{(()=>{const message=messages.find(m=>m.id===details);if(!message)return <p>{t(locale,'This message is no longer available.','此訊息已不可用。')}</p>;return <><p className="message-detail-copy">{message.text}</p><dl className="identity-facts"><dt>{t(locale,'From','傳送者')}</dt><dd>{message.author}</dd><dt>{t(locale,'Time','時間')}</dt><dd>{localDateTime(message.sentAt,locale,message.time)}</dd><dt>{t(locale,'Conversation','對話')}</dt><dd>{c.name}</dd><dt>{t(locale,'Environment','環境')}</dt><dd>{t(locale,'Synthetic message · no real encryption','合成訊息 · 無真實加密')}</dd></dl>{message.state&&<StateBadge id={message.state} locale={locale}/>}
{message.state==='send.source-admitted'&&<section className="message-delivery-facts"><h3>{t(locale,'What is confirmed','已確認的範圍')}</h3><dl className="identity-facts"><dt>{t(locale,'Source service','來源服務')}</dt><dd>{t(locale,'Accepted this batch','已接受此批次')}</dd><dt>{t(locale,'Target devices','目標設備')}</dt><dd>{t(locale,'Delivery not confirmed','尚未確認送達')}</dd><dt>{t(locale,'Read by recipient','收件者已讀')}</dt><dd>{t(locale,'Not asserted','未宣稱')}</dd></dl><p>{t(locale,'This isolated service does not provide target delivery or read receipts. This status remains pending until such evidence is available; waiting alone does not change it.','此隔離服務未提供目標設備送達或已讀回執。在取得證據前，狀態會維持未確認；等待本身不會改變結果。')}</p></section>}<button className="button" disabled={disclosureBlocked||consent||sendPermission?.allowed===false} onClick={()=>{setDetails(null);reply(message);}}><Icon name="reply"/>{t(locale,'Reply','回覆')}</button></>;})()}</Modal>}
  </section>;
}
