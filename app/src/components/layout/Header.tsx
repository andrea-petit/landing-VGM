import clsx from 'clsx';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Logo } from '@/components/brand/Logo';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { ArrowRightIcon, CloseIcon, MenuIcon } from '@/components/ui/icons';
import { navigation, sectionIds } from '@/content/navigation';
import { site } from '@/content/site';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { useI18n } from '@/i18n/useI18n';
import { track } from '@/lib/analytics';
import styles from './Header.module.css';

export function Header() {
  const { t, lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const activeId = useScrollSpy(sectionIds);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = useCallback(() => setOpen(false), []);
  useLockBodyScroll(open);
  useFocusTrap(open, panelRef, close);

  const changeLang = (next: 'es' | 'en') => {
    setLang(next);
  };

  return (
    <>
      <header className={clsx(styles.header, solid && styles.solid)}>
        <Container className={styles.inner}>
          <a
            href="#inicio"
            className={styles.brand}
            aria-label={`${site.name} — ${t.nav.home}`}
          >
            <Logo onDark={!solid} />
          </a>

          <nav className={styles.nav} aria-label={t.nav.label}>
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={styles.navLink}
                aria-current={activeId === item.id ? 'location' : undefined}
              >
                {t.nav[item.labelKey]}
              </a>
            ))}
          </nav>

          <div className={styles.actions}>
            <div className={styles.lang} role="group" aria-label={t.lang.label}>
              <button
                type="button"
                className={styles.langBtn}
                aria-pressed={lang === 'es'}
                onClick={() => changeLang('es')}
                lang="es"
              >
                {t.lang.es}
              </button>
              <button
                type="button"
                className={styles.langBtn}
                aria-pressed={lang === 'en'}
                onClick={() => changeLang('en')}
                lang="en"
              >
                {t.lang.en}
              </button>
            </div>

            <Button
              as="a"
              href="#contacto"
              className={styles.headerCta}
              iconRight={<ArrowRightIcon />}
              onClick={() => track('header_cta_click', { placement: 'header' })}
            >
              {t.cta.quote}
            </Button>

            <button
              type="button"
              className={styles.menuBtn}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.cta.close : t.cta.menu}
              onClick={() => setOpen(true)}
            >
              <MenuIcon />
            </button>
          </div>
        </Container>
      </header>

      {open ? (
        <>
          <div className={styles.overlay} onClick={close} aria-hidden="true" />
          <div
            id="mobile-menu"
            ref={panelRef}
            className={styles.panel}
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.label}
            tabIndex={-1}
          >
            <div className={styles.panelHead}>
              <Logo />
              <button
                type="button"
                className={styles.panelClose}
                onClick={close}
                aria-label={t.cta.close}
              >
                <CloseIcon />
              </button>
            </div>

            <nav className={styles.panelNav} aria-label={t.nav.label}>
              {navigation.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={styles.panelLink}
                  aria-current={activeId === item.id ? 'location' : undefined}
                  onClick={close}
                >
                  {t.nav[item.labelKey]}
                  <ArrowRightIcon width={18} height={18} />
                </a>
              ))}
            </nav>

            <div className={styles.panelFooter}>
              <Button
                as="a"
                href="#contacto"
                variant="primary"
                block
                onClick={() => {
                  track('header_cta_click', { placement: 'mobile_menu' });
                  close();
                }}
              >
                {t.cta.quote}
              </Button>

              <div className={styles.panelLang}>
                <span className={styles.panelLangLabel}>{t.lang.label}</span>
                <div className={styles.lang} role="group" aria-label={t.lang.label}>
                  <button
                    type="button"
                    className={styles.langBtn}
                    aria-pressed={lang === 'es'}
                    onClick={() => changeLang('es')}
                    lang="es"
                  >
                    {t.lang.es}
                  </button>
                  <button
                    type="button"
                    className={styles.langBtn}
                    aria-pressed={lang === 'en'}
                    onClick={() => changeLang('en')}
                    lang="en"
                  >
                    {t.lang.en}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : null}
    </>
  );
}
