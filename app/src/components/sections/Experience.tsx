import { Section } from '@/components/ui/Section';
import { experience } from '@/content/experience';
import { useI18n } from '@/i18n/useI18n';
import { pick } from '@/lib/localized';
import styles from './Experience.module.css';

export function Experience() {
  const { t, lang } = useI18n();

  return (
    <Section
      id="experiencia"
      tone="dark"
      eyebrow={t.sections.experience.eyebrow}
      title={t.sections.experience.title}
      description={t.sections.experience.description}
    >
      <ul className={styles.grid} data-stagger>
        {experience.map((item, index) => (
          <li key={item.id} className={styles.card}>
            <div className={styles.head}>
              <span className={styles.index}>{String(index + 1).padStart(2, '0')}</span>
              <span className={styles.tag}>{pick(lang, item.tag)}</span>
            </div>

            <h3 className={styles.title}>{pick(lang, item.title)}</h3>

            <ul className={styles.scope}>
              {pick(lang, item.scope).map((entry) => (
                <li key={entry}>{entry}</li>
              ))}
            </ul>

            <ul className={styles.standards}>
              {item.standards.map((standard) => (
                <li key={standard}>{standard}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}
