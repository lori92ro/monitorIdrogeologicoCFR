import { useReadings } from '../hooks/useReadings';
import { useFilterStore } from '../store/filterStore';
import StationCard from '../components/dashboard/StationCard';
import FilterPanel from '../components/dashboard/FilterPanel';
import Loading from '../components/common/Loading';

const SENSOR_LABELS: Record<string, string> = {
  idro: 'idrometriche',
  pluvio: 'pluviometriche',
  termo: 'termometriche',
  anemo: 'anemometriche',
  igro: 'igrometriche',
  nivo: 'nivometriche',
};

export default function DashboardPage() {
  const { sensorType } = useFilterStore();
  const { data, isLoading, error } = useReadings(sensorType);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
            <p className="text-sm text-gray-500 mt-1">
              Stazioni {SENSOR_LABELS[sensorType] || sensorType} — dati in tempo reale
            </p>
          </div>
          {data && (
            <span className="text-sm text-gray-400">
              {data.total} stazioni
            </span>
          )}
        </div>
        <FilterPanel />
      </div>

      {isLoading && <Loading message="Caricamento stazioni..." />}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          Errore nel caricamento dei dati: {(error as Error).message}
        </div>
      )}

      {data && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {data.readings.map((reading) => (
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

      {data && data.readings.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          Nessuna stazione trovata. I dati verranno sincronizzati a breve.
        </div>
      )}
    </div>
  );
}
