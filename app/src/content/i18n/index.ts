import { en } from './en';
import { es } from './es';

export type Dictionary = typeof es;
export type Lang = 'es' | 'en';

export const dictionaries: Record<Lang, Dictionary> = { es, en };

export const DEFAULT_LANG: Lang = 'es';
export const LANG_STORAGE_KEY = 'vgm-lang';

export function isLang(value: unknown): value is Lang {
  return value === 'es' || value === 'en';
}
