import {downloadSyntheticPair} from './export-fixture';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { FlowRoute, Locale, OwnerAction, OwnerSnapshot, UiOwnerPort, SourceProofProjection } from '../../../../../shared/core-ports/ui-owner';
import { Icon, Modal } from '../../ui/primitives';

export const SEMIPUBLIC_DISCLOSURE = {
  en: 'This group has changed from multi-party end-to-end encryption to unlisted semi-public operation because of group size or published administrator policy. It is not publicly searchable and remains invitation/approval-only. The server manages encryption and routing and can read new message content. The signed transition reason is displayed as member_cap_exceeded or admin_policy. Do you knowingly accept continued participation?',
  'zh-Hant': '因群成員規模或已公佈的管理員政策，本群已轉為【不可被公開搜尋的半公開模式】。外部使用者仍無法透過公開搜尋找到本群；未獲邀請或批准者不得加入。但伺服器將接管新訊息的加密與路由管理，可存取轉換後的訊息內容。畫面同時顯示已簽轉換事件的確切原因（member_cap_exceeded 或 admin_policy）。你是否知情並接受在此模式下繼續參與？',
} as const;
export const SEMIPUBLIC_LABEL = '🔓⚠️ 半公開大群（不可搜尋 · 伺服器可協管路由）';
export const CONSENT_ACCEPT = '我已知情並接受，繼續參與';

export function RiskDisclosure({locale}:{locale:Locale}) {
 const languages:readonly Locale[]=locale==='en'?['en','zh-Hant']:['zh-Hant','en'];
 return <div className="consent-full-copy">{languages.map(language=><p key={language} lang={language}>{SEMIPUBLIC_DISCLOSURE[language]}</p>)}</div>;
}

export function ConsentFacts({snapshot:s,locale,accountName,channelName}:{snapshot:OwnerSnapshot;locale:Locale;accountName?:string;channelName?:string}){
 const d=s.consent.disclosure;const t=(en:string,zh:string)=>locale==='en'?en:zh;
 if(!d)return <p role="status">group-semipublic-risk-v2 · {t('Disclosure metadata unavailable. No acknowledgement can be confirmed.','揭露中繼資料尚不可用，無法確認同意。')}</p>;
 const device=s.devices.find(item=>item.id===d.deviceId);
 return <div className="consent-owner-facts"><strong>{t('Synthetic disclosure · signature not verified','合成揭露 · 簽章未驗證')}</strong><dl>
  <dt>{t('Channel','頻道')}</dt><dd>{channelName??d.roomId}<small>{d.roomId} · {t('Epoch','世代')} {d.effectivePrivacyEpoch}</small></dd>
  <dt>{t('Account & device','帳號與設備')}</dt><dd>{accountName??d.accountId} · {device?.name??d.deviceId}<small>{d.accountId} / {d.deviceId}</small></dd>
  <dt>{t('Operator & recipients','營運者與接收範圍')}</dt><dd>{d.operator}<small>{d.recipientScope}</small></dd>
  <dt>{t('Transition reason','轉換原因')}</dt><dd>{d.reason==='admin_policy'?t('Published administrator policy','已公佈的管理員政策'):t('Group member limit exceeded','超過群成員上限')}<small>{d.reason}</small></dd>
  <dt>{t('Disclosure version','揭露版本')}</dt><dd>{d.revision}</dd>
  <dt>{t('Posture event','模式轉換事件')}</dt><dd>{d.postureEventId}</dd>
 </dl></div>;
}

interface Props { embedded?: boolean; route: FlowRoute; owner: UiOwnerPort; snapshot: OwnerSnapshot; locale: Locale; }
type Translate = (en: string, zh: string) => string;
type Run = (action: OwnerAction) => void;
const routeCopy: Partial<Record<FlowRoute, readonly [string, string, string, string]>> = {
  'startup': ['Welcome to a quieter exchange', '歡迎來到從容的交流空間', 'A synthetic workspace. Your real secrets stay out.', '合成演示工作區，請勿輸入真實秘密。'],
  'settings/client': ['Client & installation', '客戶端與安裝', 'Release identity is one trust axis, not a total security score.', '發行身分是一項獨立信任軸，並非總安全分數。'],
  'account/create': ['Create an identity', '建立身分', 'Review your identity and recovery material before continuing.', '繼續前，檢視身分與復原資料。'],
  'account/login': ['Your devices', '你的設備', 'Connect an existing device or link a new one.', '連線至既有設備，或連結新設備。'],
  'account/recover': ['Account recovery', '帳號復原', 'Recovery authority never comes from an ordinary password alone.', '帳號復原權限不會僅來自一般登入密碼。'],
  'security/unlock': ['Local vault', '本機保管庫', 'Local unlock and server authentication are separate decisions.', '本機解鎖與伺服器驗證是兩個獨立決策。'],
  'security/recovery-key': ['Recovery key lifecycle', '復原金鑰生命週期', 'Synthetic demonstration · no real RK exists in this renderer.', '合成演示 · 渲染器中不存在真實 RK。'],
  'security/devices': ['Devices you control', '你掌握的設備', 'Maturity, revocation and remote deletion each mean something different.', '成熟資格、撤銷與遠端刪除各有不同意義。'],
  'security/device': ['Device detail', '設備詳情', 'Observation windows cannot be inherited from another device.', '觀察期不能從另一台設備繼承。'],
  'account/migrate': ['A careful move to V8', '穩健遷移至 V8', 'Inspect. Create a fresh device. Make the cutover explicit.', '檢視來源、建立全新設備、明確選擇切換。'],
  'attachment': ['Shared file', '分享的檔案', 'Download, preview or export this attachment.', '下載、預覽或匯出此附件。'],
  'attachment/provenance': ['Source evidence', '來源證據', 'Five independent observations. No weighted authenticity score.', '五項獨立觀察，不計算加權真實性分數。'],
  'backup': ['Backup & restore', '備份與還原', 'Inspect the selected backup before restoring.', '還原前，請先檢視所選備份。'],
  'backup/restore': ['Restore with a fresh boundary', '以新邊界還原', 'Restore opens a locked context; it never restores old live ratchets.', '還原後維持鎖定，不會還原舊活動棘輪。'],
  'managed/recovery': ['Managed recovery', '受管復原', 'A separate profile with its own authorization and qualification.', '具備獨立授權與資格驗證的專用設定檔。'],
  'group/consent': ['Choose with the full picture', '完整知情後再選擇', 'This channel is server-readable. Consent is specific to your device and this epoch.', '此頻道可由伺服器讀取，同意僅限本設備與本世代。'],
  'group/overview': ['Common Ground', '共同空間', 'A governance container, not a conversation.', '治理容器，不是對話。'],
  'group/space': ['Design & Engineering', '設計與工程', 'A Space collects links. Each Channel owns its membership and history.', 'Space 整理連結，各 Channel 保有獨立成員與歷史權限。'],
  'conversation/settings': ['Conversation details', '對話詳情', 'Privacy, history and delivery facts stay separate.', '隱私、歷史與傳送事實各自獨立。'],
};
function Glyph({ name }: { name: string }) { return <Icon className="flow-icon" name={name} size={24} />; }
function Card({ title, icon = 'settings', children, className = '' }: { title: string; icon?: string; children: ReactNode; className?: string }) {
  return <section className={`flow-card card ${className}`}><h3><Glyph name={icon} />{title}</h3>{children}</section>;
}
function Action({ children, onClick, disabled = false, subtle = false, danger = false }: { children: ReactNode; onClick: () => void; disabled?: boolean; subtle?: boolean; danger?: boolean }) {
  return <button type="button" className={`button ${subtle ? 'secondary' : 'primary'} ${danger ? 'danger' : ''}`} onClick={onClick} disabled={disabled}>{children}</button>;
}
function Fact({ label, children }: { label: string; children: ReactNode }) { return <div className="flow-fact"><span>{label}</span><strong>{children}</strong></div>; }
function Tag({ children, kind = 'neutral' }: { children: ReactNode; kind?: string }) { return <span className={`status-pill ${kind}`}>{children}</span>; }

