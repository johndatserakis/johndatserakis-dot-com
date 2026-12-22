import type { ReactNode } from 'react';

import styles from './About.module.scss';

const GITHUB_URL = 'https://github.com/johndatserakis';

const ExternalLink = ({ children, href }: { children: ReactNode; href: string }) => (
  <a href={href} rel="noopener noreferrer" target="_blank">
    {children}
  </a>
);

export const About = () => (
  <section aria-label="About" className={styles.about}>
    <p className={styles.lead}>
      I'm a Senior Software Engineer from Boston's North Shore, building things at{' '}
      <ExternalLink href="https://www.shopify.com/">Shopify</ExternalLink>.
    </p>
    <p>
      What I love most is creating interfaces people enjoy using. I also love open source. My code
      is on <ExternalLink href={GITHUB_URL}>GitHub</ExternalLink>, my development notes are on my{' '}
      <ExternalLink href="https://blog.johndatserakis.com">blog</ExternalLink>, and you're welcome
      to <ExternalLink href={`${GITHUB_URL}/johndatserakis-dot-com`}>fork this site</ExternalLink>.
    </p>
    <p>
      Want to connect, or need help with one of my apps? Find me on{' '}
      <ExternalLink href="https://www.linkedin.com/in/johndatserakis">LinkedIn</ExternalLink> or
      write to me at johndatserakis at gmail dot com.
    </p>
  </section>
);
