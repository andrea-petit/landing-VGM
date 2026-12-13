import clsx from 'clsx';
import styles from './Logo.module.css';

type LogoProps = {
  onDark?: boolean;
  compact?: boolean;
  className?: string;
};

/**
 * Isotipo: "V" construida con dos trazos de ducto (codos en la parte superior)
 * que convergen en un nodo inferior. Legible a 16 px y en una sola tinta.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        d="M7 8.5v6.2L20 32.5"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M33 8.5v6.2L20 32.5"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <circle cx="7" cy="8.5" r="1.7" fill="currentColor" />
      <circle cx="33" cy="8.5" r="1.7" fill="currentColor" />
      <circle cx="20" cy="32.5" r="2.1" fill="currentColor" />
    </svg>
  );
}

export function Logo({ onDark, compact, className }: LogoProps) {
  return (
    <span className={clsx(styles.logo, onDark && styles.onDark, className)}>
      <span className={styles.mark}>
        <LogoMark />
      </span>
      {compact ? null : (
        <span className={styles.wordmark}>
          <span className={styles.name}>VGM</span>
          <span className={styles.suffix}>Engineering</span>
        </span>
      )}
    </span>
  );
}
