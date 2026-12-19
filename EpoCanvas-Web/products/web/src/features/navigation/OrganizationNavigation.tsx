import { useState, type ReactNode, type RefObject } from 'react';
import type { OrganizationProjection, GroupProjection, ChannelProjection, EffectivePermissions, PermissionName, MemberProjection } from '../../../../../shared/core-ports/organization';
import type { WorkbenchSnapshot } from '../../../../../shared/core-ports/workbench-port';
import type { Locale } from '../../../../../shared/core-ports/ui-owner';
import { Icon, IconButton } from '../../ui/primitives';
import { translate as t } from '../../ui/catalog';
import type { ProductSection } from './ProductNavigation';
import type { RememberedChannel } from './location-memory';
import { roleCopy, permissionReason } from '../../ui/organization-copy';

/** Every item here already passed the Owner's exact-resource disclosure check. */
export function GroupRail({ organization, section, locale, onSection, onGroup, onOtherChannels, onAbout, onIdentity }: {
 organization: OrganizationProjection; section: ProductSection; locale: Locale;
 onSection: (section: ProductSection) => void; onGroup: (id: string) => void; onOtherChannels: () => void; onAbout?: () => void; onIdentity?: () => void;
}) {
 return <nav className="organization-rail" aria-label={t(locale,'Groups and primary navigation','群組與主要導覽')}>
  <button className="rail-brand" onClick={onAbout} aria-label={t(locale,'About EpoCanvas','關於 EpoCanvas')} title="EpoCanvas"><img src="/assets/original/brand/logo-mark.svg" alt=""/><strong>EpoCanvas</strong></button>
  <button className={`rail-destination ${section==='chats'?'selected':''}`} aria-label={t(locale,'Private chats','私人對話')} title={t(locale,'Private chats','私人對話')} aria-current={section==='chats'?'page':undefined} onClick={()=>onSection('chats')}><Icon name="private-pair"/><span>{t(locale,'Chats','對話')}</span></button>
  <div className="rail-divider"/><span className="group-label">{t(locale,'Groups','群組')}</span>
  <div className="group-switcher" aria-label={t(locale,'Your Groups','你的群組')}>
   {organization.groups.map((group,index)=><button key={group.id} className={`group-switch group-tone-${index%4} ${section==='spaces'&&organization.currentGroupId===group.id?'selected':''}`} title={group.name} aria-label={t(locale,`Open Group ${group.name}`,`開啟群組 ${group.name}`)} aria-current={section==='spaces'&&organization.currentGroupId===group.id?'page':undefined} onClick={()=>onGroup(group.id)}><span className="group-avatar">{['harbor','weekend','cedar','fieldnotes'].includes(group.id)?<Icon name={group.id} size={20}/>:group.initials}</span><small className="rail-tooltip">{group.name}</small></button>)}
   {organization.channels.some(c=>c.groupId===null)&&<button className={`group-switch ${section==='spaces'&&organization.currentGroupId===null?'selected':''}`} onClick={onOtherChannels} aria-label={t(locale,'Other authorized channels','其他已授權頻道')} title={t(locale,'Other authorized channels','其他已授權頻道')}><span><Icon name="conversation" size={20}/></span><small>{t(locale,'Channels','頻道')}</small></button>}
   {organization.groups.length===0&&<span className="rail-empty" title={t(locale,'No authorized Groups','沒有已授權群組')}>—</span>}
  </div>
  <div className="rail-bottom">
   <button className={`rail-destination ${section==='security'?'selected':''}`} aria-label={t(locale,'Security','安全')} title={t(locale,'Security','安全')} aria-current={section==='security'?'page':undefined} onClick={()=>onSection('security')}><Icon name="security-center"/><span>{t(locale,'Security','安全')}</span></button>
   <button className={`rail-destination ${section==='settings'?'selected':''}`} aria-label={t(locale,'Settings','設定')} title={t(locale,'Settings','設定')} aria-current={section==='settings'?'page':undefined} onClick={()=>onSection('settings')}><Icon name="settings"/><span>{t(locale,'Settings','設定')}</span></button>
   {onIdentity&&<button className="rail-account" onClick={onIdentity} aria-label={t(locale,'Current account and device','目前帳號與設備')} title={organization.principal.displayName}><span className="avatar small" data-face={organization.principal.accountId}>{organization.principal.initials}</span><strong>{organization.principal.displayName}</strong></button>}
  </div>
 </nav>;
}

