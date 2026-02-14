import { fetchStationList } from '../services/cfrClient.js';
import { upsertStations } from '../services/stationService.js';

const SENSOR_TYPES = ['idro', 'pluvio', 'termo', 'anemo', 'igro', 'nivo'];

export async function syncStations(): Promise<void> {
  console.log('[JOB] syncStations: starting...');
  for (const type of SENSOR_TYPES) {
    try {
      const stations = await fetchStationList(type);
      const count = await upsertStations(stations, type);
      console.log(`[JOB] syncStations: upserted ${count} ${type.toUpperCase()} stations`);
    } catch (err) {
      console.error(`[JOB] syncStations: failed for ${type}`, err);
    }
  }
  console.log('[JOB] syncStations: complete');
}
