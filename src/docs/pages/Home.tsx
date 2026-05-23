import { Link } from 'react-router-dom';
import styles from './Home.module.css';

const categories = [
  {
    title: 'Design Tokens',
    description: 'Colors, typography, spacing, and other foundational design decisions.',
    path: '/tokens',
    icon: '🎨',
    count: '3 categories',
  },
  {
    title: 'Components',
    description: 'Reusable UI building blocks for consistent interfaces.',
    path: '/components/button',
    icon: '⚡',
    count: '4 components',
  },
  {
    title: 'Layout',
    description: 'Composable layout primitives for structuring your pages.',
    path: '/components/stack',
    icon: '📐',
    count: '3 components',
  },
  {
    title: 'Complex',
    description: 'Advanced interactive components with rich functionality.',
    path: '/components/modal',
    icon: '🔧',
    count: '4 components',
  },
];

export function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.badge}>v1.0.0</div>
          <h1 className={styles.heroTitle}>Design System</h1>
          <p className={styles.heroDescription}>
            A consistent, accessible, and beautiful component library built with React + TypeScript.
            Start building with confidence.
          </p>
          <div className={styles.heroActions}>
            <Link to="/components/button" className={styles.primaryBtn}>
              Browse Components
            </Link>
            <Link to="/tokens" className={styles.secondaryBtn}>
              View Tokens
            </Link>
          </div>
        </div>
      </div>

      <div className={styles.grid}>
        {categories.map((cat) => (
          <Link key={cat.path} to={cat.path} className={styles.card}>
            <div className={styles.cardIcon}>{cat.icon}</div>
            <div>
              <p className={styles.cardTitle}>{cat.title}</p>
              <p className={styles.cardDesc}>{cat.description}</p>
              <p className={styles.cardCount}>{cat.count}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className={styles.features}>
        <h2 className={styles.featuresTitle}>Why this design system?</h2>
        <div className={styles.featuresGrid}>
          {[
            { title: 'Type-safe', desc: 'Full TypeScript support with comprehensive prop types.' },
            { title: 'Accessible', desc: 'Built with ARIA attributes and keyboard navigation.' },
            { title: 'Composable', desc: 'Designed to be combined and extended freely.' },
            { title: 'Consistent', desc: 'Unified design tokens across all components.' },
          ].map((f) => (
            <div key={f.title} className={styles.feature}>
              <p className={styles.featureTitle}>{f.title}</p>
              <p className={styles.featureDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
