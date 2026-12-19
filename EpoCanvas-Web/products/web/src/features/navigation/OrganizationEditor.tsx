import {useEffect,useRef,useState} from 'react';
import type {GroupProjection,ChannelProjection,OrganizationProjection} from '../../../../../shared/core-ports/organization';
import type {OrganizationChange,OrganizationReview,OrganizationCommitResult,OrganizationManagementPort} from '../../../../../shared/core-ports/organization-management';
import type {Locale,OwnerFence} from '../../../../../shared/core-ports/ui-owner';
import {Icon} from '../../ui/primitives';
import {translate as t} from '../../ui/catalog';

type Task='members'|'spaces'|'details'|'privacy'|'leave';
export interface OrganizationEditorSession {generation:string;task:Task;review:OrganizationReview|null;result:OrganizationCommitResult|null;}
export function uncertainManagementResult(error:unknown,handle:string):OrganizationCommitResult {
 if(!handle)throw Error('An original management continuation handle is required.');
 return {status:'uncertain',operationHandle:handle,reason: error instanceof Error?error.message:'The original operation outcome is not yet known.'};
}
/** The same editing surface is usable with an admitted native Owner. No transport or test data lives here. */
export function OrganizationEditor({resource,organization,locale,fence,port,memory}:{resource:GroupProjection|ChannelProjection;organization:OrganizationProjection;locale:Locale;fence:Readonly<OwnerFence>;port?:OrganizationManagementPort;memory?:Map<string,OrganizationEditorSession>}){
 const isChannel='groupId' in resource;
 const scope=isChannel?'channel':'group';
 const generation=`${fence.accountEpoch}:${fence.contextGeneration}:${fence.disclosureGeneration}:${scope}:${resource.id}:${organization.revision}`;
 const memoryKey=`${fence.accountEpoch}:${fence.disclosureGeneration}:${scope}:${resource.id}`;
 const previous=memory?.get(memoryKey);
 const initialReview=previous?.generation===generation?previous.review:null;
 const initialResult=previous?.generation===generation||previous?.result?.status==='uncertain'?previous?.result??null:null;
 const [task,setTaskView]=useState<Task>(previous?.task??'members'),[memberAction,setMemberAction]=useState<'invite'|'remove'>('invite');
 const [account,setAccount]=useState(''),[member,setMember]=useState(''),[reason,setReason]=useState('');
 const [spaceId,setSpaceId]=useState(''),[name,setName]=useState(previous?.task==='details'?resource.name:''),[ordering,setOrdering]=useState(0),[references,setReferences]=useState<readonly string[]>([]);
 const [topic,setTopic]=useState(previous?.task==='details'?resource.description:''),[target,setTarget]=useState<'group-e2ee'|'semi-public'>('semi-public');
 const [busy,setBusy]=useState(false),[review,setReviewView]=useState<OrganizationReview|null>(initialReview),[result,setResultView]=useState<OrganizationCommitResult|null>(initialResult),[confirmed,setConfirmed]=useState(false);
 function remember(patch:Partial<OrganizationEditorSession>){if(memory)memory.set(memoryKey,{task,review,result,...memory.get(memoryKey),...patch,generation});}
 function setReview(value:OrganizationReview|null){remember({review:value});setReviewView(value);}
 function setResult(value:OrganizationCommitResult|null){remember({result:value});setResultView(value);}
 function setTask(value:Task){remember({task:value});setTaskView(value);}
 const mountedGeneration=useRef(generation);
 const latest=useRef(generation);latest.current=generation;const ticket=useRef(0);
 const spaces=organization.spaces.filter(s=>s.groupId===resource.id);
 const channels=organization.channels.filter(c=>c.groupId===resource.id);
 const canManageMembers=resource.effectivePermissions.manageMembers.allowed;
 const canManagePolicy=resource.effectivePermissions.managePolicy.allowed;
 useEffect(()=>{if(mountedGeneration.current===generation)return;mountedGeneration.current=generation;ticket.current++;setReview(null);if(result?.status!=='uncertain')setResult(null);setConfirmed(false);setBusy(false);setAccount('');setMember('');setReason('');setName('');setTopic('');setSpaceId('');setReferences([]);},[generation]);
 useEffect(()=>()=>{ticket.current++;},[]);
 function reset(next:Task){if(busy||result?.status==='uncertain')return;if(review?.status==='prepared')void port?.cancel(review.reviewHandle).catch(()=>{});ticket.current++;setTask(next);setReview(null);setResult(null);setConfirmed(false);setBusy(false);setName(next==='details'?resource.name:'');setTopic(next==='details'?resource.description:'');}
 function draft():OrganizationChange|null{
  if(task==='leave')return {kind:'member-leave',scope,resourceId:resource.id};
  if(task==='members')return memberAction==='invite'?account.trim()?{kind:'member-invite',scope,resourceId:resource.id,accountReference:account.trim()}:null:member&&reason.trim()?{kind:'member-remove',scope,resourceId:resource.id,memberId:member,reason:reason.trim()}:null;
  if(task==='spaces')return spaceId&&name.trim()&&Number.isInteger(ordering)&&ordering>=-2147483648&&ordering<=2147483647?{kind:'space-layout',groupId:resource.id,spaceId,name:name.trim(),ordering,channelIds:references}:null;
  if(task==='details')return name.trim()?{kind:'channel-details',channelId:resource.id,name:name.trim(),topic:topic.trim()}:null;
  return reason.trim()?{kind:'privacy-proposal',channelId:resource.id,target,reason:reason.trim()}:null;
 }
 async function prepare(){
  const change=draft();if(!change||busy||result?.status==='uncertain'||review?.status==='prepared'||!availableTask)return;
  const current=++ticket.current,origin=generation;setBusy(true);setResult(null);setReview(null);
  try{const answer=port?await port.review(change,fence):{status:'unavailable' as const,reason:t(locale,'Changes are unavailable because this service has not supplied an admitted management connection. Your proposal has not been applied.','此服務尚未提供已獲准的管理接線，目前無法變更。你的提案尚未套用。')};if(current===ticket.current&&latest.current===origin)setReview(answer);}
  catch(e){if(current===ticket.current&&latest.current===origin)setReview({status:'failed',reason:e instanceof Error?e.message:String(e)});}
  finally{if(current===ticket.current&&latest.current===origin)setBusy(false);}
 }
 async function commit(reconcile=false){
  if(!port||busy||!reconcile&&(!confirmed||review?.status!=='prepared'||review.expiresAt<=Date.now()))return;
  const current=++ticket.current,origin=generation;
  const originalHandle=reconcile&&result?.status==='uncertain'?result.operationHandle:review?.status==='prepared'?review.reviewHandle:'';
  if(!originalHandle)return;
  setBusy(true);setResult({status:'uncertain',operationHandle:originalHandle,reason:t(locale,'Checking the original change. Do not start a replacement operation.','正在核對原變更，請勿建立替代操作。')});
  try{const answer=reconcile&&result?.status==='uncertain'?await port.reconcile(result.operationHandle,fence):review?.status==='prepared'?await port.confirm(review.reviewHandle,fence):null;if(answer&&current===ticket.current&&latest.current===origin)setResult(answer);}
  catch(e){if(current===ticket.current&&latest.current===origin)setResult(uncertainManagementResult(e,originalHandle));}
  finally{if(current===ticket.current&&latest.current===origin)setBusy(false);}
 }
 // A confirmed local edit may update the resource revision before React sees
 // the response. Only query the immutable continuation, never repeat confirm.
 useEffect(()=>{
   if(initialResult?.status==='uncertain'&&previous?.generation!==generation&&port)void commit(true);
 },[]);
 const availableTask=task==='leave'?resource.membership==='joined':task==='members'?canManageMembers:canManagePolicy;
 const entries:readonly (readonly [Task,string,string])[]=[['members','Members','成員'],...(!isChannel?[['spaces','Space layout','空間配置'] as const]:[['details','Channel details','頻道資料'] as const,['privacy','Privacy proposal','保密模式提案'] as const]),['leave','Leave','退出']];
 return <section className="organization-editor"><h3>{t(locale,isChannel?'Channel management':'Group management',isChannel?'頻道管理':'群組管理')}</h3><nav className="space-tabs" aria-label={t(locale,'Management task','管理操作')}>{entries.map(([key,en,zh])=><button key={key} disabled={busy||result?.status==='uncertain'} onClick={()=>reset(key)} aria-current={task===key?'page':undefined}>{t(locale,en,zh)}</button>)}</nav><p className="context-explanation">{t(locale,'Every change is reviewed for this exact resource. A Group role never grants Channel membership or keys.','每項變更都針對此確切資源重新審查；群組角色不會授予頻道成員資格或金鑰。')}</p>
 <form onSubmit={e=>{e.preventDefault();void prepare();}}><fieldset disabled={busy||!availableTask||review?.status==='prepared'||result?.status==='uncertain'||result?.status==='confirmed'}>
 {task==='members'&&<><label>{t(locale,'Action','操作')}<select value={memberAction} onChange={e=>{setMemberAction(e.target.value as 'invite'|'remove');setReview(null);}}><option value="invite">{t(locale,'Invite an account','邀請帳號')}</option><option value="remove">{t(locale,'Remove a member','移除成員')}</option></select></label>{memberAction==='invite'?<label>{organization.authority==='synthetic-unverified'?t(locale,'Synthetic contact ID (for example, iris)','合成聯絡人 ID（例如 iris）'):t(locale,'Account reference','帳號參照')}<input value={account} onChange={e=>setAccount(e.target.value)} autoComplete="off" spellCheck={false} maxLength={256}/></label>:<><label>{t(locale,'Member','成員')}<select value={member} onChange={e=>setMember(e.target.value)}><option value="">{t(locale,'Choose a visible member','選擇可查看的成員')}</option>{resource.members?.filter(m=>m.id!==organization.principal.accountId).map(m=><option key={m.id} value={m.id}>{m.name}</option>)}</select></label><label>{t(locale,'Reason','原因')}<textarea value={reason} onChange={e=>setReason(e.target.value)} maxLength={256}/></label></>}</>}
 {task==='spaces'&&<><label>{t(locale,'Space','空間')}<select value={spaceId} onChange={e=>{const space=spaces.find(s=>s.id===e.target.value);setSpaceId(space?.id??'');setName(space?.name??'');setOrdering(Math.max(0,spaces.findIndex(s=>s.id===space?.id)));setReferences(space?.channelIds??[]);}}><option value="">{t(locale,'Choose a Space','選擇空間')}</option>{spaces.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select></label><label>{t(locale,'Display name','顯示名稱')}<input value={name} onChange={e=>setName(e.target.value)} maxLength={128}/></label><label>{t(locale,'Display order','顯示順序')}<input type="number" step={1} min={-2147483648} max={2147483647} value={ordering} onChange={e=>setOrdering(Number(e.target.value))}/></label><div className="reference-choices">{channels.map(c=><label className="checkbox-label" key={c.id}><input type="checkbox" checked={references.includes(c.id)} onChange={e=>setReferences(old=>e.target.checked?[...old,c.id]:old.filter(id=>id!==c.id))}/>{c.name}</label>)}</div><p>{t(locale,'References change organization only. They do not move messages, grant access, or delete a Channel.','引用僅改變組織方式，不會搬移訊息、授予存取權或刪除頻道。')}</p></>}
 {task==='details'&&<><label>{t(locale,'Channel name','頻道名稱')}<input value={name} onChange={e=>setName(e.target.value)} maxLength={128}/></label><label>{t(locale,'Topic','主題')}<textarea value={topic} onChange={e=>setTopic(e.target.value)} maxLength={1024}/></label></>}
 {task==='privacy'&&<><label>{t(locale,'Proposed mode','提議模式')}<select value={target} onChange={e=>setTarget(e.target.value as 'group-e2ee'|'semi-public')}><option value="group-e2ee">{t(locale,'Encrypted Channel · E2EE','加密頻道 · 端對端加密')}</option><option value="semi-public">{t(locale,'Unlisted semi-public · server-readable','不可搜尋的半公開模式 · 伺服器可讀')}</option></select></label><label>{t(locale,'Proposal reason','提案原因')}<textarea value={reason} onChange={e=>setReason(e.target.value)} maxLength={256}/></label><p className="notice warning">{t(locale,'A proposal does not change the privacy mode. Exact authority, certified transition, capacity checks and each participant’s separate consent remain required.','提案不會改變保密模式；仍須具備精確授權、認證轉換、人數檢查及每位參與者的獨立同意。')}</p></>}
 {task==='leave'&&<p className="notice warning">{t(locale,`Review leaving ${resource.name}. This request applies only to your membership in this exact resource.`,`檢視退出 ${resource.name}；此請求只適用於你在此確切資源中的成員資格。`)}</p>}
 <button className="button" type="submit" disabled={!draft()}><Icon name="info"/>{busy?t(locale,'Preparing review…','正在準備審查⋯'):t(locale,'Review change','檢視變更')}</button></fieldset></form>
 {!availableTask&&<p role="status" className="notice">{t(locale,'Your current scoped permissions do not permit this operation.','你目前在此範圍的權限不允許此操作。')}</p>}
 {review&&review.status!=='prepared'&&<p role="status" className="notice">{review.reason}</p>}
 {review?.status==='prepared'&&<div className="change-review"><h4>{t(locale,'Review the exact change','檢視確切變更')}</h4><ul>{review.summary.map((line,i)=><li key={i}>{line}</li>)}</ul><label className="checkbox-label"><input type="checkbox" checked={confirmed} onChange={e=>setConfirmed(e.target.checked)}/>{t(locale,'Apply this exact change.','套用此確切變更。')}</label><div className="button-row"><button className="button" disabled={busy||result?.status==='uncertain'} onClick={()=>{const handle=review.reviewHandle;setReview(null);setConfirmed(false);void port?.cancel(handle).catch(()=>{});}}>{t(locale,'Cancel','取消')}</button><button className="button primary" disabled={!availableTask||!confirmed||busy||review.expiresAt<=Date.now()||!!result} onClick={()=>void commit()}>{t(locale,'Confirm change','確認變更')}</button></div></div>}
 {result?.status==='confirmed'&&<button className="text-button" onClick={()=>reset(task)}>{t(locale,'Review another change','審閱其他變更')}</button>}
 {result&&<div role="status" className="notice"><p>{result.status==='confirmed'?result.summary:result.reason}</p>{result.status==='uncertain'&&<button className="button" disabled={busy||!port} onClick={()=>void commit(true)}>{t(locale,'Check original operation','核對原操作')}</button>}</div>}
 </section>;
}
