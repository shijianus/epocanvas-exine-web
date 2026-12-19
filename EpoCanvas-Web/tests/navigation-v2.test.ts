import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { createWorkbench } from '../adapters/testing/workbench';
import type { WorkbenchSnapshot } from '../shared/core-ports/workbench-port';
import { ConversationList, PrimaryNavigation, type ConversationFilter } from '../products/web/src/features/navigation/ProductNavigation';

vi.mock('react', async importOriginal => {
  const actual = await importOriginal<typeof import('react')>();
  return { ...actual, useId: vi.fn(actual.useId) };
});

type ListProps = React.ComponentProps<typeof ConversationList>;
function listProps(snapshot: WorkbenchSnapshot, overrides: Partial<ListProps> = {}): ListProps {
  return {
    snapshot, locale: 'en', scope: 'chats', search: '', filter: 'all',
    onSearch() {}, onFilter() {}, onSelect() {}, onSpaceOverview() {},
    searchRef: React.createRef<HTMLInputElement>(), ...overrides,
  };
}
function list(snapshot: WorkbenchSnapshot, overrides: Partial<ListProps> = {}) {
  return renderToStaticMarkup(React.createElement(ConversationList, listProps(snapshot, overrides)));
}
function rows(html: string) {
  return [...html.matchAll(/<button\b[^>]*class="conversation-row[^\"]*"[\s\S]*?<\/button>/g)].map(match => match[0]);
}
async function ready() {
  const workbench = createWorkbench();
  workbench.mock.setFaults({ delayMs: 0 });
  await workbench.initialize();
  return workbench;
}
function findButton(node: React.ReactNode, label: string): React.ReactElement<{ children?: React.ReactNode; onClick?: () => void }> | undefined {
  for (const child of React.Children.toArray(node)) {
    if (!React.isValidElement<{ children?: React.ReactNode; onClick?: () => void }>(child)) continue;
    if (child.type === 'button' && child.props.children === label) return child;
    const nested = findButton(child.props.children, label);
    if (nested) return nested;
  }
  return undefined;
}

