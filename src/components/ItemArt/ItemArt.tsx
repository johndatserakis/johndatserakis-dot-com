const artwork = import.meta.glob<string>('src/assets/items/*.svg', {
  eager: true,
  import: 'default',
  query: '?url',
});

export const getArtwork = (name: string) => artwork[`/src/assets/items/${name}.svg`];

interface ItemArtProps {
  className?: string;
  name: string;
}

export const ItemArt = ({ className, name }: ItemArtProps) => (
  <img alt="" className={className} decoding="async" src={getArtwork(name)} />
);
