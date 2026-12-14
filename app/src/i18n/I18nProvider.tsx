import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  DEFAULT_LANG,
  LANG_STORAGE_KEY,
  dictionaries,
  isLang,
  type Lang,
} from '@/content/i18n';
import { applySeo, langFromPath, langPath } from '@/lib/seo';
import { I18nContext, type I18nContextValue } from './context';

function readInitialLang(): Lang {
  // La ruta manda: `/en/` publica la versión inglesa (playbook §12).
  const fromPath = langFromPath(window.location.pathname);
  if (fromPath) return fromPath;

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
  const [lang, setLangState] = useState<Lang>(readInitialLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      /* ignorar */
    }

    // Mantener una URL por idioma sin recargar ni perder anclas.
    const { pathname, search, hash } = window.location;
    const nextPath = langPath(next);
    if (pathname !== nextPath) {
      window.history.replaceState(
        window.history.state,
        '',
        `${nextPath}${search}${hash}`,
      );
    }
  }, []);

  useEffect(() => {
    applySeo(lang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      /* ignorar */
    }
  }, [lang]);

  const value = useMemo<I18nContextValue>(
    () => ({ lang, setLang, t: dictionaries[lang] }),
    [lang, setLang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
