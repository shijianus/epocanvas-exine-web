import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { DeviceProjection, FlowRoute, Locale, OwnerAction, OwnerSnapshot, UiOwnerPort } from '../../../../../shared/core-ports/ui-owner';
import { Icon, Modal } from '../../ui/primitives';
import { Button, Checkbox, RadioGroup, SettingsGroup, SettingsRow, StatusNotice } from '../../ui/controls';
import { ContextMenu } from '../../ui/ContextMenu';
import { translate } from '../../ui/catalog';
import { trustFacts } from '../inspector/TrustInspector';
import './security.css';

type Translate = (en: string, zh: string) => string;
type Run = (action: OwnerAction) => Promise<OwnerSnapshot | undefined>;
type Common = { s: OwnerSnapshot; locale: Locale; t: Translate; run: Run; busy: boolean };
export const securityFlowRoutes: readonly FlowRoute[] = ['security/devices', 'security/device', 'backup', 'backup/restore', 'security/recovery-key', 'managed/recovery', 'account/login', 'account/recover', 'account/migrate'];
const deviceIcon = (device: DeviceProjection) => device.kind === 'windows' ? 'windows' : device.kind === 'android' ? 'android' : 'ios';
const deviceKind = (device: DeviceProjection) => ({ windows: 'Windows', android: 'Android', ios: 'iOS' })[device.kind];
function deviceStatus(device: DeviceProjection, t: Translate) {
  return device.status === 'retired' ? t('Access revoked', '存取權已撤銷') : device.status === 'observation' ? t(`${device.daysRemaining} days in observation remaining`, `觀察期尚餘 ${device.daysRemaining} 天`) : t('Mature · synthetic', '已成熟 · 合成');
}
function Fact({ label, children }: { label: string; children: ReactNode }) {
  return <div className="security-fact"><dt>{label}</dt><dd>{children}</dd></div>;
}
function Section({ title, children, description }: { title: string; children: ReactNode; description?: string }) {
  return <section className="security-section"><h2>{title}</h2>{description && <p className="security-section-description">{description}</p>}{children}</section>;
}
function DeviceMark({ device, large = false }: { device: DeviceProjection; large?: boolean }) {
  return <span className={`security-device-mark ${large ? 'large' : ''}`}><Icon name={deviceIcon(device)} size={large ? 32 : 24}/></span>;
}

export function SecurityHome({ locale, snapshot: s, account, onNavigate, onTrust, onLock }: {
  locale: Locale; snapshot: OwnerSnapshot; account?: { displayName: string; accountId: string }; onNavigate: (route: FlowRoute) => void; onTrust: (axis?: string) => void; onLock: () => void;
}) {
  const t: Translate = (en, zh) => translate(locale, en, zh);
  const current = s.devices.find(device => device.current);
  const active = s.devices.filter(device => device.status !== 'retired');
  const pending = active.filter(device => device.status === 'observation');
  const accountName = account?.displayName ?? s.session.account;
  const initials = accountName.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]).join('').toUpperCase();
  const backup = s.backup.stage === 'verified' || s.backup.stage === 'restore-confirm' ? t('Inspection verified', '檢查已驗證') : s.backup.stage === 'verifying' ? t('Checking…', '檢查中…') : s.backup.stage === 'restored' ? t('Restored · locked', '已還原 · 鎖定中') : t('Not checked', '尚未檢查');
  const attention = s.faults.tls === 'failed' ? t('The connection could not be verified. Protected operations are blocked.', '無法驗證連線，受保護操作已封鎖。') : s.faults.policy === 'stale' ? t('Your access needs to be checked again before protected operations can continue.', '繼續受保護操作前，需要重新確認存取權。') : !s.faults.uv ? t('Independent verification is unavailable. Sensitive actions are blocked; ordinary authorized chat remains separate.', '獨立驗證目前不可用，敏感操作已封鎖；一般已授權聊天另行判定。') : null;
  return <section className="security-workspace content-page" data-security-page="overview">
    <header className="security-page-heading security-home-heading"><h1>{t('Security', '安全')}</h1><Button variant="secondary" onClick={onLock}><Icon name="lock" size={20}/>{t('Lock session', '鎖定工作階段')}</Button></header>
    {attention && <StatusNotice tone="warning" title={t('Needs your attention', '需要留意')}>{attention}</StatusNotice>}
    <div className="security-current-session">
      <span className="security-account-mark" data-face={account?.accountId} aria-hidden="true">{initials}</span>
      <div className="security-session-copy"><span className="security-overline">{t('Current account', '目前帳號')}</span><h2>{accountName}</h2><p>{t('Web · isolated test environment', 'Web · 隔離測試環境')}<span className="security-dot">·</span>{s.session.status === 'unlocked' ? t('Session unlocked', '工作階段已解鎖') : t('Session restricted', '工作階段受限')}</p></div>
    </div>
    <div className="security-runtime-binding"><Icon name="device" size={20}/><p><span>{t('Test device record', '測試設備記錄')}</span><strong>{current ? `${current.name} · ${deviceKind(current)}` : t('No device disclosed', '未揭露設備')}</strong></p><button className="text-button" onClick={() => onNavigate(current ? 'security/device' : 'security/devices')}>{t('Details', '詳情')}<Icon name="chevron-right" size={18}/></button></div>
    <Section title={t('Independent verification', '獨立驗證')} description={t('Each result applies only to the named area.', '每項結果僅適用於該項範圍。')}>
      <div className="security-trust-summary">{trustFacts(s, locale).map(fact => <button data-axis={fact.id} className={`security-trust-row tone-${fact.tone}`} key={fact.id} onClick={() => onTrust(fact.id)}><Icon name={({release:'build-sheet',tls:'transport-link',device:'device-history',server:fact.icon})[fact.id]} size={24}/><span className="security-trust-copy"><span>{fact.label}</span><small>{({
        release:t('This build cannot verify a production release.','本建置無法驗證正式發行。'),
        tls:!s.faults.offline&&s.faults.tls==='valid'?t('Transport only. Message privacy depends on the channel.','僅涵蓋傳輸連線，訊息保密取決於頻道。'):t('Sending is blocked. Check your connection.','傳送已受阻，請檢查連線。'),
        server:s.faults.crl==='current'?t('Server identity needs separate evidence.','伺服器身分需要獨立證據。'):t('Revocation data expired. Review before sending.','撤銷資訊已過期，請在傳送前檢視。'),
        device:current?.status==='retired'?t('Revoked. Local reading only.','已撤銷，僅限本機閱讀。'):t('Device status alone cannot prove rollback protection.','僅憑設備狀態無法證明回滾保護。')
      })[fact.id]}</small></span><strong className="fact-value">{fact.value}</strong><Icon name="chevron-right" size={20}/></button>)}</div>
    </Section>
    <SettingsGroup title={t('Devices & access', '設備與存取')}>
      <SettingsRow icon="device" label={t('Devices', '設備')} description={pending.length ? t(`${pending.length} in observation`, `${pending.length} 台處於觀察期`) : t('Review access and remove a device', '檢視存取權或移除設備')} value={t(`${active.length} active`, `${active.length} 台有效設備`)} onClick={() => onNavigate('security/devices')}/>
      <SettingsRow icon="plus" label={t('Link a device', '連結設備')} description={t('Compare and transfer from an existing device', '與既有設備核對並移轉存取權')} onClick={() => onNavigate('account/login')}/>
    </SettingsGroup>
    <SettingsGroup title={t('Backup & recovery', '備份與復原')}>
      <SettingsRow icon="backup" label={t('Backup & restore', '備份與還原')} description={t('Inspect a backup before restoring it', '還原前先檢查備份')} value={backup} onClick={() => onNavigate('backup')}/>
      <SettingsRow icon="key" label={t('Recovery key', '復原金鑰')} description={t('Review your recovery words and recovery options', '複看復原詞與復原選項')} onClick={() => onNavigate('security/recovery-key')}/>
    </SettingsGroup>
    <div className="security-secondary-links"><button className="text-button" onClick={() => onNavigate('account/migrate')}>{t('Move from V7.4', '從 V7.4 遷移')}<Icon name="chevron-right" size={20}/></button><button className="text-button" onClick={() => onNavigate('managed/recovery')}>{t('Managed recovery availability', '受管復原的可用性')}<Icon name="chevron-right" size={20}/></button></div>
  </section>;
}

