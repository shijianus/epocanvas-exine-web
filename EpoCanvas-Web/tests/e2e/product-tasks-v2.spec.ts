import { test, expect, type Locator, type Page } from '@playwright/test';
import { closeScenarios, composer, conversationRow, goSection, mainNavigation, openChannel, openDemoControls, openPrivateChat, openProtocol, openScenarios, openWorkbench, wireRequests } from './product-helpers';

// These are executable acceptance cases, not evidence that this runner was run.
// Browser task results, physical-device results and human studies are separate.
const messageWithText = (page: Page, text: string) => page.locator('.message-row').filter({
  has: page.locator('.message-bubble > p').filter({ hasText: text }),
});

async function sendAndAwaitAdmission(page: Page, text: string): Promise<Locator> {
  await composer(page).fill(text);
  await page.getByRole('button', { name: 'Send message', exact: true }).click();
  const row = messageWithText(page, text);
  await expect(row).toHaveCount(1);
  await expect(row.locator('[data-state="send.source-admitted"]')).toBeVisible();
  return row;
}

async function tabTo(page: Page, target: Locator, limit = 30): Promise<void> {
  for (let step = 0; step < limit; step++) {
    if (await target.evaluate(element => document.activeElement === element)) return;
    await page.keyboard.press('Tab');
  }
  await expect(target, `Target must be reachable by at most ${limit} forward Tab steps`).toBeFocused();
}

test('V2-01: initial product view prioritizes an authorized conversation and keeps precise trust on demand', async ({ page }) => {
  await openWorkbench(page);
  await expect(mainNavigation(page).locator('.rail-destination')).toHaveCount(3);
  await expect(mainNavigation(page).locator('.group-switch')).toHaveCount(4);
  await expect(mainNavigation(page).getByRole('button', { name: 'Private chats', exact: true })).toHaveAttribute('aria-current', 'page');
  await expect(conversationRow(page, 'Maya Chen')).toHaveAttribute('aria-current', 'true');
  await expect(page.locator('.conversation-header').getByRole('heading', { name: 'Maya Chen', exact: true })).toBeVisible();
  await expect(page.locator('.conversation-subtitle [data-state="content.sovereign"]')).toBeVisible();
  await expect(composer(page)).toBeEnabled();
  await expect(page.locator('.trust-inspector, .protocol-inspector')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Scenarios', exact: true })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'About this environment', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Open Trust Inspector', exact: true }).click();
  await expect(page.locator('.trust-inspector .trust-axis')).toHaveCount(4);
  await expect(page.locator('.trust-inspector')).toContainText('No combined safety score');
  await page.getByRole('button', { name: 'Close inspector', exact: true }).click();
  await expect(page.locator('.trust-inspector')).toHaveCount(0);
});

test('V2-02: list filters, scoped search and an empty-result recovery use disclosed fixture data', async ({ page }) => {
  await openWorkbench(page);
  const filters = page.getByRole('group', { name: 'Conversation filters', exact: true });
  const search = page.getByRole('searchbox', { name: 'Search names and messages', exact: true });
  await filters.getByRole('button', { name: 'Unread', exact: true }).click();
  // Incoming fixture events after each account-local watermark, never live presence.
  await expect(page.locator('.conversation-row')).toHaveCount(3);
  for (const name of ['Maya Chen', 'Leo Wang', 'Oliver Su']) {
    await expect(conversationRow(page, name)).toHaveAccessibleName(/1 unread message/);
  }
  await filters.getByRole('button', { name: 'All', exact: true }).click();
  await search.fill('blue awning');
  await expect(page.locator('.conversation-row')).toHaveCount(1);
  await expect(conversationRow(page, 'Maya Chen')).toBeVisible();
  await search.fill('NO SUCH CONVERSATION V2');
  await expect(page.getByRole('heading', { name: 'No matching conversations', exact: true })).toBeVisible();
  await expect(page.locator('.conversation-row')).toHaveCount(0);
  await page.getByRole('button', { name: 'Reset search and filters', exact: true }).click();
  await expect(search).toHaveValue('');
  await expect(search).toBeFocused();
  await expect(page.locator('.conversation-row')).toHaveCount(12);
  await goSection(page, 'Spaces');
  await expect(page.locator('.channel-row')).toHaveCount(13);
  await expect(page.locator('.conversation-row')).toHaveCount(0);
  await expect(conversationRow(page, 'Maya Chen')).toHaveCount(0);
  await conversationRow(page, 'summer-exhibition').click();
  await expect(page.locator('.conversation-subtitle [data-state="content.group-e2ee"]')).toBeVisible();
});

