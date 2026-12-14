import { Section } from '@/components/ui/Section';
import { methodSteps } from '@/content/method';
import { useI18n } from '@/i18n/useI18n';
import { pick } from '@/lib/localized';
import styles from './Method.module.css';

export function Method() {
  const { t, lang } = useI18n();

  return (
    <Section
      id="metodologia"
      eyebrow={t.sections.method.eyebrow}
      title={t.sections.method.title}
      description={t.sections.method.description}
    >
      <ol className={styles.steps} data-stagger>
        {methodSteps.map((step, index) => (
          <li key={step.id} className={styles.step}>
            <span className={styles.number} aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>

            <h3 className={styles.title}>{pick(lang, step.title)}</h3>
            <p className={styles.description}>{pick(lang, step.description)}</p>

            <p className={styles.deliverablesLabel}>{t.method.deliverables}</p>
            <ul className={styles.deliverables}>
              {pick(lang, step.deliverables).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
