import { Router } from 'express';
import { db } from '../config/database.js';
import { getAlertZonesGeoJSON, getMonitoredRiversGeoJSON } from '../services/geoService.js';

const router = Router();

// GET /api/map/stations — GeoJSON FeatureCollection with latest reading per station
router.get('/stations', async (req, res, next) => {
  try {
    const { type, provincia, zona } = req.query as Record<string, string | undefined>;

    // Subquery to get latest reading per station+sensor
    const latestReadings = db('readings')
      .select(db.raw('DISTINCT ON (station_id, sensor_type) *'))
      .orderByRaw('station_id, sensor_type, recorded_at DESC')
      .as('lr');

    let query = db('stations as s')
      .select(
        's.station_id',
        's.sensor_type',
        's.name',
        's.provincia',
        's.comune',
        's.sigla_zona',
        's.fiume',
        db.raw('ST_Y(s.location::geometry) as lat'),
        db.raw('ST_X(s.location::geometry) as lon'),
        'lr.value',
        'lr.color_code',
        'lr.alert_level',
        'lr.recorded_at'
      )
      .leftJoin(latestReadings, function () {
        this.on('s.station_id', '=', 'lr.station_id')
          .andOn('s.sensor_type', '=', 'lr.sensor_type');
      })
      .where('s.is_active', true);

    if (type) query = query.where('s.sensor_type', type);
    if (provincia) query = query.where('s.provincia', provincia);
    if (zona) query = query.where('s.sigla_zona', zona);

    const stations = await query;

    const geojson = {
      type: 'FeatureCollection',
      features: stations
        .filter((s: any) => s.lat != null && s.lon != null)
        .map((s: any) => ({
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [s.lon, s.lat],
          },
          properties: {
            station_id: s.station_id,
            sensor_type: s.sensor_type,
            name: s.name,
            provincia: s.provincia,
            comune: s.comune,
            sigla_zona: s.sigla_zona,
            fiume: s.fiume,
            value: s.value,
            color_code: s.color_code,
            alert_level: s.alert_level ?? 0,
            recorded_at: s.recorded_at,
          },
        })),
    };

    res.json(geojson);
  } catch (err) {
    next(err);
  }
});

// GET /api/map/alert-zones — GeoJSON FeatureCollection of alert zones
router.get('/alert-zones', async (_req, res, next) => {
  try {
    const geojson = await getAlertZonesGeoJSON();
    res.json(geojson);
  } catch (err) {
    next(err);
  }
});

// GET /api/map/rivers — GeoJSON FeatureCollection of monitored rivers
router.get('/rivers', async (_req, res, next) => {
  try {
    const geojson = await getMonitoredRiversGeoJSON();
    res.json(geojson);
  } catch (err) {
    next(err);
  }
});

export default router;
