import { test, expect, type Page } from '@playwright/test';
import { closeScenarios, composer, openChannel, openProtocol, openScenarios, openWorkbench, selectRunnerView, wireRequests } from './product-helpers';

// This suite operates the published UI surfaces. It does not replace native
// WebView2, physical IME, capture exclusion, secure input or Windows WTS gates.
test.beforeEach(async ({ page }) => {
  await openWorkbench(page, { diagnostics: true });
});

test('persistent demo boundary and four independent Trust Inspector axes', async ({ page }) => {
  await expect(page.getByRole('note')).toContainText('DEMO / TEST ONLY');
  await expect(page.getByRole('note')).toContainText('Synthetic environment · no real encryption or credentials');
  await expect(page.locator('.trust-inspector')).toHaveCount(0);
  await page.getByRole('button', { name: 'Open Trust Inspector', exact: true }).click();
  const trust = page.locator('.trust-inspector');
  await expect(trust.getByRole('heading', { name: 'Trust Inspector', exact: true })).toBeVisible();
  await expect(trust.locator('.trust-axis')).toHaveCount(4);
  for (const name of ['Client release', 'Transport TLS', 'Layer 0 · server', 'Device & rollback']) {
    await expect(trust.locator('.axis-name').filter({ hasText: name })).toBeVisible();
  }
  await expect(trust).toContainText('No combined safety score');
  await expect(trust.locator('.trust-axis').first()).toContainText('TEST ONLY');
  // The Standard-profile icon assertion lives in the catalog case below;
  // engineering service controls are no longer a permanent chat footer.
});

test('reply stays read-only outside the editable draft and sends only new input', async ({ page }) => {
  const original = page.locator('#message-dm-event-alex-0-1');
  const history = await original.locator('.message-bubble > p').innerText();
  await original.hover();
  await original.getByRole('button', { name: 'Reply to Maya Chen', exact: true }).click();
  const quote = page.getByTestId('readonly-quote');
  await expect(quote).toContainText(history);
  await expect(quote).toContainText('READ ONLY');
  await expect(quote.locator('input, textarea, [contenteditable="true"]')).toHaveCount(0);
  await expect(composer(page)).toHaveValue('');
  await composer(page).fill('Only this new sentence belongs in the editor.');
  await page.getByTitle('Save local draft', { exact: true }).click();
  await expect(page.locator('.composer-notice [data-state="send.draft-saved"]')).toBeVisible();
  await expect(page.locator('.composer-notice [data-state="send.draft-saved"]')).toHaveClass(/semantic-neutral/);
  await expect(composer(page)).not.toHaveValue(history);
  await page.getByRole('button', { name: 'Send message', exact: true }).click();
  const sent = page.locator('.message-row').filter({ has: page.locator('.message-bubble > p').filter({ hasText: 'Only this new sentence belongs in the editor.' }) });
  await expect(sent).toHaveCount(1);
  await expect(sent.locator('.quoted-message')).toContainText(history);
  await expect(sent.locator('[data-state="send.source-admitted"]')).toHaveClass(/semantic-pending/);
  await expect(quote).toHaveCount(0);
  await expect(composer(page)).toHaveValue('');

  const inspector = await openProtocol(page);
  await wireRequests(inspector, 'draft.save').first().click();
  await expect(inspector.locator('.protocol-detail pre')).toContainText('Only this new sentence belongs in the editor.');
  await expect(inspector.locator('.protocol-detail pre')).not.toContainText(history);
});

