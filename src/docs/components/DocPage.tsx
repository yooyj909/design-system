import type { ReactNode, CSSProperties } from 'react';
import styles from './DocPage.module.css';

interface DocPageProps {
  title: string;
  description?: string;
  children: ReactNode;
}

interface SectionProps {
  title: string;
  children: ReactNode;
}

interface PreviewProps {
  children: ReactNode;
  align?: 'center' | 'left';
  style?: CSSProperties;
}

interface PropRow {
  name: string;
  type: string;
  default?: string;
  description: string;
}

interface PropsTableProps {
  rows: PropRow[];
}

export function DocPage({ title, description, children }: DocPageProps) {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>{title}</h1>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      {children}
    </div>
  );
}

export function Section({ title, children }: SectionProps) {
  return (
    <div className={styles.section}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      {children}
    </div>
  );
}

export function Preview({ children, align = 'center', style }: PreviewProps) {
  return (
    <div
      className={[styles.preview, align === 'left' ? styles.previewLeft : ''].filter(Boolean).join(' ')}
      style={style}
    >
      {children}
    </div>
  );
}

export function PropsTable({ rows }: PropsTableProps) {
  return (
    <table className={styles.propTable}>
      <thead>
        <tr>
          <th>Prop</th>
          <th>Type</th>
          <th>Default</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.name}>
            <td><code>{row.name}</code></td>
            <td><code>{row.type}</code></td>
            <td>{row.default ? <code>{row.default}</code> : '—'}</td>
            <td>{row.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
