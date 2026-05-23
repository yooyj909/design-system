import type { HTMLAttributes } from 'react';
import styles from './Container.module.css';

export type ContainerSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize;
  centered?: boolean;
}

export function Container({ size = 'lg', centered = true, className, children, ...props }: ContainerProps) {
  const classes = [
    styles.container,
    styles[size],
    centered ? styles.centered : '',
    className ?? '',
  ].filter(Boolean).join(' ');
  return <div className={classes} {...props}>{children}</div>;
}
