import { Logo } from '@/components/brand/Logo';
import { Container } from '@/components/ui/Container';
import { MailIcon } from '@/components/ui/icons';
import { navigation } from '@/content/navigation';
import { mailto, site } from '@/content/site';
import { useI18n } from '@/i18n/useI18n';
import { track } from '@/lib/analytics';
import styles from './Footer.module.css';

type FooterProps = {
  onOpenPrivacy: () => void;
};

export function Footer({ onOpenPrivacy }: FooterProps) {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <Logo onDark />
            <p className={styles.tagline}>{t.footer.tagline}</p>
            <a
              className={styles.mailLink}
              href={mailto()}
              onClick={() => track('email_click', { placement: 'footer' })}
            >
              <MailIcon />
              {site.email}
            </a>
          </div>

          <nav aria-label={t.footer.navTitle}>
            <h2 className={styles.colTitle}>{t.footer.navTitle}</h2>
            <ul className={styles.list}>
              {navigation.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{t.nav[item.labelKey]}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={styles.colTitle}>{t.footer.contactTitle}</h2>
            <ul className={styles.list}>
              <li>
                <a
                  href={mailto()}
                  onClick={() => track('email_click', { placement: 'footer_contact' })}
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
              <li className={styles.muted}>
                {site.city}, {site.country}
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © {year} {site.name}. {t.footer.rights}
          </p>
          <div className={styles.legal}>
            <button type="button" className={styles.legalLink} onClick={onOpenPrivacy}>
              {t.footer.privacy}
            </button>
            <span aria-hidden="true">·</span>
            <p>{site.domain}</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
