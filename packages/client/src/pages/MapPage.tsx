import { useMemo, useState } from 'react';
import StationMap from '../components/map/StationMap';
import MapLegend from '../components/map/MapLegend';
import GeolocationButton from '../components/map/GeolocationButton';
import FilterPanel from '../components/dashboard/FilterPanel';
import { useMapStations } from '../hooks/useMapStations';
import { useFilterStore } from '../store/filterStore';

export default function MapPage() {
  const { sensorType, provincia, zona } = useFilterStore();
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);

  const params = useMemo(() => {
    const p: Record<string, string> = {};
    if (sensorType) p.type = sensorType;
    if (provincia) p.provincia = provincia;
    if (zona) p.zona = zona;
    return p;
  }, [sensorType, provincia, zona]);

  const { data, isLoading } = useMapStations(params);

  return (
    <div className="flex flex-col h-[calc(100vh-56px)]">
      <div className="flex-1 relative">
        <StationMap data={data} isLoading={isLoading} userLocation={userLocation} />

        {/* Top-left: Filters */}
        <div className="absolute top-4 left-4 z-[1000] bg-white/95 rounded-lg shadow-md p-3 max-w-xs">
          <FilterPanel />
        </div>

        {/* Top-right: Station count */}
        {data && (
          <div className="absolute top-4 right-4 z-[1000] bg-white/90 rounded-lg px-3 py-1.5 shadow text-sm text-gray-600">
            {data.features.length} stazioni
          </div>
        )}

        {/* Bottom-left: Geolocation */}
        <div className="absolute bottom-4 left-4 z-[1000]">
          <GeolocationButton onLocate={(lat, lon) => setUserLocation([lat, lon])} />
        </div>

        {/* Bottom-right: Legend */}
        <div className="absolute bottom-4 right-4 z-[1000]">
          <MapLegend />
        </div>
      </div>
    </div>
  );
}
