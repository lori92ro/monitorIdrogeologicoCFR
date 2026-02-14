import { fetchApi } from './client';

export interface TimeSeriesResponse {
  station_id: string;
  sensor_type: string;
  points: { timestamp: string; value: string | null }[];
  total: number;
}

export interface StationDetailResponse {
  pluvio?: {
    date: string;
    [key: string]: string;
  };
  idro?: {
    date: string;
    value: string;
    id: string;
    other: string;
    hydro_model: string;
  };
  termo?: {
    date: string;
    value: string;
    id: string;
  };
}

export async function getTimeSeries(stationId: string, type: string = 'idro'): Promise<TimeSeriesResponse> {
  return fetchApi<TimeSeriesResponse>(`/timeseries/${stationId}?type=${type}`);
}

export async function getStationDetail(stationId: string): Promise<StationDetailResponse> {
  return fetchApi<StationDetailResponse>(`/stations/${stationId}/detail`);
}

export async function getStation(stationId: string) {
  return fetchApi<Record<string, any>>(`/stations/${stationId}`);
}