export function CurrentIdentity({organization,locale,onIdentity}:{organization:OrganizationProjection;locale:Locale;onIdentity:()=>void}) {
 const p=organization.principal;
 return <button className="current-identity" onClick={onIdentity} aria-label={t(locale,`Current account ${p.displayName}, device ${p.deviceName}`,`目前帳號 ${p.displayName}，設備 ${p.deviceName}`)}><span className="avatar small" data-face={p.accountId}>{p.initials}</span><span><strong>{p.displayName}</strong><small><Icon name="device" size={13}/>{p.deviceName}</small></span><Icon name="chevron-right" size={15}/></button>;
}

export function GroupSidebar({organization,snapshot,locale,search,onSearch,onOverview,onChannel,onSpace,searchRef,onIdentity}:{
 organization:OrganizationProjection;snapshot:WorkbenchSnapshot;locale:Locale;search:string;onSearch:(value:string)=>void;
 onOverview:()=>void;onChannel:(channel:ChannelProjection,spaceId?:string)=>void;onSpace:(id:string|null)=>void;searchRef:RefObject<HTMLInputElement|null>;onIdentity:()=>void;
}) {
 const [collapsed,setCollapsed]=useState<ReadonlySet<string>>(new Set());
 const group=organization.groups.find(g=>g.id===organization.currentGroupId);
 const q=search.trim().toLocaleLowerCase(locale);
 const spaces=organization.spaces.filter(s=>s.groupId===group?.id);
 const channels=organization.channels.filter(c=>c.groupId===(group?.id??null)&&(!q||c.name.toLocaleLowerCase(locale).includes(q)||c.description.toLocaleLowerCase(locale).includes(q)));
 const renderChannel=(channel:ChannelProjection,spaceId?:string)=>{
  const conversation=snapshot.conversations.find(c=>c.id===channel.id);
  const read=channel.effectivePermissions.read.allowed;
  const primary=spaces.find(s=>s.id===channel.spaceId&&s.channelIds?.includes(channel.id))??spaces.find(s=>s.channelIds?.includes(channel.id));
  const alias=Boolean(spaceId&&primary&&spaceId!==primary.id);
  const here=snapshot.selected===channel.id&&(!spaceId||spaceId===(organization.currentSpaceId??primary?.id));
  return <button key={channel.id} className={`channel-row ${here?'selected':''} ${channel.kind==='semi-public'?'server-readable':''}`} onClick={()=>onChannel(channel,spaceId)} aria-current={here?'page':undefined} aria-label={`${channel.name}, ${channel.kind==='semi-public'?t(locale,'Server-readable','伺服器可讀'):t(locale,'E2EE channel','端對端加密頻道')}, ${membershipText(channel.membership,locale)}`}>
   <Icon name={channel.kind==='semi-public'?'server-readable':'scope-channel'} size={19}/><span className="channel-row-name" data-reference={alias || undefined}><strong>{channel.name}</strong><small>{alias?t(locale,'Linked channel','頻道引用'):!read?membershipText(channel.membership,locale):!channel.effectivePermissions.send.allowed?t(locale,'Read only','唯讀'):conversation?.draftStatus?`${t(locale,'Draft','草稿')}: ${conversation.draftPreview??''}`:conversation?.preview??channel.description}</small></span>
   {!read?<Icon name="lock" size={15}/>:alias?<Icon name="reference" size={18}/>:conversation?.unread?<span className="unread-count">{conversation.unread}</span>:conversation?.draftStatus?<Icon name="conversation" size={14}/>:null}
  </button>;
 };
 return <aside className="conversation-sidebar group-sidebar" aria-label={t(locale,'Group channels','群組頻道')}>
  <div className="group-list-heading"><button onClick={onOverview}><span className="group-heading-avatar">{group?.initials??<Icon name="conversation"/>}</span><span className="group-heading-text"><strong>{group?.name??t(locale,'Other channels','其他頻道')}</strong><span>{t(locale,'Group overview','群組概覽')}<Icon name="chevron-down" size={14}/></span></span></button></div>
  <div className="list-search" role="search"><Icon name="search" size={17}/><input ref={searchRef} type="search" aria-label={group?t(locale,'Search channels in this Group','搜尋此群組的頻道'):t(locale,'Search independent channels','搜尋獨立頻道')} placeholder={t(locale,'Find a channel','尋找頻道')} value={search} onChange={e=>onSearch(e.target.value)} autoComplete="off"/>{search&&<IconButton icon="close" label={t(locale,'Clear search','清除搜尋')} onClick={()=>onSearch('')}/>}</div>
  <div className="channel-tree">
   <button className={`group-overview-link ${snapshot.selected===''?'selected':''}`} onClick={onOverview}><Icon name="hierarchy" size={18}/>{t(locale,group?'Group overview':'Channel overview',group?'群組概覽':'頻道概覽')}</button>
   {spaces.map(space=>{const items=channels.filter(c=>space.channelIds?space.channelIds.includes(c.id):c.spaceId===space.id);return <section className="space-section" key={space.id} aria-label={space.name}><div className="space-heading"><button aria-label={t(locale,`${collapsed.has(space.id)?'Expand':'Collapse'} ${space.name}`,`${collapsed.has(space.id)?'展開':'收合'} ${space.name}`)} aria-expanded={!collapsed.has(space.id)} onClick={()=>setCollapsed(old=>{const next=new Set(old);if(next.has(space.id))next.delete(space.id);else next.add(space.id);return next;})}><Icon name={collapsed.has(space.id)?'chevron-right':'chevron-down'} size={14}/></button><button onClick={()=>onSpace(space.id)} aria-current={organization.currentSpaceId===space.id?'location':undefined}>{space.name}</button></div>{(!collapsed.has(space.id)||q)&&items.map(c=>renderChannel(c,space.id))}</section>;})}
   {channels.filter(c=>!spaces.some(s=>s.channelIds?s.channelIds.includes(c.id):s.id===c.spaceId)).length>0&&<section className="space-section"><div className="space-heading"><span>{t(locale,group?'In this Group':'Authorized channels',group?'此群組中的頻道':'已授權頻道')}</span></div>{channels.filter(c=>!spaces.some(s=>s.channelIds?s.channelIds.includes(c.id):s.id===c.spaceId)).map(c=>renderChannel(c))}</section>}
   {channels.length===0&&<div className="list-empty" role="status"><h3>{t(locale,'No channels to show','沒有可顯示的頻道')}</h3><p>{q?t(locale,'Try a different name. Search only includes channels disclosed to your account.','請嘗試其他名稱；搜尋只包含向此帳號揭露的頻道。'):!group?t(locale,'No independent channels are currently disclosed. Choose an available Group or return to private chats.','目前沒有獲准揭露的獨立頻道。請選擇可用群組或返回私人對話。'):t(locale,'This account has no disclosed channels in this Group. Group membership does not grant channel access.','此帳號在此群組中沒有獲准揭露的頻道。群組成員資格不會授予頻道存取權。')}</p>{q&&<button className="text-button" onClick={()=>onSearch('')}>{t(locale,'Clear search','清除搜尋')}</button>}</div>}
  </div>
  <CurrentIdentity organization={organization} locale={locale} onIdentity={onIdentity}/>
 </aside>;
}

