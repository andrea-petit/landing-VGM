import clsx from 'clsx';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './Button.module.css';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'md' | 'lg';

type BaseProps = {
  variant?: Variant;
  size?: Size;
  onDark?: boolean;
  block?: boolean;
  iconRight?: ReactNode;
  className?: string;
  children: ReactNode;
};

type AsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: 'button';
  };

type AsAnchor = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: 'a';
    href: string;
  };

export type ButtonProps = AsButton | AsAnchor;

function classes({
  variant = 'primary',
  size = 'md',
  onDark,
  block,
  className,
}: BaseProps) {
  return clsx(
    styles.button,
    styles[variant],
    size === 'lg' && styles.lg,
    onDark && styles.onDark,
    block && styles.block,
    className,
  );
}

export function Button(props: ButtonProps) {
  if (props.as === 'a') {
    const {
      as: _as,
      variant,
      size,
      onDark,
      block,
      iconRight,
      className,
      children,
      ...rest
    } = props;
    const base: BaseProps = { variant, size, onDark, block, className, children };
    return (
      <a className={classes(base)} {...rest}>
        <span>{children}</span>
        {iconRight ? <span className={styles.icon}>{iconRight}</span> : null}
      </a>
    );
  }

  const {
    as: _as,
    variant,
    size,
    onDark,
    block,
    iconRight,
    className,
    children,
    type = 'button',
    ...rest
  } = props;
  const base: BaseProps = { variant, size, onDark, block, className, children };

  return (
    <button className={classes(base)} type={type} {...rest}>
      <span>{children}</span>
      {iconRight ? <span className={styles.icon}>{iconRight}</span> : null}
    </button>
  );
}
