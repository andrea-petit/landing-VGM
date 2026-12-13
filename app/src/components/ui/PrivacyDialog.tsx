import { useEffect, useId, useRef } from 'react';
import { CloseIcon } from '@/components/ui/icons';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';
import { useI18n } from '@/i18n/useI18n';
import styles from './PrivacyDialog.module.css';

type PrivacyDialogProps = {
  open: boolean;
  onClose: () => void;
};

export function PrivacyDialog({ open, onClose }: PrivacyDialogProps) {
  const { t } = useI18n();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useLockBodyScroll(open);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={titleId}
      onClose={onClose}
    >
      {/* Zona exterior: cierra con clic de ratón. El teclado usa Escape o el botón. */}
      <div className={styles.backdrop} onClick={onClose} aria-hidden="true" />
      <div className={styles.panel}>
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>{t.footer.legalTitle}</p>
            <h2 id={titleId} className={styles.title}>
              {t.privacy.title}
            </h2>
            <p className={styles.updated}>{t.privacy.updated}</p>
          </div>
          <button
            type="button"
            className={styles.close}
            onClick={onClose}
            aria-label={t.privacy.close}
          >
            <CloseIcon />
          </button>
        </header>

        <p className={styles.intro}>{t.privacy.intro}</p>

        <div className={styles.sections}>
          {t.privacy.sections.map((section) => (
            <section key={section.heading}>
              <h3>{section.heading}</h3>
              <p>{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </dialog>
  );
}
