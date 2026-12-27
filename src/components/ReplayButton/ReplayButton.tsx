import { Marble } from 'src/components/Marble/Marble';

import styles from './ReplayButton.module.scss';

export const ReplayButton = ({ onClick }: { onClick: () => void }) => (
  <button aria-label="Replay the intro" className={styles.book} onClick={onClick} type="button">
    <span className={styles.page}>again!</span>
    <span className={styles.cover}>
      <Marble frequency={0.12} />
      <svg aria-hidden="true" className={styles.label} viewBox="0 0 48 48">
        <path d="M37 17a16 16 0 1 0 3 11M39 7l-1 11-11-1" />
      </svg>
    </span>
  </button>
);
