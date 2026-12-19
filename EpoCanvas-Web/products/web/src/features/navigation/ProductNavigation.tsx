import { useId, type RefObject, type ReactNode } from 'react';
import type { Locale } from '../../../../../shared/core-ports/ui-owner';
import type { ConversationKind, ConversationProjection, WorkbenchSnapshot } from '../../../../../shared/core-ports/workbench-port';
import { stateById, translate as t } from '../../ui/catalog';
import { Icon } from '../../ui/primitives';
import { conversationTime } from '../../../../../shared/presentation/local-time';

export type ProductSection = 'chats' | 'spaces' | 'security' | 'settings' | 'lab';
export type ConversationFilter = 'all' | 'unread' | 'drafts' | 'archived';

const sections: readonly { id: ProductSection; icon: string; en: string; zh: string }[] = [
  { id: 'chats', icon: 'conversation', en: 'Chats', zh: '對話' },
  { id: 'spaces', icon: 'hierarchy', en: 'Spaces', zh: '空間' },
  { id: 'security', icon: 'device', en: 'Security', zh: '安全' },
  { id: 'settings', icon: 'settings', en: 'Settings', zh: '設定' },
  { id: 'lab', icon: 'lab', en: 'Lab', zh: '實驗室' },
];

const conversationKinds: Record<ConversationKind, { icon: string; en: string; zh: string }> = {
  sovereign: { icon: 'content-private', en: '1:1 Sovereign E2EE', zh: '1:1 主權端對端加密' },
  'group-e2ee': { icon: 'hierarchy', en: 'Group E2EE', zh: '群組端對端加密' },
  'semi-public': { icon: 'server-readable', en: 'Server-readable channel', zh: '伺服器可讀頻道' },
};

export function PrimaryNavigation({ section, locale, onSection, engineering=true }: {
  engineering?: boolean;
  section: ProductSection;
  locale: Locale;
  onSection: (section: ProductSection) => void;
}) {
  return <nav className="product-rail" aria-label={t(locale, 'Main navigation', '主要導覽')}>
    {sections.filter(item => engineering || item.id !== 'lab').map(item => <button
      key={item.id}
      type="button"
      className={`product-nav-button ${section === item.id ? 'selected' : ''}`}
      aria-current={section === item.id ? 'page' : undefined}
      title={t(locale, item.en, item.zh)}
      onClick={() => onSection(item.id)}
    >
      <Icon name={item.icon} size={23} />
      <span>{t(locale, item.en, item.zh)}</span>
    </button>)}
  </nav>;
}

