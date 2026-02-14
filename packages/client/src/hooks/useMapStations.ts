import { useQuery } from '@tanstack/react-query';
import { getMapStations } from '../api/map';

export function useMapStations(params?: Record<string, string>) {
  return useQuery({
    queryKey: ['map', 'stations', params],
    queryFn: () => getMapStations(params),
    refetchInterval: 5 * 60 * 1000,
  });
}