export function FlowPanel({ route, owner, snapshot: s, locale, embedded=false }: Props) {
  const [error, setError] = useState('');
  const [outcome, setOutcome] = useState('');
  const routeRef = useRef(route); routeRef.current = route;
  const actionEpoch = useRef(0);
  const t: Translate = (en, zh) => locale === 'zh-Hant' ? zh : en;
  const run: Run = action => {
    const origin = route, accountEpoch=s.fence.accountEpoch, ticket = ++actionEpoch.current; setError(''); setOutcome('');
    void owner.dispatch(action).then(() => { if (routeRef.current === origin && actionEpoch.current === ticket && owner.getSnapshot().fence.accountEpoch===accountEpoch) setOutcome(owner.getSnapshot().notice); }).catch(e => { if (routeRef.current === origin && actionEpoch.current === ticket && owner.getSnapshot().fence.accountEpoch===accountEpoch) setError(e instanceof Error ? e.message : 'Owner operation failed'); });
  };
  const copy = routeCopy[route] ?? ['Workspace', '工作區', 'Review the information for this action.', '檢視此操作所需的資訊。'];
  useEffect(() => { setError(''); setOutcome(''); return () => { actionEpoch.current++; }; }, [route]);
  return <div className="flow-page panel" data-route={route}>
    <header className="flow-page-header"><h1>{locale === 'zh-Hant' ? copy[1] : copy[0]}</h1><p>{locale === 'zh-Hant' ? copy[3] : copy[2]}</p></header>
    {!embedded&&<p className="flow-synthetic-label">SYNTHETIC OWNER · TEST ONLY</p>}
    {error && <div className="notice blocked" role="alert">{error}</div>}
    {route === 'account/login' && <Login s={s} t={t} run={run} />}
    {route === 'account/create' && <><Card title={t('A new identity begins here', '全新身分從此開始')} icon="person"><p>{t('This demonstration creates no cryptographic identity. Practice the genesis reading and five-question confirmation flow using invalid DEMO-WORD labels.', '本演示不會建立密碼學身分。使用無效 DEMO-WORD 標籤，練習創世閱讀與五題確認流程。')}</p><Fact label={t('Input policy', '輸入政策')}>{t('Real RK import blocked', '封鎖真實 RK 匯入')}</Fact></Card><Mnemonic s={s} t={t} run={run} owner={owner} genesisOnly /></>}
    {route === 'account/recover' && <div className="flow-grid"><Card title={t('Recover access to your account', '復原帳號存取')} icon="recovery"><p>{t('Review the recovery options available for this account. This isolated environment accepts no real recovery key or credentials.', '檢視此帳號可用的復原選項。此隔離環境不接受真實復原金鑰或憑證。')}</p><div className="flow-actions"><Action onClick={() => run({ type: 'session-recover' })}>{t('Review recovery options', '檢視復原選項')}</Action></div></Card><Credentials t={t}/></div>}
    {route === 'security/unlock' && <Card title={t('Local disclosure permission', '本機揭露權限')} icon="key"><Fact label={t('Vault', '保管庫')}>{s.session.status}</Fact><p>{t('Only simulated prompts are available here. Locking revokes the disclosure generation, hides previews and closes the recovery-word view. Unlocking the operating system alone never unlocks the vault.', '此處僅提供模擬提示。鎖定會撤銷揭露世代、遮蔽預覽並關閉復原詞視圖；解鎖作業系統不會自動解鎖保管庫。')}</p><div className="flow-actions"><Action onClick={() => run({ type: 'session-unlock' })}>{t('Simulate protected local unlock', '模擬受保護本機解鎖')}</Action><Action subtle onClick={() => run({ type: 'session-lock' })}>{t('Lock and clear disclosure', '鎖定並清除揭露')}</Action></div></Card>}
    {route === 'security/recovery-key' && <Mnemonic s={s} t={t} run={run} owner={owner} />}
    {(route === 'security/devices' || route === 'security/device') && <Devices s={s} t={t} run={run} />}
    {route === 'account/migrate' && <Migration s={s} t={t} run={run} />}
    {(route === 'attachment' || route === 'attachment/provenance') && <Attachment s={s} t={t} run={run} expandedSource={route==='attachment/provenance'}/>}
    {(route === 'backup' || route === 'backup/restore') && <Backup s={s} t={t} run={run} />}
    {route === 'managed/recovery' && <Card title={t('MIHR · separate managed profile', 'MIHR · 獨立受管設定檔')} icon="recovery"><img className="flow-brand-badge" src="/assets/original/brand/mihr-recovery-status-v1.svg" alt="MIHR recovery status"/><Tag kind="warning">DEFERRED / UNQUALIFIED</Tag><p>{t('Managed recovery requires its own profile, owner quorum, case binding and native qualification. This test interface can inspect the refusal, but cannot claim organization authority or Layer 2 key access.', '受管復原需要專用設定檔、owner 法定人數、案件綁定與原生資格驗證。本測試介面可檢視拒絕結果，但不會宣稱組織權限或 Layer 2 金鑰存取。')}</p><Fact label={t('Outcome', '結果')}>{s.backup.mihr}</Fact><Action onClick={() => run({ type: 'mihr-request' })}>{t('Request managed recovery', '請求受管復原')}</Action></Card>}
    {route === 'group/consent' && <Consent s={s} t={t} locale={locale} run={run} />}
    {route === 'settings/client' && <Client s={s} t={t} run={run}/>}
    {route === 'startup' && <Card title={t('A fully local, synthetic experience', '完整本機合成體驗')} icon="conversation"><p>{t('Explore five platform expressions of the same semantic view-model. The browser remains a permanent test surface. Native capture controls, secure prompts and release signatures are not qualified here.', '探索同一語義 View-Model 的五種平台形態。瀏覽器永久維持測試範圍；此處未取得原生擷取限制、安全提示或發行簽章資格。')}</p><Fact label={t('Release', '發行')}>epocanvas-product-2.1.0 · TEST ONLY</Fact><Action onClick={() => run({ type: 'session-existing' })}>{t('Activate synthetic workspace', '啟用合成工作區')}</Action></Card>}
    {(route === 'group/overview' || route === 'group/space' || route === 'conversation/settings') && <Hierarchy s={s} route={route} t={t} run={run}/>}
    {outcome && <div className="flow-owner-notice" role="status"><span className="eyebrow">{t('Result · synthetic environment', '結果 · 合成環境')}</span><p>{outcome}</p></div>}
  </div>;
}