export function membershipText(membership:string,locale:Locale) {return membership==='joined'?t(locale,'Joined','已加入'):membership==='invited'?t(locale,'Invited · not joined','已獲邀請 · 尚未加入'):t(locale,'Not joined','尚未加入');}

const permissionLabels:Record<PermissionName,[string,string]>={metadata:['See this resource','查看此項目'],read:['Read messages','讀取訊息'],send:['Send messages','傳送訊息'],viewMembers:['View members','查看成員'],manageMembers:['Manage members','管理成員'],managePolicy:['Manage policy','管理政策']};
export function PermissionSummary({permissions,locale,group=false}:{permissions:EffectivePermissions;locale:Locale;group?:boolean}) {
 return <dl className="permission-list">{(Object.keys(permissionLabels) as PermissionName[]).filter(key=>!group||key!=='read'&&key!=='send').map(key=><div key={key}><dt><Icon name={permissions[key].allowed?'check':'lock'} size={17}/>{t(locale,...permissionLabels[key])}</dt><dd><strong>{permissions[key].allowed?t(locale,'Allowed','允許'):t(locale,'Not allowed','未授權')}</strong>{!permissions[key].allowed&&<span>{permissionReason(permissions[key].reason,locale)}</span>}</dd></div>)}</dl>;
}
export function MemberList({members,locale,scope}:{scope:string;members:readonly MemberProjection[]|undefined;locale:Locale}) {
 if(!members)return <p className="context-explanation">{t(locale,'This account is not authorized to view this member list. Names and member counts are not disclosed.','此帳號未獲授權查看此成員清單，不揭露姓名及成員數。')}</p>;
 return <ul className="member-list">{members.map(m=><li key={m.id}><details className="member-summary"><summary><span className="avatar small" data-face={m.id}>{m.initials}</span><span><strong>{m.name}</strong><small>{roleCopy(m.role,locale)}</small></span><Icon name="chevron-right" size={16}/></summary>
 <p>{t(locale,`Role in ${scope} only. No other access is implied.`,`角色僅在「${scope}」生效，不代表其他存取權。`)}</p></details></li>)}</ul>;
}

