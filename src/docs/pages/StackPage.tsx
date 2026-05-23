import { Stack } from '../../components/Stack';
import { DocPage, Section, Preview, PropsTable } from '../components/DocPage';
import { CodeBlock } from '../components/CodeBlock';

const Box = ({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) => (
  <div style={{
    padding: '0.5rem 1rem',
    background: 'var(--color-bg-brand-light)',
    color: 'var(--color-text-brand-subtle)',
    borderRadius: 'var(--radius-200)',
    fontSize: 'var(--text-sm)',
    fontWeight: 'var(--font-medium)',
    ...style,
  }}>
    {children}
  </div>
);

export function StackPage() {
  return (
    <DocPage title="Stack" description="A layout component for arranging children in a single direction with consistent spacing.">
      <Section title="Column (default)">
        <Preview align="left">
          <Stack gap={3} style={{ width: 200 }}>
            <Box>Item 1</Box>
            <Box>Item 2</Box>
            <Box>Item 3</Box>
          </Stack>
        </Preview>
        <CodeBlock code={`<Stack gap={3}>
  <Box>Item 1</Box>
  <Box>Item 2</Box>
  <Box>Item 3</Box>
</Stack>`} />
      </Section>

      <Section title="Row">
        <Preview>
          <Stack direction="row" gap={3}>
            <Box>Item 1</Box>
            <Box>Item 2</Box>
            <Box>Item 3</Box>
          </Stack>
        </Preview>
        <CodeBlock code={`<Stack direction="row" gap={3}>
  <Box>Item 1</Box>
  <Box>Item 2</Box>
  <Box>Item 3</Box>
</Stack>`} />
      </Section>

      <Section title="Alignment">
        <Preview>
          <Stack direction="row" gap={3} align="center" justify="space-between" style={{ width: '100%' }}>
            <Box>Start</Box>
            <Box style={{ padding: '1.5rem' }}>Tall</Box>
            <Box>End</Box>
          </Stack>
        </Preview>
        <CodeBlock code={`<Stack direction="row" align="center" justify="space-between">
  <Box>Start</Box>
  <Box>Tall</Box>
  <Box>End</Box>
</Stack>`} />
      </Section>

      <Section title="Props">
        <PropsTable rows={[
          { name: 'direction', type: "'row' | 'column'", default: "'column'", description: 'Flex direction' },
          { name: 'gap', type: 'number | string', default: '4', description: 'Gap between items (number = 4× rem multiplier)' },
          { name: 'align', type: 'CSSProperties[alignItems]', description: 'Cross-axis alignment' },
          { name: 'justify', type: 'CSSProperties[justifyContent]', description: 'Main-axis alignment' },
          { name: 'wrap', type: 'boolean', default: 'false', description: 'Whether children wrap to the next line' },
        ]} />
      </Section>
    </DocPage>
  );
}
