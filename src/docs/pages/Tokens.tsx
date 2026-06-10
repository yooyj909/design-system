import { DocPage, Section } from '../components/DocPage';
import styles from './Tokens.module.css';

type ColorToken = {
  name: string;
  label: string;
};

type ColorSection = {
  title: string;
  description: string;
  tokens: ColorToken[];
};

const semanticColorGroups: ColorSection[] = [
  // ── Background ─────────────────────────────────────────────
  {
    title: 'Background / Basic',
    description: '화면 및 컴포넌트의 기본 배경 색상입니다.',
    tokens: [
      { name: '--color-bg-default',  label: 'Default' },
      { name: '--color-bg-strong',   label: 'Strong' },
      { name: '--color-bg-stronger', label: 'Stronger' },
    ],
  },
  {
    title: 'Background / Brand',
    description: '브랜드 색상이 필요한 배경 요소에 사용합니다.',
    tokens: [
      { name: '--color-bg-brand-weak',   label: 'Weak' },
      { name: '--color-bg-brand',        label: 'Default' },
      { name: '--color-bg-brand-strong', label: 'Strong' },
    ],
  },
  {
    title: 'Background / Accent',
    description: '시각적 강조를 위해 배경 요소에 사용하는 색상입니다.',
    tokens: [
      { name: '--color-bg-accent-orange-weak', label: 'Orange Weak' },
      { name: '--color-bg-accent-orange',      label: 'Orange' },
      { name: '--color-bg-accent-cyan-weak',   label: 'Cyan Weak' },
      { name: '--color-bg-accent-cyan',        label: 'Cyan' },
      { name: '--color-bg-accent-violet-weak', label: 'Violet Weak' },
      { name: '--color-bg-accent-violet',      label: 'Violet' },
      { name: '--color-bg-accent-pink-weak',   label: 'Pink Weak' },
      { name: '--color-bg-accent-pink',        label: 'Pink' },
    ],
  },
  {
    title: 'Background / Status',
    description: '상태(성공·경고·위험)를 표현하는 배경 색상입니다.',
    tokens: [
      { name: '--color-bg-status-success-weak', label: 'Success Weak' },
      { name: '--color-bg-status-success',      label: 'Success' },
      { name: '--color-bg-status-warning-weak', label: 'Warning Weak' },
      { name: '--color-bg-status-warning',      label: 'Warning' },
      { name: '--color-bg-status-danger-weak',  label: 'Danger Weak' },
      { name: '--color-bg-status-danger',       label: 'Danger' },
    ],
  },
  {
    title: 'Background / Special',
    description: '특수 용도의 배경 색상입니다.',
    tokens: [
      { name: '--color-bg-disabled', label: 'Disabled' },
      { name: '--color-bg-material', label: 'Material' },
    ],
  },

  // ── Foreground ─────────────────────────────────────────────
  {
    title: 'Foreground / Basic',
    description: '텍스트와 아이콘 등 배경 앞쪽 요소에 사용하는 기본 색상입니다.',
    tokens: [
      { name: '--color-fg-default',  label: 'Default' },
      { name: '--color-fg-weak',     label: 'Weak' },
      { name: '--color-fg-weaker',   label: 'Weaker' },
      { name: '--color-fg-inverse',  label: 'Inverse' },
      { name: '--color-fg-disabled', label: 'Disabled' },
    ],
  },
  {
    title: 'Foreground / Brand',
    description: '브랜드 색상이 필요한 텍스트 및 아이콘에 사용합니다.',
    tokens: [
      { name: '--color-fg-brand', label: 'Default' },
    ],
  },
  {
    title: 'Foreground / Accent',
    description: '시각적 대비를 위해 앞쪽 요소에 사용하는 강조 색상입니다.',
    tokens: [
      { name: '--color-fg-accent-orange', label: 'Orange' },
      { name: '--color-fg-accent-cyan',   label: 'Cyan' },
      { name: '--color-fg-accent-violet', label: 'Violet' },
      { name: '--color-fg-accent-pink',   label: 'Pink' },
    ],
  },
  {
    title: 'Foreground / Status',
    description: '상태(성공·경고·위험)를 표현하는 텍스트 및 아이콘 색상입니다.',
    tokens: [
      { name: '--color-fg-status-success', label: 'Success' },
      { name: '--color-fg-status-warning', label: 'Warning' },
      { name: '--color-fg-status-danger',  label: 'Danger' },
    ],
  },

  // ── Border ─────────────────────────────────────────────────
  {
    title: 'Border / Basic',
    description: 'Divider, Border 등 요소 간의 구분이 필요한 경우 사용합니다.',
    tokens: [
      { name: '--color-border-weaker',   label: 'Weaker' },
      { name: '--color-border-weak',     label: 'Weak' },
      { name: '--color-border-default',  label: 'Default' },
      { name: '--color-border-strong',   label: 'Strong' },
      { name: '--color-border-stronger', label: 'Stronger' },
    ],
  },
  {
    title: 'Border / Brand',
    description: '브랜드 색상이 필요한 테두리에 사용합니다.',
    tokens: [
      { name: '--color-border-brand',        label: 'Default' },
      { name: '--color-border-brand-strong', label: 'Strong' },
    ],
  },
  {
    title: 'Border / Accent',
    description: '강조 색상 컴포넌트의 테두리에 사용합니다.',
    tokens: [
      { name: '--color-border-accent-orange', label: 'Orange' },
      { name: '--color-border-accent-cyan',   label: 'Cyan' },
      { name: '--color-border-accent-violet', label: 'Violet' },
      { name: '--color-border-accent-pink',   label: 'Pink' },
    ],
  },
  {
    title: 'Border / Status',
    description: '상태 표현 컴포넌트의 테두리에 사용합니다.',
    tokens: [
      { name: '--color-border-status-success',        label: 'Success' },
      { name: '--color-border-status-success-strong', label: 'Success Strong' },
      { name: '--color-border-status-warning',        label: 'Warning' },
      { name: '--color-border-status-warning-strong', label: 'Warning Strong' },
      { name: '--color-border-status-danger',         label: 'Danger' },
      { name: '--color-border-status-danger-strong',  label: 'Danger Strong' },
    ],
  },
];

