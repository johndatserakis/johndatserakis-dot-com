import { useId } from 'react';

import styles from './Marble.module.scss';

export const Marble = ({ frequency }: { frequency: number }) => {
  const filterId = useId();

  return (
    <svg aria-hidden="true" className={styles.marble} height="100%" width="100%">
      <filter id={filterId}>
        <feTurbulence baseFrequency={frequency} numOctaves="3" seed="8" type="fractalNoise" />
        <feColorMatrix values="0 0 0 0 0.95  0 0 0 0 0.94  0 0 0 0 0.9  34 0 0 0 -18.5" />
      </filter>
      <rect filter={`url(#${filterId})`} height="100%" width="100%" />
    </svg>
  );
};
