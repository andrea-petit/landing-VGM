import { Button } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';
import { GraduationIcon, LinkedinIcon } from '@/components/ui/icons';
import { credentials } from '@/content/credentials';
import { site } from '@/content/site';
import { useI18n } from '@/i18n/useI18n';
import { pick } from '@/lib/localized';
import styles from './About.module.css';

export function About() {
  const { t, lang } = useI18n();

  return (
    <Section
      id="nosotros"
      tone="muted"
      eyebrow={t.sections.about.eyebrow}
      title={t.sections.about.title}
      description={t.sections.about.description}
    >
      <div className={styles.grid}>
        <div className={styles.portraitWrap}>
          <div className={styles.portrait}>
            <picture>
              <source srcSet="/media/viktor.webp" type="image/webp" />
              <img
                src="/media/viktor.jpg"
                alt={t.about.photoAlt}
                width={400}
                height={400}
                loading="lazy"
                decoding="async"
              />
            </picture>
          </div>
          <span className={styles.badge}>{t.about.experienceBadge}</span>
        </div>

        <div>
          {t.about.bio.map((paragraph) => (
            <p key={paragraph} className={styles.bio}>
              {paragraph}
            </p>
          ))}

          <h3 className={styles.subtitle}>{t.about.credentialsTitle}</h3>
          <ul className={styles.credentials} data-stagger>
            {credentials.map((credential) => (
              <li key={credential.id} className={styles.credential}>
                <span className={styles.credIcon}>
                  <GraduationIcon />
                </span>
                <div>
                  <p className={styles.credTitle}>{pick(lang, credential.title)}</p>
                  <p className={styles.credMeta}>
                    {pick(lang, credential.institution)} · {credential.period}
                    {credential.note ? ` · ${pick(lang, credential.note)}` : ''}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <h3 className={styles.subtitle}>{t.about.languagesTitle}</h3>
          <ul className={styles.languages} data-stagger>
            {t.about.languages.map((language) => (
              <li key={language}>{language}</li>
            ))}
          </ul>

          <div className={styles.actions}>
            <Button
              as="a"
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              iconRight={<LinkedinIcon />}
            >
              {t.about.linkedin}
            </Button>
            <Button as="a" href="#contacto" variant="secondary">
              {t.about.cta}
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
