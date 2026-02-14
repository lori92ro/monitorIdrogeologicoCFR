import { useFavorites } from '../../hooks/useFavorites';

interface FavoriteButtonProps {
  stationId: string;
  size?: 'sm' | 'md';
}

export default function FavoriteButton({ stationId, size = 'md' }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(stationId);

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(stationId);
      }}
      className={`transition-colors ${
        size === 'sm' ? 'text-base' : 'text-xl'
      } ${active ? 'text-yellow-500' : 'text-gray-300 hover:text-yellow-400'}`}
      title={active ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
    >
      {active ? '\u2605' : '\u2606'}
    </button>
  );
}
