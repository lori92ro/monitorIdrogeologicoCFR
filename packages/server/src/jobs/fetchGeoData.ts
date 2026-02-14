import { fetchAlertZones, fetchMonitoredRivers } from '../services/geoService.js';

export async function fetchGeoDataJob(): Promise<void> {
  console.log('[JOB] fetchGeoData: starting...');

  try {
    const zonesCount = await fetchAlertZones();
    console.log(`[JOB] fetchGeoData: upserted ${zonesCount} alert zones`);
  } catch (err) {
    console.error('[JOB] fetchGeoData: failed to fetch alert zones', err);
  }

  try {
    const riversCount = await fetchMonitoredRivers();
    console.log(`[JOB] fetchGeoData: upserted ${riversCount} monitored rivers`);
  } catch (err) {
    console.error('[JOB] fetchGeoData: failed to fetch monitored rivers', err);
  }

  console.log('[JOB] fetchGeoData: complete');
}
