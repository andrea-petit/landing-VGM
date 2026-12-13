import type { ReactNode } from 'react';
import styles from './Field.module.css';

type FieldProps = {
  id: string;
  label: string;
  optional?: string;
  error?: string;
  children: ReactNode;
};

export function Field({ id, label, optional, error, children }: FieldProps) {
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
        {optional ? <span className={styles.optional}> ({optional})</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className={styles.error} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
