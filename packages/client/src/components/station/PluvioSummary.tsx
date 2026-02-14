interface PluvioData {
  date: string;
  [key: string]: string;
}

interface PluvioSummaryProps {
  data: PluvioData;
}

const CUM_FIELDS = [
  { key: 'CUM00', label: 'Cum. attuale' },
  { key: 'CUM01', label: '1h' },
  { key: 'CUM03', label: '3h' },
  { key: 'CUM06', label: '6h' },
  { key: 'CUM12', label: '12h' },
  { key: 'CUM24', label: '24h' },
  { key: 'CUM36', label: '36h' },
];

export default function PluvioSummary({ data }: PluvioSummaryProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">
        Pioggia cumulata
      </h3>
      <p className="text-xs text-gray-400 mb-3">{data.date}</p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {CUM_FIELDS.map(({ key, label }) => {
          const value = data[key];
          return (
            <div key={key} className="text-center p-2 bg-gray-50 rounded">
              <div className="text-xs text-gray-500 mb-1">{label}</div>
              <div className="text-lg font-bold text-cyan-700">
                {value && value !== '' ? `${parseFloat(value).toFixed(1)} mm` : '\u2014'}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
