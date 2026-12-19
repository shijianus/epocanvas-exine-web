import type { OwnerFence } from '../core-ports/ui-owner';
export function sameFence(a: OwnerFence, b: OwnerFence): boolean {
  return a.accountEpoch === b.accountEpoch && a.contextGeneration === b.contextGeneration && a.disclosureGeneration === b.disclosureGeneration;
}
export function nextDisclosure(fence: OwnerFence): OwnerFence {
  return { ...fence, contextGeneration: fence.contextGeneration + 1, disclosureGeneration: fence.disclosureGeneration + 1 };
}
