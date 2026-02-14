export interface HealthResponse {
  status: 'ok' | 'error';
  db: 'connected' | 'disconnected';
  timestamp: string;
}

export interface StationsResponse {
  stations: Record<string, unknown>[];
  total: number;
}

export interface StationParams {
  type?: string;
  provincia?: string;
  zona?: string;
  search?: string;
}

export interface ReadingWithStation {
  id: number;
  station_id: string;
  sensor_type: string;
  value: number | null;
  color_code: string | null;
  alert_level: number;
  recorded_at: string;
  fetched_at: string;
  station_name: string;
  provincia: string | null;
  comune: string | null;
  fiume: string | null;
  lat: number | null;
  lon: number | null;
}

export interface ReadingsLatestResponse {
  readings: ReadingWithStation[];
  total: number;
}
