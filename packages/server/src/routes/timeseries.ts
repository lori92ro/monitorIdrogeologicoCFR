import { Router } from 'express';
import { getTimeSeries } from '../services/timeSeriesService.js';

const router = Router();

// GET /api/timeseries/:stationId?type=idro
router.get('/:stationId', async (req, res, next) => {
  try {
    const { stationId } = req.params;
    const sensorType = (req.query.type as string) || 'idro';
    const points = await getTimeSeries(stationId, sensorType);
    res.json({
      station_id: stationId,
      sensor_type: sensorType,
      points,
      total: points.length,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
