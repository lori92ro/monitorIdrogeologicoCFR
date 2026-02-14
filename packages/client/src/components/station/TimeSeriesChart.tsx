import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';

interface ChartPoint {
  timestamp: string;
  value: number | null;
}

interface TimeSeriesChartProps {
  points: { timestamp: string; value: string | null }[];
  sensorType: string;
  alertThresholds?: { level1?: number; level2?: number };
}

function formatTimestamp(ts: string): string {
  const d = new Date(ts);
  return `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1).toString().padStart(2, '0')} ${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
}

function sensorUnit(sensorType: string): string {
  switch (sensorType) {
    case 'idro': return 'm';
    case 'pluvio': return 'mm';
    case 'termo': return '\u00B0C';
    case 'anemo': return 'km/h';
    case 'igro': return '%';
    case 'nivo': return 'cm';
    default: return '';
  }
}

function sensorColor(sensorType: string): string {
  switch (sensorType) {
    case 'idro': return '#2563eb';
    case 'pluvio': return '#0891b2';
    case 'termo': return '#dc2626';
    case 'anemo': return '#7c3aed';
    case 'igro': return '#059669';
    case 'nivo': return '#6b7280';
    default: return '#2563eb';
  }
}

export default function TimeSeriesChart({ points, sensorType, alertThresholds }: TimeSeriesChartProps) {
  const data: ChartPoint[] = points.map((p) => ({
    timestamp: p.timestamp,
    value: p.value !== null ? parseFloat(String(p.value)) : null,
  }));

  const unit = sensorUnit(sensorType);
  const color = sensorColor(sensorType);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">
        Serie temporale 48h ({unit})
      </h3>
      <ResponsiveContainer width="100%" height={350}>
        <LineChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="timestamp"
            tickFormatter={formatTimestamp}
            tick={{ fontSize: 11, fill: '#9ca3af' }}
            interval="preserveStartEnd"
            minTickGap={60}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#9ca3af' }}
            tickFormatter={(v) => `${v} ${unit}`}
            width={70}
          />
          <Tooltip
            labelFormatter={(label) => formatTimestamp(String(label))}
            formatter={(value: number) => [`${value?.toFixed(2)} ${unit}`, 'Valore']}
            contentStyle={{ fontSize: 12 }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={2}
            dot={false}
            connectNulls
          />
          {alertThresholds?.level1 && (
            <ReferenceLine
              y={alertThresholds.level1}
              stroke="#ff9900"
              strokeDasharray="5 5"
              label={{ value: `Allerta 1 (${alertThresholds.level1}${unit})`, fill: '#ff9900', fontSize: 11 }}
            />
          )}
          {alertThresholds?.level2 && (
            <ReferenceLine
              y={alertThresholds.level2}
              stroke="#cc0000"
              strokeDasharray="5 5"
              label={{ value: `Allerta 2 (${alertThresholds.level2}${unit})`, fill: '#cc0000', fontSize: 11 }}
            />
          )}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