/** The port owns disclosure eligibility. This view only indexes the supplied projection. */
export function ConversationList({ snapshot, locale, scope, search, onSearch, filter, onFilter, onSelect, onSpaceOverview, searchRef, onNew, footer }: {
  onNew?: () => void;
  footer?: ReactNode;
  snapshot: WorkbenchSnapshot;
  locale: Locale;
  scope: 'chats' | 'spaces';
  search: string;
  onSearch: (value: string) => void;
  filter: ConversationFilter;
  onFilter: (value: ConversationFilter) => void;
  onSelect: (id: string) => void;
  onSpaceOverview: () => void;
  searchRef: RefObject<HTMLInputElement | null>;
}) {
  const listId = useId();
  const heading = t(locale, scope === 'spaces' ? 'Spaces' : 'Chats', scope === 'spaces' ? '空間' : '對話');
  const query = search.trim().toLocaleLowerCase(locale);
  const scoped = snapshot.conversations.filter(item => scope === 'chats' ? item.kind === 'sovereign' : item.kind !== 'sovereign');
  const messageMatches = new Set(query ? snapshot.messages
    .filter(message => message.text.toLocaleLowerCase(locale).includes(query))
    .map(message => message.conversation) : []);
  const conversations = scoped
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => {
      if (filter === 'archived' ? !item.archived : item.archived) return false;
      if (filter === 'unread' && item.unread <= 0) return false;
      if (filter === 'drafts' && item.draftStatus === undefined) return false;
      if (!query) return true;
      return [item.name, item.subtitle, item.preview, item.draftPreview ?? '']
        .some(value => value.toLocaleLowerCase(locale).includes(query)) || messageMatches.has(item.id);
    })
    .sort((a, b) => {
      if (Boolean(a.item.pinned) !== Boolean(b.item.pinned)) return a.item.pinned ? -1 : 1;
      const first = a.item.activityAt;
      const second = b.item.activityAt;
      const firstKnown = first !== undefined && Number.isFinite(first);
      const secondKnown = second !== undefined && Number.isFinite(second);
      if (firstKnown && secondKnown) return second - first || a.index - b.index;
      if (firstKnown) return -1;
      if (secondKnown) return 1;
      return a.index - b.index;
    });
  const filtered = query.length > 0 || filter !== 'all';
  const reset = () => {
    onSearch('');
    onFilter('all');
    searchRef.current?.focus();
  };

  return <aside className="conversation-sidebar" aria-labelledby={`${listId}-heading`}>
    <div className="list-heading">
      <h2 id={`${listId}-heading`}>{heading}</h2>
      {onNew && <button className="icon-button" onClick={onNew} aria-label={t(locale,'New private chat','新增私人對話')} title={t(locale,'New private chat','新增私人對話')}><Icon name="write"/></button>}
      {scope === 'spaces' && <button
        type="button"
        className="icon-button"
        title={t(locale, 'Group and space overview', '群組與空間總覽')}
        aria-label={t(locale, 'Group and space overview', '群組與空間總覽')}
        onClick={onSpaceOverview}
      ><Icon name="hierarchy" /></button>}
    </div>
    <div className="list-search" role="search" aria-label={t(locale, 'Search conversations', '搜尋對話')}>
      <Icon name="search" size={18} />
      <input
        ref={searchRef}
        type="search"
        aria-label={t(locale, 'Search names and messages', '搜尋名稱與訊息')}
        placeholder={t(locale, 'Search names or messages', '搜尋名稱或訊息')}
        value={search}
        onChange={event => onSearch(event.target.value)}
        autoComplete="off"
        spellCheck={false}
      />
      {search.length > 0 && <button type="button"
        aria-label={t(locale, 'Clear search', '清除搜尋')}
        title={t(locale, 'Clear search', '清除搜尋')}
        onClick={() => { onSearch(''); searchRef.current?.focus(); }}
      ><Icon name="close" size={17} /></button>}
    </div>
    <div className="list-filters" role="group" aria-label={t(locale, 'Conversation filters', '對話篩選')}>
      {([
        { id: 'all', en: 'All', zh: '全部' },
        { id: 'unread', en: 'Unread', zh: '未讀' },
        { id: 'drafts', en: 'Drafts', zh: '草稿' },
        { id: 'archived', en: 'Archive', zh: '封存' },
      ] as const).map(item => <button
        key={item.id}
        type="button"
        aria-pressed={filter === item.id}
        className={filter === item.id ? 'selected' : ''}
        onClick={() => onFilter(item.id)}
      >{t(locale, item.en, item.zh)}</button>)}
    </div>
    <div className="conversation-list">
      {conversations.map(({ item }) => <ConversationRow
        key={item.id}
        item={item}
        locale={locale}
        selected={snapshot.selected === item.id}
        showContext={scope === 'spaces'}
        onSelect={onSelect}
      />)}
      {conversations.length === 0 && <div className="list-empty" role="status">
        <Icon name={query?'no-results':scope === 'spaces' ? 'hierarchy' : 'conversation'} size={28} />
        <h3>{filtered
          ? t(locale, 'No matching conversations', '沒有符合條件的對話')
          : t(locale, scope === 'spaces' ? 'No channels available' : 'No conversations available', scope === 'spaces' ? '目前沒有可用頻道' : '目前沒有可用對話')}</h3>
        <p>{filtered
          ? t(locale, 'Try another search or show all conversations.', '請嘗試其他搜尋條件，或顯示全部對話。')
          : t(locale, 'Conversations appear here when they are available to this session.', '此工作階段可存取的對話會顯示在這裡。')}</p>
        {filtered && <button type="button" className="button" onClick={reset}>
          {t(locale, 'Reset search and filters', '重設搜尋與篩選')}
        </button>}
        {!filtered && scope === 'spaces' && <button type="button" className="button" onClick={onSpaceOverview}>
          {t(locale, 'View spaces', '查看空間')}
        </button>}
      </div>}
    </div>
    {footer ?? <div className="sidebar-account" aria-live="polite" aria-atomic="true">
      <Icon name="conversation" size={16} />
      <span>{t(locale,
        `${conversations.length} ${conversations.length === 1 ? 'conversation' : 'conversations'}${filtered ? ' found' : ''}`,
        `${conversations.length} 個${filtered ? '符合條件的' : ''}對話`)}</span>
    </div>}
  </aside>;
}