export function GroupOverview({organization,locale,resume,onChannel,onSpace,onManage}:{organization:OrganizationProjection;locale:Locale;resume?:RememberedChannel;onChannel:(c:ChannelProjection,spaceId?:string)=>void;onSpace:(id:string|null)=>void;onManage:(page?:AccessPage)=>void}) {
 const group=organization.groups.find(g=>g.id===organization.currentGroupId);
 const space=organization.spaces.find(s=>s.id===organization.currentSpaceId&&s.groupId===group?.id);
 const channels=organization.channels.filter(c=>c.groupId===(group?.id??null)&&(!space||(space.channelIds?space.channelIds.includes(c.id):c.spaceId===space.id)));
 const spaces=organization.spaces.filter(s=>s.groupId===group?.id);
 const continued=resume&&organization.channels.find(c=>c.id===resume.channelId&&c.groupId===group?.id&&c.effectivePermissions.read.allowed);
 const channelList=<div className="overview-channel-list">{channels.map(c=><button key={c.id} onClick={()=>onChannel(c,space?.id)} className={`overview-channel ${c.kind==='semi-public'?'server-readable':''}`}><span className="directory-icon"><Icon name={c.kind==='semi-public'?'server-readable':'scope-channel'}/></span><span><strong>{c.name}</strong><span>{c.description}</span><small>{c.kind==='semi-public'?t(locale,'Server-readable · not E2EE','伺服器可讀 · 非端對端加密'):t(locale,'Encrypted channel · E2EE','加密頻道 · 端對端加密')}{c.effectivePermissions.read.allowed&&!c.effectivePermissions.send.allowed?` · ${t(locale,'Read only','唯讀')}`:''}</small></span><Icon name={c.effectivePermissions.read.allowed?'chevron-right':'lock'} size={18}/></button>)}</div>;
 if(!group)return <section className="group-overview"><header className="organization-page-header"><h1 tabIndex={-1}>{t(locale,'Independent channels','獨立頻道')}</h1><p>{t(locale,'Channels shared with your account. Parent organization metadata is not disclosed to your account.','向你的帳號開放的頻道；上層組織資料未向此帳號揭露。')}</p></header>{channelList}{!channels.length&&<p className="context-explanation">{t(locale,'Choose a Group or return to private chats.','請選擇群組或返回私人對話。')}</p>}</section>;
 return <section className="group-overview" aria-label={t(locale,'Group overview','群組概覽')}>
  <header className="organization-page-header"><span className="group-monogram">{['harbor','weekend','cedar','fieldnotes'].includes(group.id)?<Icon name={group.id} size={34}/>:group.initials}</span><div><p className="context-label">{t(locale,'Group overview','群組概覽')}</p><h1 tabIndex={-1}>{group.name}</h1><p>{group.description}</p></div><button className="button" onClick={()=>onManage('members')}><Icon name="person"/>{t(locale,'Members & access','成員與權限')}</button></header>
  {continued&&<button className="continue-channel" onClick={()=>onChannel(continued,resume?.spaceId??undefined)}><Icon name="conversation" size={24}/><span><small>{t(locale,'Pick up where you left off','接續上次的對話')}</small><strong>{t(locale,`Continue #${continued.name}`,`繼續 #${continued.name}`)}</strong></span><Icon name="chevron-right"/></button>}
  <section className="group-role-summary"><span className="avatar small" data-face={organization.principal.accountId}>{organization.principal.initials}</span><div><strong>{organization.principal.displayName}</strong><span>{roleCopy(group.role,locale)} · {membershipText(group.membership,locale)}</span></div><button className="text-button" onClick={()=>onManage('access')}>{t(locale,'Your access','你的權限')}</button></section>
  <p className="group-boundary-copy"><Icon name="reference" size={20}/>{t(locale,'Group decisions and channel access are independent. Your role here does not grant channel membership.','群組治理與頻道存取各自獨立；此處的角色不會授予頻道成員資格。')}</p>
  {space?<section className="space-directory"><div className="section-heading-row"><button className="text-button" onClick={()=>onSpace(null)}><Icon name="chevron-left"/>{t(locale,'All spaces','全部空間')}</button><h2>{space.name}</h2></div><p>{space.description}</p>{channelList}</section>:<><section className="space-directory"><div className="section-heading-row"><h2>{t(locale,'Spaces','空間')}</h2><span>{spaces.length}</span></div><div className="space-directory-list">{spaces.map(item=><button key={item.id} onClick={()=>onSpace(item.id)}><span className="directory-icon"><Icon name="hierarchy"/></span><span><strong>{item.name}</strong><small>{item.description}</small></span><span className="directory-count">{organization.channels.filter(c=>c.groupId===group.id&&(item.channelIds?item.channelIds.includes(c.id):c.spaceId===item.id)).length}</span><Icon name="chevron-right" size={18}/></button>)}</div></section><details className="channel-directory"><summary>{t(locale,'Browse channels','瀏覽頻道')}</summary>{channelList}</details></>}
 </section>;
}

