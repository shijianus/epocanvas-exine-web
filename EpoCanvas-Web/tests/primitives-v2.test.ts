import { describe, it, expect } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Icon, IconButton, Modal, StateBadge } from '../products/web/src/ui/primitives';
import { FlowPanel, SEMIPUBLIC_DISCLOSURE } from '../products/web/src/features/flows/FlowPanel';
import { SyntheticOwnerAdapter } from '../adapters/testing/synthetic-owner';

// Rendered semantic checks, not a substitute for browser focus/inert testing.
describe('Product UI V2 shared control semantics', () => {
  it('announces an ordinary icon action without a false toggle state', () => {
    const html = renderToStaticMarkup(createElement(IconButton, {
      icon: 'close', label: 'Close dialog', onClick() {},
    }));
    expect(html).toContain('type="button"');
    expect(html).toContain('aria-label="Close dialog"');
    expect(html).not.toContain('aria-pressed');
  });

  it.each([false, true])('preserves an explicitly supplied toggle state: %s', active => {
    const html = renderToStaticMarkup(createElement(IconButton, {
      icon: 'settings', label: 'Trust details', active, onClick() {},
    }));
    expect(html).toContain(`aria-pressed="${active}"`);
    expect(html).toContain('aria-label="Trust details"');
  });

  it('keeps a disabled action disabled without turning it into a toggle', () => {
    const html = renderToStaticMarkup(createElement(IconButton, {
      icon: 'send', label: 'Send message', disabled: true, onClick() {},
    }));
    expect(html).toContain('disabled=""');
    expect(html).not.toContain('aria-pressed');
  });

  it.each(['en', 'zh-Hant'] as const)('exposes a named modal and its complete %s risk disclosure', locale => {
    const title = locale === 'en' ? 'Channel privacy' : '頻道隱私';
    const closeLabel = locale === 'en' ? 'Close' : '關閉';
    const html = renderToStaticMarkup(createElement(Modal, {
      title, closeLabel, onClose() {},
      children: createElement('p', { className: 'mandatory-disclosure' }, SEMIPUBLIC_DISCLOSURE[locale]),
    }));
    expect(html).toContain('role="dialog"');
    expect(html).toContain('aria-modal="true"');
    expect(html).toContain(`aria-label="${title}"`);
    expect(html).toContain(`aria-label="${closeLabel}"`);
    expect(html).toContain(SEMIPUBLIC_DISCLOSURE[locale]);
    expect(html).not.toContain('aria-pressed');
  });

  it('keeps action feedback within the named modal as an atomic live status', () => {
    const message = 'BLOCKED · Production login is unavailable.';
    const html = renderToStaticMarkup(createElement(Modal, {
      title: 'Demo controls', feedback: message, onClose() {},
      children: createElement('button', { type: 'button' }, 'Test login boundary'),
    }));
    expect(html).toContain('aria-modal="true"');
    expect(html).toContain(`class="modal-feedback notice" role="status" aria-live="polite" aria-atomic="true">${message}</div>`);
    expect(html).toMatch(/role="dialog"[\s\S]*class="modal-heading"[\s\S]*class="modal-feedback notice"[\s\S]*class="modal-body"/);
    expect(html.match(/role="status"/g)).toHaveLength(1);
    expect(html).toContain('aria-label="Close"');
    expect(html).toContain('Test login boundary');
    expect(html).not.toContain('class="toast"');
    expect(html).not.toContain('aria-modal="false"');
  });

  it('renders feedback as plain text and omits an empty feedback region', () => {
    const props = { title: 'Demo controls', onClose() {}, children: 'Actions' };
    const plain = renderToStaticMarkup(createElement(Modal, { ...props, feedback: '<button>Untrusted content</button>' }));
    expect(plain).toContain('&lt;button&gt;Untrusted content&lt;/button&gt;');
    expect(plain).not.toContain('<button>Untrusted content</button>');
    const empty = renderToStaticMarkup(createElement(Modal, { ...props, feedback: '' }));
    expect(empty).not.toContain('modal-feedback');
    expect(empty).toContain('aria-modal="true"');
  });

  it.each([
    ['service.standard', 'settings', 'neutral'],
    ['send.draft-saved', 'conversation', 'neutral'],
    ['send.source-admitted', 'sent', 'pending'],
    ['send.uncertain', 'alert', 'warning'],
  ])('keeps %s icon and independent semantic meaning after presentation changes', (id, icon, semantic) => {
    const html = renderToStaticMarkup(createElement(StateBadge, { id }));
    expect(html).toContain(`data-state="${id}"`);
    expect(html).toContain(`semantic-${semantic}`);
    expect(html).toContain(`/assets/original/icons.svg#ec-icon-${icon}`);
  });

  it.each([
    'layer0-reference-shield', 'shbf-account-temporary',
    'shbf-eligibility-badge-blocked', 'shbf-eligibility-badge-enabled',
    'shbf-eligibility-badge-default', 'mihr-recovery-status-v1',
  ])('uses the dedicated original asset for %s', name => {
    const html = renderToStaticMarkup(createElement(Icon, { name }));
    expect(html).toContain(`src="/assets/original/brand/${name}.svg"`);
    expect(html).not.toContain('<use');
  });

  it('renders a color-inheriting generic recovery glyph while preserving the separate MIHR asset', () => {
    const owner = new SyntheticOwnerAdapter();
    const html = renderToStaticMarkup(createElement(FlowPanel, {
      route: 'managed/recovery', owner, snapshot: owner.getSnapshot(), locale: 'en',
    }));
    expect(html).toContain('/assets/original/icons.svg#ec-icon-recovery');
    expect(html).not.toContain('src="/assets/original/icons/recovery.svg"');
    expect(html).toContain('src="/assets/original/brand/mihr-recovery-status-v1.svg"');
    expect(html).not.toContain('#ec-icon-mihr');
  });

  it('retains both original SHBF images beside the generic backup glyph', () => {
    const owner = new SyntheticOwnerAdapter();
    const html = renderToStaticMarkup(createElement(FlowPanel, {
      route: 'backup', owner, snapshot: owner.getSnapshot(), locale: 'en',
    }));
    expect(html).toContain('/assets/original/icons.svg#ec-icon-backup');
    expect(html).toContain('src="/assets/original/brand/shbf-account-temporary.svg"');
    expect(html).toContain('src="/assets/original/brand/shbf-eligibility-badge-default.svg"');
    expect(html).not.toContain('#ec-icon-shbf');
  });
});
