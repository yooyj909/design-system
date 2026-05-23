import { DocPage, Section } from '../components/DocPage';
import styles from './Tokens.module.css';

const semanticColorGroups = [
  {
    label: 'Background',
    tokens: [
      { name: '--color-bg-canvas', desc: '페이지 배경' },
      { name: '--color-bg-default', desc: '카드, 입력 기본 배경' },
      { name: '--color-bg-subtle', desc: 'hover, 비활성 영역' },
      { name: '--color-bg-muted', desc: '강조된 비활성 영역' },
      { name: '--color-bg-brand-subtle', desc: '브랜드 연한 배경' },
      { name: '--color-bg-brand-light', desc: '포커스 링, 선택 배경' },
    ],
  },
  {
    label: 'Border',
    tokens: [
      { name: '--color-border-subtle', desc: '내부 구분선' },
      { name: '--color-border-default', desc: '카드, 기본 테두리' },
      { name: '--color-border-strong', desc: '입력 테두리' },
      { name: '--color-border-brand', desc: '포커스 입력, outline 버튼' },
      { name: '--color-border-error', desc: '에러 상태 입력' },
    ],
  },
  {
    label: 'Text',
    tokens: [
      { name: '--color-text-primary', desc: '주요 텍스트' },
      { name: '--color-text-secondary', desc: '보조 텍스트' },
      { name: '--color-text-muted', desc: '흐린 텍스트' },
      { name: '--color-text-placeholder', desc: 'placeholder' },
      { name: '--color-text-inverse', desc: '어두운 배경 위 텍스트' },
      { name: '--color-text-brand', desc: '브랜드 색상 텍스트' },
      { name: '--color-text-error', desc: '에러 메시지' },
    ],
  },
  {
    label: 'Brand',
    tokens: [
      { name: '--color-brand-default', desc: '브랜드 기본' },
      { name: '--color-brand-emphasis', desc: '버튼 배경, 주요 인터랙티브' },
      { name: '--color-brand-strong', desc: '버튼 hover' },
      { name: '--color-brand-strongest', desc: '버튼 active' },
    ],
  },
  {
    label: 'Status',
    tokens: [
      { name: '--color-status-success-bg', desc: '성공 배경' },
      { name: '--color-status-success-icon', desc: '성공 아이콘/강조' },
      { name: '--color-status-success-text', desc: '성공 텍스트' },
      { name: '--color-status-warning-bg', desc: '경고 배경' },
      { name: '--color-status-warning-icon', desc: '경고 아이콘/강조' },
      { name: '--color-status-warning-text', desc: '경고 텍스트' },
      { name: '--color-status-error-bg', desc: '에러 배경' },
      { name: '--color-status-error-icon', desc: '에러 아이콘/강조' },
      { name: '--color-status-error-text', desc: '에러 텍스트' },
      { name: '--color-status-info-bg', desc: '정보 배경' },
      { name: '--color-status-info-icon', desc: '정보 아이콘/강조' },
      { name: '--color-status-info-text', desc: '정보 텍스트' },
    ],
  },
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
    <DocPage title="Design Tokens" description="Primitive → Semantic 2단계 구조. 컴포넌트에서는 Semantic 토큰만 사용합니다.">
      <Section title="Semantic Colors">
        {semanticColorGroups.map((group) => (
          <div key={group.label} className={styles.colorGroup}>
            <p className={styles.colorGroupLabel}>{group.label}</p>
            <div className={styles.colorRow}>
              {group.tokens.map((token) => (
                <div key={token.name} className={styles.colorSwatch} title={token.desc}>
                  <div
                    className={styles.swatchColor}
                    style={{ backgroundColor: `var(${token.name})` }}
                  />
                  <p className={styles.swatchName} style={{ fontSize: '9px', textAlign: 'center', maxWidth: 72 }}>
                    {token.name.replace('--color-', '')}
                  </p>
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
                  background: 'var(--color-bg-brand-light)',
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
