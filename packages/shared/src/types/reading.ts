import { SensorType } from './station';

export interface Reading {
  id: number;
  stationId: string;
  sensorType: SensorType;
  value: number | null;
  colorCode?: string;
  alertLevel: number; // 0=normal, 1=warning, 2=critical
  recordedAt: string;
  fetchedAt: string;
}

export interface TimeSeriesPoint {
  timestamp: string;
  value: number | null;
}

export interface TimeSeries {
  stationId: string;
  sensorType: SensorType;
  points: TimeSeriesPoint[];
}