test('V2-03: unsaved text and a read-only quote survive conversation and route changes without cross-scope application', async ({ page }) => {
  await openWorkbench(page, { diagnostics: true });
  const original = page.locator('#message-dm-event-alex-0-1');
  const history = await original.locator('.message-bubble > p').innerText();
  await original.hover();
  await original.getByRole('button', { name: 'Reply to Maya Chen', exact: true }).click();
  await composer(page).fill('Private transient composition V2');
  await expect(page.locator('.composition-status')).toHaveText('Draft · kept in this session');
  await expect(conversationRow(page, 'Maya Chen')).toHaveAccessibleName(/Draft/);
  await openChannel(page, 'summer-exhibition');
  await expect(composer(page)).toHaveValue('');
  await expect(page.getByTestId('readonly-quote')).toHaveCount(0);
  await composer(page).fill('Separate channel composition V2');
  await openPrivateChat(page, 'Maya Chen');
  await expect(composer(page)).toHaveValue('Private transient composition V2');
  await expect(page.getByTestId('readonly-quote')).toContainText(history);
  await expect(page.getByTestId('readonly-quote').locator('input, textarea, [contenteditable="true"]')).toHaveCount(0);
  await goSection(page, 'Security');
  await expect(composer(page)).toHaveCount(0);
  await goSection(page, 'Chats');
  await expect(composer(page)).toHaveValue('Private transient composition V2');
  await expect(page.getByTestId('readonly-quote')).toContainText(history);
  await page.getByRole('button', { name: 'Remove quote', exact: true }).click();
  await expect(composer(page)).toHaveValue('Private transient composition V2');
  await expect(composer(page)).toBeFocused();
  await openChannel(page, 'summer-exhibition');
  await expect(composer(page)).toHaveValue('Separate channel composition V2');
  const inspector = await openProtocol(page);
  await expect(wireRequests(inspector, 'draft.save')).toHaveCount(0);
  await expect(wireRequests(inspector, 'message.send')).toHaveCount(0);
});

test('V2-04: a locally saved draft has a neutral label and remains separate from a sent message', async ({ page }) => {
  await openWorkbench(page);
  await composer(page).fill('Saved locally, never a delivery receipt V2');
  await page.getByTitle('Save local draft', { exact: true }).click();
  await expect(page.locator('.composer-notice [data-state="send.draft-saved"]')).toBeVisible();
  const row = conversationRow(page, 'Maya Chen');
  await expect(row).toHaveAccessibleName(/Saved draft/);
  await expect(row.locator('[data-state="send.draft-saved"]')).toHaveClass(/semantic-neutral/);
  await expect(row.locator('[data-state="send.draft-saved"] use')).toHaveAttribute('href', /#ec-icon-conversation$/);
  await expect(page.locator('.composer-notice')).toContainText('Mock storage is memory only');
  await page.getByRole('group', { name: 'Conversation filters', exact: true }).getByRole('button', { name: 'Drafts', exact: true }).click();
  await expect(page.locator('.conversation-row')).toHaveCount(1);
  await expect(messageWithText(page, 'Saved locally, never a delivery receipt V2')).toHaveCount(0);
});

test('V2-05: multiline CJK text is preserved and Ctrl+Enter preference still rejects a composition confirmation', async ({ page }) => {
  await openWorkbench(page);
  await goSection(page, 'Settings');
  await page.getByRole('combobox', { name: 'Send shortcut', exact: true }).selectOption('mod-enter');
  await goSection(page, 'Chats');
  await composer(page).fill('第一行：合成訊息');
  await composer(page).press('Enter');
  await page.keyboard.insertText('第二行：保留換行');
  const text = '第一行：合成訊息\n第二行：保留換行';
  await expect(composer(page)).toHaveValue(text);
  const before = await page.locator('.message-row').count();
  await composer(page).dispatchEvent('compositionstart', { data: '訊' });
  await composer(page).dispatchEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 229, ctrlKey: true, isComposing: true, bubbles: true });
  await composer(page).dispatchEvent('compositionend', { data: text });
  await composer(page).dispatchEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, ctrlKey: true, isComposing: false, bubbles: true });
  await expect(page.locator('.message-row')).toHaveCount(before);
  await expect(composer(page)).toHaveValue(text);
  // Click is a deliberate separate send; this synthetic event case is not TSF certification.
  await page.getByRole('button', { name: 'Send message', exact: true }).click();
  await expect(messageWithText(page, text)).toHaveCount(1);
  await expect(messageWithText(page, text).locator('.message-bubble > p')).toHaveText(text);
});