function Credentials({ t }: { t: Translate }) {
  return <Card title={t('Four credentials. Four purposes.', '四類憑證，四種用途。')} icon="key"><div className="credential-list">
    <Fact label={t('Login password', '登入密碼')}>{t('Account authentication', '帳號驗證')}</Fact>
    <Fact label="TOTP">{t('Time-bound account factor', '有時限帳號因素')}</Fact>
    <Fact label={t('Second-tier password', '二級密碼')}>{t('Local protected-material unlock', '本機受保護材料解鎖')}</Fact>
    <Fact label={t('24-word RK', '24 詞 RK')}>{t('Account recovery material', '帳號復原材料')}</Fact>
  </div><p className="muted">{t('No field on this page accepts these secrets. Every prompt uses an explicit synthetic credential.', '此頁沒有接收上述秘密的欄位，所有提示均使用明確標示的合成憑證。')}</p></Card>;
}
function Login({ s, t, run }: { s: OwnerSnapshot; t: Translate; run: Run }) {
  const p = s.pairing;
  const linking = !['idle','active','expired'].includes(p.stage);
  return <>
    {s.session.status!=='unlocked'&&<Card title={t('Continue on this device','在此設備繼續')} icon="device">
      <p>{t('Use your registered device to sign in. This isolated environment uses a synthetic identity and accepts no real credentials.','使用已登記設備登入。此隔離環境使用合成身分，不接受真實憑證。')}</p>
      {s.session.login==='result-lost'?<div className="notice warning"><p>{t('Sign-in may have completed. Check the original result before trying again.','登入可能已完成，請先核對原結果。')}</p><Action onClick={()=>run({type:'session-reconcile'})}>{t('Check sign-in result','核對登入結果')}</Action></div>:<Action onClick={()=>run({type:'session-existing'})}>{t('Continue with this device','使用此設備繼續')}</Action>}
      <details className="flow-help"><summary>{t('How your credentials are used','憑證的使用方式')}</summary><Credentials t={t}/></details>
    </Card>}
    <Card title={t('Link a new device','連結新設備')} icon="identity-change">
      <p>{t('Keep both devices nearby. Compare the code through a separate trusted channel before transferring account access.','請備妥兩台設備。透過獨立可信管道核對代碼，再移轉帳號存取。')}</p>
      {p.stage==='idle'&&<Action onClick={()=>run({type:'pair-begin'})}>{t('Start linking','開始連結')}</Action>}
      {linking&&<>
        <ol className="flow-steps"><li className="active">{t('Compare devices','核對設備')}</li><li className={p.imported?'active':''}>{t('Transfer access','移轉存取')}</li><li className={p.stage==='ready'?'active':''}>{t('Activate','啟用')}</li></ol>
        {p.deadline!==null&&<p className="pairing-deadline" role="status">{t('Time remaining','剩餘時間')} <strong>{Math.floor(p.remaining/60)}:{String(p.remaining%60).padStart(2,'0')}</strong></p>}
        <p className="context-explanation">{t('The new device cannot send messages or import history until activation.','啟用前，新設備無法傳送訊息或匯入歷史。')}</p>
      </>}
      {['provision','compare'].includes(p.stage)&&<div className="flow-sas"><strong>EMBER · RIVER · MAPLE · ORBIT</strong><p>{t('Synthetic comparison code. Check the same code on the other isolated device through a separate channel.','合成核對碼。請透過獨立管道，核對另一台隔離設備上的相同代碼。')}</p><Action onClick={()=>run({type:'pair-compare'})}>{t('The codes match','代碼相符')}</Action></div>}
      {p.stage==='import'&&<Action onClick={()=>run({type:'pair-import'})}>{t('Transfer to this device','移轉至此設備')}</Action>}
      {p.stage==='ready'&&<Action onClick={()=>run({type:'pair-finish'})}>{t('Activate this new device','啟用此新設備')}</Action>}
      {p.stage==='result-lost'&&<div className="notice warning"><p>{t('Activation may already have completed. Check the original result; do not begin another transfer.','啟用可能已完成。請核對原結果，不要重新移轉。')}</p><Action onClick={()=>run({type:'pair-reconcile'})}>{t('Check activation result','核對啟用結果')}</Action></div>}
      {p.stage==='active'&&<><p className="notice complete">{t('The synthetic device is active. Its observation period starts now; no maturity is inherited.','合成設備已啟用，觀察期從現在開始，未繼承成熟資格。')}</p><Action subtle onClick={()=>run({type:'pair-begin'})}>{t('Link another device','連結其他設備')}</Action></>}
      {p.stage==='expired'&&<><p className="notice warning">{t('This linking request expired. Sign in again to start a new request. Your history is not declared lost.','此連結請求已逾期。請重新登入後開始新請求；這不代表歷史資料遺失。')}</p><Action onClick={()=>run({type:'pair-begin'})}>{t('Start a new request','開始新請求')}</Action></>}
    </Card>
  </>;
}
function Devices({ s, t, run }: { s: OwnerSnapshot; t: Translate; run: Run }) {
 const [review,setReview]=useState<{id:string;action:'device-revoke'|'device-wipe';epoch:number}|null>(null);
 const [confirmed,setConfirmed]=useState(false);
 const target=review?.epoch===s.fence.accountEpoch?s.devices.find(d=>d.id===review.id):undefined;
 const close=()=>{setReview(null);setConfirmed(false);};
 useEffect(()=>{close();},[s.fence.accountEpoch,s.faults.locked]);
 return <><div className="notice neutral">{t('Devices in their observation period can still use ordinary authorized chat. Sensitive actions require separate verification.','觀察期中的設備仍可使用一般已授權聊天；敏感操作需要獨立驗證。')}</div><div className="flow-device-grid">{s.devices.map(d=><Card key={d.id} title={d.name} icon="device"><div className="flow-device-top"><div className={`device-silhouette ${d.kind}`}><Glyph name="device"/></div><div><Tag kind={d.status==='retired'?'warning':'neutral'}>{d.status==='mature'?t('Mature','已成熟'):d.status==='retired'?t('Retired','已退休'):t('Observation period','觀察期')}</Tag>{d.current&&<Tag>{t('Current device','目前設備')}</Tag>}</div></div><Fact label={t('Device reference','設備參照')}>{d.id}</Fact><Fact label={t('Observation','觀察期')}>{d.status==='mature'?t('Mature (synthetic)','已成熟（合成）'):d.status==='retired'?t('Retired · access withdrawn','已退休 · 已撤回存取權'):t(`${d.daysRemaining} days remaining`,`尚餘 ${d.daysRemaining} 天`)}</Fact>{d.status==='observation'&&<progress max={30} value={30-d.daysRemaining}/>}<Fact label={t('Remote wipe','遠端擦除')}>{d.wipe==='none'?t('Not requested','未請求'):d.wipe==='wipe_requested'?t('Requested · awaiting outcome','已請求 · 等待結果'):t('Outcome unknown','結果未知')}</Fact>{d.wipe!=='none'&&<p className="notice warning">{t('A request is not proof of physical deletion. The remote outcome remains unknown.','提出請求不代表已物理刪除，遠端結果仍未知。')}</p>}<div className="flow-actions"><Action subtle danger disabled={d.status==='retired'} onClick={()=>{setConfirmed(false);setReview({id:d.id,action:'device-revoke',epoch:s.fence.accountEpoch});}}>{t('Revoke device','撤銷設備')}</Action><Action subtle disabled={d.wipe!=='none'} onClick={()=>{setConfirmed(false);setReview({id:d.id,action:'device-wipe',epoch:s.fence.accountEpoch});}}>{t('Request remote wipe','請求遠端擦除')}</Action></div></Card>)}</div>
 <Card title={t('Sensitive actions','敏感操作')} icon="person"><Fact label={t('Independent user verification','獨立使用者驗證')}>{s.faults.uv?t('Available in this synthetic environment','此合成環境可用'):t('Unavailable · sensitive actions blocked','不可用 · 敏感操作已封鎖')}</Fact></Card>
 {review&&target&&<Modal title={review.action==='device-revoke'?t('Revoke this device?','撤銷此設備？'):t('Request a remote wipe?','請求遠端擦除？')} closeLabel={t('Cancel','取消')} onClose={close}><h3>{target.name}</h3><p className="context-explanation">{target.id}{target.current?` · ${t('This is your current device','這是目前使用的設備')}`:''}</p><p>{review.action==='device-revoke'?t('This device will lose authorization for new activity. Revocation does not prove that copies already held on it have been deleted.','此設備將失去新活動的授權；撤銷不代表已刪除設備上既有的副本。'):t('Send a request to erase protected local data on this device. It may be offline, and physical deletion cannot be guaranteed.','向此設備提出擦除受保護本機資料的請求。設備可能離線，無法保證物理刪除。')}</p>{target.current&&review.action==='device-revoke'&&<p className="notice warning">{t('Your current session will lock immediately.','目前工作階段會立即鎖定。')}</p>}<label className="checkbox-label"><input type="checkbox" checked={confirmed} onChange={e=>setConfirmed(e.target.checked)}/>{t('I have checked the device and understand the consequences.','我已核對設備並了解上述後果。')}</label><div className="button-row"><button className="button" onClick={close}>{t('Cancel','取消')}</button><button className="button danger" disabled={!confirmed||!s.faults.uv||review.action==='device-revoke'&&target.status==='retired'} onClick={()=>{if(review.epoch!==s.fence.accountEpoch)return;run({type:review.action,id:target.id});close();}}>{review.action==='device-revoke'?t('Confirm revocation','確認撤銷'):t('Confirm wipe request','確認擦除請求')}</button></div>{!s.faults.uv&&<p role="status">{t('Independent user verification is unavailable.','獨立使用者驗證目前不可用。')}</p>}</Modal>}
 </>;
}
function Migration({ s, t, run }: { s: OwnerSnapshot; t: Translate; run: Run }) {
 const m = s.migration;
 return <><div className="notice neutral">{t('V7.4 data migration is a bounded data handoff. This independent frontend imports no V7.4 UI or runtime code.', 'V7.4 資料遷移是有界資料交接；此獨立前端未匯入 V7.4 UI 或執行期程式碼。')}</div><ol className="flow-steps"><li className={m.step>=1?'active':''}>{t('Inspect source', '檢視來源')}</li><li className={m.step>=2?'active':''}>{t('Fresh V8 device', '全新 V8 設備')}</li><li className={m.step>=3?'active':''}>{t('Explicit cutover', '明確切換')}</li></ol><Card title={t('A bounded, reviewable migration plan', '有界且可檢視的遷移計畫')} icon="identity-change"><Fact label={t('Source', '來源')}>V7.4 demo companion / demo-android-02</Fact><Fact label={t('Retained', '保留內容')}>{t('Account continuity + authenticated history', '帳號延續性與已認證歷史')}</Fact><Fact label={t('Freshly provisioned', '全新預置')}>{t('Device keys, prekeys, X3DH / DPS, observation', '設備金鑰、預金鑰、X3DH／DPS、觀察期')}</Fact><Fact label={t('Current state', '目前狀態')}>{m.status}</Fact><div className="flow-actions"><Action disabled={m.step>0} onClick={() => run({ type: 'migration-inspect' })}>{t('1 · Inspect bounded plan', '1 · 檢視有界計畫')}</Action><Action disabled={m.step!==1} onClick={() => run({ type: 'migration-new-device' })}>{t('2 · Create new device plan', '2 · 建立新設備計畫')}</Action></div>{m.step>=2 && <div className="flow-choice-grid"><label className="choice-card"><input type="radio" name="migration-choice" checked={m.choice==='add'} disabled={m.step===3} onChange={() => run({ type: 'migration-choice', choice: 'add' })}/><strong>{t('Add a companion', '新增配對設備')}</strong><p>{t('Keep the existing source device authorized.', '保留既有來源設備的授權。')}</p></label><label className="choice-card"><input type="radio" name="migration-choice" checked={m.choice==='replace'} disabled={m.step===3} onChange={() => run({ type: 'migration-choice', choice: 'replace' })}/><strong>{t('Replace the source', '替換來源設備')}</strong><p>{t('Atomically retire the named source before successor business access.', '在後繼設備取得業務權限前，原子退休明列來源。')}</p></label></div>}{m.step===2 && <Action onClick={() => run({ type: 'migration-cutover' })}>{t('3 · Confirm explicit cutover', '3 · 確認明確切換')}</Action>}{m.formalSession && <div className="flow-progress"><Fact label={t('Formal session established · asynchronous history', '正式會話已建立 · 非同步歷史')}>{m.importProgress}%</Fact><progress max={100} value={m.importProgress}/><p>{t('Bulk history import does not hold bootstrap open.', '大量歷史匯入不延長 bootstrap。')}</p></div>}</Card><Card title={t('Old outbox · outcome unknown', '舊 Outbox · 結果未知')} icon="alert" className="warning-card"><p>{t('Reconcile only the original source operations. Unknown results are not proof that messages were never sent.', '僅核對來源設備的原操作；結果未知不代表訊息從未傳送。')}</p><div className="flow-table"><div><code>old-op-001</code><Tag kind="pending">{m.outbox==='reconciled'?'source admission found':'unknown'}</Tag></div><div><code>old-op-002</code><Tag kind="warning">unknown</Tag></div><div><code>old-op-003</code><Tag kind="warning">unknown</Tag></div></div><Action subtle onClick={() => run({ type: 'migration-reconcile' })}>{t('Inspect original operations', '檢視原操作')}</Action><p className="muted">{t('No retry-all. No automatic resend. No new DPS encryption.', '不提供全部重試、不自動重傳、不使用新 DPS 加密。')}</p></Card></>;
}

