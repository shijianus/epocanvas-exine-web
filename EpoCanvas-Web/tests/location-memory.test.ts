import { afterEach, describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createWorkbench } from '../adapters/testing/workbench';
import { authorizedLocation, disclosedWorkspace } from '../products/web/src/features/navigation/location-memory';
import { AccessDetails, GroupOverview } from '../products/web/src/features/navigation/OrganizationNavigation';

const running: ReturnType<typeof createWorkbench>[] = [];
async function ready() {
  const workbench = createWorkbench({ fixture: 'community' });
  running.push(workbench);
  workbench.mock.setFaults({ delayMs: 0 });
  await workbench.initialize();
  return workbench;
}
afterEach(() => { for (const workbench of running.splice(0)) workbench.dispose(); });

describe('Continue a Channel through current Owner disclosure', () => {
  it('preserves a legitimate second Space reference without creating a second Channel identity', async () => {
    const workbench = await ready();
    const organization = workbench.getSnapshot().organization!;
    const remembered = { channelId: 'harbor-studio', spaceId: 'harbor-operations' };
    expect(authorizedLocation(organization, 'harbor', remembered)).toEqual(remembered);
    expect(authorizedLocation(organization, 'harbor', { ...remembered, spaceId: 'weekend-plans' }))
      .toEqual({ channelId: 'harbor-studio', spaceId: 'harbor-projects' });
    expect(authorizedLocation(organization, 'weekend', remembered)).toBeUndefined();
    expect(authorizedLocation(organization, 'unknown-group', remembered)).toBeUndefined();
  });

  it('does not use a Group administrator role to resume a nonmember or undisclosed Channel', async () => {
    const workbench = await ready();
    const organization = workbench.getSnapshot().organization!;
    expect(organization.groups.find(group => group.id === 'harbor')?.effectivePermissions.manageMembers.allowed).toBe(true);
    for (const channelId of ['harbor-open-call', 'harbor-board', 'unlisted-research', 'unknown-channel']) {
      expect(authorizedLocation(organization, 'harbor', { channelId, spaceId: null })).toBeUndefined();
    }
    expect(authorizedLocation(organization, 'harbor', { channelId: 'harbor-budget', spaceId: 'harbor-operations' }))
      .toEqual({ channelId: 'harbor-budget', spaceId: 'harbor-operations' }); // read-only is a valid reading destination
  });

  it('rejects previously valid references after revocation, account switch and lock', async () => {
    const workbench = await ready();
    const remembered = { channelId: 'harbor-studio', spaceId: 'harbor-projects' };
    expect(authorizedLocation(workbench.getSnapshot().organization!, 'harbor', remembered)).toEqual(remembered);
    await workbench.testControl.dispatch({ type: 'revoke-channel', channelId: remembered.channelId });
    expect(authorizedLocation(workbench.getSnapshot().organization!, 'harbor', remembered)).toBeUndefined();
    await workbench.testControl.dispatch({ type: 'switch-principal', principalId: 'sam' });
    expect(authorizedLocation(workbench.getSnapshot().organization!, 'confidential-group', { channelId: 'unlisted-research', spaceId: 'secret-space' })).toBeUndefined();
    await workbench.owner.dispatch({ type: 'session-lock' });
    expect(authorizedLocation(workbench.getSnapshot().organization!, 'harbor', remembered)).toBeUndefined();
  });

  it('keeps Group Master as governance and supplies a distinct currently authorized continuation', async () => {
    const workbench = await ready();
    await workbench.organization.dispatch({ type: 'select-group', groupId: 'harbor' });
    const organization = workbench.getSnapshot().organization!;
    const html = renderToStaticMarkup(createElement(GroupOverview, {
      organization, locale: 'en', resume: { channelId: 'harbor-studio', spaceId: 'harbor-operations' },
      onChannel() {}, onSpace() {}, onManage() {},
    }));
    expect(workbench.getSnapshot().selected).toBe('');
    expect(html).toContain('Group overview');
    expect(html).toContain('Continue #summer-exhibition');
    expect(html).not.toContain('<textarea');
    expect(html).not.toContain('PRIVATE-BOARD-METADATA');
  });

  it('opens an explicit permission destination with selected semantics, independent of members', async () => {
    const workbench = await ready();
    const resource = workbench.getSnapshot().organization!.channels.find(channel => channel.id === 'harbor-budget')!;
    const html = renderToStaticMarkup(createElement(AccessDetails, { resource, locale: 'en', initialPage: 'access' }));
    expect(html).toMatch(/aria-pressed="true"[^>]*>Your access<\/button>/);
    expect(html).toContain('Your effective access');
    expect(html).toContain('Your Channel membership does not grant sending.');
    expect(html).not.toContain('class="member-list"');
    expect(html).not.toContain('PRIVATE-BOARD-METADATA');
  });
});


describe('Account navigation retirement', () => {
  it('leaves the previous Group shell when the next account opens a private conversation', async () => {
    const workbench = await ready();
    await workbench.organization.dispatch({ type: 'select-group', groupId: 'harbor' });
    expect(disclosedWorkspace(workbench.getSnapshot())).toEqual({ section: 'spaces', route: 'group/overview' });
    await workbench.testControl.dispatch({ type: 'switch-principal', principalId: 'maya' });
    const current = workbench.getSnapshot();
    expect(current.conversations.find(item => item.id === current.selected)?.kind).toBe('sovereign');
    expect(disclosedWorkspace(current)).toEqual({ section: 'chats', route: 'conversation' });
  });

  it('does not recreate a retired Group or selected conversation from an identifier alone', async () => {
    const workbench = await ready();
    await workbench.organization.dispatch({ type: 'select-group', groupId: 'harbor' });
    await workbench.selectConversation('harbor-studio');
    expect(disclosedWorkspace(workbench.getSnapshot())).toEqual({ section: 'spaces', route: 'conversation' });
    await workbench.owner.dispatch({ type: 'session-lock' });
    expect(disclosedWorkspace(workbench.getSnapshot())).toEqual({ section: 'chats', route: 'conversation' });
  });
});
