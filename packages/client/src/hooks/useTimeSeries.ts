import { useQuery } from '@tanstack/react-query';
import { getTimeSeries, getStationDetail, getStation } from '../api/timeseries';

export function useTimeSeries(stationId: string, sensorType: string = 'idro') {
  return useQuery({
    queryKey: ['timeseries', stationId, sensorType],
    queryFn: () => getTimeSeries(stationId, sensorType),
    enabled: !!stationId,
  });
}

export function useStationDetail(stationId: string) {
  return useQuery({
    queryKey: ['station', 'detail', stationId],
    queryFn: () => getStationDetail(stationId),
    enabled: !!stationId,
  });
}

export function useStation(stationId: string) {
  return useQuery({
    queryKey: ['station', stationId],
    queryFn: () => getStation(stationId),
    enabled: !!stationId,
  });
}
