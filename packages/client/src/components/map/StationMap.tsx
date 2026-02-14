import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
import 'leaflet.markercluster';
import type { MapGeoJSON, MapStation } from '../../api/map';
import { createRoot } from 'react-dom/client';
import MarkerPopup from './MarkerPopup';

function alertToColor(level: number): string {
  if (level === 2) return '#cc0000';
  if (level === 1) return '#ff9900';
  return '#22c55e';
}

interface StationMapProps {
  data: MapGeoJSON | undefined;
  isLoading: boolean;
  userLocation?: [number, number] | null;
  onMapReady?: (map: L.Map) => void;
}

export default function StationMap({ data, isLoading, userLocation, onMapReady }: StationMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const clusterRef = useRef<L.MarkerClusterGroup | null>(null);

  // Initialize map once
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current).setView([43.35, 11.3], 8);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    mapRef.current = map;
    onMapReady?.(map);

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Pan to user location when geolocation is triggered
  useEffect(() => {
    if (mapRef.current && userLocation) {
      mapRef.current.setView(userLocation, 12);
    }
  }, [userLocation]);

  // Update markers when data changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !data) return;

    // Remove old cluster
    if (clusterRef.current) {
      map.removeLayer(clusterRef.current);
    }

    const cluster = (L as any).markerClusterGroup({
      maxClusterRadius: 40,
      spiderfyOnMaxZoom: true,
      showCoverageOnHover: false,
    });

    data.features.forEach((feature: MapStation) => {
      const [lon, lat] = feature.geometry.coordinates;
      const alertLevel = feature.properties.alert_level ?? 0;
      const color = alertToColor(alertLevel);

      const marker = L.circleMarker([lat, lon], {
        radius: 7,
        fillColor: color,
        color: '#fff',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.85,
      });

      // Create popup with React component
      const popupDiv = document.createElement('div');
      const root = createRoot(popupDiv);
      root.render(<MarkerPopup feature={feature} />);
      marker.bindPopup(popupDiv, { maxWidth: 300 });

      cluster.addLayer(marker);
    });

    map.addLayer(cluster);
    clusterRef.current = cluster;
  }, [data]);

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainerRef} className="w-full h-full" />
      {isLoading && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white/90 rounded-full px-4 py-2 shadow text-sm text-gray-600 z-[1000]">
          Caricamento stazioni...
        </div>
      )}
    </div>
  );
}
