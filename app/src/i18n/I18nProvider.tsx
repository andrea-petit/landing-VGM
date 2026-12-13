import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  DEFAULT_LANG,
  LANG_STORAGE_KEY,
  dictionaries,
  isLang,
  type Lang,
} from '@/content/i18n';
import { I18nContext, type I18nContextValue } from './context';

function readStoredLang(): Lang {
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (isLang(stored)) return stored;
  } catch {
    /* localStorage puede estar bloqueado */
  }

  const browserLang = window.navigator.language.toLowerCase();
  return browserLang.startsWith('en') ? 'en' : DEFAULT_LANG;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readStoredLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      /* ignorar */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === 'es' ? 'es-CL' : 'en';
    document.title = dictionaries[lang].meta.title;

    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute('content', dictionaries[lang].meta.description);
    }
  }, [lang]);

  const value = useMemo<I18nContextValue>(
    () => ({ lang, setLang, t: dictionaries[lang] }),
    [lang, setLang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