function Mnemonic({ s, t, run, owner, genesisOnly=false }: { genesisOnly?:boolean; s: OwnerSnapshot; t: Translate; run: Run; owner: UiOwnerPort }) {
 const m = s.mnemonic;
 useEffect(() => () => { void owner.dispatch({type:'mnemonic-close'}); },[owner]);
 const indices = [3,8,12,17,23];
 const answer = indices[m.question] ?? 3;
 const demoWord = (n: number) => `DEMO-WORD-${String(n).padStart(2,'0')}`;
 return <Card title={t('Recovery words', '復原詞')} icon="recovery" className="mnemonic-card"><div className="notice warning">{t('Invalid demonstration words only. This browser never accepts, generates or displays a real 24-word RK. Native capture exclusion and protected prompts remain unqualified.', '僅使用無效演示詞。本瀏覽器不接收、產生或顯示真實 24 詞 RK；原生擷取排除與受保護提示仍未取得資格。')}</div><div className="flow-actions"><Action disabled={m.stage==='reading'||m.stage==='quiz'} onClick={() => run({ type: 'mnemonic-begin', mode: 'genesis' })}>{t('Create recovery words', '建立復原詞')}</Action>{!genesisOnly&&<Action subtle disabled={m.stage==='reading'||m.stage==='quiz'} onClick={() => run({ type: 'mnemonic-begin', mode: 'review' })}>{t('Review recovery words', '複看復原詞')}</Action>}</div>
 {m.stage==='reading' && <div className="synthetic-word-view" onCopy={e=>e.preventDefault()} onCut={e=>e.preventDefault()} onContextMenu={e=>e.preventDefault()}><div className="flow-card-lead"><strong>{t('These are not valid recovery words', '這些不是有效復原詞')}</strong><Tag kind="pending">{m.secondsRemaining}s</Tag></div><div className="demo-word-grid">{Array.from({length:24},(_,i)=><div key={i}><span>{i+1}</span><b>{demoWord(i+1)}</b></div>)}</div><p>{t('The 60-second reading timer pauses when the five-question quiz begins. Leaving this route clears the visible words.', '進入五題測驗後暫停 60 秒閱讀計時，離開此頁即清除可見詞組。')}</p><div className="flow-actions"><Action onClick={() => run({ type: 'mnemonic-quiz' })}>{t('I have recorded the demo words', '我已記下演示詞')}</Action><Action subtle onClick={() => run({ type: 'mnemonic-close' })}>{t('Close and clear', '關閉並清除')}</Action></div></div>}
 {m.stage==='quiz' && <div className="synthetic-quiz"><Tag kind="pending">{t('Reading timer paused', '閱讀計時已暫停')}</Tag><h4>{t(`Question ${m.question+1} of 5 · select demo word ${answer}`, `第 ${m.question+1}／5 題 · 選擇演示詞 ${answer}`)}</h4><div className="flow-choice-grid">{[answer,answer===24?1:answer+1,answer===1?24:answer-1].map((n,i)=><Action key={i} subtle onClick={()=>run({type:'mnemonic-answer',correct:n===answer})}>{demoWord(n)}</Action>)}</div><Action subtle onClick={()=>run({type:'mnemonic-close'})}>{t('Cancel and clear', '取消並清除')}</Action></div>}
 {m.stage==='failed' && <div className="notice warning">{m.activeIdentityPreserved?t('Review failed. The active RK / DID remains intact; only this disclosure session was cleared.', '複看失敗，現有 RK／DID 保留不變，僅清除此揭露階段。'):t('Genesis quiz failed. Only the unused synthetic genesis seed was discarded; start a new ceremony.', '創世測驗失敗，僅丟棄尚未使用的合成創世種子，請重新開始儀式。')}</div>}
 {m.stage==='passed' && <div className="notice complete">{t('Five answers confirmed. The synthetic word display and quiz choices have been cleared.', '五題已確認，合成詞視圖與測驗選項已清除。')}</div>}
 {m.stage==='closed' && <p className="muted">{t('Disclosure closed. No words or quiz answers are persisted or logged.', '揭露已關閉，不會持久保存或記錄詞組與測驗答案。')}</p>}
 <p className="muted">{t('Missing independent UV blocks review and genesis. Synthetic labels are not evidence of secure memory zeroization.', '缺少獨立 UV 時封鎖複看與創世。合成標籤不構成安全記憶體零化證據。')}</p></Card>;
}

