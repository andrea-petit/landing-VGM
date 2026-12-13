import type { Lang } from '@/content/i18n';
import type { Localized } from '@/content/types';

export function pick<T>(lang: Lang, value: Localized<T>): T {
  return value[lang];
}
