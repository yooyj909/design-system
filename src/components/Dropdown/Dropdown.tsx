import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import styles from './Dropdown.module.css';

export interface DropdownItem {
  label: string;
  onClick?: () => void;
  icon?: ReactNode;
  danger?: boolean;
  disabled?: boolean;
}

export interface DropdownGroup {
  label?: string;
  items: DropdownItem[];
}

export interface DropdownProps {
  trigger: ReactNode;
  items?: DropdownItem[];
  groups?: DropdownGroup[];
  align?: 'left' | 'right';
}

export function Dropdown({ trigger, items, groups, align = 'left' }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const renderItems = (list: DropdownItem[]) =>
    list.map((item, i) => (
      <button
        key={i}
        className={[styles.item, item.danger ? styles.danger : ''].filter(Boolean).join(' ')}
        disabled={item.disabled}
        onClick={() => { item.onClick?.(); setOpen(false); }}
      >
        {item.icon}
        {item.label}
      </button>
    ));

  const renderGroups = () => {
    if (groups) {
      return groups.map((group, gi) => (
        <div key={gi}>
          {gi > 0 && <div className={styles.divider} />}
          {group.label && <div className={styles.label}>{group.label}</div>}
          {renderItems(group.items)}
        </div>
      ));
    }
    return items ? renderItems(items) : null;
  };

  return (
    <div className={styles.wrapper} ref={wrapperRef}>
      <div onClick={() => setOpen((v) => !v)} style={{ display: 'inline-flex' }}>
        {trigger}
      </div>
      {open && (
        <div className={[styles.menu, align === 'right' ? styles.menuRight : ''].filter(Boolean).join(' ')}>
          {renderGroups()}
        </div>
      )}
    </div>
  );
}