test('V2-06: global shortcuts cannot leave a modal, alter its background route or reveal the protocol panel', async ({ page }) => {
  await openWorkbench(page);
  await composer(page).fill('Modal focus fixture V2');
  const opener = page.getByRole('button', { name: 'About this environment', exact: true });
  const dialog = await openDemoControls(page);
  await expect(dialog).toBeFocused();
  await page.keyboard.press('Control+k');
  await page.keyboard.press('Control+j');
  await expect(dialog).toBeVisible();
  await expect(dialog).toBeFocused();
  await expect(page.locator('.protocol-inspector')).toHaveCount(0);
  await expect(page.locator('.app-stage')).toHaveAttribute('inert', '');
  for (let step = 0; step < 16; step++) {
    await page.keyboard.press('Tab');
    expect(await dialog.evaluate(element => element.contains(document.activeElement))).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(opener).toBeFocused();
  await expect(page.locator('.app-stage')).not.toHaveAttribute('inert');
  await expect(composer(page)).toHaveValue('Modal focus fixture V2');
  await page.keyboard.press('Control+k');
  await expect(page.getByRole('searchbox', { name: 'Search names and messages', exact: true })).toBeFocused();
});

test('V2-07: lock retires transient compositions, private list metadata and protocol plaintext, including shortcut access', async ({ page }) => {
  await openWorkbench(page, { diagnostics: true });
  await composer(page).fill('SAVED TRACE PAYLOAD FIXTURE V2');
  await page.getByTitle('Save local draft', { exact: true }).click();
  const inspector = await openProtocol(page);
  await wireRequests(inspector, 'draft.save').click();
  await expect(inspector.locator('.protocol-detail pre')).toContainText('SAVED TRACE PAYLOAD FIXTURE V2');
  await composer(page).fill('LOCK RETIREMENT PRIVATE FIXTURE V2');
  const scenario = await openScenarios(page);
  await scenario.getByRole('button', { name: 'Lock session', exact: true }).click();
  await closeScenarios(page);
  await expect(page.getByRole('heading', { name: 'Your session is locked', exact: true })).toBeVisible();
  await page.keyboard.press('Control+k');
  await page.keyboard.press('Control+j');
  await expect(page.locator('.conversation-row, .message-row, .protocol-inspector, [role="dialog"]')).toHaveCount(0);
  await expect(composer(page)).toHaveCount(0);
  const retiredDOM = await page.locator('body').textContent();
  expect(retiredDOM).not.toContain('LOCK RETIREMENT PRIVATE FIXTURE V2');
  expect(retiredDOM).not.toContain('SAVED TRACE PAYLOAD FIXTURE V2');
  expect(retiredDOM).not.toContain('Maya Chen');
  expect(retiredDOM).not.toContain('summer-exhibition');
  await page.getByRole('button', { name: 'Unlock test session', exact: true }).click();
  // Saved drafts remain in synthetic core memory; local unlock may disclose
  // that saved draft again. The later unsaved composition must not return.
  await expect(composer(page)).toHaveValue('SAVED TRACE PAYLOAD FIXTURE V2');
  const reopened = await openProtocol(page);
  await wireRequests(reopened, 'draft.save').click();
  await expect(reopened.locator('.protocol-detail pre')).not.toContainText('SAVED TRACE PAYLOAD FIXTURE V2');
  await expect(reopened.locator('.protocol-detail pre')).toContainText('retired');
});

test('V2-08: TLS failure explains the send block, permits a local draft and recovers without silent resend', async ({ page }) => {
  await openWorkbench(page, { diagnostics: true });
  await composer(page).fill('TLS blocked draft V2');
  let scenario = await openScenarios(page);
  await scenario.getByRole('combobox', { name: 'Transport TLS', exact: true }).selectOption('failed');
  await closeScenarios(page);
  await expect(composer(page)).toHaveValue('TLS blocked draft V2');
  await expect(page.getByRole('button', { name: 'Send message', exact: true })).toBeDisabled();
  await expect(page.locator('.composer-notice')).toContainText('TLS verification failed');
  await page.getByTitle('Save local draft', { exact: true }).click();
  await expect(page.locator('.composer-notice [data-state="send.draft-saved"]')).toBeVisible();
  const inspector = await openProtocol(page);
  await expect(wireRequests(inspector, 'draft.save')).toHaveCount(1);
  await expect(wireRequests(inspector, 'message.send')).toHaveCount(0);
  scenario = await openScenarios(page);
  await scenario.getByRole('button', { name: 'Reset faults', exact: true }).click();
  await closeScenarios(page);
  await expect(page.getByRole('button', { name: 'Send message', exact: true })).toBeEnabled();
  await expect(wireRequests(inspector, 'message.send')).toHaveCount(0);
  await page.getByRole('button', { name: 'Send message', exact: true }).click();
  await expect(wireRequests(inspector, 'message.send')).toHaveCount(1);
  await expect(messageWithText(page, 'TLS blocked draft V2').locator('[data-state="send.source-admitted"]')).toBeVisible();
});

test('V2-09: declining a server-readable acknowledgement leaves the disclosure visible and the composer unavailable', async ({ page }) => {
  await openWorkbench(page);
  await openChannel(page, 'introductions');
  const dialog = page.getByRole('dialog', { name: 'This channel has a different privacy boundary', exact: true });
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: 'Continue reading only', exact: true }).click();
  await expect(dialog).toHaveCount(0);
  await expect(page.locator('.scope-strip')).toContainText('The server can read messages in this channel. It is not E2EE.');
  await expect(composer(page)).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Review & acknowledge', exact: true })).toBeVisible();
  await openPrivateChat(page, 'Maya Chen');
  await expect(page.locator('.conversation-subtitle [data-state="content.sovereign"]')).toBeVisible();
  await expect(composer(page)).toBeEnabled();
  await expect(page.locator('.scope-strip')).toHaveCount(0);
});

