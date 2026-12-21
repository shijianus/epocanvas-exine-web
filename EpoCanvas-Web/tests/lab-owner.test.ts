import { it, expect } from 'vitest';
import { SyntheticOwnerAdapter } from '../adapters/testing/synthetic-owner';
import type { FaultAction } from '../shared/core-ports/ui-owner';

const blocked: FaultAction[] = [
  { type: 'fault', name: 'release', value: 'unqualified' },
  { type: 'fault', name: 'release', value: 'runtime-blocked' },
  { type: 'fault', name: 'release', value: 'update-required' },
  { type: 'fault', name: 'release', value: 'update-rejected' },
  { type: 'fault', name: 'policy', value: 'stale' },
  { type: 'fault', name: 'tls', value: 'failed' },
  { type: 'fault', name: 'crl', value: 'expired' },
  { type: 'fault', name: 'ssr', value: 'hardened' },
  { type: 'fault', name: 'ssr', value: 'recovery' },
  { type: 'fault', name: 'offline', value: true },
];
it.each(blocked)(
  'rejects sensitive actions with $name = $value',
  async (fault) => {
    const o = new SyntheticOwnerAdapter();
    expect(o.authorizesBusiness()).toBe(true);
    await o.dispatch(fault);
    expect(o.authorizesBusiness()).toBe(false);
    await o.dispatch({ type: 'attachment-fetch' });
    await o.dispatch({ type: 'pair-begin' });
    await o.dispatch({ type: 'device-wipe', id: 'demo-android-02' });
    await o.dispatch({ type: 'shbf-check' });
    const state = o.getSnapshot();
    expect(state.pairing.stage).toBe('idle');
    expect(state.attachment.stage).toBe('placeholder');
    expect(state.backup.shbf).toBe('blocked');
    expect(state.devices.find((d) => d.id === 'demo-android-02')?.wipe).toBe(
      'none',
    );
    expect(state.faults[fault.name]).toBe(fault.value);
    o.dispose();
  },
);
it('reconciles a lost login result and refuses to replay after logout', async () => {
  const o = new SyntheticOwnerAdapter();
  await o.dispatch({ type: 'session-existing' });
  const original = o.getSnapshot();
  expect(original.session.login).toBe('confirmed');
  await o.dispatch({ type: 'session-drop-result' });
  expect(o.getSnapshot().session.login).toBe('result-lost');
  await o.dispatch({ type: 'session-reconcile' });
  expect(o.getSnapshot().session).toEqual(original.session);
  expect(o.getSnapshot().fence).toEqual(original.fence);
  await o.dispatch({ type: 'session-logout' });
  await o.dispatch({ type: 'session-reconcile' });
  expect(o.getSnapshot().session.status).toBe('logged-out');
  expect(o.authorizesBusiness()).toBe(false);
  o.dispose();
});
it('retires current device and invalidates key practice, preview and sensitive actions', async () => {
  const o = new SyntheticOwnerAdapter();
  await o.dispatch({ type: 'mnemonic-begin', mode: 'review' });
  expect(o.getSnapshot().mnemonic.stage).toBe('reading');
  const current = o.getSnapshot().devices.find((d) => d.current)!;
  await o.dispatch({ type: 'device-revoke', id: current.id });
  const state = o.getSnapshot();
  expect(state.session.status).toBe('locked');
  expect(state.mnemonic.stage).toBe('closed');
  expect(state.attachment.previewOpen).toBe(false);
  expect(state.devices.find((d) => d.current)?.status).toBe('retired');
  await o.dispatch({ type: 'session-unlock' });
  expect(o.authorizesBusiness()).toBe(false);
  o.dispose();
});
