import { useFavorites } from '../hooks/useFavorites';
import { useReadings } from '../hooks/useReadings';
import StationCard from '../components/dashboard/StationCard';
import Loading from '../components/common/Loading';

export default function FavoritesPage() {
  const { favorites } = useFavorites();
  const { data, isLoading } = useReadings();

  const favoriteReadings = data?.readings.filter((r) =>
    favorites.has(r.station_id)
  ) ?? [];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Preferiti</h2>
        <p className="text-sm text-gray-500 mt-1">
          Le tue stazioni preferite
        </p>
      </div>

      {isLoading && <Loading message="Caricamento preferiti..." />}

      {!isLoading && favoriteReadings.length === 0 && (
        <div className="text-center py-16">
          <div className="text-4xl mb-4">{'\u2606'}</div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Nessun preferito</h3>
          <p className="text-gray-500">
            Aggiungi stazioni ai preferiti dalla dashboard o dalla mappa.
          </p>
        </div>
      )}

      {favoriteReadings.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {favoriteReadings.map((reading) => (
            <StationCard
              key={`${reading.station_id}-${reading.sensor_type}`}
              stationName={reading.station_name}
              stationId={reading.station_id}
              value={reading.value}
              sensorType={reading.sensor_type}
              alertLevel={reading.alert_level}
              fiume={reading.fiume ?? undefined}
              provincia={reading.provincia ?? undefined}
              comune={reading.comune ?? undefined}
            />
          ))}
        </div>
      )}
    </div>
  );
}
