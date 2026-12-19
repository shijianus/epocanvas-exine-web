import { createElement, createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it } from 'vitest';
import { createWorkbench } from '../adapters/testing/workbench';
import { GroupRail, GroupSidebar, GroupOverview, AccessDetails, CurrentIdentity } from '../products/web/src/features/navigation/OrganizationNavigation';
import { ChatView } from '../products/web/src/features/chat/ChatView';
import { ConversationList } from '../products/web/src/features/navigation/ProductNavigation';
import type { Locale } from '../shared/core-ports/ui-owner';

type Workbench = ReturnType<typeof createWorkbench>;
const running: Workbench[] = [];
const noop = () => {};
async function ready(): Promise<Workbench> {
  const workbench = createWorkbench({ fixture: 'community' });
  running.push(workbench);
  workbench.mock.setFaults({ delayMs: 0 });
  await workbench.initialize();
  return workbench;
}
afterEach(() => { for (const workbench of running.splice(0)) workbench.dispose(); });

function overview(workbench: Workbench, locale: Locale = 'en'): string {
  return renderToStaticMarkup(createElement(GroupOverview, {
    organization: workbench.getSnapshot().organization!, locale,
    onChannel: noop, onSpace: noop, onManage: noop,
  }));
}
function sidebar(workbench: Workbench, search = '', locale: Locale = 'en'): string {
  return renderToStaticMarkup(createElement(GroupSidebar, {
    organization: workbench.getSnapshot().organization!, snapshot: workbench.getSnapshot(),
    locale, search, onSearch: noop, onOverview: noop, onChannel: noop, onSpace: noop,
    searchRef: createRef<HTMLInputElement>(), onIdentity: noop,
  }));
}
function rail(workbench: Workbench, locale: Locale = 'en'): string {
  return renderToStaticMarkup(createElement(GroupRail, {
    organization: workbench.getSnapshot().organization!, section: 'spaces', locale,
    onSection: noop, onGroup: noop, onOtherChannels: noop,
  }));
}
function chat(workbench: Workbench, locale: Locale = 'en'): string {
  return renderToStaticMarkup(createElement(ChatView, {
    port: workbench, snapshot: workbench.getSnapshot(), owner: workbench.owner,
    ownerSnapshot: workbench.owner.getSnapshot(), locale, onTrust: noop,
    onAttachment: noop, onSettings: noop, onConsent: noop, onBack: noop, mobile: false,
  }));
}
function access(workbench: Workbench, kind: 'group' | 'channel', id: string, locale: Locale = 'en'): string {
  const organization = workbench.getSnapshot().organization!;
  const resource = (kind === 'group' ? organization.groups : organization.channels).find(item => item.id === id);
  expect(resource).toBeDefined();
  // Inspect each actual selected section separately; the product no longer piles them into one scroll.
  return (['members','access'] as const).map(initialPage => renderToStaticMarkup(createElement(AccessDetails, { resource: resource!, locale, initialPage }))).join('');
}
function privateList(workbench: Workbench): string {
  return renderToStaticMarkup(createElement(ConversationList, {
    snapshot: workbench.getSnapshot(), locale: 'en', scope: 'chats', search: '', filter: 'all',
    onSearch: noop, onFilter: noop, onSelect: noop, onSpaceOverview: noop,
    searchRef: createRef<HTMLInputElement>(),
  }));
}

