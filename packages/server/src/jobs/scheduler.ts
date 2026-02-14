import cron from 'node-cron';
import { syncStations } from './syncStations.js';
import { fetchReadingsJob } from './fetchReadings.js';
import { cleanupOldData } from './cleanupOldData.js';
import { fetchGeoDataJob } from './fetchGeoData.js';

export function startScheduler(): void {
  console.log('[SCHEDULER] Starting scheduled jobs...');

  // Sync stations every 6 hours
  cron.schedule('0 */6 * * *', () => {
    syncStations();
  });

  // Fetch readings every 5 minutes
  cron.schedule('*/5 * * * *', () => {
    fetchReadingsJob();
  });

  // Cleanup old data daily at 3:00 AM
  cron.schedule('0 3 * * *', () => {
    cleanupOldData();
  });

  // Fetch geo data (alert zones + monitored rivers) daily at 4:00 AM
  cron.schedule('0 4 * * *', () => {
    fetchGeoDataJob();
  });

  console.log('[SCHEDULER] Jobs scheduled: syncStations (6h), fetchReadings (5min), cleanupOldData (daily 3AM), fetchGeoData (daily 4AM)');
}
