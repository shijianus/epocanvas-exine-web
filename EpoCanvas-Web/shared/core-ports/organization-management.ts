import type { OwnerFence } from './ui-owner';

/** Application-level editing contract, NOT an ECIPC method or signed event schema.
 * The platform Owner must supply exact action authority, validated current state and
 * a prepared opaque operation. A renderer never constructs cross-DAG grants or keys.
 */
export type OrganizationChange =
  | { kind:'space-layout'; groupId:string; spaceId:string; name:string; ordering:number; channelIds:readonly string[] }
  | { kind:'member-invite'; scope:'group'|'channel'; resourceId:string; accountReference:string }
  | { kind:'member-remove'; scope:'group'|'channel'; resourceId:string; memberId:string; reason:string }
  | { kind:'member-leave'; scope:'group'|'channel'; resourceId:string }
  | { kind:'channel-details'; channelId:string; name:string; topic:string }
  | { kind:'privacy-proposal'; channelId:string; target:'group-e2ee'|'semi-public'; reason:string };
export type OrganizationReview =
  | { status:'prepared'; reviewHandle:string; summary:readonly string[]; expiresAt:number }
  | { status:'unavailable'|'denied'|'revoked'|'failed'; reason:string };
export type OrganizationCommitResult =
  | { status:'confirmed'; summary:string }
  | { status:'uncertain'; operationHandle:string; reason:string }
  | { status:'unavailable'|'denied'|'revoked'|'failed'; reason:string };
export interface OrganizationManagementPort {
  /** Obtain a protected Owner review; never infer exact action rights from a role label. */
  review(change:OrganizationChange,fence:Readonly<OwnerFence>):Promise<OrganizationReview>;
  /** Revalidate exact scope, freshness, device, independent Channel rights and concrete grants.
   * A prepared reviewHandle immutably binds at most one operation. A lost response
   * must never cause a new operation or a new proposal to replace that binding. */
  confirm(reviewHandle:string,fence:Readonly<OwnerFence>):Promise<OrganizationCommitResult>;
  /** Query only the original operation. Accept its immutable reviewHandle when
   * confirm lost its reply, or the operationHandle returned by the Owner.
   * This never creates, reconfirms or changes an operation. */
  reconcile(continuationHandle:string,fence:Readonly<OwnerFence>):Promise<OrganizationCommitResult>;
  cancel(reviewHandle:string):Promise<void>;
}
