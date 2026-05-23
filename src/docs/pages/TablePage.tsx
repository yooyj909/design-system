import { Table } from '../../components/Table';
import { Badge } from '../../components/Badge';
import { DocPage, Section, Preview, PropsTable } from '../components/DocPage';
import { CodeBlock } from '../components/CodeBlock';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive' | 'pending';
}

const users: User[] = [
  { id: 1, name: 'Alice Kim', email: 'alice@example.com', role: 'Admin', status: 'active' },
  { id: 2, name: 'Bob Lee', email: 'bob@example.com', role: 'Editor', status: 'pending' },
  { id: 3, name: 'Carol Park', email: 'carol@example.com', role: 'Viewer', status: 'inactive' },
  { id: 4, name: 'Dan Choi', email: 'dan@example.com', role: 'Editor', status: 'active' },
];

const statusVariant: Record<string, 'success' | 'warning' | 'neutral'> = {
  active: 'success',
  pending: 'warning',
  inactive: 'neutral',
};

export function TablePage() {
  return (
    <DocPage title="Table" description="Displays tabular data with optional sorting support.">
      <Section title="Basic table">
        <Preview align="left">
          <div style={{ width: '100%' }}>
            <Table
              columns={[
                { key: 'name', header: 'Name', sortable: true },
                { key: 'email', header: 'Email' },
                { key: 'role', header: 'Role', sortable: true },
                {
                  key: 'status',
                  header: 'Status',
                  render: (row) => (
                    <Badge variant={statusVariant[row.status]} dot size="sm">
                      {row.status}
                    </Badge>
                  ),
                },
              ]}
              data={users}
              keyExtractor={(row) => row.id}
            />
          </div>
        </Preview>
        <CodeBlock code={`<Table
  columns={[
    { key: 'name', header: 'Name', sortable: true },
    { key: 'email', header: 'Email' },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <Badge variant="success">{row.status}</Badge>,
    },
  ]}
  data={users}
  keyExtractor={(row) => row.id}
/>`} />
      </Section>

      <Section title="Empty state">
        <Preview align="left">
          <div style={{ width: '100%' }}>
            <Table
              columns={[
                { key: 'name', header: 'Name' },
                { key: 'email', header: 'Email' },
              ]}
              data={[]}
              keyExtractor={(row: any) => row.id}
              emptyText="No users found"
            />
          </div>
        </Preview>
        <CodeBlock code={`<Table columns={columns} data={[]} keyExtractor={...} emptyText="No users found" />`} />
      </Section>

      <Section title="Props">
        <PropsTable rows={[
          { name: 'columns', type: 'Column<T>[]', description: 'Column definitions with key, header, and optional render function' },
          { name: 'data', type: 'T[]', description: 'Array of row data objects' },
          { name: 'keyExtractor', type: '(row: T, index: number) => string | number', description: 'Function to get unique key for each row' },
          { name: 'emptyText', type: 'string', default: "'No data'", description: 'Text shown when data is empty' },
        ]} />
      </Section>
    </DocPage>
  );
}
