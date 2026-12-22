import type { ReactNode } from 'react';

import styles from './Doodle.module.scss';

const accent = styles.accent;

const icons = {
  abacus: (
    <>
      <path d="M8 6v36M40 6v36M8 14h32M8 24h32M8 34h32" />
      <path
        className={accent}
        d="M14 10h4v8h-4zM20 10h4v8h-4zM28 20h4v8h-4zM14 30h4v8h-4zM30 30h4v8h-4z"
      />
    </>
  ),
  blueprint: (
    <>
      <path d="M6 9h36v30H6z" />
      <path className={accent} d="M11 14h26v6H11z" />
      <path d="M11 25h10v9H11zM26 25h11M26 30h11M26 34h7" />
    </>
  ),
  boombox: (
    <>
      <path d="M12 16V8h24v8M4 16h40v24H4z" />
      <circle className={accent} cx="13" cy="29" r="6" />
      <circle className={accent} cx="35" cy="29" r="6" />
      <path d="M21 22h6v5h-6zM21 33h6" />
    </>
  ),
  briefcase: (
    <>
      <path d="M17 14V8h14v6M5 14h38v26H5z" />
      <path className={accent} d="M20 23h8v7h-8z" />
      <path d="M5 26h15M28 26h15" />
    </>
  ),
  chain: (
    <>
      <path className={accent} d="m18 27 9-9 3 3-9 9z" />
      <path d="M22 28a7 7 0 0 0 10 0l8-8A7 7 0 0 0 30 10l-4 4M26 20a7 7 0 0 0-10 0l-8 8a7 7 0 0 0 10 10l4-4" />
    </>
  ),
  coin: (
    <>
      <circle className={accent} cx="24" cy="24" r="18" />
      <circle cx="24" cy="24" r="13" />
      <path d="m24 15 2.7 5.9 6.3.7-4.7 4.3 1.3 6.300L24 29l-5.6 3.2 1.3-6.3-4.7-4.3 6.3-.7z" />
    </>
  ),
  compass: (
    <>
      <circle cx="24" cy="26" r="17" />
      <path d="M21 9V4h6v5M24 13v3M24 36v3M11 26h3M34 26h3" />
      <path className={accent} d="m31 19-4 10-10 4 4-10z" />
    </>
  ),
  cookie: (
    <>
      <path className={accent} d="M25 6a18 18 0 1 0 17 19c-4 1-7-1-7-5-5 1-8-2-7-6-3 0-4-4-3-8z" />
      <path d="M16 19h.1M14 30h.1M24 27h.1M26 36h.1M34 31h.1" />
    </>
  ),
  crate: (
    <>
      <path className={accent} d="M6 10h36v8H6z" />
      <path d="M8 18h32v22H8zM8 18l32 22M40 18 8 40" />
    </>
  ),
  document: (
    <>
      <path d="M10 5h19l9 9v29H10z" />
      <path className={accent} d="M29 5v9h9z" />
      <path d="M16 21h16M16 27h16M16 33h10" />
    </>
  ),
  envelope: (
    <>
      <path d="M5 11h38v27H5z" />
      <path className={accent} d="M5 11h38L24 27z" />
      <path d="m5 38 14-15M43 38 29 23" />
    </>
  ),
  flower: (
    <>
      <path d="M24 24v20M24 38c-6 0-9-3-10-8 6 0 9 3 10 8zM24 41c5 0 8-2 9-7-5 0-8 2-9 7z" />
      <path
        className={accent}
        d="M24 4c4 0 5 4 4 7 3-2 7-1 7 3s-4 5-7 4c2 3 0 7-4 7s-6-4-4-7c-3 1-7 0-7-4s4-5 7-3c-1-3 0-7 4-7z"
      />
      <circle cx="24" cy="15" r="3" />
    </>
  ),
  headphones: (
    <>
      <path d="M8 30v-6a16 16 0 0 1 32 0v6" />
      <path className={accent} d="M6 28h8v13H6zM34 28h8v13h-8z" />
    </>
  ),
  house: (
    <>
      <path d="M9 22v20h30V22" />
      <path className={accent} d="M4 24 24 6l20 18z" />
      <path d="M20 42V31h8v11" />
    </>
  ),
  key: (
    <>
      <path className={accent} d="M24 4 34 9v8c0 6-5 9-10 11-5-2-10-5-10-11V9z" />
      <circle cx="24" cy="15" r="4" />
      <path d="M24 28v16M24 36h7v6h-7" />
    </>
  ),
  mailbox: (
    <>
      <path d="M13 12h20a9 9 0 0 1 9 9v12H22V21a9 9 0 0 0-18 0v12h18M24 33v11M13 12a9 9 0 0 1 9 9" />
      <path className={accent} d="M30 22V6h8v6h-8" />
      <path d="M10 22h6" />
    </>
  ),
  map: (
    <>
      <path d="m5 14 12-4 14 4 12-4v28l-12 4-14-4-12 4zM17 10v28M31 26v16" />
      <path className={accent} d="M31 4a7 7 0 0 1 7 7c0 5-7 12-7 12s-7-7-7-12a7 7 0 0 1 7-7z" />
    </>
  ),
  medal: (
    <>
      <path d="M14 4h20l-6 16h-8z" />
      <circle className={accent} cx="24" cy="31" r="12" />
      <path d="m19 31 4 4 7-8" />
    </>
  ),
  microphone: (
    <>
      <path className={accent} d="M17 12a7 7 0 0 1 14 0v11a7 7 0 0 1-14 0z" />
      <path d="M10 22a14 14 0 0 0 28 0M24 36v7M16 43h16M17 14h5M17 20h5" />
    </>
  ),
  notebook: (
    <>
      <path d="M11 5h28v38H11z" />
      <path className={accent} d="M18 12h15v9H18z" />
      <path d="M7 12h8M7 20h8M7 28h8M7 36h8M20 29h12M20 35h12" />
    </>
  ),
  picture: (
    <>
      <path d="M5 8h38v32H5z" />
      <path className={accent} d="m5 36 12-13 8 8 6-6 12 12v3H5z" />
      <circle cx="31" cy="17" r="4" />
    </>
  ),
  pizza: (
    <>
      <path className={accent} d="M8 15c10-6 22-6 32 0L24 44z" />
      <path d="M5 11C17 3 31 3 43 11l-3 4c-10-6-22-6-32 0z" />
      <circle cx="20" cy="21" r="3" />
      <circle cx="29" cy="23" r="3" />
      <circle cx="24" cy="32" r="2.5" />
    </>
  ),
  plug: (
    <>
      <path d="M17 5v11M31 5v11M24 34v5c0 4 4 5 8 5" />
      <path className={accent} d="M11 16h26v6a13 12 0 0 1-26 0z" />
    </>
  ),
  pointer: (
    <>
      <path d="M24 8h18v26H28M31 15h6M31 21h6M31 27h6" />
      <path className={accent} d="m6 10 20 18-9 1 5 11-5 2-5-11-6 6z" />
    </>
  ),
  ribbon: (
    <>
      <path d="M17 13c5 3 9 3 14 0M17 35c5-3 9-3 14 0" />
      <circle className={accent} cx="12" cy="24" r="9" />
      <circle className={accent} cx="36" cy="24" r="9" />
      <circle cx="12" cy="24" r="3" />
      <circle cx="36" cy="24" r="3" />
      <path d="M12 12v-2h24v2M12 36v2h24v-2" />
    </>
  ),
  ruler: (
    <>
      <path className={accent} d="M33 4 44 15 15 44 4 33z" />
      <path d="m27 10 4 4M21 16l6 6M15 22l4 4M9 28l6 6" />
    </>
  ),
  stamp: (
    <>
      <path d="M8 6h4a3 3 0 0 0 6 0h4a3 3 0 0 0 6 0h4a3 3 0 0 0 6 0h2v36h-4a3 3 0 0 0-6 0h-4a3 3 0 0 0-6 0h-4a3 3 0 0 0-6 0H8z" />
      <path className={accent} d="M14 15h20v18H14z" />
      <path d="m14 16 10 9 10-9" />
    </>
  ),
  trophy: (
    <>
      <path d="M13 11H6c0 7 3 11 9 12M35 11h7c0 7-3 11-9 12M24 30v7M15 43h18v-6H15z" />
      <path className={accent} d="M13 6h22v11c0 8-4 13-11 13S13 25 13 17z" />
    </>
  ),
  turntable: (
    <>
      <path d="M4 8h40v32H4z" />
      <circle className={accent} cx="20" cy="24" r="12" />
      <circle cx="20" cy="24" r="3" />
      <path d="M38 13v13l-7 6" />
    </>
  ),
  typewriter: (
    <>
      <path d="M14 20V5h20v15M19 10h10M19 15h10" />
      <path className={accent} d="M6 20h36v8H6z" />
      <path d="m8 28-3 14h38l-3-14M14 34h.1M21 34h.1M28 34h.1M35 34h.1M17 38h14" />
    </>
  ),
  videotape: (
    <>
      <path d="M4 11h40v27H4z" />
      <path className={accent} d="M10 17h28v12H10z" />
      <circle cx="17" cy="23" r="3" />
      <circle cx="31" cy="23" r="3" />
      <path d="M12 38v-4h24v4" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type DoodleName = keyof typeof icons;

export const Doodle = ({ name }: { name: DoodleName }) => (
  <svg aria-hidden="true" className={styles.doodle} viewBox="0 0 48 48">
    {icons[name]}
  </svg>
);
