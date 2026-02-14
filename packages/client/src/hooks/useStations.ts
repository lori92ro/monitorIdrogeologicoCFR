import { useQuery } from '@tanstack/react-query';
import { getStations } from '../api/stations';

export function useStations(params?: Record<string, string>) {
  return useQuery({
    queryKey: ['stations', params],
    queryFn: () => getStations(params),
  });
}
