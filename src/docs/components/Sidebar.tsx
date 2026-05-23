import { NavLink } from 'react-router-dom';
import styles from './Sidebar.module.css';

const navigation = [
  {
    label: 'Getting Started',
    items: [
      { label: 'Introduction', path: '/' },
      { label: 'Tokens', path: '/tokens' },
    ],
  },
  {
    label: 'Components',
    items: [
      { label: 'Button', path: '/components/button' },
      { label: 'Input', path: '/components/input' },
      { label: 'Badge', path: '/components/badge' },
      { label: 'Card', path: '/components/card' },
    ],
  },
  {
    label: 'Layout',
    items: [
      { label: 'Stack', path: '/components/stack' },
      { label: 'Grid', path: '/components/grid' },
      { label: 'Container', path: '/components/container' },
    ],
  },
  {
    label: 'Complex',
    items: [
      { label: 'Modal', path: '/components/modal' },
      { label: 'Dropdown', path: '/components/dropdown' },
      { label: 'Table', path: '/components/table' },
      { label: 'Toast', path: '/components/toast' },
    ],
  },
];

export function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <p className={styles.logoTitle}>Design System</p>
        <p className={styles.logoVersion}>v1.0.0</p>
      </div>
      {navigation.map((section) => (
        <div key={section.label} className={styles.section}>
          <p className={styles.sectionLabel}>{section.label}</p>
          {section.items.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                [styles.link, isActive ? styles.active : ''].filter(Boolean).join(' ')
              }
              end={item.path === '/'}
            >
              <span className={styles.dot} />
              {item.label}
            </NavLink>
          ))}
        </div>
      ))}
    </aside>
  );
}