export type AccessPage='members'|'access'|'manage';
export function AccessDetails({resource,locale,management,initialPage='members'}:{resource:GroupProjection|ChannelProjection;locale:Locale;management?:ReactNode;initialPage?:AccessPage}) {
 const [page,setPage]=useState<AccessPage>(initialPage);
 const isChannel='groupId' in resource;
 return <div className="access-details">
  <div className="resource-profile"><span className="resource-avatar"><Icon name={isChannel?'conversation':'hierarchy'} size={28}/></span><p>{resource.description}</p><span className="membership-summary">{membershipText(resource.membership,locale)} · {roleCopy(resource.role,locale)}</span></div>
  <div className="detail-tabs" role="group" aria-label={t(locale,'Conversation details sections','對話詳情分類')}>
   {(['members','access','manage'] as const).map((item,index)=><button key={item} aria-pressed={page===item} aria-current={page===item?'page':undefined} onClick={()=>setPage(item)}>{t(locale,['Members','Your access','Manage'][index]!,['成員','你的權限','管理'][index]!)}{item==='members'&&resource.members&&<span className="detail-count">{resource.members.length}</span>}</button>)}
  </div>
  {page==='members'&&<section className="detail-section"><h3>{t(locale,'Members','成員')}</h3><MemberList scope={resource.name} members={resource.members} locale={locale}/><p className="context-explanation">{isChannel?t(locale,'Channel membership is independent of your Group.','頻道成員資格獨立於群組。'):t(locale,'Group membership does not grant access to every channel.','群組成員資格不會授予所有頻道的存取權。')}</p></section>}
  {page==='access'&&<section className="detail-section"><h3>{t(locale,'Your effective access','你的有效權限')}</h3><p className="context-explanation">{isChannel?t(locale,'These permissions apply to this channel only. Group roles and other channels do not grant access here.','這些權限僅適用於此頻道；群組角色或其他頻道的資格不會授予此處存取權。'):t(locale,'These permissions govern this Group only. They grant no access to channel messages, keys or administration.','這些權限僅適用於此群組，不會授予頻道訊息、金鑰或管理的存取權。')}</p><PermissionSummary permissions={resource.effectivePermissions} locale={locale} group={!isChannel}/><details className="authority-details"><summary>{t(locale,'How these permissions are decided','這些權限如何決定')}</summary><p>{t(locale,'Each action is checked again by the authority for this exact resource. A role in another Group or Channel does not grant access here.','每次操作都會由此項目的權限來源重新檢查；其他群組或頻道的角色不會授予此處的存取權。')}</p><p>{permissionReason(resource.effectivePermissions.metadata.reason,locale)}</p></details></section>}
  {page==='manage'&&<section className="detail-section"><h3>{isChannel?t(locale,'Manage this channel','管理此頻道'):t(locale,'Manage this Group','管理此群組')}</h3><p className="context-explanation">{t(locale,'Review changes before applying them. Available actions depend on your current permissions.','套用前可檢視變更；可用操作取決於你目前的權限。')}</p>{management??<p>{t(locale,'Management is unavailable for this connection.','此連線暫不提供管理操作。')}</p>}</section>}
 </div>;
}

