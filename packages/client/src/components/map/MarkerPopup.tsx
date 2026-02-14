import type { MapStation } from '../../api/map';

function formatValue(raw: number | string | null, sensorType: string): string {
  if (raw === null || raw === undefined) return 'N/D';
  const value = typeof raw === 'string' ? parseFloat(raw) : raw;
  if (isNaN(value)) return 'N/D';
  switch (sensorType) {
    case 'idro': return `${value.toFixed(2)} m`;
    case 'pluvio': return `${value.toFixed(1)} mm`;
    case 'termo': return `${value.toFixed(1)} °C`;
    case 'anemo': return `${value.toFixed(1)} km/h`;
    case 'igro': return `${value.toFixed(0)}%`;
    case 'nivo': return `${value.toFixed(0)} cm`;
    default: return `${value}`;
  }
}

function alertColor(level: number): string {
  if (level === 2) return '#cc0000';
  if (level === 1) return '#ff9900';
  return '#22c55e';
}

interface MarkerPopupProps {
  feature: MapStation;
}

export default function MarkerPopup({ feature }: MarkerPopupProps) {
  const p = feature.properties;
  return (
    <div style={{ minWidth: 200, fontFamily: 'system-ui, sans-serif' }}>
      <div style={{ fontWeight: 'bold', fontSize: 14, marginBottom: 4 }}>{p.name}</div>
      <div style={{ fontSize: 18, fontWeight: 'bold', color: alertColor(p.alert_level), marginBottom: 4 }}>
        {formatValue(p.value, p.sensor_type)}
      </div>
      <div style={{ fontSize: 12, color: '#6b7280', lineHeight: 1.5 }}>
        {p.fiume && <div>Fiume: {p.fiume}</div>}
        {p.comune && p.provincia && <div>{p.comune} ({p.provincia})</div>}
        {p.sigla_zona && <div>Zona: {p.sigla_zona}</div>}
        <div style={{ fontFamily: 'monospace', color: '#9ca3af' }}>{p.station_id}</div>
        <div style={{ color: '#9ca3af' }}>{p.sensor_type.toUpperCase()}</div>
      </div>
    </div>
  );
}
