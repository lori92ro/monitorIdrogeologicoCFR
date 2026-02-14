import { Router } from 'express';
import { db } from '../config/database.js';
import { getStations } from '../services/stationService.js';
import { getStationDetail } from '../services/stationDetailService.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const { type, provincia, zona, search } = req.query as Record<string, string | undefined>;
    const stations = await getStations({ type, provincia, zona, search });
    res.json({
      stations,
      total: stations.length,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/:stationId', async (req, res, next) => {
  try {
    const { stationId } = req.params;
    const station = await db('stations')
      .select(
        'id', 'station_id', 'sensor_type', 'name', 'provincia',
        'comune', 'sigla_zona', 'fiume',
        db.raw('ST_Y(location::geometry) as lat'),
        db.raw('ST_X(location::geometry) as lon'),
        'is_active', 'created_at', 'updated_at'
      )
      .where('station_id', stationId)
      .first();
    if (!station) {
      return res.status(404).json({ error: 'Station not found' });
    }
    res.json(station);
  } catch (err) {
    next(err);
  }
});

router.get('/:stationId/detail', async (req, res, next) => {
  try {
    const { stationId } = req.params;
    const detail = await getStationDetail(stationId);
    if (!detail) {
      return res.status(404).json({ error: 'Station detail not found' });
    }
    res.json(detail);
  } catch (err) {
    next(err);
  }
});

export default router;
