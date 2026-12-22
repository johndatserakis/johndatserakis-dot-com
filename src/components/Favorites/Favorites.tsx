import styles from './Favorites.module.scss';

const favorites = [
  'The Smiths',
  'Morrissey',
  'Resident Evil',
  'The Wire',
  'Animal Farm',
  'The Fountainhead',
];

interface FavoritesProps {
  isWatched: boolean;
  onToggleWatched: () => void;
}

export const Favorites = ({ isWatched, onToggleWatched }: FavoritesProps) => (
  <section aria-labelledby="favorites-title" className={styles.favorites}>
    <h2 id="favorites-title">Favorites</h2>
    <p>I will talk about any of these things at length 😄</p>
    <ul>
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
);
