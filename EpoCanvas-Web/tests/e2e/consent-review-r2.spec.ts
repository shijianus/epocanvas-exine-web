import { test, expect } from '@playwright/test';
import { composer, openChannel, openWorkbench } from './product-helpers';

// These cases run the actual product UI. Owner invalidation/race cases are in consent-intent.test.ts.
test('UI-A01: accepting, reviewing through both entry points and closing preserves the Owner ACK and new draft', async ({ page }) => {
  await openWorkbench(page);
  await openChannel(page, 'introductions');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('.consent-full-copy')).toContainText('The server manages encryption and routing and can read new message content.');
  await dialog.getByRole('checkbox', { name: 'I understand that the server can read new messages.', exact: true }).check();
  await dialog.getByRole('button', { name: /我已知情並接受，繼續參與/ }).click();
  await expect(dialog).toHaveCount(0);
  await expect(composer(page)).toBeEnabled();
  const text = 'Still authorized after reviewing the accepted disclosure UI01-R2.';
  await composer(page).fill(text);

  const details = page.locator('.composer-privacy').getByRole('button', { name: 'Details', exact: true });
  await details.click();
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('checkbox')).toHaveCount(0);
  await expect(dialog.getByRole('button', { name: /我已知情並接受，繼續參與/ })).toHaveCount(0);
  await expect(dialog.getByRole('button', { name: 'Leave this channel', exact: true })).toBeEnabled();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(details).toBeFocused();
  await expect(composer(page)).toBeEnabled();
  await expect(composer(page)).toHaveValue(text);

  const review = page.locator('.scope-strip').getByRole('button', { name: 'Review disclosure', exact: true });
  await review.click();
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: 'Close', exact: true }).click();
  await expect(dialog).toHaveCount(0);
  await expect(review).toBeFocused();
  await expect(composer(page)).toHaveValue(text);
  await page.getByRole('button', { name: 'Send message', exact: true }).click();
  const sent = page.locator('.message-row').filter({ has: page.locator('.message-bubble > p').filter({ hasText: text }) });
  await expect(sent).toHaveCount(1);
  await expect(sent.locator('[data-state="send.source-admitted"]')).toBeVisible();
  await expect(page.locator('.scope-strip')).toContainText('The server can read messages in this channel. It is not E2EE.');
});

test('UI-A01: an acknowledged disclosure keeps the real channel exit available', async ({ page }) => {
  await openWorkbench(page);
  await openChannel(page, 'introductions');
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('checkbox', { name: 'I understand that the server can read new messages.', exact: true }).check();
  await dialog.getByRole('button', { name: /我已知情並接受，繼續參與/ }).click();
  await expect(dialog).toHaveCount(0);
  await page.locator('.composer-privacy').getByRole('button', { name: 'Details', exact: true }).click();
  await dialog.getByRole('button', { name: 'Leave this channel', exact: true }).click();
  await expect(dialog).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'introductions, Server-readable, Joined', exact: true })).toHaveCount(0);
  await expect(composer(page)).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Harbor Collective', exact: true })).toBeVisible();
});

test('UI-A01 negative: dismissing an unaccepted disclosure never enables the composer', async ({ page }) => {
  await openWorkbench(page);
  await openChannel(page, 'introductions');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('button', { name: /我已知情並接受，繼續參與/ })).toBeDisabled();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(composer(page)).toHaveCount(0);
  await page.getByRole('button', { name: 'Review & acknowledge', exact: true }).click();
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('checkbox')).not.toBeChecked();
  await dialog.getByRole('button', { name: 'Continue reading only', exact: true }).click();
  await expect(dialog).toHaveCount(0);
  await expect(composer(page)).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Review & acknowledge', exact: true })).toBeVisible();
});
