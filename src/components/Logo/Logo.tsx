import styles from './Logo.module.scss';

export const Logo = ({ className }: { className?: string }) => (
  <svg aria-hidden="true" className={className} viewBox="8 7 50 50">
    <path className={styles.letterJ} d="M25 12v29a8 8 0 0 1-16 0" />
    <path className={styles.letterD} d="M33 8a24 24 0 0 1 0 48Z" />
    <path className={styles.groove} d="M33 17a15 15 0 0 1 0 30" />
    <path className={styles.hole} d="M33 27a5 5 0 0 1 0 10Z" />
  </svg>
);
