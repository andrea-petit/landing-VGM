import { Button } from '@/components/ui/Button';
import { MailIcon } from '@/components/ui/icons';
import { mailto } from '@/content/site';
import { useI18n } from '@/i18n/useI18n';
import { track } from '@/lib/analytics';
import styles from './MobileCtaBar.module.css';

export function MobileCtaBar() {
  const { t } = useI18n();

  return (
    <div className={styles.bar}>
      <Button
        as="a"
        href="#contacto"
        variant="primary"
        onClick={() => track('hero_cta_click', { action: 'quote', placement: 'mobile_bar' })}
      >
        {t.cta.quote}
      </Button>
      <Button
        as="a"
        href={mailto()}
        variant="secondary"
        iconRight={<MailIcon />}
        onClick={() => track('email_click', { placement: 'mobile_bar' })}
      >
        {t.cta.emailShort}
      </Button>
    </div>
  );
}