export function SecurityFlow({ route, owner, snapshot: s, locale, onNavigate, onBack }: {
  route: FlowRoute; owner: UiOwnerPort; snapshot: OwnerSnapshot; locale: Locale; onNavigate: (route: FlowRoute) => void; onBack: () => void;
}) {
  const t: Translate = (en, zh) => translate(locale, en, zh);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const routeRef = useRef(route); routeRef.current = route;
  const actionEpoch = useRef(0);
  const busyRef = useRef(false);
  const run: Run = async action => {
    if (busyRef.current) return;
    const origin = route;
    const accountEpoch = s.fence.accountEpoch;
    const disclosure = s.fence.disclosureGeneration;
    const eventId = owner.getSnapshot().events.at(-1)?.id ?? 0;
    const ticket = ++actionEpoch.current;
    busyRef.current = true; setBusy(true); setError('');
    try {
      await owner.dispatch(action);
      const result = owner.getSnapshot();
      if (routeRef.current !== origin || actionEpoch.current !== ticket || result.fence.accountEpoch !== accountEpoch) return;
      // Lock/restore can intentionally retire disclosure. Never repaint a retired view.
      if (result.fence.disclosureGeneration !== disclosure) return result;
      const event = result.events.at(-1);
      if (event && event.id > eventId && event.state === 'failed') {
        setError(event.detail); return;
      }
      return result;
    } catch (reason) {
      if (routeRef.current === origin && actionEpoch.current === ticket && owner.getSnapshot().fence.accountEpoch === accountEpoch) setError(reason instanceof Error ? reason.message : t('The operation could not be completed.', '無法完成此操作。'));
    } finally {
      if (actionEpoch.current === ticket) { busyRef.current = false; setBusy(false); }
    }
  };
  useEffect(() => {
    actionEpoch.current++; busyRef.current = false; setBusy(false); setError('');
  }, [route, s.fence.accountEpoch]);
  useEffect(() => () => { actionEpoch.current++; }, []);
  const titles: Partial<Record<FlowRoute, [string, string, string, string]>> = {
    'security/devices': ['Devices', '設備', 'Manage the devices registered to this account.', '管理此帳號已登記的設備。'],
    'security/device': ['Device details', '設備詳情', 'Registration, observation and remote actions are separate facts.', '登記、觀察期與遠端操作各自獨立。'],
    backup: ['Backup & restore', '備份與還原', 'Inspect a backup and review what a restore will change.', '檢查備份，了解還原會變更哪些資料。'],
    'backup/restore': ['Review restore', '檢視還原', 'Check the source and understand what changes.', '核對來源，了解還原後的變化。'],
    'security/recovery-key': ['Recovery key', '復原金鑰', 'Your recovery key and your login password serve different purposes.', '復原金鑰與登入密碼有不同用途。'],
    'managed/recovery': ['Managed recovery', '受管復原', 'Recovery for a separately qualified managed profile.', '僅供獨立合格受管設定檔使用的復原方式。'],
    'account/login': s.session.status==='logged-out'?['Sign in','登入','Use a new isolated session to continue.','開始新的隔離工作階段以繼續。']:['Link a device', '連結設備', 'Keep both devices nearby and compare them independently.', '請備妥兩台設備，透過獨立方式核對。'],
    'account/recover': ['Recover your account', '復原帳號', 'Choose a recovery source for your existing identity.', '為既有身分選擇復原來源。'],
    'account/migrate': ['Move from V7.4', '從 V7.4 遷移', 'Review the source, prepare a new device, then choose the cutover.', '先核對來源，再準備新設備，最後確認切換。'],
  };
  const copy = titles[route] ?? titles['security/devices']!;
  const back = route === 'security/device' ? () => onNavigate('security/devices') : route === 'backup/restore' ? () => onNavigate('backup') : onBack;
  const current = s.devices.find(device => device.current);
  const selected = s.devices.find(device => device.id === selectedId) ?? (selectedId === null ? current : undefined);
  const common: Common = { s, t, locale, run, busy };
  return <section className="security-workspace content-page" data-security-page={route}>
    <header className="security-page-heading">
      {s.session.status==='unlocked'&&<button className="security-back" onClick={back}><Icon name="chevron-left" size={20}/>{route === 'security/device' ? t('Devices', '設備') : route === 'backup/restore' ? t('Backup & restore', '備份與還原') : t('Security', '安全')}</button>}
      <h1>{t(copy[0], copy[1])}</h1><p>{t(copy[2], copy[3])}</p>
    </header>
    {error && <StatusNotice tone="danger" title={t('Action not completed', '操作未完成')}><p>{t('No successful outcome was confirmed. Review the details before taking another action.', '尚未確認成功結果。採取其他操作前，請先檢視詳情。')}</p><details className="security-evidence"><summary>{t('View details', '查看詳情')}</summary><p>{error}</p></details></StatusNotice>}
    {route === 'security/devices' && <Devices {...common} onSelect={id => { setSelectedId(id); onNavigate('security/device'); }} onLink={() => onNavigate('account/login')}/>}
    {route === 'security/device' && <DeviceDetail {...common} device={selected} owner={owner}/>}
    {(route === 'backup' || route === 'backup/restore') && <Backup {...common} restore={route === 'backup/restore'} onNavigate={onNavigate}/>}
    {route === 'security/recovery-key' && <RecoveryKey {...common} owner={owner}/>}
    {route === 'managed/recovery' && <ManagedRecovery t={t} onBackup={() => onNavigate('backup')}/>}
    {route === 'account/login' && <PairDevice {...common}/>}
    {route === 'account/recover' && <AccountRecovery {...common} onNavigate={onNavigate}/>}
    {route === 'account/migrate' && <Migration {...common}/>}
  </section>;
}

function Devices({ s, t, onSelect, onLink }: Common & { onSelect: (id: string) => void; onLink: () => void }) {
  const current = s.devices.find(device => device.current);
  const other = s.devices.filter(device => !device.current);
  const row = (device: DeviceProjection) => <button className="security-device-row" key={device.id} onClick={() => onSelect(device.id)}><DeviceMark device={device}/><span className="security-device-row-copy"><strong>{device.name}</strong><span>{deviceKind(device)}<span className="security-dot">·</span>{deviceStatus(device, t)}</span>{device.wipe !== 'none' && <span className="security-inline-warning">{device.wipe === 'wipe_requested' ? t('Access revoked · awaiting retrieval', '設備已撤銷，清除命令待設備接收') : device.wipe==='wipe_command_delivered'?t('Command delivered','命令已交付'):t('Wipe outcome unknown', '擦除結果未知')}</span>}</span>{device.current && <span className="security-small-tag">{t('Current record', '目前記錄')}</span>}<Icon name="chevron-right" size={20}/></button>;
  return <>
    <div className="security-runtime-note"><Icon name="web" size={20}/><p><strong>{t('Running in Web', '目前在 Web 執行')}</strong>{t('The test device below identifies this isolated session. Its registered platform is not the browser’s platform or a native qualification.', '下列測試設備用來識別此隔離工作階段。登記平台不代表瀏覽器的平台或原生合格資格。')}</p></div>
    <Section title={t('Device used by this session', '此工作階段使用的設備')}>{current ? <div className="security-list">{row(current)}</div> : <StatusNotice tone="neutral" title={t('Current device not disclosed', '未揭露目前設備')}>{t('No device identity is inferred from this browser.', '不會從此瀏覽器推測設備身分。')}</StatusNotice>}</Section>
    <Section title={t('Other registered devices', '其他已登記設備')}>{other.length ? <div className="security-list">{other.map(row)}</div> : <p className="security-empty-note">{t('No other devices are disclosed for this account.', '此帳號未揭露其他設備。')}</p>}<div className="security-actions"><Button variant="secondary" onClick={onLink}><Icon name="plus" size={20}/>{t('Link a device', '連結設備')}</Button></div></Section>
    <div className="security-explanation"><Icon name="info" size={24}/><p>{t('A device in its observation period can still use ordinary authorized chat. Sensitive actions require separate verification.', '觀察期中的設備仍能使用一般已授權聊天；敏感操作需要獨立驗證。')}</p></div>
    <details className="security-evidence"><summary>{t('How device information is verified', '設備資訊如何驗證')}</summary><p>{t('These device records are synthetic. Last activity, native integrity and rollback evidence are not supplied here. A platform name does not qualify that platform.', '這些設備記錄為合成資料。此處未提供最後活動、原生完整性與防回滾證據；平台名稱不代表該平台已合格。')}</p></details>
  </>;
}