function Attachment({ s, t, run, expandedSource=false }: { s: OwnerSnapshot; t: Translate; run: Run; expandedSource?:boolean }) {
 const a=s.attachment;
 const stageLabel=a.stage==='placeholder'?t('Not downloaded','尚未下載'):a.stage==='downloading'?t('Downloading','下載中'):a.stage==='paused'?t('Paused','已暫停'):a.stage==='verifying'?t('Checking file','檢查檔案中'):a.stage==='ready'?t('Ready to open','可開啟'):a.stage==='cancelled'?t('Download cancelled','已取消下載'):t('Preview unavailable','無法預覽');
 return <><Card title={t('Shared file', '分享的檔案')} icon="attachment"><div className="attachment-hero"><div className="file-tile">{a.format==='text'?'TXT':'PDF'}</div><div><strong>{t('Synthetic attachment', '合成附件')}</strong><p>{a.format==='text'?'text/plain':'application/pdf'}</p><Tag kind={a.stage==='ready'?'complete':a.stage==='unsupported'?'blocked':'neutral'}>{stageLabel}</Tag></div></div>{['downloading','paused','verifying'].includes(a.stage)&&<div className="flow-progress"><progress aria-label={t('Download progress','下載進度')} max={100} value={a.progress}/><span>{a.progress}%</span></div>}<p>{a.stage==='verifying'?t('Checking the complete file before opening it.','開啟前正在檢查完整檔案。'):t('Opening this file does not send a read receipt.','開啟此檔案不會送出已讀回條。')}</p><div className="flow-actions">
 {['placeholder','cancelled','unsupported'].includes(a.stage) && <Action onClick={()=>run({type:'attachment-fetch'})}>{t('Download synthetic attachment', '下載合成附件')}</Action>}
 {a.stage==='downloading'&&<Action subtle onClick={()=>run({type:'attachment-pause'})}>{t('Pause transfer', '暫停傳輸')}</Action>}
 {a.stage==='paused'&&<Action onClick={()=>run({type:'attachment-resume'})}>{t('Resume transfer', '續傳')}</Action>}
 {['downloading','paused','verifying'].includes(a.stage)&&<Action subtle onClick={()=>run({type:'attachment-cancel'})}>{t('Cancel download', '取消下載')}</Action>}
 {a.stage==='ready'&&<><Action onClick={()=>run({type:'attachment-preview'})}>{t('Open preview', '開啟預覽')}</Action><Action subtle onClick={()=>run({type:'export-begin',legacy:false})}>{t('Export file', '匯出檔案')}</Action></>}
 </div>
 {a.stage==='unsupported'&&<div className="notice blocked">{t('No qualified PDF preview is installed. External opening is refused. No host viewer was invoked.', '未安裝合格 PDF 預覽器，拒絕外部開啟，未呼叫宿主檢視程式。')}</div>}
 {a.previewOpen&&<div className="isolated-preview" role="region" aria-label={t('Constrained synthetic text preview','受限合成文字預覽')}><div className="preview-title"><strong>{t('ISOLATED PREVIEW SHELL · SYNTHETIC', '隔離預覽殼 · 合成')}</strong><button className="button secondary" onClick={()=>run({type:'attachment-close-preview'})}>{t('Close', '關閉')}</button></div><pre>{a.previewText??t('Waiting for the owner-released stream. No substitute preview is displayed.','等待 Owner 釋放的串流，不顯示替代預覽。')}</pre><p className="muted">{t('Text-only React rendering. This shell is not evidence of an OS sandbox.', '僅由 React 渲染逸出文字；此外殼不構成作業系統沙箱證據。')}</p></div>}
 </Card><details className="flow-help" open={expandedSource}><summary>{t('File source details','檔案來源詳情')}</summary><SourcePanel source={s.source} t={t} run={run}/></details><ExportPanel s={s} t={t} run={run}/></>;
}
function SourcePanel({source,t,run}:{source:SourceProofProjection;t:Translate;run:Run}) {
 const variants: Array<[SourceProofProjection['variant'],string,string]>=[['verified','Verified root','已驗證根記錄'],['revoked','Revoked signer','已撤銷簽署者'],['mismatch','Mismatch + watermark','不匹配與水印候選'],['partial','Partial history','不完整歷史'],['absent','No receipt','無回執']];
 return <Card title={t('File source · five independent facts', '檔案來源 · 五項獨立事實')} icon="source"><div className="source-axes"><Fact label={t('Exact byte binding','精確位元組綁定')}>{source.binding}</Fact><Fact label={t('Signature','簽章')}>{source.signature}</Fact><Fact label={t('Signer authority','簽署者權限')}>{source.signer}</Fact><Fact label={t('Declared history','已宣告歷史')}>{source.history}</Fact><Fact label={t('Auxiliary watermark','輔助水印')}>{source.auxiliary}</Fact></div><Fact label={t('Bounded verdict','有界結論')}><Tag kind={source.verdict==='failed'?'blocked':source.verdict==='untrusted'?'warning':'neutral'}>{source.verdict}</Tag></Fact>{source.failureReason&&<code>{source.failureReason}</code>}{source.variant==='partial'&&<p className="notice warning">{t('Current receipt checks pass. Some declared history is unavailable; this does not assert complete real-world provenance.', '目前回執檢查通過，但部分已宣告歷史不可用，並不代表完整現實來源。')}</p>}{source.variant==='mismatch'&&<p className="notice blocked">{t('Known byte mismatch takes precedence. A watermark candidate cannot turn failure into verified.', '已知位元組不匹配優先判定失敗，水印候選不能將失敗改為已驗證。')}</p>}{source.variant==='absent'&&<p>{t('No source receipt is present. Absence is not evidence of forgery.', '不存在來源回執，缺失不代表偽造。')}</p>}<p className="muted">{t('These checks concern this file and its available receipt. They do not certify its author or every part of its history.', '這些檢查僅針對此檔案及可取得的回執，不代表作者或所有歷史已獲認證。')}</p></Card>;
}
function ExportPanel({s,t,run}:{s:OwnerSnapshot;t:Translate;run:Run}) {
 const e=s.export;
 if(e.stage==='idle'||e.stage==='cancelled')return null;
 return <Card title={t('Explicit export boundary','明確匯出邊界')} icon="download" className="warning-card"><Tag kind="warning">{e.stage}</Tag>{e.stage==='warning'&&<><p>{t('The exported file is plaintext outside the protected owner. Other applications and backups may read or retain it. Confirm only the synthetic demonstration asset.', '匯出檔案會以明文離開受保護 owner，其他應用程式與備份可能讀取或保留它。此處僅確認合成演示資產。')}</p><Fact label={t('Atomic output pair','原子輸出配對')}>asset.bin + source-receipt.json</Fact><Action onClick={()=>run({type:'export-confirm'})}>{t('Continue with explicit export','繼續明確匯出')}</Action></>}{e.stage==='identity-disclosure'&&<><h4>PV-012 · {t('Historical identity disclosure','歷史身分揭露')}</h4><p>{t('This historical DASW asset may contain account and device identifiers. Preserve the original signed bytes. Omitting a sidecar does not make embedded identity anonymous. Confirm that you understand this separate disclosure.', '此歷史 DASW 資產可能包含帳號與設備識別碼，必須保留原始已簽位元組。略去附屬回執不會讓內嵌身分匿名。請確認理解此獨立揭露。')}</p><Action danger onClick={()=>run({type:'export-confirm'})}>{t('I understand · export demo pair','我已理解 · 匯出演示配對')}</Action></>}{e.stage==='confirmed'&&<><p>{t('Synthetic pair prepared. It is not a valid cryptographic receipt or proof of native atomic export.', '合成配對已備妥，並非有效密碼學回執或原生原子匯出證據。')}</p><button className="button primary" disabled={s.mode!=='synthetic-owner'||!e.output||s.faults.locked||s.session.status!=='unlocked'||s.attachment.stage!=='ready'} onClick={downloadSyntheticPair}>{t('Download synthetic export pair','下載合成匯出配對')}</button></>}{e.stage!=='confirmed'&&<Action subtle onClick={()=>run({type:'export-cancel'})}>{t('Cancel export','取消匯出')}</Action>}</Card>;
}
function Backup({s,t,run}:{s:OwnerSnapshot;t:Translate;run:Run}) {
 const b=s.backup;
 return <div className="flow-grid"><Card title={t('Inspect & restore','檢視與還原')} icon="backup">{b.stage!=='idle'&&<Tag>{b.stage}</Tag>}<Fact label={t('Selected backup','所選備份')}>demo-continuity-v8.ecbackup</Fact><p>{t('Only the supplied synthetic backup is available in this environment. No personal backup or recovery key is accepted.', '此環境僅提供附帶的合成備份，不接受個人備份或真實恢復金鑰。')}</p><progress max={100} value={b.progress}/><div className="flow-actions"><Action disabled={b.stage==='verifying'} onClick={()=>run({type:'backup-verify'})}>{t('Verify backup','驗證備份')}</Action><Action subtle disabled={b.stage!=='verified'} onClick={()=>run({type:'backup-restore'})}>{t('Review restore','檢視還原')}</Action></div>{b.stage==='restore-confirm'&&<div className="notice warning"><p>{t('Restore into a fresh, locked context. Old session ratchets and device maturity are not restored. Continue?', '還原至全新鎖定環境，不還原舊會話棘輪或設備成熟資格。是否繼續？')}</p><Action onClick={()=>run({type:'backup-confirm-restore'})}>{t('Restore this backup','還原此備份')}</Action></div>}{b.stage==='restored'&&<p className="notice complete">{t('Synthetic restore completed. The local vault is locked. Use the explicit unlock flow to continue.', '合成還原完成，本機保管庫維持鎖定，請經明確解鎖流程繼續。')}</p>}</Card><Card title={t('SHBF · account scope only','SHBF · 僅限帳號範圍')} icon="backup"><div className="flow-brand-row"><img className="flow-brand-badge" src="/assets/original/brand/shbf-account-temporary.svg" alt="SHBF temporary account hosting"/><img className="flow-brand-badge" src={`/assets/original/brand/shbf-eligibility-badge-${b.shbf==='eligible'?'enabled':b.shbf}.svg`} alt={`SHBF ${b.shbf}`}/></div><Tag>{b.shbf}</Tag><p>{t('Temporary hosting and account eligibility are separate from Layer 0 server trust. This badge cannot act as a general shield.', '暫時托管與帳號資格獨立於 Layer 0 伺服器信任，此徽章不能作為一般盾牌。')}</p><Action subtle onClick={()=>run({type:'shbf-check'})}>{t('Check eligibility','檢查資格')}</Action></Card></div>;
}
function Consent({s,t,locale,run}:{s:OwnerSnapshot;t:Translate;locale:Locale;run:Run}) {
 return <Card title={SEMIPUBLIC_LABEL} icon="server-readable" className="warning-card"><Tag kind="warning">SERVER-READABLE</Tag><RiskDisclosure locale={locale}/><ConsentFacts snapshot={s} locale={t('en','zh-Hant') as Locale}/><Fact label={t('Owner acknowledgment','Owner 確認')}>{s.consent.acknowledged?'ACK received':'AWAITING_CONSENT'}</Fact><p>{t('Accepting permits new messages after the owner acknowledges this exact device/channel/epoch tuple. Declining keeps the channel read-only. Consent is not inherited by another device or epoch.', '接受並取得 owner 對此設備／頻道／世代組合的確認後，才允許新訊息。拒絕則維持唯讀，同意不轉移至其他設備或世代。')}</p><div className="flow-actions">{!s.consent.requested&&<Action subtle onClick={()=>run({type:'consent-request',channel:'community-lounge'})}>{t('Review current consent request','檢視目前同意請求')}</Action>}<Action disabled={!s.consent.requested||s.consent.acknowledged} onClick={()=>run({type:'consent-confirm'})}>{CONSENT_ACCEPT}</Action><Action subtle onClick={()=>run({type:'consent-cancel'})}>{t('Remain read-only','維持唯讀')}</Action><Action subtle danger onClick={()=>run({type:'consent-leave'})}>{t('Leave this channel','離開此頻道')}</Action></div><p>{t('The server can read new messages after the transition.', '伺服器端可讀取轉換後的新訊息。')}</p></Card>;
}
function Client({s,t}:{s:OwnerSnapshot;t:Translate;run:Run}) {
 return <div className="flow-grid"><Card title={t('About EpoCanvas','關於 EpoCanvas')} icon="device"><Fact label={t('Version','版本')}>2.2.0</Fact><Fact label={t('Protocol baseline','協議基線')}>ECCP V8.0 · version27 / r29</Fact><Fact label={t('Environment','環境')}>{t('Isolated Web · synthetic data','隔離 Web · 合成資料')}</Fact><p>{t('This Web build does not connect to production services or accept real credentials.','此 Web 建置不連接正式服務，也不接受真實憑證。')}</p><a className="button" href="/releases/">{t('Release notes','版本記錄')}</a></Card><Card title={t('Client release status','客戶端發行狀態')} icon="source"><Fact label={t('Current status','目前狀態')}>{s.faults.release}</Fact><p>{t('Native integrity and release qualification require separate evidence. This status does not describe TLS, server trust or device rollback protection.','原生完整性及發行資格需要獨立證據，此狀態不代表 TLS、伺服器信任或設備防回滾保護。')}</p><a className="text-button" href="/verification/">{t('View platform qualifications','查看平台資格')}</a></Card></div>;
}
function Hierarchy({s,route,t,run}:{s:OwnerSnapshot;route:FlowRoute;t:Translate;run:Run}) {
 return <div className="flow-grid"><Card title={t('Independent authority boundaries','獨立權限邊界')} icon="hierarchy"><Fact label="Group">{t('Governance only · no composer','僅治理 · 沒有輸入區')}</Fact><Fact label="Space">{t('Links · no inherited membership','連結 · 不繼承成員資格')}</Fact><Fact label="Channel">{t('Own membership, history, sender-key & consent','獨立成員、歷史、sender-key 與同意')}</Fact><Fact label="1:1 Sovereign">{t('Separate E2EE conversation','獨立 E2EE 對話')}</Fact><p>{t('Selecting a parent does not authorize its children. Use the channel list to open an independently authorized conversation.', '選取上層不會授權子層，請從頻道列表開啟獨立授權的對話。')}</p></Card><Card title={route==='conversation/settings'?t('Service durability posture','服務持久性姿態'):t('Current service policy','目前服務政策')} icon="settings"><Fact label="SSR">{s.faults.ssr}</Fact><p>{t('SSR Standard concerns source durability. It does not say that a server can read E2EE content.', 'SSR Standard 關乎源端持久性，不表示伺服器可讀取 E2EE 內容。')}</p><div className="flow-actions"></div></Card></div>;
}
