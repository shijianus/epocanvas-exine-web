import type { ThemePreference } from './WorkspacePages';

export type StandardTheme = Exclude<ThemePreference, 'contrast'>;
export interface ThemeState { selected: ThemePreference; previous: StandardTheme }
export const initialTheme: ThemeState = { selected: 'light', previous: 'light' };

/** Appearance and Accessibility operate on one preference. Contrast is reversible. */
export function chooseTheme(current: ThemeState, selected: ThemePreference): ThemeState {
  if (selected === current.selected) return current;
  return selected === 'contrast'
    ? { selected, previous: current.selected === 'contrast' ? current.previous : current.selected }
    : { selected, previous: selected };
}

export function toggleHighContrast(current: ThemeState, enabled: boolean): ThemeState {
  return chooseTheme(current, enabled ? 'contrast' : current.selected === 'contrast' ? current.previous : current.selected);
}
