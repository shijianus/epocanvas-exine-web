import type { OwnerSnapshot } from '../../../../../shared/core-ports/ui-owner';
import { Icon, IconButton } from '../../ui/primitives';
import { translate as t, type Locale } from '../../ui/catalog';

export interface TrustFact {
  id: 'release' | 'tls' | 'server' | 'device';
  icon: string;
  label: string;
  value: string;
  detail: string;
  scope: string;
  tone: 'neutral' | 'warning' | 'danger';
}

/** These facts deliberately remain independent. No aggregate trust verdict is derived. */
export function trustFacts(snapshot: OwnerSnapshot, locale: Locale): TrustFact[] {
  const f = snapshot.faults;
  const synthetic = snapshot.mode === 'synthetic-owner';
  const current = snapshot.devices.find(device => device.current);
  const release = {
    'test-only': t(locale, 'Test environment', '測試環境'),
    unqualified: t(locale, 'Not qualified', '尚未合格'),
    'update-required': t(locale, 'Update required', '需要更新'),
    'update-rejected': t(locale, 'Update rejected', '更新遭拒'),
    'runtime-blocked': t(locale, 'Runtime blocked', '執行環境已封鎖'),
    'installation-verified': synthetic ? t(locale, 'Not qualified', '尚未合格') : t(locale, 'Installation verified', '安裝已驗證'),
  }[f.release];
  return [
    {
      id: 'release', icon: 'source', label: t(locale, 'Client release', '客戶端發行'), value: release,
      detail: synthetic
        ? t(locale, 'This Web build is for isolated testing. Native signing, installation integrity and release admission are not qualified.', '此 Web 建置僅供隔離測試；原生簽章、安裝完整性與發行准入尚未合格。')
        : t(locale, 'This is the release state reported by the installation owner. It does not verify the connection, server or device.', '這是安裝管理方回報的發行狀態，不代表連線、伺服器或設備已驗證。'),
      scope: 'EpoCanvas · Web',
      tone: f.release === 'runtime-blocked' || f.release === 'update-rejected' ? 'danger' : f.release === 'update-required' ? 'warning' : 'neutral',
    },
    {
      id: 'tls', icon: 'network', label: t(locale, 'Connection · TLS', '連線 · TLS'),
      value: f.offline ? t(locale, 'Offline · not asserted', '離線 · 未宣稱') : f.tls === 'failed' ? t(locale, 'Verification failed', '驗證失敗') : synthetic ? t(locale, 'Simulated valid', '模擬有效') : t(locale, 'Owner reports valid', '管理方回報有效'),
      detail: synthetic
        ? t(locale, 'This value comes from the isolated environment. It does not verify this browser connection or qualify ECCP transport.', '此值來自隔離環境，並未驗證此瀏覽器連線，也不代表 ECCP 傳輸層已合格。')
        : t(locale, 'Transport verification applies to the current connection only. It does not establish content encryption or server authority.', '傳輸層驗證僅適用於目前連線，不代表內容加密或伺服器權限已成立。'),
      scope: synthetic ? t(locale, 'Isolated application transport', '隔離應用程式傳輸') : t(locale, 'Current application connection', '目前應用程式連線'),
      tone: f.tls === 'failed' ? 'danger' : f.offline ? 'warning' : 'neutral',
    },
    {
      id: 'server', icon: 'layer0-reference-shield', label: t(locale, 'Server · Layer 0', '伺服器 · Layer 0'),
      value: f.crl === 'expired' ? t(locale, 'Revocation list expired', '撤銷清單已過期') : t(locale, 'Not verified here', '此處尚未驗證'),
      detail: t(locale, 'Only a neutral reference badge is supplied here. A verified Layer 0 certificate would concern the named server only; it would not certify your client, connection or encrypted conversations.', '此處僅提供中性參考徽章。已驗證的 Layer 0 憑證只適用於明列伺服器，不認證客戶端、連線或加密對話。'),
      scope: t(locale, 'The named server only', '僅限明列伺服器'),
      tone: f.crl === 'expired' ? 'warning' : 'neutral',
    },
    {
      id: 'device', icon: 'device', label: t(locale, 'Device & rollback', '設備與防回滾'),
      value: !current ? t(locale, 'Not disclosed', '未揭露') : current.status === 'retired' ? t(locale, 'Access revoked', '存取權已撤銷') : f.offline||f.policy!=='current'?t(locale,'Maturity unconfirmed','未確認成熟資格'):current.status === 'observation' ? t(locale, 'Observation period', '觀察期') : synthetic ? t(locale, 'Mature · synthetic', '已成熟 · 合成') : t(locale, 'Mature', '已成熟'),
      detail: current?.status === 'observation'
        ? t(locale, `${current.daysRemaining} days remain in the reported observation period. Device maturity does not qualify native rollback protection.`, `回報的觀察期尚餘 ${current.daysRemaining} 天。設備成熟資格不代表原生防回滾保護已合格。`)
        : t(locale, 'This is the device record used by the session. The app is running in Web; the registered platform does not attest to the browser or native rollback protection.', '這是此工作階段使用的設備記錄。應用程式在 Web 執行；登記平台不認證瀏覽器或原生防回滾保護。'),
      scope: current?.name ?? t(locale, 'No current device disclosed', '未揭露目前設備'),
      tone: current?.status === 'retired' ? 'danger' : current?.status === 'observation' ? 'warning' : 'neutral',
    },
  ];
}

