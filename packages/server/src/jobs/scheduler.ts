import cron from 'node-cron';
import { syncStations } from './syncStations.js';
import { fetchReadingsJob } from './fetchReadings.js';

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

  console.log('[SCHEDULER] Jobs scheduled: syncStations (6h), fetchReadings (5min)');
}
