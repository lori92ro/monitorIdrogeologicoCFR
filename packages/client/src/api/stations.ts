import { fetchApi } from './client';
import type { StationsResponse } from '@monitor-idro/shared';

export async function getStations(params?: Record<string, string>): Promise<StationsResponse> {
  const query = params ? '?' + new URLSearchParams(params).toString() : '';
  return fetchApi<StationsResponse>(`/stations${query}`);
}