export function TrustInspector({ snapshot, locale, onClose, onDevices, onClient, onConnection, initialAxis }: {
  snapshot: OwnerSnapshot; locale: Locale; onClose: () => void; onDevices: () => void; onClient: () => void; onConnection: () => void; initialAxis?: string;
}) {
  const facts = trustFacts(snapshot, locale);
  const evidence = (fact: TrustFact) => {
    if (fact.id === 'release') return <><dt>{t(locale, 'Installation signature', '安裝簽章')}</dt><dd>{t(locale, 'Native qualification not supplied', '未提供原生合格證據')}</dd></>;
    if (fact.id === 'tls') return <><dt>{t(locale, 'Transport certificate', '傳輸層憑證')}</dt><dd>{t(locale, 'No browser or production certificate evidence supplied', '未提供瀏覽器或正式環境憑證證據')}</dd></>;
    if (fact.id === 'device') return <><dt>{t(locale, 'Rollback protection', '防回滾保護')}</dt><dd>{t(locale, 'No qualified native evidence supplied', '未提供合格原生證據')}</dd></>;
    return <><dt>{t(locale, 'Certificate status', '憑證狀態')}</dt><dd>{t(locale, 'No verified certificate supplied', '未提供已驗證憑證')}</dd></>;
  };
  return <aside className="trust-inspector trust-inspector-refined" aria-label={t(locale, 'Trust Inspector', '信任檢查器')}>
    <header><div><Icon name="info" size={24}/><h2>{t(locale, 'Verification details', '驗證詳情')}</h2></div><IconButton icon="close" label={t(locale, 'Close inspector', '關閉檢查器')} onClick={onClose}/></header>
    <p className="inspector-intro">{t(locale, 'Select a check for its scope and supporting evidence.', '選擇項目，檢視適用範圍與佐證。')}</p>
    <div className="verification-facts">
      {facts.map(fact => <details className={`verification-fact tone-${fact.tone}`} key={fact.id} open={initialAxis === fact.id}>
        <summary><Icon name={fact.icon} size={24}/><span><strong>{fact.label}</strong><span>{fact.value}</span></span><Icon name="chevron-down" size={20}/></summary>
        <div className="verification-fact-detail"><p>{fact.detail}</p><dl><dt>{t(locale, 'Applies to', '適用範圍')}</dt><dd>{fact.scope}</dd><dt>{t(locale, 'Evidence source', '證據來源')}</dt><dd>{snapshot.mode === 'synthetic-owner' ? t(locale, 'Synthetic environment · no production verification', '合成環境 · 未取得正式驗證') : t(locale, 'Owner projection', '管理方狀態投影')}</dd>{evidence(fact)}<dt>{t(locale, 'Last verified', '上次驗證')}</dt><dd>{t(locale, 'Not supplied', '未提供')}</dd></dl>
           {fact.id==='device'&&<section className="rollback-scope"><h3>{t(locale,'Rollback protection','防回滾保護')}</h3>
          <p>{snapshot.mode!=='synthetic-owner'?t(locale,'No service profile evidence supplied.','未提供服務設定證據。'):snapshot.faults.ssr==='recovery'?t(locale,'Recovery in progress. New outbound work is paused.','服務正在恢復，已暫停新外發。'):snapshot.faults.ssr==='hardened'?t(locale,'Hardened · The service waits for an independent durable record. There is no guaranteed wait time.','Hardened · 服務須等待獨立持久記錄，等待時間沒有保證。'):t(locale,'Standard · State since the last checkpoint may be rolled back by the host.','Standard · 主機可能回滾上次檢查點之後的狀態。')}</p>
          <p>{t(locale,'Live rollback evidence is unavailable in Web.','Web 無法提供即時防回滾證據。')}</p></section>}
          {fact.id === 'server' ? <details className="verification-certificate-evidence"><summary>{t(locale, 'Certificate evidence', '憑證證據')}</summary><dl><dt>{t(locale, 'Named server', '明列伺服器')}</dt><dd>{t(locale, 'Not supplied', '未提供')}</dd><dt>{t(locale, 'Certificate chain, issuer and fingerprint', '憑證鏈、發行者與指紋')}</dt><dd>{t(locale, 'Not supplied', '未提供')}</dd><dt>{t(locale, 'Validity period & signed revocation list', '有效期限與已簽撤銷清單')}</dt><dd>{snapshot.faults.crl === 'expired' ? t(locale, 'Expired in the isolated environment; no current verification', '隔離環境回報已過期；未取得目前有效驗證') : t(locale, 'No signed evidence supplied', '未提供已簽證據')}</dd></dl><p>{t(locale, 'ECCP §4.2 defines the certificate and revocation checks. The reference shield illustrates the category only; it is not a certificate result.', 'ECCP §4.2 定義憑證與撤銷檢查。參考盾牌只說明類別，不代表憑證結果。')}</p></details> : <button className="text-button" onClick={fact.id === 'device' ? onDevices : fact.id === 'tls' ? onConnection : onClient}>{fact.id === 'device' ? t(locale, 'Manage devices', '管理設備') : fact.id === 'tls' ? t(locale, 'Connection settings', '連線設定') : t(locale, 'Client information', '客戶端資訊')}<Icon name="chevron-right" size={20}/></button>}
        </div>
      </details>)}
    </div>
    <nav className="trust-links">
     {onClient&&<button className="text-button" onClick={onClient}>{t(locale,'Client details','客戶端詳情')}<Icon name="chevron-right"/></button>}
     {onConnection&&<button className="text-button" onClick={onConnection}>{t(locale,'Connection settings','連線設定')}<Icon name="chevron-right"/></button>}
     {onDevices&&<button className="text-button" onClick={onDevices}>{t(locale,'Review devices','檢視設備')}<Icon name="chevron-right"/></button>}
    </nav>
    <p className="verification-scope-note"><Icon name="info" size={20}/><span>{t(locale, 'A result on one check never upgrades another. There is no combined safety score.', '任一項檢查結果都不會提升其他項目，不提供綜合安全分數。')}</span></p>
    <div className="verification-session"><Icon name={snapshot.faults.locked ? 'lock' : 'unlock'} size={24}/><div><strong>{snapshot.session.status === 'unlocked' ? t(locale, 'Session unlocked', '工作階段已解鎖') : t(locale, 'Session restricted', '工作階段受限')}</strong><p>{t(locale, 'Local access is separate from these checks.', '本機存取權與以上檢查分開。')}</p></div></div>
  </aside>;
}
