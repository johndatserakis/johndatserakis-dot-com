import styles from './Logo.module.scss';

export const Logo = ({ className }: { className?: string }) => (
  <svg aria-hidden="true" className={className} viewBox="5 8 53 48">
    <path className={styles.letter} d="M26.5 8v35a8.5 8.5 0 0 1-17 0" />
    <path className={styles.vinyl} d="M34 8a24 24 0 0 1 0 48Z" />
    <path
      className={styles.groove}
      d="M34 9.8a22.2 22.2 0 0 1 0 44.4M34 17.2a14.8 14.8 0 0 1 0 29.6"
    />
    <path className={styles.label} d="M34 19.5a12.5 12.5 0 0 1 0 25Z" />
    <path className={styles.vinyl} d="M34 30a2 2 0 0 1 0 4Z" />
    <path d="M34 15.4a16.6 16.6 0 0 1 0 33.2" fill="none" id="logo-lettering" />
    <text className={styles.lettering}>
      <textPath href="#logo-lettering" startOffset="50%">
        MORRISSEY
      </textPath>
    </text>
  </svg>
);
