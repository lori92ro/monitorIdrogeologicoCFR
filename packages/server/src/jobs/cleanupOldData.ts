import { db } from '../config/database.js';

export async function cleanupOldData() {
  console.log('[CLEANUP] Starting data retention cleanup...');

  // Delete readings older than 30 days
  const readingsDeleted = await db('readings')
    .where('recorded_at', '<', db.raw("NOW() - INTERVAL '30 days'"))
    .del();
  console.log(`[CLEANUP] Deleted ${readingsDeleted} old readings (>30 days)`);

  // Delete time_series older than 7 days
  const timeSeriesDeleted = await db('time_series')
    .where('fetched_at', '<', db.raw("NOW() - INTERVAL '7 days'"))
    .del();
  console.log(`[CLEANUP] Deleted ${timeSeriesDeleted} old time_series (>7 days)`);

  // Delete station_details older than 7 days
  const detailsDeleted = await db('station_details')
    .where('fetched_at', '<', db.raw("NOW() - INTERVAL '7 days'"))
    .del();
  console.log(`[CLEANUP] Deleted ${detailsDeleted} old station_details (>7 days)`);

  console.log('[CLEANUP] Data retention cleanup complete');
}
