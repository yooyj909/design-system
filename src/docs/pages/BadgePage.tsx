import { Badge } from '../../components/Badge';
import { DocPage, Section, Preview, PropsTable } from '../components/DocPage';
import { CodeBlock } from '../components/CodeBlock';

export function BadgePage() {
  return (
    <DocPage title="Badge" description="Small status indicator for labeling and categorizing content.">
      <Section title="Variants">
        <Preview>
          <Badge variant="neutral">Neutral</Badge>
          <Badge variant="primary">Primary</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="error">Error</Badge>
        </Preview>
        <CodeBlock code={`<Badge variant="neutral">Neutral</Badge>
<Badge variant="primary">Primary</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="error">Error</Badge>`} />
      </Section>

      <Section title="Sizes">
        <Preview>
          <Badge size="sm">Small</Badge>
          <Badge size="md">Medium</Badge>
          <Badge size="lg">Large</Badge>
        </Preview>
        <CodeBlock code={`<Badge size="sm">Small</Badge>
<Badge size="md">Medium</Badge>
<Badge size="lg">Large</Badge>`} />
      </Section>

      <Section title="With dot indicator">
        <Preview>
          <Badge variant="success" dot>Active</Badge>
          <Badge variant="warning" dot>Pending</Badge>
          <Badge variant="error" dot>Offline</Badge>
          <Badge variant="neutral" dot>Inactive</Badge>
        </Preview>
        <CodeBlock code={`<Badge variant="success" dot>Active</Badge>
<Badge variant="warning" dot>Pending</Badge>
<Badge variant="error" dot>Offline</Badge>`} />
      </Section>

      <Section title="Props">
        <PropsTable rows={[
          { name: 'variant', type: "'neutral' | 'primary' | 'success' | 'warning' | 'error'", default: "'neutral'", description: 'Color variant' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Badge size' },
          { name: 'dot', type: 'boolean', default: 'false', description: 'Adds a colored dot before the label' },
        ]} />
      </Section>
    </DocPage>
  );
}
