import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import { db } from './config/database.js';
import { logger } from './middleware/logger.js';
import { errorHandler } from './middleware/errorHandler.js';
import healthRouter from './routes/health.js';
import stationsRouter from './routes/stations.js';
import readingsRouter from './routes/readings.js';
import timeseriesRouter from './routes/timeseries.js';
import mapRouter from './routes/map.js';
import filtersRouter from './routes/filters.js';
import { startScheduler } from './jobs/scheduler.js';
import { syncStations } from './jobs/syncStations.js';
import { fetchReadingsJob } from './jobs/fetchReadings.js';
import { fetchGeoDataJob } from './jobs/fetchGeoData.js';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(logger);

// Routes
app.use('/api/health', healthRouter);
app.use('/api/stations', stationsRouter);
app.use('/api/readings', readingsRouter);
app.use('/api/timeseries', timeseriesRouter);
app.use('/api/map', mapRouter);
app.use('/api/filters', filtersRouter);

// Error handler (must be last)
app.use(errorHandler);

async function start() {
  try {
    // Test DB connection
    await db.raw('SELECT 1');
    console.log('[DB] Connected to PostgreSQL');

    // Run migrations
    await db.migrate.latest({
      directory: './packages/server/src/db/migrations',
      extension: 'ts',
    });
    console.log('[DB] Migrations complete');

    // Initial data sync
    console.log('[INIT] Running initial station sync...');
    await syncStations();
    await fetchReadingsJob();
    await fetchGeoDataJob();

    // Start cron scheduler
    startScheduler();

    // Start server
    app.listen(env.port, () => {
      console.log(`[SERVER] Running on port ${env.port} (${env.nodeEnv})`);
    });
  } catch (err) {
    console.error('[FATAL] Failed to start server:', err);
    process.exit(1);
  }
}

start();