function ConversationRow({ item, locale, selected, showContext, onSelect }: {
  item: ConversationProjection;
  locale: Locale;
  selected: boolean;
  showContext: boolean;
  onSelect: (id: string) => void;
}) {
  const previewId = useId();
  const kind = conversationKinds[item.kind];
  const kindLabel = t(locale, kind.en, kind.zh);
  const unreadLabel = item.unread > 0
    ? t(locale, `${item.unread} unread ${item.unread === 1 ? 'message' : 'messages'}`, `${item.unread} 則未讀訊息`)
    : t(locale, 'No unread messages', '沒有未讀訊息');
  const draftLabel = item.draftStatus === undefined ? '' : item.draftStatus === 'saved'
    ? t(locale, 'Saved draft', '已儲存草稿') : t(locale, 'Draft', '草稿');
  const preview = item.draftStatus === undefined ? item.preview : (item.draftPreview ?? '');
  const sendState = item.latestSendState ? stateById(item.latestSendState) : undefined;
  const sendLabel = sendState ? t(locale, sendState.copy_en, sendState.copy_zh_hant) : '';
  const accessibleName = [item.name, kindLabel, unreadLabel, draftLabel, sendLabel].filter(Boolean).join(', ');

  return <button
    type="button"
    className={`conversation-row ${selected ? 'selected' : ''}`}
    aria-current={selected ? 'true' : undefined}
    aria-label={accessibleName}
    aria-describedby={preview || draftLabel ? previewId : undefined}
    title={item.name}
    onClick={() => onSelect(item.id)}
  >
    <span data-face={item.kind==='sovereign'?item.id.replace(/^dm-/,''):undefined} className={`avatar ${item.hue}`} aria-hidden="true">{item.initials || <Icon name={item.kind === 'sovereign' ? 'person' : 'hierarchy'} />}</span>
    <span className="conversation-row-main">
      <span className="conversation-row-top"><strong title={item.name}>{item.name}</strong><small>{item.pinned&&<Icon name="pin" size={14}/>} {conversationTime(item)}</small></span>
      {showContext && item.subtitle && <span className="space-context" title={item.subtitle}>{item.subtitle}</span>}
      <span className="conversation-row-bottom"><span id={previewId}
        className={`conversation-preview ${draftLabel ? 'semantic-neutral' : ''}`}
        data-state={item.draftStatus === 'saved' ? 'send.draft-saved' : undefined} title={preview}>
        {draftLabel && <strong><Icon name="conversation" size={14}/>{draftLabel}{preview ? ': ' : ''}</strong>}{preview}
      </span>{item.unread>0?<span className="unread-count" aria-hidden="true">{item.unread}</span>:item.muted?<span className="muted-marker" title={t(locale,'Muted','已靜音')} aria-label={t(locale,'Muted','已靜音')}><Icon name="silent" size={16}/></span>:null}</span>
      {showContext&&<span className={`conversation-kind ${item.kind}`}><Icon name={kind.icon} size={14}/><span>{kindLabel}</span></span>}
      {sendState && <span className={`conversation-send-state semantic-${sendState.semantic}`} title={sendLabel}><Icon name={sendState.icon} size={14}/><span>{sendLabel}</span></span>}
    </span>
  </button>;
}
