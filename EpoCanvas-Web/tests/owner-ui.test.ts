import { describe, it, expect } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { SyntheticOwnerAdapter } from '../adapters/testing/synthetic-owner';
import { FlowPanel, SEMIPUBLIC_DISCLOSURE, CONSENT_ACCEPT } from '../products/web/src/features/flows/FlowPanel';
import type { FlowRoute, Locale } from '../shared/core-ports/ui-owner';
const flows: FlowRoute[] = ['startup', 'settings/client', 'account/create', 'account/login', 'account/recover', 'security/unlock', 'security/recovery-key', 'security/devices', 'security/device', 'conversation/settings', 'group/overview', 'group/space', 'group/consent', 'backup', 'backup/restore', 'account/migrate', 'attachment', 'attachment/provenance', 'managed/recovery'];
function render(owner: SyntheticOwnerAdapter, route: FlowRoute, locale: Locale = 'en') {
  return renderToStaticMarkup(createElement(FlowPanel, { route, locale, owner, snapshot: owner.getSnapshot() }));
}
describe('Flow rendering boundaries', () => {
  it.each(flows)('%s renders a complete synthetic flow without accepting secret inputs', (route) => {
    const owner = new SyntheticOwnerAdapter();
    const html = render(owner, route);
    expect(html).toContain('SYNTHETIC OWNER');
    expect(html).toContain('<h1>');
    expect(html).not.toMatch(/type="password"|type="file"|<textarea/);
    expect(html).not.toContain('dangerouslySetInnerHTML');
  });
  it.each(['en', 'zh-Hant'] as const)('preserves the full exact %s consent and grant control', (locale) => {
    const owner = new SyntheticOwnerAdapter();
    const html = render(owner, 'group/consent', locale);
    expect(html).toContain(SEMIPUBLIC_DISCLOSURE[locale]);
    expect(html).toContain(CONSENT_ACCEPT);
    expect(html).toContain('group-semipublic-risk-v2');
    expect(html).not.toContain('checked=""');
  });
  it('contains only invalid synthetic word labels while reading and removes numbered labels after quiz failure', async () => {
    const owner = new SyntheticOwnerAdapter();
    await owner.dispatch({ type: 'mnemonic-begin', mode: 'genesis' });
    const reading = render(owner, 'security/recovery-key');
    expect(reading.match(/DEMO-WORD-\d\d/g)).toHaveLength(24);
    await owner.dispatch({ type: 'mnemonic-quiz' }); await owner.dispatch({ type: 'mnemonic-answer', correct: false });
    expect(render(owner, 'security/recovery-key')).not.toMatch(/DEMO-WORD-\d\d/);
  });
  it('preserves source failure separately from an auxiliary watermark candidate', async () => {
    const owner = new SyntheticOwnerAdapter();
    await owner.dispatch({ type: 'source-variant', variant: 'mismatch' });
    const html = render(owner, 'attachment/provenance');
    expect(html).toContain('PV_ASSET_MISMATCH');
    expect(html).toContain('candidate_found');
    expect(html).toContain('failed');
  });
});
