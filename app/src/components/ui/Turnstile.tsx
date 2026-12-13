import { useEffect, useRef } from 'react';
import styles from './Turnstile.module.css';

type TurnstileOptions = {
  sitekey: string;
  language: string;
  theme: 'light' | 'dark' | 'auto';
  callback: (token: string) => void;
  'expired-callback': () => void;
  'error-callback': () => void;
};

type TurnstileApi = {
  render: (container: HTMLElement, options: TurnstileOptions) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId?: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let loader: Promise<void> | null = null;

function loadTurnstile() {
  if (window.turnstile) return Promise.resolve();
  if (loader) return loader;

  loader = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-turnstile]');
    const script = existing ?? document.createElement('script');

    const onLoad = () => resolve();
    const onError = () => {
      loader = null;
      reject(new Error('No se pudo cargar Turnstile'));
    };

    script.addEventListener('load', onLoad, { once: true });
    script.addEventListener('error', onError, { once: true });

    if (!existing) {
      script.src =
        'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.defer = true;
      script.dataset.turnstile = 'true';
      document.head.appendChild(script);
    }
  });

  return loader;
}

type TurnstileProps = {
  siteKey: string;
  language: string;
  resetKey: number;
  onToken: (token: string) => void;
};

export function Turnstile({ siteKey, language, resetKey, onToken }: TurnstileProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetRef = useRef<string | null>(null);
  const onTokenRef = useRef(onToken);

  useEffect(() => {
    onTokenRef.current = onToken;
  });

  useEffect(() => {
    let cancelled = false;

    loadTurnstile()
      .then(() => {
        if (cancelled || !containerRef.current || !window.turnstile) return;

        if (widgetRef.current) {
          window.turnstile.remove(widgetRef.current);
          widgetRef.current = null;
        }

        // Un widget nuevo invalida cualquier token anterior.
        onTokenRef.current('');

        widgetRef.current = window.turnstile.render(containerRef.current, {
          sitekey: siteKey,
          language,
          theme: 'light',
          callback: (token) => onTokenRef.current(token),
          'expired-callback': () => onTokenRef.current(''),
          'error-callback': () => onTokenRef.current(''),
        });
      })
      .catch((error: unknown) => {
        console.error('[contact] Turnstile no disponible', error);
        onTokenRef.current('');
      });

    return () => {
      cancelled = true;
      if (widgetRef.current && window.turnstile) {
        window.turnstile.remove(widgetRef.current);
        widgetRef.current = null;
      }
    };
  }, [siteKey, language]);

  useEffect(() => {
    if (resetKey === 0 || !widgetRef.current || !window.turnstile) return;
    window.turnstile.reset(widgetRef.current);
    onTokenRef.current('');
  }, [resetKey]);

  return <div ref={containerRef} className={styles.widget} />;
}