// These are denials based on disclosed facts only. The owner always decides.
function missingConditions(s:OwnerSnapshot,t:Translate){
 const f=s.faults, actor=s.devices.find(device=>device.current);
 const reasons:string[]=[];
 if(actor?.status!=='mature')reasons.push(actor?.status==='retired'?t('The current device was revoked.','目前設備已撤銷。'):t('The current device has no confirmed maturity.','目前設備尚未確認成熟資格。'));
 if(!f.uv)reasons.push(t('Independent verification is unavailable.','獨立驗證目前不可用。'));
 if(f.offline||f.tls!=='valid')reasons.push(t('Reconnect over a verified transport.','請重新建立已驗證的傳輸連線。'));
 if(f.policy!=='current'||f.crl!=='current'||f.ssr!=='standard'||f.release!=='test-only')reasons.push(t('Check release, policy and revocation status.','請檢查發行、政策與撤銷狀態。'));
 return reasons;
}
function Requirements({s,t}:{s:OwnerSnapshot;t:Translate}){
 const missing=missingConditions(s,t);
 return <div className="security-prereqs">
  {missing.length>0&&<><strong>{t('Action unavailable','目前無法操作')}</strong><ul>{missing.map(reason=><li key={reason}>{reason}</li>)}</ul></>}
  {t('This browser can only rehearse the request. Actual changes require a qualified client, fresh verification and permission for this action.','此瀏覽器僅供演練。實際變更需要合格客戶端、重新驗證及本次操作的授權。')}
 </div>;
}

function DeviceDetail({ s, t, run, busy, device, owner }: Common & { device?: DeviceProjection; owner: UiOwnerPort }) {
  const [review, setReview] = useState<{ action: 'device-revoke' | 'device-wipe'; id: string; accountEpoch: number; disclosure: number } | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [dialogError, setDialogError] = useState(false);
  const close = () => { setReview(null); setConfirmed(false); setDialogError(false); };
  useEffect(close, [s.fence.accountEpoch, s.fence.disclosureGeneration, s.faults.locked, device?.id]);
  if (!device) return <StatusNotice tone="neutral" title={t('Device unavailable', '設備不可用')}>{t('The selected device is no longer disclosed. Return to your device list.', '所選設備已不再揭露，請返回設備清單。')}</StatusNotice>;
  const actor = s.devices.find(item => item.current);
  const blocked=missingConditions(s,t).length>0;
  const target = review && review.accountEpoch === s.fence.accountEpoch && review.disclosure === s.fence.disclosureGeneration ? s.devices.find(item => item.id === review.id) : undefined;
  const requestReview = (action: 'device-revoke' | 'device-wipe') => { setConfirmed(false); setDialogError(false); setReview({ action, id: device.id, accountEpoch: s.fence.accountEpoch, disclosure: s.fence.disclosureGeneration }); };
  const perform = async () => {
    const live = owner.getSnapshot();
    if (!review || !confirmed || review.accountEpoch !== live.fence.accountEpoch || review.disclosure !== live.fence.disclosureGeneration || !live.devices.some(item => item.id === review.id)) return;
    const result = await run({ type: review.action, id: review.id });
    if (result) close(); else setDialogError(true);
  };
  return <>
    <ContextMenu key={`${device.id}:${s.fence.disclosureGeneration}`} className="security-device-heading" label={t('Device actions', '設備操作')} actions={[
      { id: 'revoke', label: t('Review device revocation', '檢視設備撤銷'), icon: 'device', destructive: true, disabled: blocked || device.status === 'retired' || busy, reason: device.status === 'retired' ? t('This device is already revoked.', '此設備已撤銷。') : busy ? t('Wait for the current operation.', '請等待目前操作完成。') : undefined, action: () => requestReview('device-revoke') },
      { id: 'wipe', label: t('Review remote wipe', '檢視遠端擦除'), icon: 'alert', disabled: blocked || device.wipe !== 'none' || busy, reason: device.wipe !== 'none' ? t('A wipe has already been requested; its outcome is separate.', '已請求擦除，結果須另行確認。') : busy ? t('Wait for the current operation.', '請等待目前操作完成。') : undefined, action: () => requestReview('device-wipe') },
    ]}><DeviceMark device={device} large/><div><h2>{device.name}</h2><p>{deviceKind(device)}{device.current && <><span className="security-dot">·</span>{t('Current session’s test record', '目前工作階段的測試記錄')}</>}</p></div></ContextMenu>
    {device.status === 'retired' && <StatusNotice tone="warning" title={t('Access revoked', '存取權已撤銷')}>{t('This device cannot send or receive new messages. Copies it already holds may remain readable.', '此設備不能接收或傳送新訊息；已取得的資料可能仍可讀取。')}</StatusNotice>}
    <Section title={t('Access & verification', '存取與驗證')}><dl className="security-facts"><Fact label={t('Registration', '登記狀態')}>{device.status === 'retired' ? t('Retired', '已退休') : t('Registered · synthetic', '已登記 · 合成')}</Fact><Fact label={t('Sensitive-operation maturity', '敏感操作成熟資格')}>{deviceStatus(device, t)}</Fact><Fact label={t('This session’s independent verification', '此工作階段的獨立驗證')}>{s.faults.uv ? t('Available · synthetic', '可用 · 合成') : t('Unavailable', '不可用')}</Fact><Fact label={t('Native rollback protection', '原生防回滾保護')}>{t('Not qualified', '尚未合格')}</Fact></dl>{device.current && <p className="security-body-note">{t('The active client runs in Web. This registered device record does not attest to the browser or to native protection.', '目前客戶端在 Web 執行；此登記設備記錄不認證瀏覽器或原生保護。')}</p>}{device.status === 'observation' && <p className="security-body-note">{t('Time alone does not make a device mature. The required verification must be completed on this device.', '時間經過不會使設備自動成熟；必須在此設備完成規定的驗證。')}</p>}</Section>
    <Section title={t('Device actions', '設備操作')}><Requirements s={s} t={t}/>
      <div className="security-action-row"><div><h3>{t('Revoke access', '撤銷存取權')}</h3><p>{t('Stop this device from receiving or sending new messages.', '停止此設備接收或傳送新訊息。')}</p></div><Button variant="danger" disabled={blocked || device.status === 'retired' || busy} onClick={() => requestReview('device-revoke')}>{device.status === 'retired' ? t('Revoked', '已撤銷') : t('Revoke device', '撤銷設備')}</Button></div>
      <div className="security-action-row"><div><h3>{t('Remote wipe', '遠端擦除')}</h3><p>{device.wipe === 'none' ? t('Revoke access and request removal of protected data. Physical deletion cannot be guaranteed.', '撤銷存取權並請求移除受保護資料；無法保證物理刪除。') : device.wipe === 'wipe_requested' ? t('Access revoked. Waiting for the device to retrieve the command.', '設備已撤銷，清除命令待設備接收。') : t('Command delivered. Local data deletion cannot be verified.', '命令已交付，無法驗證本機資料是否已清除。')}</p></div><Button variant="secondary" disabled={blocked || device.wipe !== 'none' || busy} onClick={() => requestReview('device-wipe')}>{device.wipe === 'none' ? t('Request remote wipe', '請求遠端擦除') : device.wipe === 'wipe_requested' ? t('Requested', '已請求') : device.wipe === 'wipe_command_delivered' ? t('Command delivered','命令已交付') : t('Outcome unknown', '結果未知')}</Button></div>
    </Section>
    {!s.faults.uv && <StatusNotice tone="warning" title={t('Sensitive actions are unavailable', '敏感操作目前不可用')}>{t('Independent verification is required. An ordinary sign-in or unlocked session cannot replace it.', '需要獨立驗證，一般登入或已解鎖工作階段不能取代此條件。')}</StatusNotice>}
    <details className="security-evidence"><summary>{t('Device details', '設備資料')}</summary><dl className="security-facts"><Fact label={t('Device reference', '設備參照')}>{device.id}</Fact><Fact label={t('Account', '帳號')}>{s.session.account}</Fact><Fact label={t('Last activity', '最後活動')}>{t('Not supplied', '未提供')}</Fact><Fact label={t('Evidence', '證據')}>{t('Synthetic device record', '合成設備記錄')}</Fact></dl></details>
    {review && target && <Modal title={review.action === 'device-revoke' ? t('Revoke this device?', '撤銷此設備？') : t('Request a remote wipe?', '請求遠端擦除？')} closeLabel={t('Cancel', '取消')} onClose={close}>
      <div className="security-confirm-device"><DeviceMark device={target}/><div><strong>{target.name}</strong><p>{target.id}</p></div></div>
      <p className="security-dialog-body">{review.action === 'device-revoke' ? t('After revocation, this device cannot send or receive new messages. Data it already holds may remain readable. Revocation does not delete those copies.', '撤銷後此設備不能接收或傳送新訊息；已取得的資料可能仍可讀取。撤銷不會刪除這些副本。') : t('This revokes access immediately and requests removal of protected local data. An offline or modified device may not comply. Delivery of the command does not prove physical deletion.', '此操作會立即撤銷存取權並請求清除受保護本機資料。離線或被修改的設備可能無法執行；命令已交付不代表資料已物理刪除。')}</p>
      <p className="security-dialog-body">{t('Requested by', '請求發起者')} <strong>{s.session.account}</strong>{actor && <> · {actor.name}</>}</p>
      {target.current && <StatusNotice tone="warning" title={t('Your current session will lock immediately', '目前工作階段將立即鎖定')}/>}
      {review.action === 'device-wipe' && <p className="security-dialog-body">{t('A real request requires a fresh second-tier password and qualified verification. This isolated environment uses synthetic verification and accepts no credentials.', '真實請求需要新輸入的二級密碼與合格驗證。此隔離環境使用合成驗證，不接受憑證。')}</p>}
      <Checkbox checked={confirmed} onChange={setConfirmed} label={t('I checked the target device and understand the consequences.', '我已核對目標設備並了解上述後果。')}/>
      {(!s.faults.uv || dialogError) && <StatusNotice tone="warning" title={t('The request could not proceed', '無法繼續請求')}>{!s.faults.uv ? t('Independent verification is unavailable.', '獨立驗證目前不可用。') : t('No successful result was returned. Close this dialog to review the requirement.', '未收到成功結果。關閉此對話框以檢視相關條件。')}</StatusNotice>}
      <div className="security-dialog-actions"><Button variant="secondary" onClick={close}>{t('Cancel', '取消')}</Button><Button variant="danger" loading={busy} disabled={blocked || !confirmed || !s.faults.uv || review.action === 'device-revoke' && target.status === 'retired'} onClick={() => void perform()}>{review.action === 'device-revoke' ? t('Confirm revocation', '確認撤銷') : t('Send wipe request', '送出擦除請求')}</Button></div>
    </Modal>}
  </>;
}