/** Uses only the selected Channel projection, never Group grants or cached identities. */
export function ChannelContext({channel,locale,onPage}:{channel:ChannelProjection;locale:Locale;onPage:(p:AccessPage)=>void}){
 const [folded,setFolded]=useState(false);
 const rights=channel.effectivePermissions;
 if(!rights.read.allowed||!rights.metadata.allowed)return null;
 const caps=([['send','Send messages','傳送訊息'],['manageMembers','Manage members','管理成員'],['managePolicy','Manage policy','管理政策']] as const);
 if(folded)return <div className="panel-return"><IconButton icon="open-scope" label={t(locale,'Show channel access','顯示頻道權限')} onClick={()=>setFolded(false)}/></div>;
 return <aside className="channel-context"  aria-label={t(locale,'Channel access summary','頻道權限摘要')}>
  <header><h2>{t(locale,'In this channel','在此頻道')}</h2><IconButton icon="hide-scope" label={t(locale,'Hide channel access','隱藏頻道權限')} onClick={()=>setFolded(true)}/></header>
  <strong className="scope-role">{roleCopy(channel.role,locale)}</strong>
  <p>{t(locale,'Your Group role does not apply here.','此處不套用群組角色的權限。')}</p>
  <ul className="scope-rights">{caps.map(([key,en,zh])=><li key={key} data-granted={rights[key].allowed}>
   <Icon name={rights[key].allowed?'check':'lock'} size={17}/><span>{t(locale,en,zh)}{!rights[key].allowed&&<small>{permissionReason(rights[key].reason,locale)}</small>}</span>
  </li>)}</ul>
  <button className="text-button" onClick={()=>onPage('access')}>{t(locale,'View all permissions','查看完整權限')}<Icon name="chevron-right" size={16}/></button>
  {rights.viewMembers.allowed&&channel.members&&<section><h2>{t(locale,'Members','成員')}</h2><MemberList scope={channel.name} members={channel.members} locale={locale}/></section>}
  {(rights.managePolicy.allowed||rights.manageMembers.allowed)&&<button className="text-button" onClick={()=>onPage('manage')}>{t(locale,'Manage channel','管理頻道')}<Icon name="chevron-right" size={16}/></button>}
 </aside>;
}
