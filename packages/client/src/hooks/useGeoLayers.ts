import { useQuery } from '@tanstack/react-query';
import { fetchAlertZones, fetchRivers } from '../api/map';

export function useAlertZones(enabled: boolean) {
  return useQuery({
    queryKey: ['alertZones'],
    queryFn: fetchAlertZones,
    staleTime: 24 * 60 * 60 * 1000, // 24h
    enabled,
  });
}

export function useRivers(enabled: boolean) {
  return useQuery({
    queryKey: ['rivers'],
    queryFn: fetchRivers,
    staleTime: 24 * 60 * 60 * 1000,
    enabled,
  });
}