// These are actual product-component render tests backed by the real community
// business adapter. They verify disclosed markup, not browser focus/geometry or
// physical/native execution. Those gates have separate runtime evidence.
describe('Organization product UI: real authority projections', () => {
  it('renders multiple independent Groups and a genuine overview without a message composer', async () => {
    const workbench = await ready();
    await workbench.organization.dispatch({ type: 'select-group', groupId: 'harbor' });
    const navigation = rail(workbench);
    for (const name of ['Harbor Collective', 'Weekend People', 'Cedar House', 'Field Notes']) expect(navigation).toContain(name);
    expect(navigation).not.toContain('Unlisted Research Circle');
    expect(navigation).not.toContain('Fault injection');
    expect(navigation).not.toContain('Mark unqualified');
    const html = overview(workbench);
    expect(html).toContain('Group overview');
    expect(html).toContain('Members &amp; access');
    expect(html).toContain('Group decisions and channel access are independent. Your role here does not grant channel membership.');
    expect(html).toContain('Everyday');
    expect(html).toContain('Projects');
    expect(html).toContain('Operations');
    expect(html).not.toContain('<textarea');
    expect(html).not.toContain('aria-label="Send message"');
    expect(html).not.toContain('Skip to message input');
    expect(workbench.getSnapshot().selected).toBe('');
  });

  it('keeps a local Space selection scoped to its Group instead of making it a conversation', async () => {
    const workbench = await ready();
    await workbench.organization.dispatch({ type: 'select-space', groupId: 'harbor', spaceId: 'harbor-projects' });
    const html = overview(workbench);
    expect(html).toContain('summer-exhibition');
    expect(html).toContain('print-workshop');
    expect(html).not.toContain('studio-lounge');
    expect(html).not.toContain('saturday-walk');
    expect(html).not.toContain('<textarea');
    expect(workbench.getSnapshot().selected).toBe('');
    await workbench.organization.dispatch({ type: 'select-group', groupId: 'weekend' });
    const next = overview(workbench);
    expect(next).toContain('Weekend People');
    expect(next).toContain('saturday-walk');
    expect(next).not.toContain('summer-exhibition');
  });

  it('exposes current account and actual device context without a global administrator claim', async () => {
    const workbench = await ready();
    const html = renderToStaticMarkup(createElement(CurrentIdentity, {
      organization: workbench.getSnapshot().organization!, locale: 'en', onIdentity: noop,
    }));
    expect(html).toContain('Current account Alex Lin, device Alex’s test workstation');
    expect(html).not.toContain('Administrator');
    expect(html).not.toContain('installation-verified');
  });

  it('does not reveal undisclosed metadata in navigation, overview or a matching search', async () => {
    const workbench = await ready();
    await workbench.organization.dispatch({ type: 'select-group', groupId: 'harbor' });
    const html = rail(workbench) + overview(workbench) + sidebar(workbench) + sidebar(workbench, 'PRIVATE');
    for (const secret of [
      'Unlisted Research Circle', 'confidential-group', 'secret-space',
      'PRIVATE-RESEARCH-METADATA', 'unlisted-research', 'PRIVATE-BOARD-METADATA', 'harbor-board',
    ]) expect(html).not.toContain(secret);
    expect(sidebar(workbench, 'PRIVATE')).toContain('No channels to show');
    expect(sidebar(workbench, 'PRIVATE')).toContain('Search only includes channels disclosed to your account.');
  });

  it('shows discoverable nonmembership without manufacturing a preview, count or member list', async () => {
    const workbench = await ready();
    await workbench.organization.dispatch({ type: 'select-group', groupId: 'harbor' });
    const html = sidebar(workbench);
    const card = html.match(/<button[^>]*aria-label="open-call[^"]*"[^>]*>[\s\S]*?<\/button>/)?.[0];
    expect(card).toBeDefined();
    expect(card).toContain('Not joined');
    expect(card).not.toContain('unread-count');
    expect(card).not.toContain('message-preview');
    const details = access(workbench, 'channel', 'harbor-open-call');
    expect(details).toContain('Separate membership in this Channel is required.');
    expect(details).toContain('Names and member counts are not disclosed.');
    expect(details).not.toContain('class="member-list"');
    await expect(workbench.selectConversation('harbor-open-call')).rejects.toThrow(/not authorized/);
    expect(workbench.getSnapshot().messages.some(message => message.conversation === 'harbor-open-call')).toBe(false);
  });

  it('does not turn a Group administrator into a Channel sender or member-list viewer', async () => {
    const workbench = await ready();
    const organization = workbench.getSnapshot().organization!;
    expect(organization.groups.find(group => group.id === 'harbor')?.effectivePermissions.manageMembers.allowed).toBe(true);
    await workbench.selectConversation('harbor-budget');
    const html = chat(workbench);
    expect(html).toContain('Harbor Collective / Operations');
    expect(html).toContain('Read only');
    expect(html).toContain('You can read this channel');
    expect(html).toContain('Your Channel membership does not grant sending.');
    expect(html).not.toContain('<textarea');
    expect(html).not.toContain('aria-label="Send message"');
    expect(html).not.toContain('Skip to message input');
    const details = access(workbench, 'channel', 'harbor-budget');
    expect(details).toContain('Group roles and other channels do not grant access here.');
    expect(details).toContain('Names and member counts are not disclosed.');
    expect(details).not.toContain('class="member-list"');
    await expect(workbench.sendMessage('A Group role is not a Channel grant.')).rejects.toThrow(/independent Channel/);
  });

  it('renders a Channel moderator independently of a non-administrator Group role', async () => {
    const workbench = await ready();
    await workbench.testControl.dispatch({ type: 'switch-principal', principalId: 'maya' });
    const organization = workbench.getSnapshot().organization!;
    expect(organization.groups.find(group => group.id === 'harbor')?.effectivePermissions.manageMembers.allowed).toBe(false);
    expect(organization.channels.find(channel => channel.id === 'harbor-studio')?.effectivePermissions.manageMembers.allowed).toBe(true);
    await workbench.selectConversation('harbor-studio');
    expect(chat(workbench)).toContain('<textarea');
    expect(access(workbench, 'channel', 'harbor-studio')).toContain('Channel moderator');
    expect(access(workbench, 'group', 'harbor')).toContain('Group member');
    expect(access(workbench, 'group', 'harbor')).toContain('They grant no access to channel messages, keys or administration.');
  });

  it('keeps private chats distinct from channels and Groups in the rendered index', async () => {
    const workbench = await ready();
    const html = privateList(workbench);
    expect(html.match(/<button\b[^>]*class="conversation-row(?:\s|")/g)).toHaveLength(12);
    expect(html).toContain('Maya Chen');
    expect(html).not.toContain('studio-lounge');
    expect(html).not.toContain('Harbor Collective');
    expect(html).not.toContain('PRIVATE-BOARD-METADATA');
  });

  it('keeps an independently authorized Channel accessible while omitting its undisclosed Group and Space', async () => {
    const workbench = await ready();
    await workbench.testControl.dispatch({ type: 'switch-principal', principalId: 'sam' });
    const organization = workbench.getSnapshot().organization!;
    const channel = organization.channels.find(item => item.id === 'independent-garden');
    expect(channel).toMatchObject({
      name: 'herb-table', groupId: null, spaceId: null,
      effectivePermissions: { read: { allowed: true }, send: { allowed: true } },
    });
    expect(organization.groups.some(group => group.id === 'cedar')).toBe(false);
    expect(organization.spaces.some(space => space.id === 'cedar-home')).toBe(false);
    expect(rail(workbench)).toContain('Other authorized channels');

    await workbench.organization.dispatch({ type: 'select-independent-channels' });
    expect(workbench.getSnapshot().selected).toBe('');
    const overviewHtml = overview(workbench);
    expect(overviewHtml).toContain('herb-table');
    expect(overviewHtml).toContain('Parent organization metadata is not disclosed to your account.');
    expect(overviewHtml).not.toContain('<textarea');
    expect(sidebar(workbench, 'herb')).toContain('herb-table');

    await workbench.selectConversation('independent-garden');
    const html = rail(workbench) + overviewHtml + sidebar(workbench) + chat(workbench) + access(workbench, 'channel', 'independent-garden');
    expect(chat(workbench)).toContain('<textarea');
    for (const secret of ['Cedar House', 'cedar-home', 'groupId="cedar"']) expect(html).not.toContain(secret);
    expect(JSON.stringify(workbench.getSnapshot())).not.toContain('"groupId":"cedar"');
    await workbench.sendMessage('I can bring a small pot of basil.');
    expect(workbench.getSnapshot().messages.at(-1)).toMatchObject({
      conversation: 'independent-garden', text: 'I can bring a small pot of basil.', state: 'send.source-admitted',
    });
  });

  it('withdraws Channel names, drafts, message detail and member UI after an actual revocation', async () => {
    const workbench = await ready();
    await workbench.selectConversation('harbor-studio');
    workbench.setComposer('harbor-studio', 'REVOKED-TRANSIENT-TEXT');
    await workbench.saveDraft('REVOKED-SAVED-TEXT');
    expect(chat(workbench)).toContain('summer-exhibition');
    await workbench.testControl.dispatch({ type: 'revoke-channel', channelId: 'harbor-studio' });
    const html = rail(workbench) + overview(workbench) + sidebar(workbench) + chat(workbench);
    for (const text of ['summer-exhibition', 'harbor-studio', 'REVOKED-TRANSIENT-TEXT', 'REVOKED-SAVED-TEXT']) expect(html).not.toContain(text);
    expect(chat(workbench)).toContain('No conversation is available');
    expect(chat(workbench)).not.toContain('<textarea');
  });

  it('rebuilds rendered navigation from the new account instead of retaining prior private names', async () => {
    const workbench = await ready();
    await workbench.testControl.dispatch({ type: 'switch-principal', principalId: 'maya' });
    await workbench.organization.dispatch({ type: 'select-group', groupId: 'confidential-group' });
    expect(rail(workbench) + overview(workbench)).toContain('PRIVATE-RESEARCH-METADATA');
    await workbench.testControl.dispatch({ type: 'switch-principal', principalId: 'sam' });
    await workbench.organization.dispatch({ type: 'select-group', groupId: 'harbor' });
    const html = rail(workbench) + overview(workbench) + sidebar(workbench) + privateList(workbench);
    for (const text of ['PRIVATE-RESEARCH-METADATA', 'Unlisted Research Circle', 'secret-space', 'PRIVATE-BOARD-METADATA', 'Cedar House']) expect(html).not.toContain(text);
    expect(html).toContain('Sam Rivera');
    expect(html).toContain('Sam’s test notebook');
  });

  it('restores the original account’s admitted private history without exposing it to another account or resending', async () => {
    const workbench = await ready();
    await workbench.selectConversation('dm-maya');
    await workbench.sendMessage('ALEX-PRIVATE-HISTORY: please keep the picnic a surprise.');
    await workbench.saveDraft('ALEX-PRIVATE-DRAFT: remember the blanket.');
    const sends = workbench.mock.snapshot.sendAttempts;
    expect(chat(workbench)).toContain('ALEX-PRIVATE-HISTORY');

    await workbench.testControl.dispatch({ type: 'switch-principal', principalId: 'sam' });
    await workbench.selectConversation('dm-maya');
    for (const secret of ['ALEX-PRIVATE-HISTORY', 'ALEX-PRIVATE-DRAFT']) {
      expect(chat(workbench) + privateList(workbench)).not.toContain(secret);
      expect(JSON.stringify(workbench.getSnapshot())).not.toContain(secret);
    }

    await workbench.testControl.dispatch({ type: 'switch-principal', principalId: 'alex' });
    await workbench.selectConversation('dm-maya');
    expect(chat(workbench)).toContain('ALEX-PRIVATE-HISTORY');
    expect(workbench.getSnapshot().messages.find(message => message.text.startsWith('ALEX-PRIVATE-HISTORY'))).toMatchObject({
      own: true, state: 'send.source-admitted',
    });
    expect(workbench.getSnapshot().drafts).toContainEqual(expect.objectContaining({
      conversation: 'dm-maya', text: 'ALEX-PRIVATE-DRAFT: remember the blanket.',
    }));
    expect(workbench.mock.snapshot.sendAttempts).toBe(sends);
  });

  it('retains server-readable disclosure and the actual per-Channel consent gate', async () => {
    const workbench = await ready();
    await workbench.selectConversation('harbor-introductions');
    let html = chat(workbench);
    expect(html).toContain('data-state="content.semi-public"');
    expect(html).toContain('The server can read messages in this channel. It is not E2EE.');
    expect(html).toContain('Review &amp; acknowledge');
    expect(html).not.toContain('<textarea');
    expect(html).not.toContain('Skip to message input');
    await workbench.owner.dispatch({ type: 'consent-request', channel: 'harbor-introductions' });
    await workbench.owner.dispatch({ type: 'consent-confirm' });
    html = chat(workbench);
    expect(html).toContain('<textarea');
    expect(html).toContain('Skip to message input');
    expect(html).toContain('The server can read messages in this channel. It is not E2EE.');
    await workbench.selectConversation('harbor-workshop');
    expect(chat(workbench)).not.toContain('<textarea');
  });

  it('does not label undated historical fixture messages as today', async () => {
    const workbench = await ready();
    expect(chat(workbench)).not.toContain('<span>Today</span>');
  });

  it('localizes ordinary permission and role copy in zh-Hant without altering independent decisions', async () => {
    const workbench = await ready();
    await workbench.selectConversation('harbor-budget');
    const before = workbench.getSnapshot().organization;
    const html = chat(workbench, 'zh-Hant') + access(workbench, 'channel', 'harbor-budget', 'zh-Hant') + access(workbench, 'group', 'harbor', 'zh-Hant');
    expect(html).toContain('你的有效權限');
    expect(html).not.toContain('Your Channel membership does not grant sending.');
    expect(html).not.toContain('Explicit permission from this object');
    expect(html).not.toContain('Read-only member');
    expect(html).not.toContain('Group administrator');
    expect(workbench.getSnapshot().organization).toBe(before);
  });
});

