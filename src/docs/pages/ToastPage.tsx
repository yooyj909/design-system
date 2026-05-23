import { useToast } from '../../components/Toast';
import { Button } from '../../components/Button';
import { Stack } from '../../components/Stack';
import { DocPage, Section, Preview, PropsTable } from '../components/DocPage';
import { CodeBlock } from '../components/CodeBlock';

export function ToastPage() {
  const toast = useToast();

  return (
    <DocPage title="Toast" description="Non-blocking notifications that appear and disappear automatically.">
      <Section title="Variants">
        <Preview>
          <Stack direction="row" gap={3} wrap>
            <Button variant="secondary" size="sm" onClick={() => toast.success('Profile saved successfully!', 'Success')}>
              Success
            </Button>
            <Button variant="secondary" size="sm" onClick={() => toast.error('Something went wrong. Please try again.', 'Error')}>
              Error
            </Button>
            <Button variant="secondary" size="sm" onClick={() => toast.warning('Your session expires in 5 minutes.', 'Warning')}>
              Warning
            </Button>
            <Button variant="secondary" size="sm" onClick={() => toast.info('A new version is available.', 'Info')}>
              Info
            </Button>
          </Stack>
        </Preview>
        <CodeBlock code={`const toast = useToast();

toast.success('Saved successfully!', 'Success');
toast.error('Something went wrong.', 'Error');
toast.warning('Session expiring soon.', 'Warning');
toast.info('New version available.', 'Info');`} />
      </Section>

      <Section title="Setup">
        <CodeBlock code={`// Wrap your app with ToastProvider
import { ToastProvider } from './components/Toast';

function App() {
  return (
    <ToastProvider>
      <YourApp />
    </ToastProvider>
  );
}

// Use anywhere inside
import { useToast } from './components/Toast';

function MyComponent() {
  const toast = useToast();
  return <Button onClick={() => toast.success('Done!')}>Save</Button>;
}`} />
      </Section>

      <Section title="Props — useToast()">
        <PropsTable rows={[
          { name: 'toast(item)', type: '(item: Omit<ToastItem, "id">) => void', description: 'Low-level method to add any toast' },
          { name: 'success(message, title?)', type: '(message: string, title?: string) => void', description: 'Show a success toast' },
          { name: 'error(message, title?)', type: '(message: string, title?: string) => void', description: 'Show an error toast' },
          { name: 'warning(message, title?)', type: '(message: string, title?: string) => void', description: 'Show a warning toast' },
          { name: 'info(message, title?)', type: '(message: string, title?: string) => void', description: 'Show an info toast' },
        ]} />
      </Section>
    </DocPage>
  );
}
