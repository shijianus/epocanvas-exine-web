import type {OrganizationManagementPort} from './organization-management';
import type { WorkbenchPort } from './workbench-port';
import type { UiOwnerPort } from './ui-owner';
import type { OrganizationPort } from './organization';

/** UI dependency. Composition roots choose adapters; feature code never does. */
export interface ProductServices extends WorkbenchPort {
  /** Optional admitted application service. Absence means unavailable, never synthetic success. */
  readonly management?:OrganizationManagementPort;
  readonly owner: UiOwnerPort;
  readonly organization: OrganizationPort;
}
