import type { Lang } from '@/content/i18n';

/** Texto bilingüe: toda cadena visible debe existir en ambos idiomas. */
export type Localized<T = string> = Record<Lang, T>;
