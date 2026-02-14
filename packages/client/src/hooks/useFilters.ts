import { useQuery } from '@tanstack/react-query';
import { getFilterProvinces, getFilterZones, getFilterRivers } from '../api/map';

export function useProvinces() {
  return useQuery({
    queryKey: ['filters', 'provinces'],
    queryFn: getFilterProvinces,
    staleTime: 30 * 60 * 1000,
  });
}

export function useZones() {
  return useQuery({
    queryKey: ['filters', 'zones'],
    queryFn: getFilterZones,
    staleTime: 30 * 60 * 1000,
  });
}

export function useRivers() {
  return useQuery({
    queryKey: ['filters', 'rivers'],
    queryFn: getFilterRivers,
    staleTime: 30 * 60 * 1000,
  });
}