function Backup({ s, t, run, busy, restore, onNavigate }: Common & { restore: boolean; onNavigate: (route: FlowRoute) => void }) {
  const b = s.backup;
  const [confirm, setConfirm] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [hostingOpen, setHostingOpen] = useState(false);
  useEffect(() => { setConfirm(false); setAccepted(false); setHostingOpen(false); }, [s.fence.accountEpoch, s.fence.disclosureGeneration, restore]);
  const verified = ['verified', 'restore-confirm', 'restored'].includes(b.stage);
  const startReview = async () => {
    if (b.stage === 'restore-confirm') { onNavigate('backup/restore'); return; }
    const result = await run({ type: 'backup-restore' });
    if (result?.backup.stage === 'restore-confirm') onNavigate('backup/restore');
  };
  const label = b.stage === 'verifying' ? t('Checking backup', '正在檢查備份') : verified ? t('Inspection verified · synthetic', '檢查已驗證 · 合成') : t('Not checked yet', '尚未檢查');
  if(s.session.status==='logged-out') return <Section title={t('Recover in a qualified client','在合格客戶端復原')}>
    <p>{t('An encrypted .epork file protects your recovery key. An .epbak file contains encrypted history. A history backup alone cannot recover account access.', '加密 .epork 檔保存復原金鑰，.epbak 檔保存加密歷史。僅憑歷史備份無法復原帳號。')}</p>
    <p>{t('Without recovery material, access cannot be guaranteed. Keep both files out of this browser.','若缺少復原材料，無法保證找回帳號。請勿將這兩種檔案放入此瀏覽器。')}</p>
    <Button variant="secondary" onClick={()=>onNavigate('account/recover')}>{t('Recovery options','復原方式')}</Button>
  </Section>;
  if (restore) return <>
    <div className="security-backup-source"><span className="security-device-mark large"><Icon name="backup" size={32}/></span><div><span className="security-overline">{t('Selected backup', '所選備份')}</span><h2>demo-continuity-v8.epbak</h2><p>{label}</p></div></div>
    {!verified ? <StatusNotice tone="warning" title={t('Verify this backup first', '請先驗證此備份')}>{t('Return to Backup & restore and inspect the source. No recovery data has been published.', '請返回「備份與還原」檢查來源，目前未發布復原資料。')}</StatusNotice> : <>
      <StatusNotice tone="neutral" title={t('Verified content has not been restored', '內容已驗證，尚未還原')}>{t('Inspection and restoration are separate steps. Your current data remains in place until you explicitly confirm.', '檢查與還原是兩個獨立步驟。明確確認前，會保留目前資料。')}</StatusNotice>
      <Section title={t('What happens next', '接下來會發生什麼')}><ol className="security-ordered-list"><li><strong>{t('Use a fresh, locked context', '使用全新的鎖定環境')}</strong><p>{t('Restore does not unlock your account. An explicit local unlock is still required.', '還原不會解鎖帳號，仍需進行明確的本機解鎖。')}</p></li><li><strong>{t('Establish new sessions', '建立新工作階段')}</strong><p>{t('Old live session ratchets and device maturity are not restored.', '不會還原舊活動會話棘輪或設備成熟資格。')}</p></li><li><strong>{t('Keep unverified material unavailable', '保持未驗證資料不可用')}</strong><p>{t('A backup file alone cannot unlock an account. Recovery binding and the supported data range remain the owner’s responsibility.', '僅有備份檔案無法解鎖帳號；復原綁定與支援的資料範圍仍由原管理方判定。')}</p></li></ol></Section>
      <p className="security-body-note">{t('Only the supplied synthetic backup is used here. This does not test recovery of personal data or native atomic publication.', '此處僅使用附帶的合成備份，未測試個人資料復原或原生原子發布。')}</p>
      <div className="security-actions"><Button variant="secondary" onClick={() => onNavigate('backup')}>{t('Cancel', '取消')}</Button><Button variant="primary" disabled={b.stage !== 'restore-confirm' || busy} onClick={() => { setAccepted(false); setConfirm(true); }}>{t('Restore this backup', '還原此備份')}</Button></div>
    </>}
    {confirm && b.stage === 'restore-confirm' && <Modal title={t('Restore the selected backup?', '還原所選備份？')} closeLabel={t('Cancel', '取消')} onClose={() => { setConfirm(false); setAccepted(false); }}><p className="security-dialog-body"><strong>demo-continuity-v8.epbak</strong></p><p className="security-dialog-body">{t('The synthetic restore will replace the active context and lock this session. Old live ratchets and device maturity are not restored. Closing this review does not restore anything.', '合成還原會替換目前環境並鎖定此工作階段，不還原舊活動棘輪或設備成熟資格。關閉此檢視不會執行還原。')}</p><Requirements s={s} t={t}/><Checkbox checked={accepted} onChange={setAccepted} label={t('I checked the backup and understand that the session will lock.', '我已核對備份，並了解工作階段將會鎖定。')}/>{!s.faults.uv && <StatusNotice tone="warning" title={t('Independent verification is unavailable', '獨立驗證目前不可用')}/>}<div className="security-dialog-actions"><Button variant="secondary" onClick={() => { setConfirm(false); setAccepted(false); }}>{t('Cancel', '取消')}</Button><Button variant="primary" loading={busy} disabled={!accepted || missingConditions(s,t).length>0} onClick={() => void run({ type: 'backup-confirm-restore' })}>{t('Confirm restore', '確認還原')}</Button></div></Modal>}
  </>;
  return <>
    <div className="security-backup-source"><span className="security-device-mark large"><Icon name="backup" size={32}/></span><div><span className="security-overline">{t('Available in this environment', '此環境可用')}</span><h2>demo-continuity-v8.epbak</h2><p>{t('Supplied synthetic backup', '附帶的合成備份')}</p></div></div>
    <Section title={t('Backup evidence', '備份證據')}><dl className="security-facts"><Fact label={t('Storage connection', '儲存空間連線')}>{t('Supplied locally · no provider connected', '本機提供 · 未連接儲存服務')}</Fact><Fact label={t('Backup creation', '備份建立')}>{t('Not performed in this session', '此工作階段未執行')}</Fact><Fact label={t('Inspection', '備份檢查')}>{label}</Fact><Fact label={t('Restore test', '還原驗證')}>{b.stage === 'restored' ? t('Synthetic context restored', '合成環境已還原') : t('Not performed', '尚未執行')}</Fact></dl>
      {b.stage === 'verifying' && <div className="security-progress" role="status"><progress aria-label={t('Backup inspection', '備份檢查')} max={100} value={b.progress}/><span>{b.progress}%</span></div>}
      {verified && b.stage !== 'restored' && <p className="security-inspection-result" role="status"><Icon name="check" size={20}/>{t('The supplied backup passed its synthetic inspection. Restore remains a separate action.', '附帶備份已通過合成檢查；還原仍需另外操作。')}</p>}
      <div className="security-actions"><Button variant={verified ? 'secondary' : 'primary'} loading={b.stage === 'verifying'} disabled={busy || b.stage === 'verifying'} onClick={() => void run({ type: 'backup-verify' })}>{verified ? t('Check again', '再次檢查') : t('Verify backup', '驗證備份')}</Button><Button variant={verified ? 'primary' : 'secondary'} disabled={!verified || busy || b.stage === 'restored'} onClick={() => void startReview()}>{t('Review restore', '檢視還原')}</Button></div>
    </Section>
    <p className="security-body-note">{t('Your personal backup and recovery key stay out of this browser. A connected storage provider, a written file and a recoverable backup are different facts.', '請勿在此瀏覽器提供個人備份或復原金鑰。儲存服務已連線、檔案已寫入與備份可復原，是不同的事實。')}</p>
    <SettingsGroup title={t('Recovery options', '復原選項')}>
      <SettingsRow icon="backup" label={t('Server-hosted backup (temporary)', '伺服器託管備份（暫時）')} description={t('Temporary fallback while you move to your own storage', '遷移至自有儲存空間前的暫時備援')} value={b.shbf === 'eligible' ? t('Met · synthetic only', '已符合 · 僅合成') : b.shbf === 'blocked' ? t('Blocked', '已封鎖') : t('Not checked', '尚未檢查')} onClick={() => setHostingOpen(true)}/>
      <SettingsRow icon="key" label={t('Recovery key', '復原金鑰')} description={t('Different from a history backup', '與歷史資料備份不同')} onClick={() => onNavigate('security/recovery-key')}/>
      <SettingsRow icon="recovery" label={t('Managed recovery', '受管復原')} value={t('Separate profile required', '需要獨立設定檔')} onClick={() => onNavigate('managed/recovery')}/>
    </SettingsGroup>
    <details className="security-evidence"><summary>{t('Backup formats & recovery scope', '備份格式與復原範圍')}</summary><p>{t('New encrypted history backups use EPBAK2. A separate encrypted .epork file preserves recovery material; it is not a chat-history backup. File headers may reveal size and an RK fingerprint. Only the original owner may authenticate, validate and publish restored data.', '新的加密歷史備份使用 EPBAK2。獨立加密的 .epork 檔案保留復原資料，並非聊天歷史備份。檔頭可能揭露大小與 RK 指紋；只有原管理方可驗證、檢查並發布還原資料。')}</p></details>
    {hostingOpen && <Modal title={t('Server-hosted backup (temporary)', '伺服器託管備份（暫時）')} closeLabel={t('Close', '關閉')} onClose={() => setHostingOpen(false)} variant="drawer">
      <p className="security-dialog-body">{t('Server-Hosted Backup Fallback (SHBF) temporarily holds encrypted backup and recovery files while you move to storage you control. Server eligibility and account eligibility are separate; neither is a general trust verdict.', '伺服器託管備份備援（Server-Hosted Backup Fallback，SHBF）會暫時保留加密備份與復原檔案，供你遷移至自有儲存空間。伺服器資格與帳號資格各自獨立，皆不代表整體信任結論。')}</p>
      <dl className="security-facts"><Fact label={t('Local prerequisites', '本機先決條件')}>{b.shbf === 'eligible' ? t('Met · synthetic only', '已符合 · 僅合成') : b.shbf === 'blocked' ? t('Blocked', '已封鎖') : t('Not checked', '尚未檢查')}</Fact><Fact label={t('Account eligibility','帳號資格')}>{t('Not confirmed','未確認')}</Fact><Fact label={t('Server eligibility', '伺服器資格')}>{t('Not supplied', '未提供')}</Fact><Fact label={t('Hosting enrollment', '託管啟用狀態')}>{t('No enrollment has been confirmed', '尚未確認啟用託管')}</Fact></dl>
      <p className="security-dialog-body">{t('Checking eligibility does not enroll you. Messaging and retained export are not blocked by a reminder. Moving a backup requires verified external copies for the full account inventory before original copies can be purged.', '檢查資格不會啟用託管。提醒不會封鎖聊天或保留資料匯出；遷移備份時，需驗證完整帳號清單的外部副本，才能清理原副本。')}</p>
      <div className="security-dialog-actions"><Button variant="secondary" onClick={() => setHostingOpen(false)}>{t('Close', '關閉')}</Button><Button variant="primary" loading={busy} onClick={() => void run({ type: 'shbf-check' })}>{t('Check eligibility', '檢查資格')}</Button></div>
    </Modal>}
  </>;
}

