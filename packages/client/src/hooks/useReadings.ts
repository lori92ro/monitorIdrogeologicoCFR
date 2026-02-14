import { useQuery } from '@tanstack/react-query';
import { getLatestReadings } from '../api/readings';

export function useReadings(type?: string) {
  return useQuery({
    queryKey: ['readings', 'latest', type],
    queryFn: () => getLatestReadings(type),
  });
}
