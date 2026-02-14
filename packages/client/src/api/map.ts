import { fetchApi } from './client';

export interface MapStation {
  type: 'Feature';
  geometry: {
    type: 'Point';
    coordinates: [number, number]; // [lon, lat]
  };
  properties: {
    station_id: string;
    sensor_type: string;
    name: string;
    provincia: string | null;
    comune: string | null;
    sigla_zona: string | null;
    fiume: string | null;
    value: number | null;
    color_code: string | null;
    alert_level: number;
    recorded_at: string | null;
  };
}

export interface MapGeoJSON {
  type: 'FeatureCollection';
  features: MapStation[];
}

export async function getMapStations(params?: Record<string, string>): Promise<MapGeoJSON> {
  const query = params ? '?' + new URLSearchParams(params).toString() : '';
  return fetchApi<MapGeoJSON>(`/map/stations${query}`);
}

export async function getFilterProvinces(): Promise<string[]> {
  return fetchApi<string[]>('/filters/provinces');
}

export async function getFilterZones(): Promise<string[]> {
  return fetchApi<string[]>('/filters/zones');
}

export async function getFilterRivers(): Promise<string[]> {
  return fetchApi<string[]>('/filters/rivers');
}
