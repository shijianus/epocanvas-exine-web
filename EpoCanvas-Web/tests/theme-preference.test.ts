import { describe, expect, it } from 'vitest';
import { chooseTheme, initialTheme, toggleHighContrast } from '../products/web/src/features/workspace/theme-preference';

describe('one shared theme preference', () => {
  for (const standard of ['light', 'dark', 'system'] as const) {
    it(`restores ${standard} after contrast is enabled from either settings surface`, () => {
      const chosen = chooseTheme(initialTheme, standard);
      const fromAppearance = chooseTheme(chosen, 'contrast');
      expect(toggleHighContrast(fromAppearance, false).selected).toBe(standard);
      const fromAccessibility = toggleHighContrast(chosen, true);
      expect(toggleHighContrast(toggleHighContrast(fromAccessibility, true), false).selected).toBe(standard);
    });
  }
  it('uses an explicit new choice instead of an obsolete remembered preference', () => {
    const contrast = toggleHighContrast(chooseTheme(initialTheme, 'dark'), true);
    const light = chooseTheme(contrast, 'light');
    expect(toggleHighContrast(light, false)).toBe(light);
    expect(toggleHighContrast(toggleHighContrast(light, true), false).selected).toBe('light');
  });
});