function RecoveryKey({ s, t, run, busy, owner }: Common & { owner: UiOwnerPort }) {
  const m = s.mnemonic;
  const [requirements, setRequirements] = useState<'audit' | 'rotate' | null>(null);
  useEffect(() => () => { void owner.dispatch({ type: 'mnemonic-close' }).catch(() => {}); }, [owner]);
  const indices = [3, 8, 12, 17, 23];
  const answer = indices[m.question] ?? 3;
  const demoWord = (index: number) => `DEMO-WORD-${String(index).padStart(2, '0')}`;
  const showing = m.stage === 'reading' || m.stage === 'quiz';
  return <>
    <StatusNotice tone="neutral" title={t('Your real recovery key stays out of this browser', '真實復原金鑰不進入此瀏覽器')}>{t('Only invalid demonstration labels can be displayed here. Native protected display, capture limits and qualified verification are unavailable in this Web build.', '此處只能顯示無效演示標籤。此 Web 建置不提供原生受保護顯示、擷取限制與合格驗證。')}</StatusNotice>
    {!showing && <>
      <Section title={t('Review your recovery material', '複看復原資料')} description={t('A recovery key can restore account access. It is not your login password, TOTP or local unlock password.', '復原金鑰能復原帳號存取權，與登入密碼、TOTP 及本機解鎖密碼不同。')}>
        <p className="security-body-note">{t('An existing-key review requires a fresh second-tier password and independent verification. A failed review preserves the active identity.', '複看既有金鑰需要新輸入的二級密碼及獨立驗證。複看失敗會保留目前身分。')}</p>
        <Requirements s={s} t={t}/><div className="security-actions"><Button variant="primary" disabled={missingConditions(s,t).length>0 || s.mode !== 'synthetic-owner'} loading={busy} onClick={() => void run({ type: 'mnemonic-begin', mode: 'review' })}><Icon name="eye" size={20}/>{t('Review recovery words', '複看復原詞')}</Button></div>
      </Section>
      {!s.faults.uv && <StatusNotice tone="warning" title={t('Independent verification is unavailable', '獨立驗證目前不可用')}>{t('Review remains blocked. Your current recovery key and ordinary authorized use are preserved.', '複看仍維持封鎖，目前復原金鑰與一般已授權使用保留不變。')}</StatusNotice>}
      {m.stage === 'passed' && <StatusNotice tone="success" title={t('Review completed in this environment', '此環境中的複看已完成')}>{t('Five synthetic answers were confirmed. The displayed labels and quiz choices have been cleared.', '五個合成答案已確認，顯示的標籤與測驗選項已清除。')}</StatusNotice>}
      {m.stage === 'failed' && <StatusNotice tone="warning" title={t('The confirmation did not match', '確認內容不相符')}>{m.activeIdentityPreserved ? t('Your active identity is unchanged. Only this review was cleared; another review requires fresh verification.', '目前身分未變更，僅清除此複看階段；再次複看需要重新驗證。') : t('The unused synthetic setup seed was discarded. No active recovery key was reset.', '未使用的合成設定種子已丟棄，未重設任何有效復原金鑰。')}</StatusNotice>}
      {m.stage === 'closed' && <p className="security-body-note" role="status">{t('The recovery view is closed. No labels or quiz answers were saved.', '復原視圖已關閉，未儲存標籤或測驗答案。')}</p>}
      <SettingsGroup title={t('Other recovery actions', '其他復原操作')}><SettingsRow icon="key" label={t('Routine recovery-key audit', '日常復原金鑰檢查')} description={t('Confirm three owner-selected words without displaying the key', '不顯示金鑰，確認管理方選取的三個詞')} value={t('Native owner required', '需要原生管理方')} onClick={() => setRequirements('audit')}/><SettingsRow icon="identity-change" label={t('Rotate recovery key', '輪替復原金鑰')} description={t('Creates a new recovery key and identity reference; old paper recovery material becomes invalid.', '建立新的復原金鑰與身分參照；舊紙本復原資料將失效。')} value={t('Native owner required', '需要原生管理方')} onClick={() => setRequirements('rotate')}/></SettingsGroup>
      <details className="security-evidence"><summary>{t('Initial recovery setup', '初次復原設定')}</summary><p>{t('Initial setup and reviewing an existing key are separate ceremonies. This isolated setup uses invalid labels and does not replace an active identity.', '初次設定與複看既有金鑰是不同儀式。此隔離設定使用無效標籤，不會替換有效身分。')}</p><Button variant="secondary" disabled={missingConditions(s,t).length>0 || s.mode !== 'synthetic-owner'} onClick={() => void run({ type: 'mnemonic-begin', mode: 'genesis' })}>{t('Create recovery words', '建立復原詞')}</Button></details>
    </>}
    {m.stage === 'reading' && <section className="security-word-ceremony" onCopy={event => event.preventDefault()} onCut={event => event.preventDefault()} onContextMenu={event => event.preventDefault()}><div className="security-ceremony-heading"><h2>{t('Invalid demonstration labels', '無效演示標籤')}</h2><span className="security-countdown" aria-label={t('Reading time remaining', '剩餘閱讀時間')}>{m.secondsRemaining}s</span></div><div className="security-word-grid">{Array.from({ length: 24 }, (_, index) => <div key={index}><span>{index + 1}</span><b>{demoWord(index + 1)}</b></div>)}</div><p>{t('These are not valid recovery words. The 60-second reading timer pauses during the five-question confirmation. Leaving this page clears the display.', '這些不是有效復原詞。五題確認期間會暫停 60 秒閱讀計時；離開此頁即清除顯示內容。')}</p><div className="security-actions"><Button variant="secondary" onClick={() => void run({ type: 'mnemonic-close' })}>{t('Close and clear', '關閉並清除')}</Button><Button variant="primary" onClick={() => void run({ type: 'mnemonic-quiz' })}>{t('I have recorded the demo words', '我已記下演示詞')}</Button></div></section>}
    {m.stage === 'quiz' && <section className="security-quiz"><div className="security-ceremony-heading"><h2>{t(`Question ${m.question + 1} of 5`, `第 ${m.question + 1}／5 題`)}</h2><span className="security-small-tag">{t('Reading timer paused', '閱讀計時已暫停')}</span></div><p>{t(`Select demonstration word ${answer}.`, `選擇第 ${answer} 個演示詞。`)}</p><div className="security-quiz-options">{[answer === 1 ? 24 : answer - 1, answer, answer === 24 ? 1 : answer + 1].map(index => <Button variant="secondary" key={index} onClick={() => void run({ type: 'mnemonic-answer', correct: index === answer })}>{demoWord(index)}</Button>)}</div><Button variant="quiet" onClick={() => void run({ type: 'mnemonic-close' })}>{t('Cancel and clear', '取消並清除')}</Button></section>}
    {requirements && <Modal title={requirements === 'audit' ? t('Routine recovery-key audit', '日常復原金鑰檢查') : t('Rotate recovery key', '輪替復原金鑰')} closeLabel={t('Close', '關閉')} onClose={() => setRequirements(null)}><StatusNotice tone="neutral" title={t('A qualified native owner is required', '需要合格原生管理方')}>{t('This operation is unavailable in this isolated Web build. No real recovery material or credentials are accepted.', '此操作在此隔離 Web 建置中不可用，不接受真實復原資料或憑證。')}</StatusNotice><p className="security-dialog-body">{requirements === 'audit' ? t('A routine audit asks for three random positions through the protected owner. It returns a pass/fail result without displaying the key. A failed audit must not reset an active identity.', '日常檢查由受保護管理方詢問三個隨機位置，只回傳通過或失敗結果，不顯示金鑰。檢查失敗不得重設有效身分。') : t('Rotation changes the recovery root and identity reference. It requires a fresh second-tier password, separate qualified verification and an explicit owner transaction. Old paper recovery becomes invalid.', '輪替會變更復原根與身分參照，需要新輸入的二級密碼、獨立合格驗證及明確的管理方交易；舊紙本復原資料將失效。')}</p><div className="security-dialog-actions"><Button variant="secondary" onClick={() => setRequirements(null)}>{t('Close', '關閉')}</Button><Button variant="primary" disabled>{t('Unavailable on Web', 'Web 不可用')}</Button></div></Modal>}
  </>;
}

