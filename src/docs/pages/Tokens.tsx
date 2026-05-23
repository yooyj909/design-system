import { DocPage, Section } from '../components/DocPage';
import styles from './Tokens.module.css';

const colorGroups = [
  { label: 'Primary', prefix: 'primary', shades: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] },
  { label: 'Neutral', prefix: 'neutral', shades: [0, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900] },
  { label: 'Success', prefix: 'success', shades: [50, 500, 700] },
  { label: 'Warning', prefix: 'warning', shades: [50, 500, 700] },
  { label: 'Error', prefix: 'error', shades: [50, 500, 700] },
];

const typographyScale = [
  { name: 'xs', size: '12px', var: '--text-xs' },
  { name: 'sm', size: '14px', var: '--text-sm' },
  { name: 'base', size: '16px', var: '--text-base' },
  { name: 'lg', size: '18px', var: '--text-lg' },
  { name: 'xl', size: '20px', var: '--text-xl' },
  { name: '2xl', size: '24px', var: '--text-2xl' },
  { name: '3xl', size: '30px', var: '--text-3xl' },
  { name: '4xl', size: '36px', var: '--text-4xl' },
  { name: '5xl', size: '48px', var: '--text-5xl' },
];

const spacingScale = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24];

export function Tokens() {
  return (
    <DocPage title="Design Tokens" description="The foundation of the design system — colors, typography, and spacing.">
      <Section title="Colors">
        {colorGroups.map((group) => (
          <div key={group.label} className={styles.colorGroup}>
            <p className={styles.colorGroupLabel}>{group.label}</p>
            <div className={styles.colorRow}>
              {group.shades.map((shade) => (
                <div key={shade} className={styles.colorSwatch}>
                  <div
                    className={styles.swatchColor}
                    style={{ backgroundColor: `var(--color-${group.prefix}-${shade})` }}
                  />
                  <p className={styles.swatchName}>{shade}</p>
                  <p className={styles.swatchVar}>{`--color-${group.prefix}-${shade}`}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </Section>

      <Section title="Typography">
        <div className={styles.typeTable}>
          {typographyScale.map((t) => (
            <div key={t.name} className={styles.typeRow}>
              <div className={styles.typeMeta}>
                <code className={styles.typeVar}>{t.var}</code>
                <span className={styles.typeSize}>{t.size}</span>
              </div>
              <p className={styles.typeSample} style={{ fontSize: `var(${t.var})` }}>
                The quick brown fox
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Spacing">
        <div className={styles.spacingList}>
          {spacingScale.map((n) => (
            <div key={n} className={styles.spacingRow}>
              <code className={styles.spacingVar}>--space-{n}</code>
              <span className={styles.spacingValue}>{n * 4}px</span>
              <div className={styles.spacingBar}>
                <div
                  className={styles.spacingFill}
                  style={{ width: `var(--space-${n})`, height: `var(--space-${n})` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Section>
    </DocPage>
  );
}
