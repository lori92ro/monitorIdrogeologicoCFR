import { Link } from 'react-router-dom';
import AlertBadge from './AlertBadge';
import FavoriteButton from '../common/FavoriteButton';

interface StationCardProps {
  stationName: string;
  stationId: string;
  value: number | string | null;
  sensorType: string;
  alertLevel: number;
  fiume?: string;
  provincia?: string;
  comune?: string;
}

function formatValue(raw: number | string | null, sensorType: string): string {
  if (raw === null || raw === undefined) return '\u2014';
  const value = typeof raw === 'string' ? parseFloat(raw) : raw;
  if (isNaN(value)) return '\u2014';
  switch (sensorType) {
    case 'idro': return `${value.toFixed(2)} m`;
    case 'pluvio': return `${value.toFixed(1)} mm`;
    case 'termo': return `${value.toFixed(1)} \u00b0C`;
    case 'anemo': return `${value.toFixed(1)} km/h`;
    case 'igro': return `${value.toFixed(0)}%`;
    case 'nivo': return `${value.toFixed(0)} cm`;
    default: return `${value}`;
  }
}

export default function StationCard({
  stationName,
  stationId,
  value,
  sensorType,
  alertLevel,
  fiume,
  provincia,
  comune,
}: StationCardProps) {
  return (
    <Link
      to={`/station/${stationId}`}
      className={`block bg-white rounded-lg border shadow-sm p-4 hover:shadow-md transition-shadow ${
        alertLevel === 2 ? 'border-red-300 bg-red-50/30' :
        alertLevel === 1 ? 'border-orange-300 bg-orange-50/30' :
        'border-gray-200'
      }`}
    >
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-semibold text-sm text-gray-900 line-clamp-2 flex-1 mr-2">{stationName}</h3>
        <div className="flex items-center gap-1.5 shrink-0">
          <FavoriteButton stationId={stationId} size="sm" />
          <AlertBadge level={alertLevel} />
        </div>
      </div>

      <div className="text-2xl font-bold text-primary-500 mb-2">
        {formatValue(value, sensorType)}
      </div>

      <div className="text-xs text-gray-500 space-y-0.5">
        {fiume && <div>Fiume: {fiume}</div>}
        {comune && provincia && <div>{comune} ({provincia})</div>}
        <div className="font-mono text-gray-400">{stationId}</div>
      </div>
    </Link>
  );
}
