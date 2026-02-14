import { useMemo, useState, useCallback } from 'react';
import L from 'leaflet';
import StationMap from '../components/map/StationMap';
import MapLegend from '../components/map/MapLegend';
import GeolocationButton from '../components/map/GeolocationButton';
import AlertZoneLayer from '../components/map/AlertZoneLayer';
import RiverLayer from '../components/map/RiverLayer';
import FilterPanel from '../components/dashboard/FilterPanel';
import { useMapStations } from '../hooks/useMapStations';
import { useAlertZones, useRivers } from '../hooks/useGeoLayers';
import { useFilterStore } from '../store/filterStore';

export default function MapPage() {
  const { sensorType, provincia, zona } = useFilterStore();
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [mapInstance, setMapInstance] = useState<L.Map | null>(null);
  const [showZones, setShowZones] = useState(false);
  const [showRivers, setShowRivers] = useState(false);

  const params = useMemo(() => {
    const p: Record<string, string> = {};
    if (sensorType) p.type = sensorType;
    if (provincia) p.provincia = provincia;
    if (zona) p.zona = zona;
    return p;
  }, [sensorType, provincia, zona]);

  const { data, isLoading } = useMapStations(params);
  const { data: zonesData } = useAlertZones(showZones);
  const { data: riversData } = useRivers(showRivers);

  const handleMapReady = useCallback((map: L.Map) => {
    setMapInstance(map);
  }, []);

  return (
    <div className="flex flex-col h-[calc(100vh-56px)]">
      <div className="flex-1 relative">
        <StationMap data={data} isLoading={isLoading} userLocation={userLocation} onMapReady={handleMapReady} />

        <AlertZoneLayer map={mapInstance} data={zonesData} visible={showZones} />
        <RiverLayer map={mapInstance} data={riversData} visible={showRivers} />

        {/* Top-left: Filters */}
        <div className="absolute top-4 left-4 z-[1000] bg-white/95 rounded-lg shadow-md p-3 max-w-xs">
          <FilterPanel />
          {/* Layer toggles */}
          <div className="mt-3 pt-3 border-t border-gray-200 flex flex-col gap-1.5">
            <label className="flex items-center gap-2 text-xs text-gray-600 cursor-pointer">
              <input
                type="checkbox"
                checked={showZones}
                onChange={(e) => setShowZones(e.target.checked)}
                className="rounded border-gray-300 text-primary-500 focus:ring-primary-500"
              />
              Zone allertamento
            </label>
            <label className="flex items-center gap-2 text-xs text-gray-600 cursor-pointer">
              <input
                type="checkbox"
                checked={showRivers}
                onChange={(e) => setShowRivers(e.target.checked)}
                className="rounded border-gray-300 text-primary-500 focus:ring-primary-500"
              />
              Fiumi monitorati
            </label>
          </div>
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
