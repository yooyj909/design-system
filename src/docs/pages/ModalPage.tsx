import { useState } from 'react';
import { Modal } from '../../components/Modal';
import { Button } from '../../components/Button';
import { DocPage, Section, Preview, PropsTable } from '../components/DocPage';
import { CodeBlock } from '../components/CodeBlock';

export function ModalPage() {
  const [open1, setOpen1] = useState(false);
  const [open2, setOpen2] = useState(false);
  const [size, setSize] = useState<'sm' | 'md' | 'lg' | 'xl'>('md');

  return (
    <DocPage title="Modal" description="A dialog that overlays the page to focus user attention on a task or information.">
      <Section title="Basic modal">
        <Preview>
          <Button onClick={() => setOpen1(true)}>Open Modal</Button>
        </Preview>
        <Modal
          open={open1}
          onClose={() => setOpen1(false)}
          title="Confirm action"
          footer={
            <>
              <Button variant="ghost" onClick={() => setOpen1(false)}>Cancel</Button>
              <Button onClick={() => setOpen1(false)}>Confirm</Button>
            </>
          }
        >
          <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)' }}>
            Are you sure you want to proceed? This action cannot be undone.
          </p>
        </Modal>
        <CodeBlock code={`const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>Open Modal</Button>
<Modal
  open={open}
  onClose={() => setOpen(false)}
  title="Confirm action"
  footer={
    <>
      <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
      <Button onClick={() => setOpen(false)}>Confirm</Button>
    </>
  }
>
  Modal content here
</Modal>`} />
      </Section>

      <Section title="Sizes">
        <Preview>
          {(['sm', 'md', 'lg', 'xl'] as const).map((s) => (
            <Button key={s} variant="secondary" size="sm" onClick={() => { setSize(s); setOpen2(true); }}>
              {s.toUpperCase()}
            </Button>
          ))}
        </Preview>
        <Modal open={open2} onClose={() => setOpen2(false)} title={`Size: ${size}`} size={size}>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)' }}>
            This modal is using the <strong>{size}</strong> size variant.
          </p>
        </Modal>
        <CodeBlock code={`<Modal size="sm" ...>Small modal</Modal>
<Modal size="md" ...>Medium modal</Modal>
<Modal size="lg" ...>Large modal</Modal>
<Modal size="xl" ...>X-Large modal</Modal>`} />
      </Section>

      <Section title="Props">
        <PropsTable rows={[
          { name: 'open', type: 'boolean', description: 'Controls visibility of the modal' },
          { name: 'onClose', type: '() => void', description: 'Called when the modal should close' },
          { name: 'title', type: 'string', description: 'Title shown in the header' },
          { name: 'size', type: "'sm' | 'md' | 'lg' | 'xl'", default: "'md'", description: 'Width of the modal' },
          { name: 'footer', type: 'ReactNode', description: 'Content rendered in the footer area' },
        ]} />
      </Section>
    </DocPage>
  );
}
