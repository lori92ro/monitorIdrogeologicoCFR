import { useEffect, useRef } from 'react';
import L from 'leaflet';
import type { RiversGeoJSON } from '../../api/map';

interface RiverLayerProps {
  map: L.Map | null;
  data: RiversGeoJSON | undefined;
  visible: boolean;
}

export default function RiverLayer({ map, data, visible }: RiverLayerProps) {
  const layerRef = useRef<L.GeoJSON | null>(null);

  useEffect(() => {
    if (!map) return;

    if (layerRef.current) {
      map.removeLayer(layerRef.current);
      layerRef.current = null;
    }

    if (!visible || !data || !data.features.length) return;

    const layer = L.geoJSON(data as any, {
      style: () => ({
        color: '#2196f3',
        weight: 2.5,
        opacity: 0.7,
      }),
      onEachFeature: (feature, layer) => {
        const name = feature.properties?.river_name;
        if (name) {
          layer.bindTooltip(name, { sticky: true });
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