test('the semi-public composer remains gated until its explicit consent ACK', async ({ page }) => {
  await openChannel(page, 'introductions');
  const dialog = page.getByRole('dialog', { name: 'This channel has a different privacy boundary', exact: true });
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('.consent-full-copy')).toContainText('server');
  await expect(composer(page)).toHaveCount(0);
  const accept = dialog.getByRole('button', { name: /Accept & continue/ });
  await expect(accept).toBeDisabled();
  await dialog.getByRole('checkbox', { name: 'I understand that the server can read new messages.', exact: true }).check();
  await accept.click();
  await expect(dialog).toHaveCount(0);
  await expect(composer(page)).toBeEnabled();
  await expect(page.locator('.conversation-subtitle [data-state="content.semi-public"]')).toBeVisible();
  await expect(page.locator('.scope-strip')).toContainText('The server can read messages in this channel. It is not E2EE.');
  await composer(page).fill('A knowingly server-readable demonstration message.');
  await page.getByRole('button', { name: 'Send message', exact: true }).click();
  await expect(page.locator('.message-bubble > p').filter({ hasText: 'A knowingly server-readable demonstration message.' })).toHaveCount(1);
});

test('UTF-8 draft refusal retains every character and the next valid request still succeeds', async ({ page }) => {
  const inspector = await openProtocol(page);
  await expect(inspector.locator('.protocol-events > button').filter({ hasText: 'conversation.list' }).filter({ hasText: 'core→client' })).toHaveCount(1);
  const before = (await inspector.locator('.protocol-counter b').innerText()).trim();
  const oversized = '字'.repeat(2731); // 8,193 strict UTF-8 bytes.
  await composer(page).fill(oversized);
  await page.getByTitle('Save local draft', { exact: true }).click();
  await expect(page.locator('.composer-notice')).toContainText('V25_IPC_LIMIT');
  await expect(composer(page)).toHaveValue(oversized);
  await expect(inspector.locator('.protocol-counter b')).toHaveText(before);
  await composer(page).fill('The bounded channel remains usable.');
  await page.getByTitle('Save local draft', { exact: true }).click();
  await expect(page.locator('.composer-notice [data-state="send.draft-saved"]')).toBeVisible();
  await expect(inspector.locator('.protocol-counter b')).toHaveText((BigInt(before) + 1n).toString());
  await expect(wireRequests(inspector, 'draft.save')).toHaveCount(1);
});

test('30-second uncertainty reconciles the original operation without a second message.send', async ({ page }) => {
  let scenario = await openScenarios(page);
  await scenario.getByRole('checkbox', { name: 'Hold original send result', exact: true }).check();
  await closeScenarios(page);
  await composer(page).fill('One immutable operation, even if the result is late.');
  await page.getByRole('button', { name: 'Send message', exact: true }).click();
  const message = page.locator('.message-row').filter({ hasText: 'One immutable operation, even if the result is late.' });
  await expect(message.locator('[data-state="send.witness-pending"]')).toBeVisible();
  scenario = await openScenarios(page);
  await scenario.getByRole('button', { name: 'Advance send clock 31 s', exact: true }).click();
  await closeScenarios(page);
  await expect(message.locator('[data-state="send.uncertain"]')).toBeVisible();
  await expect(message.locator('[data-state="send.uncertain"] use')).toHaveAttribute('href', /#ec-icon-alert$/);
  const inspector = await openProtocol(page);
  await expect(wireRequests(inspector, 'message.send')).toHaveCount(1);
  await message.getByRole('button', { name: 'Check original operation', exact: true }).click();
  await expect(message.locator('[data-state="send.source-admitted"]')).toBeVisible();
  await expect(wireRequests(inspector, 'message.send')).toHaveCount(1);
  await expect(wireRequests(inspector, 'operation.query')).toHaveCount(1);
  await inspector.locator('.protocol-events > button').filter({ hasText: 'operation.query' }).filter({ hasText: 'core→client' }).click();
  await expect(inspector.locator('.protocol-detail pre')).toContainText('"delivery_state": "not-asserted"');
});

test('synthetic composition events do not send the IME confirmation Enter', async ({ page }) => {
  // DOM composition injection checks browser event handling only. It does NOT
  // certify a physical Windows TSF/IME implementation or accessibility stack.
  await composer(page).fill('組字中的演示文字');
  const baseline = await page.locator('.message-row').count();
  await composer(page).dispatchEvent('compositionstart', { data: '組' });
  await composer(page).dispatchEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 229, isComposing: true, bubbles: true });
  await composer(page).dispatchEvent('compositionend', { data: '組字中的演示文字' });
  await composer(page).dispatchEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, isComposing: false, bubbles: true });
  await expect(composer(page)).toHaveValue('組字中的演示文字');
  await expect(page.locator('.message-row')).toHaveCount(baseline);
  await page.getByRole('button', { name: 'Send message', exact: true }).click();
  await expect(page.locator('.message-bubble > p').filter({ hasText: '組字中的演示文字' })).toHaveCount(1);
});