test('V2-10: historical reading position survives ordinary routes and Jump to latest is explicit', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await openWorkbench(page);
  for (let index = 1; index <= 7; index++) {
    await sendAndAwaitAdmission(page, `History fixture ${index} V2. ${'A readable message retains its original operation and scope. '.repeat(7)}`);
  }
  const timeline = page.getByRole('log', { name: 'Messages', exact: true });
  expect(await timeline.evaluate(element => element.scrollHeight > element.clientHeight)).toBe(true);
  await timeline.evaluate(element => { element.scrollTop = 0; });
  await expect(page.getByRole('button', { name: 'Jump to latest', exact: true })).toBeVisible();
  await composer(page).fill('Keep this composition while reading history V2');
  const previousTop = await timeline.evaluate(element => element.scrollTop);
  await goSection(page, 'Security');
  await goSection(page, 'Chats');
  await expect(composer(page)).toHaveValue('Keep this composition while reading history V2');
  await expect.poll(async () => Math.abs(await timeline.evaluate(element => element.scrollTop) - previousTop)).toBeLessThanOrEqual(2);
  await page.getByRole('button', { name: 'Jump to latest', exact: true }).click();
  await expect.poll(async () => timeline.evaluate(element => element.scrollHeight - element.clientHeight - element.scrollTop)).toBeLessThan(64);
  await expect(page.getByRole('button', { name: 'Jump to latest', exact: true })).toHaveCount(0);
});

test('V2-11: keyboard search, selection and send work without pointing and restore composer focus', async ({ page }) => {
  await openWorkbench(page);
  await page.keyboard.press('Control+k');
  const search = page.getByRole('searchbox', { name: 'Search names and messages', exact: true });
  await expect(search).toBeFocused();
  await page.keyboard.insertText('Maya');
  const row = conversationRow(page, 'Maya Chen');
  await tabTo(page, row);
  await page.keyboard.press('Enter');
  const skip = page.getByRole('button', { name: 'Skip to message input', exact: true });
  // The explicit skip keeps every historical Reply keyboard-reachable while
  // avoiding a Tab traversal through the whole message history to compose.
  await tabTo(page, skip, 30);
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(composer(page)).toBeFocused();
  await page.keyboard.insertText('Keyboard task fixture V2');
  await page.keyboard.press('Enter');
  await expect(messageWithText(page, 'Keyboard task fixture V2').locator('[data-state="send.source-admitted"]')).toBeVisible();
  await expect(composer(page)).toHaveValue('');
  await expect(composer(page)).toBeFocused();
});

