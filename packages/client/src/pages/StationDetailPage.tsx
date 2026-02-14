import { useParams, Link } from 'react-router-dom';
import { useStation, useStationDetail, useTimeSeries } from '../hooks/useTimeSeries';
import TimeSeriesChart from '../components/station/TimeSeriesChart';
import PluvioSummary from '../components/station/PluvioSummary';
import SensorReadings from '../components/station/SensorReadings';
import Loading from '../components/common/Loading';
import FavoriteButton from '../components/common/FavoriteButton';

export default function StationDetailPage() {
  const { stationId } = useParams<{ stationId: string }>();
  const { data: station, isLoading: stationLoading } = useStation(stationId!);
  const { data: detail } = useStationDetail(stationId!);
  const { data: timeSeries, isLoading: tsLoading } = useTimeSeries(stationId!, 'idro');

  if (stationLoading) return <Loading message="Caricamento stazione..." />;

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      {/* Back link */}
      <Link to="/map" className="text-sm text-primary-500 hover:underline mb-4 inline-block">
        &larr; Torna alla mappa
      </Link>

      {/* Station header */}
      {station && (
        <div className="mb-6">
          <div className="flex items-start justify-between">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900">{station.name}</h2>
            <FavoriteButton stationId={stationId!} />
          </div>
          <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-500">
            <span className="font-mono bg-gray-100 px-2 py-0.5 rounded">{stationId}</span>
            {station.fiume && <span>Fiume: {station.fiume}</span>}
            {station.comune && station.provincia && (
              <span>{station.comune} ({station.provincia})</span>
            )}
            {station.sigla_zona && <span>Zona: {station.sigla_zona}</span>}
          </div>
        </div>
      )}

      <div className="space-y-6">
        {/* Current sensor readings */}
        {detail && (
          <SensorReadings idro={detail.idro} termo={detail.termo} />
        )}

        {/* Pluvio cumulated */}
        {detail?.pluvio && <PluvioSummary data={detail.pluvio} />}

        {/* Time series chart */}
        {tsLoading && <Loading message="Caricamento serie temporale..." />}
        {timeSeries && timeSeries.points.length > 0 && (
          <TimeSeriesChart
            points={timeSeries.points}
            sensorType={timeSeries.sensor_type}
          />
        )}
        {timeSeries && timeSeries.points.length === 0 && (
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center text-gray-500">
            Nessun dato disponibile per la serie temporale.
          </div>
        )}
      </div>
    </div>
  );
}