function ManagedRecovery({ t, onBackup }: { t: Translate; onBackup: () => void }) {
  return <>
    <div className="security-managed-heading"><div><h2>{t('Managed identity recovery', '受管身分復原')}</h2><p>{t('MIHR · separate managed profile', 'MIHR · 獨立受管設定檔')}</p></div></div>
    <StatusNotice tone="neutral" title={t('Not available in this profile', '此設定檔不可用')}>{t('Managed recovery requires a separately compiled and qualified client profile. This general Web client cannot create a managed recovery request.', '受管復原需要獨立編譯且已合格的客戶端設定檔；此一般 Web 客戶端無法建立受管復原請求。')}</StatusNotice>
    <Section title={t('What is required', '所需條件')}><ul className="security-requirement-list"><li>{t('A managed-account profile admitted by its own owner', '由原管理方准入的受管帳號設定檔')}</li><li>{t('The required owner quorum and exact recovery-case binding', '規定的管理方授權人數與精確復原案件綁定')}</li><li>{t('Qualified protected input and recovery operations', '合格的受保護輸入與復原操作')}</li></ul><p className="security-body-note">{t('A managed status does not grant organization authority, message access or Layer 2 key access in this client.', '受管狀態不會賦予此客戶端組織權限、訊息存取權或 Layer 2 金鑰存取權。')}</p></Section>
    <div className="security-actions"><Button variant="secondary" onClick={onBackup}>{t('View backup & restore', '查看備份與還原')}</Button></div>
  </>;
}

function AccountRecovery({ s, t, run, busy, onNavigate }: Common & { onNavigate: (route: FlowRoute) => void }) {
  const [keyDetails, setKeyDetails] = useState(false);
  return <>
    <StatusNotice tone="neutral" title={t('Recover an identity you already own', '復原你已擁有的身分')}>{t('Recovery is different from creating a new identity. An unsuccessful attempt must not replace your existing recovery key.', '復原與建立新身分不同，嘗試失敗不得替換既有復原金鑰。')}</StatusNotice>
    <SettingsGroup title={t('Choose your recovery source', '選擇復原來源')}>
      <SettingsRow icon="backup" label={t('Encrypted backup', '加密備份')} description={t('Inspect the available backup and review the supported restore scope', '檢查可用備份，並檢視支援的還原範圍')} value={t('Synthetic source available', '提供合成來源')} onClick={() => onNavigate('backup')}/>
      <SettingsRow icon="recovery" label={t('Recovery key', '復原金鑰')} description={t('Use your existing 24-word recovery key through a protected native owner', '透過受保護原生管理方使用既有 24 詞復原金鑰')} value={t('Native owner required', '需要原生管理方')} onClick={() => { setKeyDetails(true); void run({ type: 'session-recover' }); }}/>
      <SettingsRow icon="recovery" label={t('Managed recovery', '受管復原')} description={t('For a separately qualified managed account profile', '僅供獨立合格受管帳號設定檔')} value={t('Unavailable here', '此處不可用')} onClick={() => onNavigate('managed/recovery')}/>
    </SettingsGroup>
    <Section title={t('Your credentials have different purposes', '憑證各有不同用途')}><dl className="security-facts"><Fact label={t('Login password', '登入密碼')}>{t('Account authentication', '帳號驗證')}</Fact><Fact label="TOTP">{t('Time-bound sign-in factor', '有時限登入因素')}</Fact><Fact label={t('Second-tier password', '二級密碼')}>{t('Local protected-material unlock', '本機受保護材料解鎖')}</Fact><Fact label={t('24-word recovery key', '24 詞復原金鑰')}>{t('Account recovery material', '帳號復原資料')}</Fact></dl></Section>
    <p className="security-body-note">{t('No real credentials, personal files or recovery words are accepted by this Web environment.', '此 Web 環境不接受真實憑證、個人檔案或復原詞。')}</p>
    {keyDetails && <Modal title={t('Recover using your existing key', '使用既有金鑰復原')} closeLabel={t('Close', '關閉')} onClose={() => setKeyDetails(false)}><StatusNotice tone="neutral" title={t('Protected native input is unavailable', '受保護原生輸入目前不可用')}>{t('Continue in a qualified native client. This browser does not expose a recovery-key field or create a replacement identity.', '請在合格原生客戶端繼續。此瀏覽器不提供復原金鑰輸入欄位，也不會建立替代身分。')}</StatusNotice><p className="security-dialog-body">{t('Your recovery key must be bound to the intended account through its recovery owner. An ordinary login password alone is not recovery authority.', '復原金鑰必須經由原復原管理方綁定至指定帳號，一般登入密碼本身不構成復原權限。')}</p><div className="security-dialog-actions"><Button variant="secondary" onClick={() => setKeyDetails(false)}>{t('Close', '關閉')}</Button><Button variant="primary" disabled loading={busy}>{t('Unavailable on Web', 'Web 不可用')}</Button></div><p className="security-body-note">{s.mode === 'synthetic-owner' ? t('No real recovery has started.', '未開始任何真實復原。') : t('No recovery result has been supplied.', '尚未提供復原結果。')}</p></Modal>}
  </>;
}