// SSR tests inspect real projected content and accessible markup. The one handler
// test stubs only useId to inspect the returned React tree; no DOM-focus claim.
// Actual keyboard, layout, focus return and pointer tests belong to browser QA.
describe('Product navigation and authorized conversation index', () => {
  it.each([
    ['en', 'Main navigation', ['Chats', 'Spaces', 'Security', 'Settings', 'Lab']],
    ['zh-Hant', '主要導覽', ['對話', '空間', '安全', '設定', '實驗室']],
  ] as const)('names the five %s sections and exposes only the current destination', (locale, name, labels) => {
    const html = renderToStaticMarkup(React.createElement(PrimaryNavigation, { section: 'spaces', locale, onSection() {} }));
    expect(html).toContain(`aria-label="${name}"`);
    expect(html.match(/aria-current="page"/g)).toHaveLength(1);
    expect(html).toMatch(/class="product-nav-button selected"[^>]*aria-current="page"[^>]*title="(?:Spaces|空間)"/);
    for (const label of labels) expect(html).toContain(`<span>${label}</span>`);
    expect(html).not.toContain('aria-pressed');
  });

  it('keeps Sovereign conversations separate from independently scoped Channels', () => {
    const workbench = createWorkbench();
    try {
      const snapshot = workbench.getSnapshot();
      const all = rows(list(snapshot));
      expect(all).toHaveLength(1);
      expect(all.join('')).not.toContain('product-design');
      expect(all.join('')).not.toContain('community-lounge');
      expect(all[0]).toContain('aria-current="true"');
      expect(all[0]).toContain('1:1 Sovereign E2EE');
      const spaceHtml = list(snapshot, { scope: 'spaces' });
      const spaceRows = rows(spaceHtml);
      expect(spaceRows).toHaveLength(2);
      expect(spaceRows[0]).toContain('Group E2EE');
      expect(spaceRows[1]).toContain('Server-readable channel');
      expect(spaceRows[1]).toContain('#ec-icon-server-readable');
      expect(spaceHtml).toContain('Group and space overview');
      expect(spaceRows.join('')).not.toContain('Maya Chen');
      expect(spaceRows.join('')).not.toContain('aria-current');
      expect(spaceRows[0]).toContain('Design collective / Studio / E2EE channel');
    } finally { workbench.dispose(); }
  });

  it('changes selected row from the port and filters unread using actual supplied counts', async () => {
    const workbench = await ready();
    try {
      const unreadBefore = rows(list(workbench.getSnapshot(), { filter: 'unread' }));
      expect(unreadBefore).toHaveLength(1);
      expect(rows(list(workbench.getSnapshot(), { scope: 'spaces', filter: 'unread' }))).toHaveLength(1);
      expect(unreadBefore.join('')).not.toContain('community-lounge');
      await workbench.selectConversation('encrypted');
      const selected = rows(list(workbench.getSnapshot(), { scope: 'spaces' })).filter(row => row.includes('aria-current="true"'));
      expect(selected).toHaveLength(1);
      expect(selected[0]).toContain('product-design');
      const unreadAfter = rows(list(workbench.getSnapshot(), { filter: 'unread' }));
      expect(unreadAfter).toHaveLength(1);
      expect(unreadAfter[0]).toContain('Maya Chen');
      expect(unreadAfter[0]).toContain('2 unread messages');
    } finally { workbench.dispose(); }
  });

  it('distinguishes transient editing from acknowledged draft.save and newer edits', async () => {
    const workbench = await ready();
    try {
      const text = '中文草稿，還沒有送出。';
      workbench.setComposer('sovereign', text);
      const editing = rows(list(workbench.getSnapshot(), { filter: 'drafts' }));
      expect(editing).toHaveLength(1);
      expect(editing[0]).toContain('Draft: ');
      expect(editing[0]).toContain(text);
      expect(editing[0]).not.toContain('Saved draft');
      expect(editing[0]).not.toContain('data-state="send.draft-saved"');
      expect(editing[0]).not.toContain('#ec-icon-sent');
      await workbench.saveDraft(text);
      const saved = rows(list(workbench.getSnapshot(), { filter: 'drafts' }));
      expect(saved[0]).toContain('Saved draft: ');
      expect(saved[0]).toContain('data-state="send.draft-saved"');
      expect(saved[0]).toContain('semantic-neutral');
      expect(saved[0]).toContain('#ec-icon-conversation');
      expect(saved[0]).not.toContain('semantic-complete');
      workbench.setComposer('sovereign', 'Updated unsaved input');
      const updated = rows(list(workbench.getSnapshot(), { filter: 'drafts', locale: 'zh-Hant' }));
      expect(updated[0]).toContain('草稿: ');
      expect(updated[0]).toContain('Updated unsaved input');
      expect(updated[0]).not.toContain(text);
      expect(updated[0]).not.toContain('已儲存草稿');
      expect(updated[0]).not.toContain('data-state="send.draft-saved"');
    } finally { workbench.dispose(); }
  });

  it('renders real admitted and uncertain operation projections without delivery or presence fabrication', async () => {
    const workbench = await ready();
    try {
      const before = rows(list(workbench.getSnapshot())).join('');
      expect(before).not.toContain('conversation-send-state');
      expect(before).not.toMatch(/\b(?:Online|Delivered|Last seen)\b/);
      await workbench.sendMessage('Actual message preview under the synthetic owner.');
      const admitted = rows(list(workbench.getSnapshot()))[0]!;
      expect(admitted).toContain('Actual message preview under the synthetic owner.');
      expect(admitted).toContain('Source accepted the batch; target delivery pending');
      expect(admitted).toContain('conversation-send-state semantic-pending');
      expect(admitted).toContain('#ec-icon-sent');
      expect(admitted).not.toContain('semantic-complete');
      workbench.setHoldSend(true);
      await workbench.sendMessage('Original operation remains pending.');
      workbench.fastForwardSend();
      const uncertain = rows(list(workbench.getSnapshot()))[0]!;
      expect(uncertain).toContain('Outcome not yet confirmed');
      expect(uncertain).toContain('conversation-send-state semantic-warning');
      expect(uncertain).toContain('#ec-icon-alert');
      expect(workbench.mock.snapshot.sendAttempts).toBe(2);
    } finally { workbench.dispose(); }
  });

  it('searches supplied names, drafts and authorized message bodies without inventing rows', () => {
    const workbench = createWorkbench();
    try {
      const snapshot = workbench.getSnapshot();
      expect(rows(list(snapshot, { search: '  mAYA CHEN  ' }))).toHaveLength(1);
      const byBody = rows(list(snapshot, { search: 'sender' }));
      expect(byBody).toHaveLength(0);
      expect(rows(list(snapshot, { search: 'Space link is navigation' }))).toHaveLength(0);
      const exactBody = rows(list(snapshot, { scope: 'spaces', search: 'Space link is navigation' }));
      expect(exactBody).toHaveLength(1);
      expect(exactBody[0]).toContain('product-design');
      const bounded: WorkbenchSnapshot = {
        ...snapshot, conversations: snapshot.conversations.filter(c => c.kind === 'sovereign'),
        // A message cannot synthesize a new navigation entry absent from the port's list.
        messages: [...snapshot.messages, { id: 'hidden', conversation: 'not-disclosed', author: 'Hidden', initials: '', text: 'REDACTED-TEST-NEEDLE', time: '', own: false }],
      };
      const noRow = list(bounded, { search: 'REDACTED-TEST-NEEDLE' });
      expect(rows(noRow)).toHaveLength(0);
      expect(noRow).toContain('No matching conversations');
      expect(noRow).not.toContain('Hidden');
      expect(noRow).not.toContain('not-disclosed');
      workbench.setComposer('sovereign', 'Specific unsent draft keyword');
      expect(rows(list(workbench.getSnapshot(), { search: 'unsent draft keyword' }))).toHaveLength(1);
    } finally { workbench.dispose(); }
  });

  it('does not reveal an old name or preview after the owner revokes disclosure', async () => {
    const workbench = await ready();
    try {
      workbench.setComposer('sovereign', 'PRIVATE-FIXTURE-PREVIEW');
      await workbench.owner.dispatch({ type: 'session-lock' });
      const locked = workbench.getSnapshot();
      const html = list(locked);
      expect(locked.conversations).toHaveLength(0);
      expect(rows(html)).toHaveLength(0);
      expect(html).toContain('No conversations available');
      expect(html).not.toContain('Maya Chen');
      expect(html).not.toContain('PRIVATE-FIXTURE-PREVIEW');
      expect(html).not.toContain('Reset search and filters');
      const searched = list(locked, { search: 'Maya' });
      expect(rows(searched)).toHaveLength(0);
      expect(searched).toContain('0 conversations found');
    } finally { workbench.dispose(); }
  });

  it('offers a real reset that clears search and filter and requests focus without selecting a fabricated chat', () => {
    const workbench = createWorkbench();
    const onSearch = vi.fn();
    const onFilter = vi.fn<(value: ConversationFilter) => void>();
    const onSelect = vi.fn();
    const focus = vi.fn();
    const id = vi.mocked(React.useId).mockReturnValue('navigation-handler-test');
    try {
      const props = listProps(workbench.getSnapshot(), {
        search: 'no such conversation', filter: 'drafts', onSearch, onFilter, onSelect,
        searchRef: { current: { focus } as unknown as HTMLInputElement },
      });
      const tree = ConversationList(props);
      const reset = findButton(tree, 'Reset search and filters');
      expect(reset).toBeDefined();
      reset!.props.onClick!();
      expect(onSearch).toHaveBeenCalledExactlyOnceWith('');
      expect(onFilter).toHaveBeenCalledExactlyOnceWith('all');
      expect(focus).toHaveBeenCalledOnce();
      expect(onSelect).not.toHaveBeenCalled();
    } finally { id.mockReset(); workbench.dispose(); }
  });

  it('provides localized search/filter labels and an honest empty Spaces path', () => {
    const workbench = createWorkbench();
    try {
      const snapshot: WorkbenchSnapshot = { ...workbench.getSnapshot(), conversations: [], messages: [] };
      const html = list(snapshot, { scope: 'spaces', locale: 'zh-Hant' });
      expect(html).toContain('aria-label="搜尋名稱與訊息"');
      expect(html).toContain('aria-label="對話篩選"');
      expect(html.match(/aria-pressed="true"/g)).toHaveLength(1);
      expect(html.match(/aria-pressed="false"/g)).toHaveLength(3);
      expect(html).toContain('目前沒有可用頻道');
      expect(html).toContain('查看空間');
      expect(html).not.toContain('已加入');
      expect(html).not.toContain('Reset search and filters');
    } finally { workbench.dispose(); }
  });
});
