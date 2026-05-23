import { Container } from '../../components/Container';
import { DocPage, Section, Preview, PropsTable } from '../components/DocPage';
import { CodeBlock } from '../components/CodeBlock';

export function ContainerPage() {
  return (
    <DocPage title="Container" description="Centers and constrains content to a maximum width.">
      <Section title="Sizes">
        <Preview align="left">
          {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
            <div key={size} style={{ width: '100%', marginBottom: '0.75rem' }}>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-placeholder)', marginBottom: 4 }}>
                {size} — max-width: {size === 'sm' ? '640px' : size === 'md' ? '768px' : size === 'lg' ? '1024px' : '1280px'}
              </div>
              <Container size={size} centered={false} style={{ background: 'var(--color-bg-brand-light)', padding: '0.5rem', borderRadius: 'var(--radius-200)' }}>
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-brand-subtle)', fontWeight: 'var(--font-medium)' }}>
                  Container {size}
                </span>
              </Container>
            </div>
          ))}
        </Preview>
        <CodeBlock code={`<Container size="sm">640px max</Container>
<Container size="md">768px max</Container>
<Container size="lg">1024px max</Container>
<Container size="xl">1280px max</Container>`} />
      </Section>

      <Section title="Props">
        <PropsTable rows={[
          { name: 'size', type: "'sm' | 'md' | 'lg' | 'xl' | 'full'", default: "'lg'", description: 'Maximum width constraint' },
          { name: 'centered', type: 'boolean', default: 'true', description: 'Centers the container horizontally' },
        ]} />
      </Section>
    </DocPage>
  );
}
