import type { AnimationEvent, CSSProperties } from 'react';

import { Marble } from 'src/components/Marble/Marble';

import styles from './Intro.module.scss';
import { type Note, notebookPages } from './notes';

const STRIP_COUNT = 8;
const SHEET_WIDTH = 900;
const SHEET_HEIGHT = 800;
const SHEET_COLUMNS = 2;
const SHEET_ROWS = 5;

const Scrawl = ({ color, size, text, tilt, x, y }: Note) => (
  <text
    className={color && styles[color]}
    fontSize={size}
    transform={`translate(${x} ${y}) rotate(${tilt}) skewX(-8)`}
  >
    {text}
  </text>
);

const Spread = ({ page }: { page: number }) => (
  <g id={`spread-${page}`}>
    {Array.from({ length: SHEET_COLUMNS * SHEET_ROWS }, (_, index) => (
      <use
        href={`#notes-${(page + index) % notebookPages.length}`}
        key={index}
        x={(index % SHEET_COLUMNS) * SHEET_WIDTH}
        y={Math.floor(index / SHEET_COLUMNS) * SHEET_HEIGHT}
      />
    ))}
  </g>
);

const Strip = ({ index = 0, page }: { index?: number; page: number }) => (
  <div className={styles.strip} style={{ '--strip': index } as CSSProperties}>
    <div className={styles.ink}>
      <svg viewBox={`0 0 ${SHEET_WIDTH} ${SHEET_HEIGHT}`}>
        <use href={`#spread-${page}`} />
      </svg>
    </div>
    {index < STRIP_COUNT - 1 && <Strip index={index + 1} page={page} />}
  </div>
);

export const Intro = ({ onEnd }: { onEnd: () => void }) => {
  const handleAnimationEnd = ({ animationName }: AnimationEvent) => {
    if (animationName === styles.clear) onEnd();
  };

  return (
    <div aria-hidden="true" className={styles.intro} onAnimationEnd={handleAnimationEnd}>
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
          {notebookPages.map(({ marks }, index) => (
            <Spread key={marks} page={index} />
          ))}
        </defs>
      </svg>
      <div className={styles.cover}>
        <Marble frequency={0.028} />
        <div className={styles.label}>
          <p>This journal belongs to</p>
          <p className={styles.owner}>John Datserakis</p>
        </div>
      </div>
      {notebookPages.map(({ marks }, index) => (
        <div className={styles.page} key={marks} style={{ '--page': index } as CSSProperties}>
          <Strip page={index} />
        </div>
      ))}
    </div>
  );
};
