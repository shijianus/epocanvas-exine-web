import type { OrganizationProjection } from '../../../../../shared/core-ports/organization';
import type { WorkbenchSnapshot } from '../../../../../shared/core-ports/workbench-port';

export interface RememberedChannel { channelId: string; spaceId: string | null; }

/** Rebuild navigation from the new account's current disclosure, never the previous UI domain. */
export function disclosedWorkspace(snapshot: Pick<WorkbenchSnapshot, 'selected' | 'conversations' | 'organization'>): { section: 'chats' | 'spaces'; route: 'conversation' | 'group/overview' } {
  const conversation = snapshot.conversations.find(item => item.id === snapshot.selected);
  if (conversation) return { section: conversation.kind === 'sovereign' ? 'chats' : 'spaces', route: 'conversation' };
  const group = snapshot.organization?.groups.find(item => item.id === snapshot.organization?.currentGroupId && item.effectivePermissions.metadata.allowed);
  return group ? { section: 'spaces', route: 'group/overview' } : { section: 'chats', route: 'conversation' };
}

/** Navigation remembers identifiers only; it never supplies a cached permission or projection. */
export function authorizedLocation(organization: OrganizationProjection | undefined, groupId: string, remembered: RememberedChannel | undefined): RememberedChannel | undefined {
  if (!organization || !remembered || !organization.groups.some(group => group.id === groupId && group.effectivePermissions.metadata.allowed)) return;
  const channel = organization.channels.find(item => item.id === remembered.channelId && item.groupId === groupId && item.effectivePermissions.read.allowed);
  if (!channel) return;
  const space = organization.spaces.find(item => item.id === remembered.spaceId && item.groupId === groupId && (item.channelIds ? item.channelIds.includes(channel.id) : channel.spaceId === item.id));
  return { channelId: channel.id, spaceId: space?.id ?? channel.spaceId };
}