test('catalog contains 47 states, 44 Windows states and 128 exact registry rows', async ({ page }) => {
  await selectRunnerView(page, 'states');
  await expect(page.locator('.state-grid > .state-card')).toHaveCount(47);
  const standard = page.locator('.state-card').filter({ has: page.locator('code').filter({ hasText: /^service\.standard$/ }) });
  await expect(standard.locator('.state-icon use')).toHaveAttribute('href', /#ec-icon-settings$/);
  await expect(standard.locator('.state-icon use')).not.toHaveAttribute('href', /#ec-icon-server-readable$/);
  await page.getByRole('combobox', { name: 'Catalog platform', exact: true }).selectOption('windows');
  await expect(page.locator('.state-grid > .state-card')).toHaveCount(44);
  await page.getByRole('button', { name: /Error registry/ }).click();
  await expect(page.locator('.error-table tbody tr')).toHaveCount(128);
  await page.getByRole('textbox', { name: 'Search catalog', exact: true }).fill('V25_IPC_LIMIT');
  await expect(page.locator('.error-table tbody tr')).toHaveCount(1);
  await expect(page.locator('.error-table tbody tr')).toContainText('V25_IPC_LIMIT');
});

test('gallery includes every original asset and keeps reserved assets independently downloadable', async ({ page }) => {
  await selectRunnerView(page, 'assets');
  await page.getByRole('button', { name: '34 originals', exact: true }).click();
  await expect(page.locator('.asset-grid > .asset-card')).toHaveCount(34);
  await page.getByRole('button', { name: 'Inspect layer0-reference-shield', exact: true }).click();
  const detail = page.getByRole('dialog', { name: 'layer0-reference-shield', exact: true });
  await expect(detail).toContainText('Dedicated asset. Never substitute a generic icon or alias.');
  await expect(detail.getByRole('link', { name: 'Download original file', exact: true })).toHaveAttribute('href', '/assets/original/brand/layer0-reference-shield.svg');
  await detail.getByRole('button', { name: 'Close', exact: true }).click();
  await page.getByRole('button', { name: 'Extensions', exact: true }).click();
  await expect(page.locator('.asset-grid > .asset-card')).toHaveCount(40);
  await page.getByRole('button', { name: 'Inspect terminal', exact: true }).click();
  await expect(page.getByRole('dialog', { name: 'terminal', exact: true }).getByRole('link', { name: 'Download original file', exact: true })).toHaveAttribute('href', '/assets/extensions/terminal.svg');
});

test('screen lock redacts the workspace and needs an explicit local-owner unlock', async ({ page }) => {
  await composer(page).fill('A synthetic unsent composition.');
  const scenario = await openScenarios(page);
  await scenario.getByRole('button', { name: 'Lock session', exact: true }).click();
  await closeScenarios(page);
  const cover = page.locator('.lock-cover');
  await expect(cover).toBeVisible();
  await expect(cover.getByRole('heading', { name: 'Your session is locked', exact: true })).toBeVisible();
  await expect(cover).toContainText('Operating-system unlock alone does not unlock this session.');
  await expect(page.locator('.message-row')).toHaveCount(0);
  await expect(composer(page)).toHaveCount(0);
  await expect(page.locator('.conversation-row')).toHaveCount(0);
  expect(await page.locator('body').textContent()).not.toContain('A synthetic unsent composition.');
  expect(await page.locator('body').textContent()).not.toContain('Maya Chen');
  await cover.getByRole('button', { name: 'Unlock test session', exact: true }).click();
  await expect(cover).toHaveCount(0);
  await expect(composer(page)).toBeVisible();
  await expect(composer(page)).toHaveValue('');
});
