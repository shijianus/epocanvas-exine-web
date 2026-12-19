/** Product-facing organization facts. This is an Owner projection, NOT an ECIPC wire extension. */
export type OrganizationAuthority = 'synthetic-unverified' | 'qualified-owner';
export type Membership = 'joined' | 'invited' | 'not-joined';
export type PermissionName = 'metadata' | 'read' | 'send' | 'viewMembers' | 'manageMembers' | 'managePolicy';
export interface PermissionDecision {
  readonly allowed: boolean;
  readonly reason: string;
  readonly scope: { readonly kind: 'group' | 'channel' | 'sovereign'; readonly id: string };
}
export type EffectivePermissions = Readonly<Record<PermissionName, PermissionDecision>>;
export interface MemberProjection { readonly id: string; readonly name: string; readonly initials: string; readonly role: string; }
export interface PrincipalProjection {
  readonly accountId: string; readonly displayName: string; readonly initials: string;
  readonly deviceId: string; readonly deviceName: string;
}
export interface GroupProjection {
  readonly id: string; readonly name: string; readonly initials: string; readonly description: string;
  readonly membership: Membership; readonly role: string; readonly effectivePermissions: EffectivePermissions;
  /** Absent, not empty, when the current principal lacks this exact Group's member-list authority. */
  readonly members?: readonly MemberProjection[];
}
export interface SpaceProjection {
  readonly id: string; readonly groupId: string; readonly name: string; readonly description: string;
  /** Owner-filtered display references. A Channel keeps one identity and independent authorization in every Space. */
  readonly channelIds?: readonly string[];
  /** Spaces organize display within one Group; they confer no Channel authority. */
  readonly authority: 'group-local-display-only';
}
export interface ChannelProjection {
  readonly id: string; readonly groupId: string | null; readonly spaceId: string | null;
  readonly name: string; readonly description: string; readonly kind: 'group-e2ee' | 'semi-public';
  readonly membership: Membership; readonly role: string; readonly effectivePermissions: EffectivePermissions;
  readonly members?: readonly MemberProjection[];
}
export interface ContactProjection {
  readonly id: string; readonly name: string; readonly initials: string;
  /** Existing authorized Sovereign room, never inferred from shared Group membership. */
  readonly conversationId?: string; readonly canStart: PermissionDecision;
}
export interface OrganizationProjection {
  readonly authority: OrganizationAuthority; readonly revision: number;
  readonly currentGroupId: string | null; readonly currentSpaceId: string | null;
  readonly principal: PrincipalProjection;
  readonly groups: readonly GroupProjection[]; readonly spaces: readonly SpaceProjection[];
  readonly channels: readonly ChannelProjection[]; readonly contacts: readonly ContactProjection[];
}
export type OrganizationAction =
  | { readonly type: 'select-independent-channels' }
  | { readonly type: 'select-group'; readonly groupId: string }
  | { readonly type: 'select-space'; readonly groupId: string; readonly spaceId: string | null }
  | { readonly type: 'open-contact'; readonly contactId: string }
  | { readonly type: 'conversation-preference'; readonly conversationId: string; readonly preference: 'pinned' | 'archived' | 'muted'; readonly value: boolean };
export interface OrganizationPort { dispatch(action: OrganizationAction): Promise<void>; }
