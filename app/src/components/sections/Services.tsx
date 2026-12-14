import type { ComponentType, SVGProps } from 'react';
import { Section } from '@/components/ui/Section';
import {
  AirflowIcon,
  ArrowRightIcon,
  CheckIcon,
  GaugeIcon,
  PipeIcon,
  ShieldIcon,
} from '@/components/ui/icons';
import { services, type ServiceIcon, type ServiceId } from '@/content/services';
import { useI18n } from '@/i18n/useI18n';
import { track } from '@/lib/analytics';
import { pick } from '@/lib/localized';
import styles from './Services.module.css';

const icons: Record<ServiceIcon, ComponentType<SVGProps<SVGSVGElement>>> = {
  airflow: AirflowIcon,
  shield: ShieldIcon,
  gauge: GaugeIcon,
  pipe: PipeIcon,
};

type ServicesProps = {
  onQuote: (service: ServiceId) => void;
};

export function Services({ onQuote }: ServicesProps) {
  const { t, lang } = useI18n();

  return (
    <Section
      id="servicios"
      eyebrow={t.sections.services.eyebrow}
      title={t.sections.services.title}
      description={t.sections.services.description}
    >
      <ul className={styles.grid} data-stagger>
        {services.map((service, index) => {
          const Icon = icons[service.icon];
          const scope = pick(lang, service.scope);

          return (
            <li key={service.id} className={styles.card}>
              <div className={styles.top}>
                <span className={styles.icon}>
                  <Icon />
                </span>
                <span className={styles.index}>{String(index + 1).padStart(2, '0')}</span>
              </div>

              <h3 className={styles.title}>{pick(lang, service.title)}</h3>
              <p className={styles.summary}>{pick(lang, service.summary)}</p>

              <ul className={styles.scope}>
                {scope.map((item) => (
                  <li key={item}>
                    <CheckIcon />
                    {item}
                  </li>
                ))}
              </ul>

              <div className={styles.footer}>
                <div>
                  <span className={styles.standardsLabel}>{t.services.standards}</span>
                  <ul className={styles.standards}>
                    {service.standards.map((standard) => (
                      <li key={standard}>{standard}</li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#contacto"
                  className={styles.cta}
                  onClick={() => {
                    track('service_card_open', { service: service.id });
                    onQuote(service.id);
                  }}
                >
                  {t.services.quote}
                  <ArrowRightIcon />
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
