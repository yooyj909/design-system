import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { DocPage, Section, Preview, PropsTable } from '../components/DocPage';
import { CodeBlock } from '../components/CodeBlock';

export function CardPage() {
  return (
    <DocPage title="Card" description="A container that groups related content and actions.">
      <Section title="Variants">
        <Preview>
          <Card variant="outlined" style={{ width: 220 }}>
            <Card.Body>Outlined card</Card.Body>
          </Card>
          <Card variant="elevated" style={{ width: 220 }}>
            <Card.Body>Elevated card</Card.Body>
          </Card>
          <Card variant="filled" style={{ width: 220 }}>
            <Card.Body>Filled card</Card.Body>
          </Card>
        </Preview>
        <CodeBlock code={`<Card variant="outlined"><Card.Body>Outlined</Card.Body></Card>
<Card variant="elevated"><Card.Body>Elevated</Card.Body></Card>
<Card variant="filled"><Card.Body>Filled</Card.Body></Card>`} />
      </Section>

      <Section title="With header and footer">
        <Preview>
          <Card style={{ width: 300 }}>
            <Card.Header title="Card Title" description="Supporting description text" />
            <Card.Body>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
                This is the main content area of the card. You can put anything here.
              </p>
            </Card.Body>
            <Card.Footer>
              <Button variant="ghost" size="sm">Cancel</Button>
              <Button size="sm">Confirm</Button>
            </Card.Footer>
          </Card>
        </Preview>
        <CodeBlock code={`<Card>
  <Card.Header title="Title" description="Description" />
  <Card.Body>Content here</Card.Body>
  <Card.Footer>
    <Button variant="ghost" size="sm">Cancel</Button>
    <Button size="sm">Confirm</Button>
  </Card.Footer>
</Card>`} />
      </Section>

      <Section title="Clickable card">
        <Preview>
          <Card clickable style={{ width: 260 }}>
            <Card.Header
              title="Hover me"
              action={<Badge variant="success" dot>Live</Badge>}
            />
            <Card.Body>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
                Clickable cards elevate on hover.
              </p>
            </Card.Body>
          </Card>
        </Preview>
        <CodeBlock code={`<Card clickable>
  <Card.Header title="Clickable" action={<Badge>Live</Badge>} />
  <Card.Body>Content</Card.Body>
</Card>`} />
      </Section>

      <Section title="Props">
        <PropsTable rows={[
          { name: 'variant', type: "'outlined' | 'elevated' | 'filled'", default: "'outlined'", description: 'Visual style of the card' },
          { name: 'clickable', type: 'boolean', default: 'false', description: 'Adds hover elevation effect' },
        ]} />
      </Section>
    </DocPage>
  );
}
