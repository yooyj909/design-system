import { forwardRef } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import styles from './Input.module.css';

export type InputSize = 'sm' | 'md' | 'lg';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  size?: InputSize;
  error?: string;
  helperText?: string;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  required?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, size = 'md', error, helperText, leadingIcon, trailingIcon, required, className, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');

    const wrapperClasses = [
      styles.wrapper,
      styles[size],
      error ? styles.error : '',
      leadingIcon ? styles.hasLeadingIcon : '',
      trailingIcon ? styles.hasTrailingIcon : '',
    ].filter(Boolean).join(' ');

    return (
      <div className={wrapperClasses}>
        {label && (
          <label htmlFor={inputId} className={styles.label}>
            {label}
            {required && <span className={styles.required}>*</span>}
          </label>
        )}
        <div className={styles.inputWrapper}>
          {leadingIcon && <span className={styles.leadingIcon}>{leadingIcon}</span>}
          <input
            ref={ref}
            id={inputId}
            className={[styles.input, className ?? ''].filter(Boolean).join(' ')}
            aria-invalid={!!error}
            aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
            required={required}
            {...props}
          />
          {trailingIcon && <span className={styles.trailingIcon}>{trailingIcon}</span>}
        </div>
        {error && <span id={`${inputId}-error`} className={styles.errorText}>{error}</span>}
        {!error && helperText && <span id={`${inputId}-helper`} className={styles.helperText}>{helperText}</span>}
      </div>
    );
  }
);

Input.displayName = 'Input';
