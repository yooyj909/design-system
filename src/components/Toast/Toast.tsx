import { useCallback, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { ToastContext } from './ToastContext';
import type { ToastContextValue } from './ToastContext';
import styles from './Toast.module.css';

export type ToastVariant = 'info' | 'success' | 'warning' | 'error';

export interface ToastItem {
  id: string;
  variant: ToastVariant;
  title?: string;
  message: string;
  duration?: number;
}

const ICONS: Record<ToastVariant, string> = {
  info: 'ℹ',
  success: '✓',
  warning: '⚠',
  error: '✕',
};

function ToastItemComponent({ item, onRemove }: { item: ToastItem; onRemove: (id: string) => void }) {
  useEffect(() => {
    const duration = item.duration ?? 4000;
    if (duration <= 0) return;
    const timer = setTimeout(() => onRemove(item.id), duration);
    return () => clearTimeout(timer);
  }, [item, onRemove]);

  return (
    <div className={[styles.toast, styles[item.variant]].join(' ')} role="alert">
      <span className={styles.icon}>{ICONS[item.variant]}</span>
      <div className={styles.content}>
        {item.title && <p className={styles.title}>{item.title}</p>}
        <p className={styles.message}>{item.message}</p>
      </div>
      <button className={styles.closeBtn} onClick={() => onRemove(item.id)} aria-label="Dismiss">×</button>
    </div>
  );
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const remove = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const add = useCallback((item: Omit<ToastItem, 'id'>) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { ...item, id }]);
  }, []);

  const contextValue: ToastContextValue = {
    toast: add,
    success: (message, title) => add({ variant: 'success', message, title }),
    error: (message, title) => add({ variant: 'error', message, title }),
    warning: (message, title) => add({ variant: 'warning', message, title }),
    info: (message, title) => add({ variant: 'info', message, title }),
  };

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      {createPortal(
        <div className={styles.container}>
          {toasts.map((t) => (
            <ToastItemComponent key={t.id} item={t} onRemove={remove} />
          ))}
        </div>,
        document.body
      )}
    </ToastContext.Provider>
  );
}
