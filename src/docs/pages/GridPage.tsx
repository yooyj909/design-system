import { Grid } from '../../components/Grid';
import { DocPage, Section, Preview, PropsTable } from '../components/DocPage';
import { CodeBlock } from '../components/CodeBlock';

const Cell = ({ children, span }: { children: React.ReactNode; span?: number }) => (
  <div style={{
    padding: '0.75rem',
    background: 'var(--color-bg-brand-light)',
    color: 'var(--color-text-brand-subtle)',
    borderRadius: 'var(--radius-200)',
    fontSize: 'var(--text-sm)',
    fontWeight: 'var(--font-medium)',
    textAlign: 'center',
    gridColumn: span ? `span ${span}` : undefined,
  }}>
    {children}
  </div>
);

export function GridPage() {
  return (
    <DocPage title="Grid" description="A CSS grid-based layout component for two-dimensional layouts.">
      <Section title="Basic grid">
        <Preview align="left">
          <Grid columns={3} gap={3} style={{ width: '100%' }}>
            <Cell>1</Cell>
            <Cell>2</Cell>
            <Cell>3</Cell>
            <Cell>4</Cell>
            <Cell>5</Cell>
            <Cell>6</Cell>
          </Grid>
        </Preview>
        <CodeBlock code={`<Grid columns={3} gap={3}>
  <div>1</div>
  <div>2</div>
  <div>3</div>
  ...
</Grid>`} />
      </Section>

      <Section title="Column spans">
        <Preview align="left">
          <Grid columns={4} gap={3} style={{ width: '100%' }}>
            <Cell span={3}>Span 3</Cell>
            <Cell>1</Cell>
            <Cell>1</Cell>
            <Cell span={2}>Span 2</Cell>
            <Cell>1</Cell>
          </Grid>
        </Preview>
        <CodeBlock code={`<Grid columns={4} gap={3}>
  <div style={{ gridColumn: 'span 3' }}>Span 3</div>
  <div>1</div>
  <div>1</div>
  <div style={{ gridColumn: 'span 2' }}>Span 2</div>
  <div>1</div>
</Grid>`} />
      </Section>

      <Section title="Props">
        <PropsTable rows={[
          { name: 'columns', type: 'number | string', default: '12', description: 'Number of columns (or custom grid-template-columns value)' },
          { name: 'gap', type: 'number | string', description: 'Gap between all cells' },
          { name: 'rowGap', type: 'number | string', description: 'Gap between rows' },
          { name: 'columnGap', type: 'number | string', description: 'Gap between columns' },
          { name: 'align', type: 'CSSProperties[alignItems]', description: 'Vertical alignment of cells' },
          { name: 'justify', type: 'CSSProperties[justifyItems]', description: 'Horizontal alignment of cells' },
        ]} />
      </Section>
    </DocPage>
  );
}
