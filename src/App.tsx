import { useEffect, useState } from 'react';

import { About } from 'src/components/About/About';
import { Favorites } from 'src/components/Favorites/Favorites';
import { Inventory } from 'src/components/Inventory/Inventory';
import { Saying } from 'src/components/Saying/Saying';
import { Status } from 'src/components/Status/Status';
import { useSecretCode } from 'src/hooks/useSecretCode';

import styles from './App.module.scss';

export const App = () => {
  const [isWatched, setIsWatched] = useState(false);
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
    <main className={styles.layout}>
      <div className={styles.left}>
        <Status isWatched={isWatched} />
        <About />
        <Favorites isWatched={isWatched} onToggleWatched={toggleWatched} />
        <Saying />
      </div>
      <div className={styles.right}>
        <p className={styles.slogan} role="status">
          {isWatched && 'Big Brother is watching you'}
        </p>
        <Inventory />
      </div>
    </main>
  );
};
