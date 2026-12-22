import styles from './Saying.module.scss';

export const Saying = () => (
  <figure className={styles.note}>
    <blockquote>Early bird gets the worm, but the second mouse gets the cheese.</blockquote>
    <figcaption>My favorite saying</figcaption>
  </figure>
);
