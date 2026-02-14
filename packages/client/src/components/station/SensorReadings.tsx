interface SensorReadingsProps {
  idro?: { date: string; value: string };
  termo?: { date: string; value: string };
}

export default function SensorReadings({ idro, termo }: SensorReadingsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {idro && (
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">Livello idrometrico</h3>
          <div className="text-3xl font-bold text-blue-600">
            {idro.value && idro.value !== '' ? `${parseFloat(idro.value).toFixed(2)} m` : 'N/D'}
          </div>
          <p className="text-xs text-gray-400 mt-1">{idro.date}</p>
        </div>
      )}
      {termo && (
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">Temperatura</h3>
          <div className="text-3xl font-bold text-red-600">
            {termo.value && termo.value !== '' ? `${parseFloat(termo.value).toFixed(1)} \u00B0C` : 'N/D'}
          </div>
          <p className="text-xs text-gray-400 mt-1">{termo.date}</p>
        </div>
      )}
    </div>
  );
}
