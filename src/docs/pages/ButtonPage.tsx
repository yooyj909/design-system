import { Button } from '../../components/Button';
import { DocPage, Section, Preview, PropsTable } from '../components/DocPage';
import { CodeBlock } from '../components/CodeBlock';

export function ButtonPage() {
  return (
    <DocPage title="Button" description="Triggers an action or event, such as submitting a form or opening a dialog.">
      <Section title="Variants">
        <Preview>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
        </Preview>
        <CodeBlock code={`<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger">Danger</Button>`} />
      </Section>

      <Section title="Sizes">
        <Preview>
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </Preview>
        <CodeBlock code={`<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>`} />
      </Section>

      <Section title="States">
        <Preview>
          <Button>Default</Button>
          <Button disabled>Disabled</Button>
          <Button loading>Loading</Button>
        </Preview>
        <CodeBlock code={`<Button>Default</Button>
<Button disabled>Disabled</Button>
<Button loading>Loading</Button>`} />
      </Section>

      <Section title="Full Width">
        <Preview align="left" style={{ width: '100%' }}>
          <div style={{ width: '100%' }}>
            <Button fullWidth>Full Width Button</Button>
          </div>
        </Preview>
        <CodeBlock code={`<Button fullWidth>Full Width Button</Button>`} />
      </Section>

      <Section title="Props">
        <PropsTable rows={[
          { name: 'variant', type: "'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'", default: "'primary'", description: 'Visual style variant' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Button size' },
          { name: 'fullWidth', type: 'boolean', default: 'false', description: 'Stretches to fill its container' },
          { name: 'loading', type: 'boolean', default: 'false', description: 'Shows a loading spinner and disables the button' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables the button' },
        ]} />
      </Section>
    </DocPage>
  );
}
