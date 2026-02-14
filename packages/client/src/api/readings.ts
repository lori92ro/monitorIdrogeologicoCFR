import { fetchApi } from './client';
import type { ReadingsLatestResponse } from '@monitor-idro/shared';

export async function getLatestReadings(type?: string): Promise<ReadingsLatestResponse> {
  const query = type ? `?type=${type}` : '';
  return fetchApi<ReadingsLatestResponse>(`/readings/latest${query}`);
}
