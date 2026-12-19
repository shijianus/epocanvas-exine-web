import type { OwnerSnapshot } from '../../../../../shared/core-ports/ui-owner';
import type { WorkbenchSnapshot } from '../../../../../shared/core-ports/workbench-port';

export interface ConsentIntent {
  channelId: string;
  accountId: string;
  deviceId: string;
  accountEpoch: number;
  disclosureGeneration: number;
}

export type ConsentReviewMode = 'acknowledged' | 'request';

export function consentIntent(snapshot: WorkbenchSnapshot, owner: OwnerSnapshot, channelId: string): ConsentIntent | undefined {
  if (snapshot.selected !== channelId || !snapshot.conversations.some(c => c.id === channelId && c.kind === 'semi-public')) return;
  const deviceId = snapshot.organization?.principal.deviceId ?? owner.devices.find(device => device.current)?.id;
  if (!deviceId || owner.faults.locked || owner.session.status !== 'unlocked') return;
  return { channelId, accountId: snapshot.organization?.principal.accountId ?? owner.session.account, deviceId, accountEpoch: owner.fence.accountEpoch, disclosureGeneration: owner.fence.disclosureGeneration };
}

function isCurrentIntent(intent: ConsentIntent, snapshot: WorkbenchSnapshot, owner: OwnerSnapshot): boolean {
  const current = consentIntent(snapshot, owner, intent.channelId);
  if (!current || current.accountId !== intent.accountId || current.deviceId !== intent.deviceId || current.accountEpoch !== intent.accountEpoch || current.disclosureGeneration !== intent.disclosureGeneration) return false;
  const channel = snapshot.organization?.channels.find(item => item.id === intent.channelId);
  if (snapshot.organization && (!channel || !channel.effectivePermissions.read.allowed)) return false;
  return true;
}

/** A request may produce a new context. Open only its new, still-authorized disclosure; never reuse the old checkbox or facts. */
export function canReviewConsent(intent: ConsentIntent, snapshot: WorkbenchSnapshot, owner: OwnerSnapshot): boolean {
  if (!isCurrentIntent(intent, snapshot, owner)) return false;
  const consent = owner.consent, disclosure = consent.disclosure;
  return Boolean(consent.requested && consent.channel === intent.channelId && disclosure?.roomId === intent.channelId && disclosure.accountId === intent.accountId && disclosure.deviceId === intent.deviceId && disclosure.revision === 'group-semipublic-risk-v2');
}

/** Viewing an existing Owner acknowledgement is a read operation, not a new consent ceremony.
 * This chooses presentation only; the Owner continues to authorize every actual send.
 */
export function reviewConsentMode(intent: ConsentIntent, snapshot: WorkbenchSnapshot, owner: OwnerSnapshot): ConsentReviewMode | undefined {
  if (!isCurrentIntent(intent, snapshot, owner)) return;
  return canReviewConsent(intent, snapshot, owner) && owner.consent.accepted && owner.consent.acknowledged ? 'acknowledged' : 'request';
}
