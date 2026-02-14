import { useEffect, useRef } from 'react';
import L from 'leaflet';
import type { AlertZonesGeoJSON } from '../../api/map';

interface AlertZoneLayerProps {
  map: L.Map | null;
  data: AlertZonesGeoJSON | undefined;
  visible: boolean;
}

const ZONE_COLORS: Record<string, string> = {
  A1: '#a3d977', A2: '#66bb6a', A3: '#388e3c', A4: '#1b5e20',
  B1: '#64b5f6', B2: '#1e88e5', B3: '#0d47a1',
  C1: '#ffb74d', C2: '#ef6c00', C3: '#bf360c',
  D1: '#ce93d8', D2: '#8e24aa',
  E1: '#ef5350', E2: '#b71c1c',
};

export default function AlertZoneLayer({ map, data, visible }: AlertZoneLayerProps) {
  const layerRef = useRef<L.GeoJSON | null>(null);

  useEffect(() => {
    if (!map) return;

    if (layerRef.current) {
      map.removeLayer(layerRef.current);
      layerRef.current = null;
    }

    if (!visible || !data || !data.features.length) return;

    const layer = L.geoJSON(data as any, {
      style: (feature) => {
        const code = feature?.properties?.zone_code || '';
        return {
          color: ZONE_COLORS[code] || '#999',
          weight: 2,
          opacity: 0.7,
          fillOpacity: 0.15,
        };
      },
      onEachFeature: (feature, layer) => {
        const p = feature.properties;
        if (p?.zone_name || p?.zone_code) {
          layer.bindTooltip(`${p.zone_code} — ${p.zone_name || ''}`, { sticky: true });
        }
      },
    });

    layer.addTo(map);
    layerRef.current = layer;

    return () => {
      if (layerRef.current) {
        map.removeLayer(layerRef.current);
        layerRef.current = null;
      }
    };
  }, [map, data, visible]);

  return null;
}