function PairDevice({ s, t, run, busy }: Common) {
  const p = s.pairing;
  const [cancel, setCancel] = useState(false);
  const linking = !['idle', 'active', 'expired'].includes(p.stage);
  const step = p.stage === 'import' ? 1 : p.stage === 'ready' || p.stage === 'result-lost' || p.stage === 'active' ? 2 : 0;
  const mayContinue = s.faults.tls === 'valid' && !s.faults.offline && !s.faults.locked && s.faults.policy === 'current';
  if(s.devices.some(d=>d.current&&d.status==='retired'))return <StatusNotice tone="warning" title={t('This device was revoked','此設備已被撤銷')}>{t('Local reading does not authorize linking. Start again on an eligible device or use account recovery in a qualified native client.','本機閱讀權限不包含連結權限。請從合格設備重新開始，或使用合格原生客戶端復原帳號。')}</StatusNotice>;
  // A terminated session must never redisplay the preceding pairing ceremony.
  if (s.session.status === 'logged-out') return <Section title={t('Continue on this device', '在此設備繼續')}>
    {s.session.login === 'result-lost' ? <StatusNotice tone="warning" title={t('The sign-in result needs to be checked', '需要核對登入結果')}><p>{t('Sign-in may already have completed. Check the original result before starting again.', '登入可能已完成，重新開始前請先核對原結果。')}</p><Button variant="secondary" loading={busy} onClick={() => void run({ type: 'session-reconcile' })}>{t('Check sign-in result', '核對登入結果')}</Button></StatusNotice> : <>
      {s.mode === 'synthetic-owner' && <StatusNotice tone="neutral" title={t('This isolated session has ended', '此隔離工作階段已結束')}>{t('This Web environment cannot resume a session after sign-out. Start a new isolated session to continue; this does not sign in to a real account.', '此 Web 環境無法在登出後恢復原工作階段。請開始新的隔離工作階段以繼續；這不會登入真實帳號。')}</StatusNotice>}
      {s.mode!=='synthetic-owner'&&<div className="security-actions"><Button variant="primary" disabled={!mayContinue} loading={busy} onClick={() => void run({ type: 'session-existing' })}>{t('Continue with this device', '使用此設備繼續')}</Button></div>}
      {s.mode === 'synthetic-owner' && <div className="security-section"><p className="security-body-note">{t('Starting over reloads this isolated environment and discards unsaved text and temporary preferences. It does not revoke other devices or delete their data.', '重新開始會重載此隔離環境，並捨棄未儲存文字及暫存偏好；不會撤銷其他設備或刪除其資料。')}</p><Button variant="primary" onClick={() => window.location.reload()}>{t('Start a new isolated session', '開始新的隔離工作階段')}</Button></div>}
    </>}
  </Section>;
  return <>

    <div className="security-pairing-intro"><span className="security-device-mark large"><Icon name="windows" size={32}/></span><Icon name="chevron-right" size={24}/><span className="security-device-mark large"><Icon name="device" size={32}/></span></div>
    <ol className="security-steps" aria-label={t('Device linking steps', '設備連結步驟')}>{[t('Compare devices', '核對設備'), t('Transfer access', '移轉存取'), t('Activate', '啟用')].map((label, index) => <li key={label} aria-current={step === index ? 'step' : undefined} className={step > index ? 'done' : ''}><span>{step > index ? <Icon name="check" size={16}/> : index + 1}</span>{label}</li>)}</ol>
    {p.stage === 'idle' && <Section title={t('Use your existing device', '使用既有設備')}><p className="security-body-note">{t('Compare the transcript on both devices through a separate trusted channel. Linking does not transfer device maturity, and optional history transfer is a separate step.', '請透過獨立可信管道核對兩台設備上的紀錄。連結不會移轉設備成熟資格；選用的歷史移轉是另外的步驟。')}</p><div className="security-actions"><Button variant="primary" loading={busy} disabled={!mayContinue} onClick={() => void run({ type: 'pair-begin' })}>{t('Start linking', '開始連結')}</Button></div></Section>}
    {linking && <>
      <div className="security-pairing-expiry"><span>{t('Time remaining', '剩餘時間')}</span><strong>{Math.floor(p.remaining / 60)}:{String(p.remaining % 60).padStart(2, '0')}</strong></div>
      <p className="security-body-note">{t('The new device cannot send messages or import history until activation. This deadline does not extend when you reopen the page.', '啟用前，新設備無法傳送訊息或匯入歷史。重新開啟頁面不會延長此期限。')}</p>
    </>}
    {['provision', 'compare'].includes(p.stage) && <Section title={t('Compare through an independent channel', '透過獨立管道核對')}><div className="security-comparison-code"><span>{t('Invalid demonstration code', '無效演示代碼')}</span><strong>EMBER · RIVER · MAPLE · ORBIT</strong></div><p className="security-body-note">{t('The native ceremony requires a 12-digit transcript code and a separate 6-digit out-of-band entry. Those protected inputs are unavailable here; this comparison only advances the synthetic walkthrough.', '原生儀式要求 12 位紀錄代碼及獨立的 6 位帶外輸入。此處不提供這些受保護輸入；此核對只會推進合成流程。')}</p><div className="security-actions"><Button variant="primary" disabled={!mayContinue} loading={busy} onClick={() => void run({ type: 'pair-compare' })}>{t('Continue synthetic comparison', '繼續合成核對')}</Button></div></Section>}
    {p.stage === 'import' && <Section title={t('Transfer account access', '移轉帳號存取權')}><p className="security-body-note">{t('The existing owner transfers the access bundle. No recovery key is entered into this renderer.', '由既有管理方移轉存取套件，不會將復原金鑰輸入此渲染器。')}</p><Button variant="primary" disabled={!mayContinue || !s.faults.uv} loading={busy} onClick={() => void run({ type: 'pair-import' })}>{t('Transfer to this device', '移轉至此設備')}</Button>{!s.faults.uv && <p className="security-body-note">{t('Independent verification is unavailable.', '獨立驗證目前不可用。')}</p>}</Section>}
    {p.stage === 'ready' && <Section title={t('Ready to activate', '已可啟用')}><p className="security-body-note">{t('The synthetic transfer is complete. Activation establishes a new device registration; its observation period starts from zero.', '合成移轉已完成。啟用會建立新的設備登記，其觀察期從零開始。')}</p><Button variant="primary" disabled={!mayContinue} loading={busy} onClick={() => void run({ type: 'pair-finish' })}>{t('Activate this new device', '啟用此新設備')}</Button></Section>}
    {p.stage === 'result-lost' && <StatusNotice tone="warning" title={t('Activation result not confirmed', '尚未確認啟用結果')}><p>{t('Activation may already have completed. Check the original result; do not start another transfer.', '啟用可能已完成。請核對原結果，不要重新移轉。')}</p><Button variant="secondary" disabled={!mayContinue} loading={busy} onClick={() => void run({ type: 'pair-reconcile' })}>{t('Check activation result', '核對啟用結果')}</Button></StatusNotice>}
    {p.stage === 'active' && <><StatusNotice tone="success" title={t('Device activated · synthetic', '設備已啟用 · 合成')}>{t('The owner confirmed activation in this environment. The observation period starts now; no maturity was inherited.', '管理方已確認此環境中的啟用，觀察期從現在開始，未繼承成熟資格。')}</StatusNotice><Button variant="secondary" onClick={() => void run({ type: 'pair-begin' })}>{t('Link another device', '連結其他設備')}</Button></>}
    {p.stage === 'expired' && <><StatusNotice tone="warning" title={t('This linking request expired', '此連結請求已逾期')}>{t('Sign in again to begin a new request. Expiry does not mean your history was lost.', '重新登入後開始新請求；逾期不代表歷史資料遺失。')}</StatusNotice><Button variant="primary" onClick={() => void run({ type: 'pair-begin' })}>{t('Start a new request', '開始新請求')}</Button></>}
    {linking && <div className="security-actions"><Button variant="quiet" onClick={() => setCancel(true)}>{t('Cancel linking', '取消連結')}</Button></div>}
    {cancel && <Modal title={t('Cancel this device link?', '取消此設備連結？')} closeLabel={t('Keep linking', '繼續連結')} onClose={() => setCancel(false)}><p className="security-dialog-body">{t('Canceling signs out of this restricted session and clears its disclosures. It does not revoke another device or claim that any history was deleted.', '取消會登出此受限工作階段並清除揭露內容，不會撤銷其他設備，也不會宣稱歷史資料已刪除。')}</p><div className="security-dialog-actions"><Button variant="secondary" onClick={() => setCancel(false)}>{t('Keep linking', '繼續連結')}</Button><Button variant="danger" loading={busy} onClick={() => void run({ type: 'session-logout' })}>{t('Cancel & sign out', '取消並登出')}</Button></div></Modal>}
  </>;
}

