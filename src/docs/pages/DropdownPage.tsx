import { Dropdown } from '../../components/Dropdown';
import { Button } from '../../components/Button';
import { DocPage, Section, Preview, PropsTable } from '../components/DocPage';
import { CodeBlock } from '../components/CodeBlock';

export function DropdownPage() {
  return (
    <DocPage title="Dropdown" description="A menu that appears below a trigger element with a list of actions.">
      <Section title="Basic">
        <Preview>
          <Dropdown
            trigger={<Button variant="secondary">Options ▾</Button>}
            items={[
              { label: 'Edit', onClick: () => alert('Edit') },
              { label: 'Duplicate', onClick: () => alert('Duplicate') },
              { label: 'Archive', onClick: () => alert('Archive') },
              { label: 'Delete', onClick: () => alert('Delete'), danger: true },
            ]}
          />
        </Preview>
        <CodeBlock code={`<Dropdown
  trigger={<Button variant="secondary">Options ▾</Button>}
  items={[
    { label: 'Edit', onClick: () => {} },
    { label: 'Duplicate', onClick: () => {} },
    { label: 'Delete', onClick: () => {}, danger: true },
  ]}
/>`} />
      </Section>

      <Section title="With groups">
        <Preview>
          <Dropdown
            trigger={<Button>Account ▾</Button>}
            groups={[
              {
                label: 'Account',
                items: [
                  { label: 'Profile', onClick: () => {} },
                  { label: 'Settings', onClick: () => {} },
                ],
              },
              {
                items: [
                  { label: 'Sign out', onClick: () => {}, danger: true },
                ],
              },
            ]}
          />
        </Preview>
        <CodeBlock code={`<Dropdown
  trigger={<Button>Account ▾</Button>}
  groups={[
    {
      label: 'Account',
      items: [
        { label: 'Profile', onClick: () => {} },
        { label: 'Settings', onClick: () => {} },
      ],
    },
    {
      items: [
        { label: 'Sign out', onClick: () => {}, danger: true },
      ],
    },
  ]}
/>`} />
      </Section>

      <Section title="Props">
        <PropsTable rows={[
          { name: 'trigger', type: 'ReactNode', description: 'Element that opens the dropdown on click' },
          { name: 'items', type: 'DropdownItem[]', description: 'Flat list of menu items' },
          { name: 'groups', type: 'DropdownGroup[]', description: 'Grouped menu items with optional labels' },
          { name: 'align', type: "'left' | 'right'", default: "'left'", description: 'Alignment of the menu relative to the trigger' },
        ]} />
      </Section>
    </DocPage>
  );
}
