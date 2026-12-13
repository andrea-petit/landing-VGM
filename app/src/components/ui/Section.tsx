import type { ReactNode } from 'react';
import clsx from 'clsx';
import { Container } from './Container';
import styles from './Section.module.css';

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  tone?: 'light' | 'muted' | 'dark';
  className?: string;
  children?: ReactNode;
};

export function Section({
  id,
  eyebrow,
  title,
  description,
  tone = 'light',
  className,
  children,
}: SectionProps) {
  const headingId = `${id}-title`;

  return (
    <section
      id={id}
      className={clsx(
        styles.section,
        tone === 'muted' && styles.muted,
        tone === 'dark' && styles.dark,
        className,
      )}
      aria-labelledby={headingId}
    >
      <Container>
        <header className={styles.header} data-reveal>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h2 id={headingId} className={styles.title}>
            {title}
          </h2>
          {description ? <p className={styles.description}>{description}</p> : null}
        </header>
        {children ? (
          <div className={styles.content} data-reveal>
            {children}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
