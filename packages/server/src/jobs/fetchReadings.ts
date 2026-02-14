import { fetchLatestReadings } from '../services/cfrClient.js';
import { insertReadings } from '../services/readingService.js';

const SENSOR_TYPES = ['idro', 'pluvio', 'termo', 'anemo', 'igro', 'nivo'];

export async function fetchReadingsJob(): Promise<void> {
  console.log('[JOB] fetchReadings: starting...');
  for (const type of SENSOR_TYPES) {
    try {
      const result = await fetchLatestReadings(type);
      const recordedAt = new Date();
      const count = await insertReadings(result.data, type, recordedAt);
      console.log(`[JOB] fetchReadings: inserted ${count} ${type.toUpperCase()} readings`);
    } catch (err) {
      console.error(`[JOB] fetchReadings: failed for ${type}`, err);
    }
  }
  console.log('[JOB] fetchReadings: complete');
}