const typographyScale = [
  { name: 'xs',   size: '12px', var: '--text-xs' },
  { name: 'sm',   size: '14px', var: '--text-sm' },
  { name: 'base', size: '16px', var: '--text-base' },
  { name: 'lg',   size: '18px', var: '--text-lg' },
  { name: 'xl',   size: '20px', var: '--text-xl' },
  { name: '2xl',  size: '24px', var: '--text-2xl' },
  { name: '3xl',  size: '30px', var: '--text-3xl' },
  { name: '4xl',  size: '36px', var: '--text-4xl' },
  { name: '5xl',  size: '48px', var: '--text-5xl' },
];

const spacingScale = [
  { name: '--spacing-0',   px: '0px' },
  { name: '--spacing-25',  px: '2px' },
  { name: '--spacing-50',  px: '4px' },
  { name: '--spacing-75',  px: '6px' },
  { name: '--spacing-100', px: '8px' },
  { name: '--spacing-150', px: '12px' },
  { name: '--spacing-200', px: '16px' },
  { name: '--spacing-250', px: '20px' },
  { name: '--spacing-300', px: '24px' },
  { name: '--spacing-400', px: '32px' },
  { name: '--spacing-500', px: '40px' },
  { name: '--spacing-600', px: '48px' },
  { name: '--spacing-700', px: '56px' },
  { name: '--spacing-800', px: '64px' },
  { name: '--spacing-900', px: '72px' },
];

const radiusScale = [
  { name: '--radius-0',    px: '0px' },
  { name: '--radius-50',   px: '2px' },
  { name: '--radius-100',  px: '4px' },
  { name: '--radius-200',  px: '6px' },
  { name: '--radius-300',  px: '8px' },
  { name: '--radius-400',  px: '12px' },
  { name: '--radius-500',  px: '16px' },
  { name: '--radius-600',  px: '20px' },
  { name: '--radius-700',  px: '24px' },
  { name: '--radius-800',  px: '32px' },
  { name: '--radius-full', px: '9999px' },
];

export function Tokens() {
  return (
    <DocPage
      title="Design Tokens"
      description="Primitive → Semantic 2단계 구조. 컴포넌트에서는 Semantic 토큰만 사용합니다."
    >
      <Section title="Semantic Colors">
        <div className={styles.colorSections}>
          {semanticColorGroups.map((group) => (
            <div key={group.title} className={styles.colorSection}>
              <div className={styles.colorSectionHeader}>
                <h3 className={styles.colorSectionTitle}>{group.title}</h3>
                <p className={styles.colorSectionDesc}>{group.description}</p>
              </div>
              <div className={styles.colorTokenList}>
                {group.tokens.map((token) => (
                  <div key={token.name + token.label} className={styles.colorTokenRow}>
                    <div
                      className={styles.colorTokenSwatch}
                      style={{ backgroundColor: `var(${token.name})` }}
                    />
                    <div className={styles.colorTokenMeta}>
                      <span className={styles.colorTokenLabel}>{token.label}</span>
                      <code className={styles.colorTokenName}>{token.name}</code>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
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
          {spacingScale.map((s) => (
            <div key={s.name} className={styles.spacingRow}>
              <code className={styles.spacingVar}>{s.name}</code>
              <span className={styles.spacingValue}>{s.px}</span>
              <div className={styles.spacingBar}>
                <div
                  className={styles.spacingFill}
                  style={{ width: `var(${s.name})`, height: 'var(--spacing-100)' }}
                />
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Border Radius">
        <div className={styles.spacingList}>
          {radiusScale.map((r) => (
            <div key={r.name} className={styles.spacingRow}>
              <code className={styles.spacingVar}>{r.name}</code>
              <span className={styles.spacingValue}>{r.px}</span>
              <div
                style={{
                  width: 40,
                  height: 40,
                  background: 'var(--color-bg-brand-weak)',
                  borderRadius: `var(${r.name})`,
                  flexShrink: 0,
                }}
              />
            </div>
          ))}
        </div>
      </Section>
    </DocPage>
  );
}
