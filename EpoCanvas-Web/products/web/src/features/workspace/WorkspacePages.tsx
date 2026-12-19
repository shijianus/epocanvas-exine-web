import type { FlowRoute, OwnerSnapshot, Locale } from '../../../../../shared/core-ports/ui-owner';
import { Icon, SectionTitle } from '../../ui/primitives';
import { translate as t } from '../../ui/catalog';

export type ThemePreference = 'light' | 'dark' | 'contrast' | 'system';
export type LabRoute = 'screens' | 'atlas' | 'assets' | 'downloads' | 'terminal';

export function SecurityHome({ locale, snapshot, onNavigate, onTrust, onLock }: {
  locale: Locale; snapshot: OwnerSnapshot; onNavigate: (route: FlowRoute) => void;
  onTrust: () => void; onLock: () => void;
}) {
  const entries: { route: FlowRoute; icon: string; en: string; zh: string; body: string; bodyZh: string }[] = [
    { route: 'security/devices', icon: 'device', en: 'Your devices', zh: '你的設備', body: 'Review observation periods, revoke access, or request a remote wipe.', bodyZh: '檢視觀察期、撤銷存取權或請求遠端擦除。' },
    { route: 'account/login', icon: 'key', en: 'Sign in & link a device', zh: '登入與連結設備', body: 'Sign in on this device or link a new one.', bodyZh: '在此設備登入或連結新設備。' },
    { route: 'backup', icon: 'backup', en: 'Backup & restore', zh: '備份與還原', body: 'Check backup evidence and review recovery options.', bodyZh: '檢查備份證據，並檢視復原選項。' },
    { route: 'security/recovery-key', icon: 'recovery', en: 'Recovery key', zh: '復原金鑰', body: 'Review and confirm your recovery material.', bodyZh: '檢視並確認復原資料。' },
    { route: 'account/migrate', icon: 'identity-change', en: 'Move from V7.4', zh: '從 V7.4 遷移', body: 'Inspect, create a V8 device, then choose your cutover.', bodyZh: '先檢視，再建立 V8 設備，最後選擇切換方式。' },
    { route: 'settings/client', icon: 'source', en: 'Client & qualification', zh: '客戶端與資格', body: 'See the release facts and the native verification boundary.', bodyZh: '查看發行事實與原生驗證邊界。' },
  ];
  return <div className="content-page task-page">
    <SectionTitle eyebrow={t(locale, 'YOUR ACCOUNT', '你的帳號')} title={t(locale, 'Security', '安全')} description={t(locale, 'Understand the facts that matter to your next action.', '了解與下一步操作有關的事實。')} />
    <section className="session-overview"><Icon name="device" size={28}/><div><h2>{t(locale, 'Local session', '本機工作階段')}</h2><p>{snapshot.session.status} · {t(locale, 'Synthetic identity. Native protections remain unqualified.', '合成身分，原生保護仍未合格。')}</p></div><button className="button" onClick={onLock}><Icon name="lock"/>{t(locale, 'Lock session', '鎖定工作階段')}</button></section>
    <button className="trust-entry" onClick={onTrust}><Icon name="info"/><span><strong>{t(locale, 'Four independent trust facts', '四項獨立信任事實')}</strong><span>{t(locale, 'Client release · TLS · Layer 0 · Device & rollback', '客戶端發行 · TLS · Layer 0 · 設備與防回滾')}</span></span><Icon name="chevron-right"/></button>
    <div className="task-list">{entries.map(entry => <button className="task-entry" key={entry.route} onClick={() => onNavigate(entry.route)}><span className="task-entry-icon"><Icon name={entry.icon} size={25}/></span><span><strong>{t(locale, entry.en, entry.zh)}</strong><span>{t(locale, entry.body, entry.bodyZh)}</span></span><Icon name="chevron-right"/></button>)}</div>
  </div>;
}

