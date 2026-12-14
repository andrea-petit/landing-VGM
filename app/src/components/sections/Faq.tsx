import { Accordion } from '@/components/ui/Accordion';
import { Section } from '@/components/ui/Section';
import { faq } from '@/content/faq';
import { useI18n } from '@/i18n/useI18n';
import { track } from '@/lib/analytics';
import { pick } from '@/lib/localized';
import styles from './Faq.module.css';

export function Faq() {
  const { t, lang } = useI18n();

  const items = faq.map((item) => ({
    id: item.id,
    question: pick(lang, item.question),
    answer: pick(lang, item.answer),
  }));

  return (
    <Section
      id="faq"
      eyebrow={t.sections.faq.eyebrow}
      title={t.sections.faq.title}
      description={t.sections.faq.description}
    >
      <div className={styles.layout}>
        <Accordion
          items={items}
          onOpen={(id) => track('faq_open', { question: id })}
        />
        <p className={styles.more}>
          {t.faq.more}
          <a href="#contacto">{t.faq.moreCta}</a>
        </p>
      </div>
    </Section>
  );
}
