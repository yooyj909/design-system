import type { HTMLAttributes, ReactNode } from 'react';
import styles from './Card.module.css';

export type CardVariant = 'outlined' | 'elevated' | 'filled';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  clickable?: boolean;
}

export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  action?: ReactNode;
}

function Card({ variant = 'outlined', clickable = false, className, children, ...props }: CardProps) {
  const classes = [
    styles.card,
    styles[variant],
    clickable ? styles.clickable : '',
    className ?? '',
  ].filter(Boolean).join(' ');
  return <div className={classes} {...props}>{children}</div>;
}

function CardHeader({ title, description, action, className, children, ...props }: CardHeaderProps) {
  return (
    <div className={[styles.header, className ?? ''].filter(Boolean).join(' ')} {...props}>
      {title || description ? (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            {title && <p className={styles.title}>{title}</p>}
            {description && <p className={styles.description}>{description}</p>}
          </div>
          {action}
        </div>
      ) : children}
    </div>
  );
}

function CardBody({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={[styles.body, className ?? ''].filter(Boolean).join(' ')} {...props}>{children}</div>;
}

function CardFooter({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={[styles.footer, className ?? ''].filter(Boolean).join(' ')} {...props}>{children}</div>;
}

Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;

export { Card };