export function Preferences({ locale, theme, shortcut, onTheme, onLocale, onShortcut, onClient }: {
  locale: Locale; theme: ThemePreference; shortcut: 'enter' | 'mod-enter'; onTheme: (theme: ThemePreference) => void;
  onLocale: (locale: Locale) => void; onShortcut: (shortcut: 'enter' | 'mod-enter') => void; onClient: () => void;
}) {
  return <div className="content-page task-page">
    <SectionTitle eyebrow="EpoCanvas" title={t(locale, 'Settings', '設定')} description={t(locale, 'Make this conversation space comfortable for you.', '調整為適合自己的交流空間。')}/>
    <section className="settings-section"><h2>{t(locale, 'Appearance', '外觀')}</h2><div className="theme-options" role="group" aria-label={t(locale, 'Theme', '主題')}>
      {([{ id: 'light', icon: 'sun', en: 'Light', zh: '亮色' }, { id: 'dark', icon: 'moon', en: 'Dark', zh: '暗色' }, { id: 'contrast', icon: 'contrast', en: 'High contrast', zh: '高對比' }, { id: 'system', icon: 'device', en: 'System', zh: '跟隨系統' }] as const).map(item => <button key={item.id} className={`theme-choice ${theme === item.id ? 'selected' : ''}`} aria-pressed={theme === item.id} onClick={() => onTheme(item.id)}><Icon name={item.icon} size={26}/><span>{t(locale, item.en, item.zh)}</span>{theme === item.id && <Icon name="check" size={18}/>}</button>)}
    </div></section>
    <section className="settings-section"><h2>{t(locale, 'Language & typing', '語言與輸入')}</h2><label className="setting-row"><span><strong>{t(locale, 'Interface language', '介面語言')}</strong><span>{t(locale, 'Message content stays as written by its author.', '訊息保留作者原本輸入的內容。')}</span></span><select aria-label="Language" value={locale} onChange={event => onLocale(event.target.value as Locale)}><option value="en">English</option><option value="zh-Hant">正體中文</option></select></label>
    <label className="setting-row"><span><strong>{t(locale, 'Send shortcut', '傳送快捷鍵')}</strong><span>{t(locale, 'Composition and IME selection never intentionally send a message.', '組字與輸入法選字期間不觸發傳送。')}</span></span><select aria-label={t(locale, 'Send shortcut', '傳送快捷鍵')} value={shortcut} onChange={event => onShortcut(event.target.value as 'enter' | 'mod-enter')}><option value="enter">Enter</option><option value="mod-enter">Ctrl / ⌘ + Enter</option></select></label></section>
    <p className="settings-note">{t(locale, 'Preferences and unsent text are kept for this session. Reloading this isolated environment starts a new session.', '偏好與尚未傳送的文字保留於此工作階段；重新載入此隔離環境會開始新的工作階段。')}</p>
    <button className="text-button" onClick={onClient}>{t(locale, 'Client details & qualification', '客戶端詳情與資格')}<Icon name="chevron-right" size={18}/></button>
  </div>;
}

export function LabHome({ locale, connection, onNavigate, onControls, onScenarios, onProtocol }: {
  locale: Locale; connection: string; onNavigate: (route: LabRoute) => void; onControls: () => void; onScenarios: () => void; onProtocol: () => void;
}) {
  const entries = [
    { icon: 'terminal', en: 'Protocol inspector', zh: '協議監視器', body: 'Actual framed Mock / Owner traffic', bodyZh: '實際 Mock 訊框與 Owner 流量', action: onProtocol },
    { icon: 'settings', en: 'Scenarios', zh: '情境演練', body: 'Inject transport, policy and device facts', bodyZh: '注入傳輸層、政策與設備事實', action: onScenarios },
    { icon: 'hierarchy', en: 'State atlas', zh: '狀態圖鑑', body: '47 frozen states, with their original semantics', bodyZh: '47 個凍結狀態及原始語義', action: () => onNavigate('atlas') },
    { icon: 'logo-mark', en: 'SVG gallery', zh: 'SVG 展示館', body: 'Original assets and separately identified extensions', bodyZh: '原始資產與分開標示的擴充圖示', action: () => onNavigate('assets') },
    { icon: 'conversation', en: 'All journeys', zh: '全部流程', body: '21 owner-driven screens', bodyZh: '21 個 Owner 驅動畫面', action: () => onNavigate('screens') },
    { icon: 'download', en: 'Downloads & versions', zh: '下載與版本', body: 'Source, builds, research and test evidence', bodyZh: '原始碼、建置、研究與測試證據', action: () => onNavigate('downloads') },
    { icon: 'device', en: 'Test environment', zh: '測試環境', body: 'Actual Web source and isolated application services', bodyZh: '實際 Web 原始碼與隔離應用服務', action: onControls },
  ];
  return <div className="content-page task-page lab-page"><SectionTitle eyebrow="DEMO / TEST ONLY" title={t(locale, 'Test diagnostics', '測試診斷')} description={t(locale, 'Explore the engineering evidence without interrupting your conversation.', '在這裡查看工程證據，隨時回到原本的對話。')}/><div className="lab-facts"><span><Icon name="network"/>Mock core: {connection}</span><span>V27 / r29 · 16 methods · 9 frames</span><span>Native: UNQUALIFIED</span></div><div className="task-list">{entries.map(entry => <button className="task-entry" key={entry.en} onClick={entry.action}><span className="task-entry-icon"><Icon name={entry.icon} size={25}/></span><span><strong>{t(locale, entry.en, entry.zh)}</strong><span>{t(locale, entry.body, entry.bodyZh)}</span></span><Icon name="chevron-right"/></button>)}</div><a className="text-button" href="/viewport-audit.html" target="_blank" rel="noreferrer">{t(locale, 'Open the actual Web viewport audit', '開啟實際 Web 視口檢查')}<Icon name="web" size={18}/></a><p className="settings-note">{t(locale, 'Browser interaction tests do not qualify Windows security, mobile secure input or native capture protection.', '瀏覽器互動測試不代表 Windows 安全、行動端安全輸入或原生擷取保護已合格。')}</p></div>;
}
