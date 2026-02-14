const LEGEND_ITEMS = [
  { color: '#22c55e', label: 'Normale' },
  { color: '#ff9900', label: 'Allerta 1' },
  { color: '#cc0000', label: 'Allerta 2' },
  { color: '#9ca3af', label: 'Nessun dato' },
];

export default function MapLegend() {
  return (
    <div className="bg-white rounded-lg shadow-md p-3 text-sm">
      <h4 className="font-semibold mb-2 text-gray-700">Legenda</h4>
      <div className="space-y-1">
        {LEGEND_ITEMS.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full inline-block border border-gray-300"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-gray-600">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
