import clsx from 'clsx';
import { useId, useState } from 'react';
import styles from './Accordion.module.css';

export type AccordionEntry = {
  id: string;
  question: string;
  answer: string;
};

export function Accordion({
  items,
  onOpen,
}: {
  items: AccordionEntry[];
  onOpen?: (id: string) => void;
}) {
  const baseId = useId();
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className={styles.root} data-stagger>
      {items.map((item) => {
        const open = openId === item.id;
        const triggerId = `${baseId}-trigger-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div key={item.id} className={clsx(styles.item, open && styles.open)}>
            <h3 className={styles.heading}>
              <button
                type="button"
                id={triggerId}
                className={styles.trigger}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => {
                  setOpenId(open ? null : item.id);
                  if (!open) onOpen?.(item.id);
                }}
              >
                <span>{item.question}</span>
                <span className={styles.sign} aria-hidden="true" />
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className={styles.panel}
              inert={!open}
            >
              <div className={styles.panelInner}>
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