test('V2-12: system appearance follows media preference and interface language leaves authored text intact', async ({ page }) => {
  await openWorkbench(page);
  const original = await page.locator('#message-dm-event-alex-0-1 .message-bubble > p').innerText();
  const preview = await conversationRow(page, 'Maya Chen').locator('.conversation-preview').innerText();
  await goSection(page, 'Settings');
  await page.getByRole('group', { name: 'Theme', exact: true }).getByRole('button', { name: 'System', exact: true }).click();
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.getByRole('combobox', { name: 'Language', exact: true }).selectOption('zh-Hant');
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-Hant');
  await page.getByRole('navigation', { name: '群組與主要導覽', exact: true }).getByRole('button', { name: '私人對話', exact: true }).click();
  await expect(page.getByRole('textbox', { name: '僅輸入新訊息文字', exact: true })).toBeVisible();
  await expect(page.locator('#message-dm-event-alex-0-1 .message-bubble > p')).toHaveText(original);
  await expect(conversationRow(page, 'Maya Chen').locator('.conversation-preview')).toHaveText(preview);
  await expect(page.locator('.demo-boundary')).toContainText('合成環境');
});

const viewports = [
  { width: 1920, height: 1080 }, { width: 1440, height: 900 }, { width: 1366, height: 768 },
  { width: 1024, height: 768 }, { width: 768, height: 1024 }, { width: 430, height: 932 },
  { width: 390, height: 844 }, { width: 360, height: 800 }, { width: 320, height: 740 },
] as const;

for (const viewport of viewports) {
  test(`V2-R${viewport.width}: ${viewport.width} × ${viewport.height} reflows to reachable list and conversation`, async ({ page }, testInfo) => {
    await page.setViewportSize(viewport);
    await openWorkbench(page);
    if (viewport.width <= 799) {
      await expect(composer(page)).toHaveCount(0);
      await expect(page.locator('.workspace-shell.show-list')).toBeVisible();
      await conversationRow(page, 'Maya Chen').click();
      await expect(page.locator('.conversation-sidebar')).toHaveCount(0);
    }
    await expect(composer(page)).toBeVisible();
    await composer(page).fill(`Unsent ${viewport.width}px fixture V2`);
    const metrics = await page.evaluate(() => {
      const documentWidth = document.documentElement.scrollWidth;
      const visibleWidth = window.innerWidth;
      const chat = document.querySelector('.chat-view')?.getBoundingClientRect();
      const editor = document.querySelector('textarea')?.getBoundingClientRect();
      return {
        documentWidth, visibleWidth,
        chat: chat ? { x: chat.x, y: chat.y, width: chat.width, height: chat.height } : null,
        editor: editor ? { x: editor.x, right: editor.right, width: editor.width, bottom: editor.bottom } : null,
      };
    });
    expect(metrics.documentWidth).toBeLessThanOrEqual(metrics.visibleWidth + 1);
    expect(metrics.editor).not.toBeNull();
    expect(metrics.editor!.x).toBeGreaterThanOrEqual(0);
    expect(metrics.editor!.right).toBeLessThanOrEqual(viewport.width + 1);
    if (viewport.width <= 799) {
      await page.getByRole('button', { name: 'Back to chats', exact: true }).click();
      await expect(composer(page)).toHaveCount(0);
      await conversationRow(page, 'Maya Chen').click();
      await expect(composer(page)).toHaveValue(`Unsent ${viewport.width}px fixture V2`);
    }
    await testInfo.attach('viewport-measurements', { body: JSON.stringify(metrics, null, 2), contentType: 'application/json' });
    await testInfo.attach(`product-v2-${viewport.width}x${viewport.height}`, { body: await page.screenshot({ fullPage: false }), contentType: 'image/png' });
  });
}
