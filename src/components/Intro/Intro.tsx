import type { CSSProperties } from 'react';

import styles from './Intro.module.scss';
import { type Note, notebookPages } from './notes';

const STRIP_COUNT = 8;

const wobble = (index: number, seed: number) => Math.sin(index * 2.3 + seed);

const Scrawl = ({ color, size, text, tilt, x, y }: Note) => {
  const letters = [...text];

  return (
    <text
      className={color && styles[color]}
      dy={letters
        .map((_, index) => Math.round(4 * (wobble(index, x) - wobble(index - 1, x))))
        .join(' ')}
      fontSize={size}
      rotate={letters.map((_, index) => Math.round(13 * wobble(index, y))).join(' ')}
      transform={`rotate(${tilt} ${x} ${y}) translate(${x} ${y}) skewX(-14)`}
    >
      {text}
    </text>
  );
};

const Strip = ({ index = 0, notesId }: { index?: number; notesId: string }) => (
  <div className={styles.strip} style={{ '--strip': index } as CSSProperties}>
    <div className={styles.ink}>
      <svg preserveAspectRatio="xMidYMid slice" viewBox="0 0 900 800">
        <use href={`#${notesId}`} />
      </svg>
    </div>
    {index < STRIP_COUNT - 1 && <Strip index={index + 1} notesId={notesId} />}
  </div>
);

export const Intro = () => (
  <div aria-hidden="true" className={styles.intro}>
    <svg className={styles.definitions}>
      <defs>
        {notebookPages.map(({ marks, notes }, index) => (
          <g className={styles.notes} id={`notes-${index}`} key={marks}>
            {notes.map((note) => (
              <Scrawl key={note.text} {...note} />
            ))}
            <path d={marks} />
          </g>
        ))}
      </defs>
    </svg>
    <div className={styles.cover}>
      <svg className={styles.marble} height="100%" width="100%">
        <filter id="marble">
          <feTurbulence baseFrequency="0.028" numOctaves="3" seed="8" type="fractalNoise" />
          <feColorMatrix values="0 0 0 0 0.95  0 0 0 0 0.94  0 0 0 0 0.9  34 0 0 0 -18.5" />
        </filter>
        <rect filter="url(#marble)" height="100%" width="100%" />
      </svg>
      <div className={styles.label}>
        <p>This journal belongs to</p>
        <p className={styles.owner}>John Datserakis</p>
      </div>
    </div>
    {notebookPages.map(({ marks }, index) => (
      <div className={styles.page} key={marks} style={{ '--page': index } as CSSProperties}>
        <Strip notesId={`notes-${index}`} />
      </div>
    ))}
  </div>
);
