import { useFilterStore } from '../../store/filterStore';
import { useProvinces, useZones } from '../../hooks/useFilters';
import SensorTypeTabs from './SensorTypeTabs';

export default function FilterPanel() {
  const { provincia, zona, setProvincia, setZona, reset } = useFilterStore();
  const { data: provinces } = useProvinces();
  const { data: zones } = useZones();

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0">
        <SensorTypeTabs />
      </div>

      <div className="flex flex-col sm:flex-row flex-wrap gap-3">
        <select
          value={provincia}
          onChange={(e) => setProvincia(e.target.value)}
          className="w-full sm:w-auto border border-gray-300 rounded-md px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="">Tutte le province</option>
          {provinces?.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>

        <select
          value={zona}
          onChange={(e) => setZona(e.target.value)}
          className="w-full sm:w-auto border border-gray-300 rounded-md px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="">Tutte le zone</option>
          {zones?.map((z) => (
            <option key={z} value={z}>{z}</option>
          ))}
        </select>

        {(provincia || zona) && (
          <button
            onClick={reset}
            className="text-sm text-gray-500 hover:text-gray-700 underline"
          >
            Reset filtri
          </button>
        )}
      </div>
    </div>
  );
}
