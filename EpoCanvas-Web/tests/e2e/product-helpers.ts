import { expect, type Locator, type Page } from '@playwright/test';

/** Actual product controls; Site diagnostics are explicitly opened through /demo/. */
export const composer = (page: Page) => page.getByRole('textbox', { name: 'New message text only', exact: true });
export const mainNavigation = (page: Page) => page.getByRole('navigation', { name: 'Groups and primary navigation', exact: true });
export const scenarioControls = (page: Page) => page.getByRole('region', { name: 'External test controls', exact: true });

export function conversationRow(page: Page, name: string): Locator {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return page.getByRole('button', { name: new RegExp(`^${escaped},`) }).and(page.locator('.conversation-row, .channel-row'));
}

export async function openWorkbench(page: Page, options: { diagnostics?: boolean } = {}): Promise<void> {
  await page.goto(options.diagnostics ? '/demo/' : '/web/');
  await expect(mainNavigation(page)).toBeVisible();
  await expect(page.locator('.demo-boundary')).toContainText('僅供演示／測試 · TEST ONLY');
  await expect(page.locator('.conversation-list .conversation-row')).toHaveCount(12);
  if (!options.diagnostics) await expect(page.locator('.runner-toolbar, .runner-controls')).toHaveCount(0);
}

export async function goSection(page: Page, section: 'Chats' | 'Spaces' | 'Security' | 'Settings'): Promise<void> {
  const label = section === 'Chats' ? 'Private chats' : section === 'Spaces' ? 'Open Group Harbor Collective' : section;
  await mainNavigation(page).getByRole('button', { name: label, exact: true }).click();
  await expect(mainNavigation(page).getByRole('button', { name: label, exact: true })).toHaveAttribute('aria-current', 'page');
}

export async function openChannel(page: Page, name: string): Promise<void> {
  await goSection(page, 'Spaces');
  await conversationRow(page, name).click();
}

export async function openPrivateChat(page: Page, name: string): Promise<void> {
  await goSection(page, 'Chats');
  await conversationRow(page, name).click();
}

export async function openDemoControls(page: Page): Promise<Locator> {
  await page.getByRole('button', { name: 'About this environment', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'About this environment', exact: true });
  await expect(dialog).toBeVisible();
  return dialog;
}

export async function openScenarios(page: Page): Promise<Locator> {
  const toggle = page.getByRole('button', { name: 'Scenario controls', exact: true });
  await expect(toggle, 'Fault tests must start in /demo/, never add controls to ordinary /web/').toBeVisible();
  if (await toggle.getAttribute('aria-expanded') !== 'true') await toggle.click();
  const controls = scenarioControls(page);
  await expect(controls).toBeVisible();
  return controls;
}

export async function closeScenarios(page: Page): Promise<void> {
  const toggle = page.getByRole('button', { name: 'Scenario controls', exact: true });
  if (await toggle.getAttribute('aria-expanded') === 'true') await toggle.click();
  await expect(scenarioControls(page)).toHaveCount(0);
}

export async function selectRunnerView(page: Page, view: 'product' | 'states' | 'assets'): Promise<void> {
  await expect(page.getByRole('combobox', { name: 'Runner view', exact: true })).toBeVisible();
  await page.getByRole('combobox', { name: 'Runner view', exact: true }).selectOption(view);
}

export async function openProtocol(page: Page): Promise<Locator> {
  const inspector = page.locator('.protocol-inspector');
  if (!(await inspector.isVisible())) await page.getByRole('button', { name: 'Protocol monitor', exact: true }).click();
  await expect(inspector).toBeVisible();
  return inspector;
}

export function wireRequests(inspector: Locator, method: string): Locator {
  return inspector.locator('.protocol-events > button').filter({ hasText: method }).filter({ hasText: 'client→core' });
}

// Platform emulations were retired; real native/CLI tests live in products/*/tests.