function Migration({ s, t, run, busy }: Common) {
  const m = s.migration;
  const source = s.devices.find(device => device.id === 'demo-android-02');
  const [confirm, setConfirm] = useState(false);
  const [accepted, setAccepted] = useState(false);
  useEffect(() => { setConfirm(false); setAccepted(false); }, [s.fence.accountEpoch, s.fence.disclosureGeneration]);
  return <>
    <ol className="security-steps" aria-label={t('Migration steps', '遷移步驟')}>{[t('Review source', '核對來源'), t('Prepare device', '準備設備'), t('Confirm cutover', '確認切換')].map((label, index) => <li key={label} aria-current={Math.min(m.step, 2) === index ? 'step' : undefined} className={m.step > index ? 'done' : ''}><span>{m.step > index ? <Icon name="check" size={16}/> : index + 1}</span>{label}</li>)}</ol>
    {!source && m.step < 3 ? <StatusNotice tone="neutral" title={t('No migration source is disclosed', '未揭露遷移來源')}>{t('A source must be prepared and disclosed by the migration owner. No destination or identity is inferred.', '來源需由遷移管理方準備並揭露，不會推測目的地或身分。')}</StatusNotice> : <>
      <Section title={t('Source device', '來源設備')}><div className="security-device-heading">{source && <DeviceMark device={source}/>}<div><h2>{source?.name ?? t('Original source device', '原來源設備')}</h2><p>{t('V7.4 · synthetic source', 'V7.4 · 合成來源')}</p></div></div><dl className="security-facts"><Fact label={t('Source reference', '來源參照')}>demo-android-02</Fact><Fact label={t('Retained', '保留內容')}>{t('Account continuity and authenticated history', '帳號延續性與已認證歷史')}</Fact><Fact label={t('Created afresh', '重新建立')}>{t('Device keys, sessions and observation period', '設備金鑰、工作階段與觀察期')}</Fact></dl></Section>
      {m.step === 0 && <Button variant="primary" loading={busy} onClick={() => void run({ type: 'migration-inspect' })}>{t('Inspect migration plan', '檢查遷移計畫')}</Button>}
      {m.step === 1 && <><StatusNotice tone="neutral" title={t('Source plan inspected', '來源計畫已檢查')}>{t('Prepare a fresh V8 device before choosing whether to retain the source. Old live ratchets, prekeys and maturity will not be reused.', '選擇是否保留來源前，請先準備全新 V8 設備。不會重用舊活動棘輪、預金鑰或成熟資格。')}</StatusNotice><Button variant="primary" loading={busy} onClick={() => void run({ type: 'migration-new-device' })}>{t('Prepare new device', '準備新設備')}</Button></>}
      {m.step === 2 && <Section title={t('What should happen to the source?', '如何處理來源設備？')}><RadioGroup label={t('Source device after migration', '遷移後的來源設備')} value={m.choice} onChange={value => void run({ type: 'migration-choice', choice: value as 'add' | 'replace' })} options={[{ value: 'add', label: t('Keep as a companion', '保留為配對設備'), description: t('Keep the existing source device authorized.', '保留既有來源設備的授權。') }, { value: 'replace', label: t('Replace the source device', '替換來源設備'), description: t('Retire the named source before the new device gains business access.', '新設備取得業務存取權前，先退休明列來源。') }]}/><div className="security-actions"><Button variant="primary" loading={busy} onClick={() => { setAccepted(false); setConfirm(true); }}>{t('Review cutover', '檢視切換')}</Button></div></Section>}
      {m.formalSession && <StatusNotice tone="success" title={t('Synthetic cutover confirmed', '合成切換已確認')}><p>{m.choice === 'replace' ? t('The named source was retired. History import continues independently of the new session.', '明列來源已退休，歷史匯入會獨立於新工作階段繼續。') : t('The new companion is active. History import continues independently of the new session.', '新配對設備已啟用，歷史匯入會獨立於新工作階段繼續。')}</p><div className="security-progress"><progress aria-label={t('History import', '歷史匯入')} max={100} value={m.importProgress}/><span>{m.importProgress}%</span></div></StatusNotice>}
    </>}
    <Section title={t('Unresolved messages from the source', '來源設備尚未確認的訊息')}><p className="security-body-note">{t('Check the original operations before taking another action. An unknown result does not mean a message was never sent.', '採取其他操作前，請先核對原操作。結果未知不代表訊息從未傳送。')}</p><dl className="security-facts"><Fact label="old-op-001">{m.outbox === 'reconciled' ? t('Source admission found', '已找到來源接收紀錄') : t('Outcome unknown', '結果未知')}</Fact><Fact label="old-op-002">{t('Outcome unknown', '結果未知')}</Fact><Fact label="old-op-003">{t('Outcome unknown', '結果未知')}</Fact></dl><div className="security-actions"><Button variant="secondary" loading={busy} onClick={() => void run({ type: 'migration-reconcile' })}>{t('Inspect original operations', '檢查原操作')}</Button></div><p className="security-body-note">{t('This check does not resend or re-encrypt messages.', '此檢查不會重傳或重新加密訊息。')}</p></Section>
    {confirm && m.step === 2 && <Modal title={t('Confirm the device cutover?', '確認設備切換？')} closeLabel={t('Cancel', '取消')} onClose={() => { setConfirm(false); setAccepted(false); }}><p className="security-dialog-body"><strong>{source?.name} · demo-android-02</strong></p><p className="security-dialog-body">{m.choice === 'replace' ? t('The named source will lose new business access before the new device receives it. Data already held on the source is not declared deleted.', '新設備取得業務存取權前，明列來源將失去新業務存取權。不會宣稱來源上既有資料已刪除。') : t('The source will remain authorized as a companion. The fresh device starts its own observation period.', '來源將保留配對設備授權，新設備從自己的觀察期開始。')}</p><Requirements s={s} t={t}/><Checkbox checked={accepted} onChange={setAccepted} label={t('I reviewed the source device and this choice.', '我已核對來源設備與此選擇。')}/><div className="security-dialog-actions"><Button variant="secondary" onClick={() => { setConfirm(false); setAccepted(false); }}>{t('Cancel', '取消')}</Button><Button variant={m.choice === 'replace' ? 'danger' : 'primary'} disabled={!accepted || missingConditions(s,t).length>0} loading={busy} onClick={async () => { const result = await run({ type: 'migration-cutover' }); if (result?.migration.formalSession) { setConfirm(false); setAccepted(false); } }}>{t('Confirm cutover', '確認切換')}</Button></div>{!s.faults.uv && <p className="security-dialog-body">{t('Independent verification is unavailable.', '獨立驗證目前不可用。')}</p>}</Modal>}
  </>;
}
