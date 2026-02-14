import { useFilterStore } from '../../store/filterStore';

const SENSOR_TYPES = [
  { id: 'idro', label: 'Idro', icon: '💧' },
  { id: 'pluvio', label: 'Pluvio', icon: '🌧' },
  { id: 'termo', label: 'Termo', icon: '🌡' },
  { id: 'anemo', label: 'Anemo', icon: '💨' },
  { id: 'igro', label: 'Igro', icon: '💦' },
  { id: 'nivo', label: 'Nivo', icon: '❄' },
];

export default function SensorTypeTabs() {
  const { sensorType, setSensorType } = useFilterStore();

  return (
    <div className="flex gap-1 flex-wrap">
      {SENSOR_TYPES.map((t) => (
        <button
          key={t.id}
          onClick={() => setSensorType(t.id)}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
            sensorType === t.id
              ? 'bg-primary-500 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          {t.icon} {t.label}
        </button>
      ))}
    </div>
  );
}
