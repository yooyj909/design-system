import { useState } from 'react';
import styles from './CodeBlock.module.css';

export function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={styles.wrapper}>
      <pre className={styles.pre}><code>{code}</code></pre>
      <button className={[styles.copyBtn, copied ? styles.copied : ''].filter(Boolean).join(' ')} onClick={copy}>
        {copied ? 'Copied!' : 'Copy'}
      </button>
    </div>
  );
}
