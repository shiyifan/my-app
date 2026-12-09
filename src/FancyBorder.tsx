import type { ReactNode } from 'react';
import styles from './FancyBorder.module.scss';

export default function FancyBorder({ children }: { children: ReactNode }) {
  return <div className={styles['glowing-border']}>{children}</div>;
}
