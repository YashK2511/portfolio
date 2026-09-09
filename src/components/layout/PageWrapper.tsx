import type { ReactNode } from 'react';
import styles from './PageWrapper.module.css';

interface PageWrapperProps {
  children: ReactNode;
  narrow?: boolean;
}

export function PageWrapper({ children, narrow = false }: PageWrapperProps) {
  return (
    <div className={styles.pageWrapper}>
      <div className={`${styles.content} ${narrow ? styles.narrow : ''}`}>
        {children}
      </div>
    </div>
  );
}
