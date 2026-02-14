import { useState, useEffect, useRef } from 'react';
import { useStations } from '../../hooks/useStations';
import { Link } from 'react-router-dom';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const { data } = useStations(
    query.length >= 2 ? { search: query } : undefined
  );

  const results = data?.stations?.slice(0, 8) ?? [];

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      <input
        type="text"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setIsOpen(e.target.value.length >= 2);
        }}
        onFocus={() => query.length >= 2 && setIsOpen(true)}
        placeholder="Cerca stazione..."
        className="w-full sm:w-64 px-3 py-1.5 text-sm border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
      />

      {isOpen && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-lg border border-gray-200 z-50 max-h-80 overflow-y-auto">
          {results.map((s: any) => (
            <Link
              key={`${s.station_id}-${s.sensor_type}`}
              to={`/station/${s.station_id}`}
              onClick={() => {
                setIsOpen(false);
                setQuery('');
              }}
              className="block px-3 py-2 hover:bg-gray-50 border-b border-gray-100 last:border-0"
            >
              <div className="text-sm font-medium text-gray-900">{s.name}</div>
              <div className="text-xs text-gray-500">
                {s.station_id} · {s.sensor_type?.toUpperCase()} · {s.comune} ({s.provincia})
              </div>
            </Link>
          ))}
        </div>
      )}

      {isOpen && query.length >= 2 && results.length === 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-lg border border-gray-200 z-50 p-3 text-sm text-gray-500 text-center">
          Nessun risultato per "{query}"
        </div>
      )}
    </div>
  );
}
