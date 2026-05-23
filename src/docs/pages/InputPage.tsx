import { Input } from '../../components/Input';
import { DocPage, Section, Preview, PropsTable } from '../components/DocPage';
import { CodeBlock } from '../components/CodeBlock';

export function InputPage() {
  return (
    <DocPage title="Input" description="Text input field for forms and data entry.">
      <Section title="Basic">
        <Preview align="left">
          <div style={{ width: '100%', maxWidth: 360 }}>
            <Input label="Email" placeholder="you@example.com" type="email" />
          </div>
        </Preview>
        <CodeBlock code={`<Input label="Email" placeholder="you@example.com" type="email" />`} />
      </Section>

      <Section title="Sizes">
        <Preview align="left">
          <div style={{ width: '100%', maxWidth: 360, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Input size="sm" label="Small" placeholder="Small input" />
            <Input size="md" label="Medium" placeholder="Medium input" />
            <Input size="lg" label="Large" placeholder="Large input" />
          </div>
        </Preview>
        <CodeBlock code={`<Input size="sm" label="Small" placeholder="Small input" />
<Input size="md" label="Medium" placeholder="Medium input" />
<Input size="lg" label="Large" placeholder="Large input" />`} />
      </Section>

      <Section title="States">
        <Preview align="left">
          <div style={{ width: '100%', maxWidth: 360, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Input label="Helper text" placeholder="Enter value" helperText="This is a hint for the user." />
            <Input label="Error state" placeholder="Enter email" error="Please enter a valid email address." />
            <Input label="Disabled" placeholder="Cannot edit" disabled />
            <Input label="Required field" placeholder="This is required" required />
          </div>
        </Preview>
        <CodeBlock code={`<Input label="Helper text" placeholder="Enter value" helperText="This is a hint." />
<Input label="Error" placeholder="Enter email" error="Invalid email." />
<Input label="Disabled" placeholder="Cannot edit" disabled />
<Input label="Required" placeholder="Required field" required />`} />
      </Section>

      <Section title="Props">
        <PropsTable rows={[
          { name: 'label', type: 'string', description: 'Label text above the input' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Input size' },
          { name: 'error', type: 'string', description: 'Error message shown below the input' },
          { name: 'helperText', type: 'string', description: 'Helper text shown below the input' },
          { name: 'required', type: 'boolean', default: 'false', description: 'Marks the field as required' },
          { name: 'leadingIcon', type: 'ReactNode', description: 'Icon placed inside the left side' },
          { name: 'trailingIcon', type: 'ReactNode', description: 'Icon placed inside the right side' },
        ]} />
      </Section>
    </DocPage>
  );
}
