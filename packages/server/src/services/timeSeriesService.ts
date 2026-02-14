import { db } from '../config/database.js';
import { parseTimeSeriesHtml } from './timeSeriesParser.js';

const CACHE_DURATION_MS = 15 * 60 * 1000; // 15 minutes
const CFR_BASE = 'https://cfr.toscana.it/monitoraggio';

/**
 * Get time series for a station. Uses on-demand fetch with 15-minute cache.
 */
export async function getTimeSeries(stationId: string, sensorType: string = 'idro') {
  // Check if we have recent data (within 15 min)
  const recent = await db('time_series')
    .where({ station_id: stationId, sensor_type: sensorType })
    .orderBy('fetched_at', 'desc')
    .first();

  const needsFetch = !recent ||
    (Date.now() - new Date(recent.fetched_at).getTime()) > CACHE_DURATION_MS;

  if (needsFetch) {
    await fetchAndStoreTimeSeries(stationId, sensorType);
  }

  // Return all points for this station, ordered by timestamp
  return db('time_series')
    .select('timestamp', 'value')
    .where({ station_id: stationId, sensor_type: sensorType })
    .orderBy('timestamp', 'asc');
}

async function fetchAndStoreTimeSeries(stationId: string, sensorType: string): Promise<void> {
  try {
    const url = `${CFR_BASE}/dettaglio.php?id=${stationId}&title=&type=${sensorType}`;
    const response = await fetch(url);
    const html = await response.text();

    const points = parseTimeSeriesHtml(html);
    if (points.length === 0) {
      console.warn(`[timeSeries] No data points parsed for ${stationId}`);
      return;
    }

    const now = new Date();

    // Delete old data for this station+sensor before inserting fresh
    await db('time_series')
      .where({ station_id: stationId, sensor_type: sensorType })
      .delete();

    // Insert in batches
    const rows = points.map((p) => ({
      station_id: stationId,
      sensor_type: sensorType,
      timestamp: p.timestamp,
      value: p.value,
      fetched_at: now,
    }));

    for (let i = 0; i < rows.length; i += 500) {
      await db('time_series').insert(rows.slice(i, i + 500));
    }

    console.log(`[timeSeries] Stored ${rows.length} points for ${stationId} (${sensorType})`);
  } catch (err) {
    console.error(`[timeSeries] Failed to fetch for ${stationId}:`, err);
  }
}
