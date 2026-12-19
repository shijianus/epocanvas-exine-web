import catalog from '../../../../contracts/ui_catalog.json';
import errors from '../../../../contracts/error_registry.json';
export const uiCatalog = catalog;
export const catalogStates = catalog.states;
export const errorRegistry = errors;
export type CatalogState = typeof catalog.states[number];
export type Locale = 'en' | 'zh-Hant';
export const translate = (locale: Locale, en: string, zh: string): string => locale === 'en' ? en : zh;
export const stateById = (id: string): CatalogState => {
  const state = catalogStates.find(s => s.id === id);
  if (!state) throw new Error(`Unknown frozen catalog state: ${id}`);
  return state;
};
