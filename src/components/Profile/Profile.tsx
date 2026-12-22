import type { ReactNode } from 'react';

import portrait from 'src/assets/john-datserakis.webp';
import { Logo } from 'src/components/Logo/Logo';

import styles from './Profile.module.scss';

const GITHUB_URL = 'https://github.com/johndatserakis';

const favorites = [
  'The Smiths',
  'Morrissey',
  'Resident Evil',
  'The Wire',
  'Animal Farm',
  'The Fountainhead',
];

const ExternalLink = ({ children, href }: { children: ReactNode; href: string }) => (
  <a href={href} rel="noopener noreferrer" target="_blank">
    {children}
  </a>
);

interface ProfileProps {
  isWatched: boolean;
  onToggleWatched: () => void;
}

export const Profile = ({ isWatched, onToggleWatched }: ProfileProps) => (
  <div className={styles.profile}>
    <header className={styles.header}>
      <div className={styles.photo}>
        <img
          alt="John Datserakis smiling in glasses and a Morrissey T-shirt"
          fetchPriority="high"
          height={400}
          src={portrait}
          width={400}
        />
      </div>
      <div>
        <Logo className={styles.logo} />
        <h1>John Datserakis</h1>
      </div>
    </header>

    <section aria-label="About" className={styles.about}>
      <p className={styles.lead}>
        I'm a Senior Software Engineer from Boston's North Shore, building things at{' '}
        <ExternalLink href="https://www.shopify.com/">Shopify</ExternalLink>.
      </p>
      <p>
        What I love most is creating interfaces people enjoy using. I also love open source. My code
        is on <ExternalLink href={GITHUB_URL}>GitHub</ExternalLink>, my development notes are on my{' '}
        <ExternalLink href="https://blog.johndatserakis.com">blog</ExternalLink>, and you're welcome
        to <ExternalLink href={`${GITHUB_URL}/johndatserakis-dot-com`}>fork this site</ExternalLink>
        .
      </p>
      <p>
        Want to connect, or need help with one of my apps? Find me on{' '}
        <ExternalLink href="https://www.linkedin.com/in/johndatserakis">LinkedIn</ExternalLink> or
        write to me at johndatserakis at gmail dot com.
      </p>
    </section>

    <section aria-labelledby="favorites-title">
      <h2 id="favorites-title">Favorites</h2>
      <p>I will talk about any of these things at length 😄</p>
      <ul className={styles.favorites}>
        {favorites.map((favorite) => (
          <li key={favorite}>{favorite}</li>
        ))}
        <li>
          <button aria-pressed={isWatched} onClick={onToggleWatched} type="button">
            1984
          </button>
        </li>
      </ul>
    </section>

    <figure className={styles.sticky}>
      <blockquote>Early bird gets the worm, but the second mouse gets the cheese.</blockquote>
      <figcaption>My favorite saying</figcaption>
    </figure>
  </div>
);
