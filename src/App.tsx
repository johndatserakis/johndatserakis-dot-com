import { useEffect, useState } from 'react';

import { Intro } from 'src/components/Intro/Intro';
import { Profile } from 'src/components/Profile/Profile';
import { Projects } from 'src/components/Projects/Projects';
import { ReplayButton } from 'src/components/ReplayButton/ReplayButton';
import { useIntro } from 'src/hooks/useIntro';
import { useSecretCode } from 'src/hooks/useSecretCode';

import styles from './App.module.scss';

const PenFilter = () => (
  <svg aria-hidden="true" className={styles.filters}>
    <filter id="pen">
      <feTurbulence baseFrequency="0.035" numOctaves="2" seed="4" type="fractalNoise" />
      <feDisplacementMap in="SourceGraphic" scale="3.5" />
    </filter>
  </svg>
);

export const App = () => {
  const [isWatched, setIsWatched] = useState(false);
  const { endIntro, isIntroPlaying, replayIntro } = useIntro();
  const toggleWatched = () => setIsWatched((current) => !current);

  useSecretCode('1984', toggleWatched);

  useEffect(() => {
    if (!isWatched) return;

    document.documentElement.dataset.mode = '1984';

    return () => {
      delete document.documentElement.dataset.mode;
    };
  }, [isWatched]);

  return (
    <main className={styles.notebook}>
      <PenFilter />
      {isIntroPlaying && <Intro onEnd={endIntro} />}
      <div className={isIntroPlaying ? `${styles.left} ${styles.landing}` : styles.left}>
        <Profile isWatched={isWatched} onToggleWatched={toggleWatched} />
      </div>
      <div className={styles.binding} />
      <div className={styles.right}>
        <div className={styles.sheet}>
          <Projects />
        </div>
      </div>
      <p className={styles.stamp} role="status">
        {isWatched && 'Big Brother is watching you'}
      </p>
      {!isIntroPlaying && <ReplayButton onClick={replayIntro} />}
    </main>
  );
};
