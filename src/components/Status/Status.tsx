import portrait from 'src/assets/john-datserakis.webp';
import { Logo } from 'src/components/Logo/Logo';

import styles from './Status.module.scss';

export const Status = ({ isWatched }: { isWatched: boolean }) => (
  <header className={styles.status}>
    <img
      alt="John Datserakis smiling in glasses and a Morrissey T-shirt"
      className={styles.portrait}
      fetchPriority="high"
      height={400}
      src={portrait}
      width={400}
    />
    <div className={styles.identity}>
      <Logo className={styles.logo} />
      <h1>John Datserakis</h1>
    </div>
    <div aria-hidden="true" className={styles.condition}>
      <svg className={styles.pulse} viewBox="0 0 170 40">
        <path
          d="M0 22h34l5-6 5 6h8l5 9 8-28 8 32 6-13h22l5-6 5 6h8l5 9 8-28 8 32 6-13h16"
          pathLength={100}
        />
      </svg>
      <p>
        Condition <strong>{isWatched ? 'Watched' : 'Fine'}</strong>
      </p>
    </div>
  </header>
);
