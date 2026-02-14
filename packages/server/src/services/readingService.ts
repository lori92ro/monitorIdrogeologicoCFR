import { db } from '../config/database.js';
import type { CfrReading } from './cfrClient.js';
import { parseAlertLevel } from '../utils/colorParser.js';

export async function insertReadings(
  readings: CfrReading[],
  sensorType: string,
  recordedAt: Date
): Promise<number> {
  let count = 0;

  // Check which station_ids exist
  const existingStations = await db('stations')
    .select('station_id')
    .where('sensor_type', sensorType)
    .then((rows) => new Set(rows.map((r) => r.station_id)));

  const rows = readings
    .filter((r) => existingStations.has(r.IDStazione))
    .map((r) => ({
      station_id: r.IDStazione,
      sensor_type: sensorType,
      value: r.Valore === '' || r.Valore === null ? null : parseFloat(r.Valore),
      color_code: r.Colore || null,
      alert_level: parseAlertLevel(r.Colore),
      recorded_at: recordedAt,
    }));

  if (rows.length > 0) {
    // Insert in batches of 500
    for (let i = 0; i < rows.length; i += 500) {
      const batch = rows.slice(i, i + 500);
      await db('readings').insert(batch);
      count += batch.length;
    }
  }

  return count;
}

export async function getLatestReadings(sensorType?: string) {
  let query = db('readings as r')
    .select(
      'r.id',
      'r.station_id',
      'r.sensor_type',
      'r.value',
      'r.color_code',
      'r.alert_level',
      'r.recorded_at',
      'r.fetched_at',
      's.name as station_name',
      's.provincia',
      's.comune',
      's.fiume',
      db.raw('ST_Y(s.location::geometry) as lat'),
      db.raw('ST_X(s.location::geometry) as lon')
    )
    .join('stations as s', function () {
      this.on('r.station_id', '=', 's.station_id')
        .andOn('r.sensor_type', '=', 's.sensor_type');
    })
    .whereIn('r.id', function () {
      this.select(db.raw('DISTINCT ON (station_id, sensor_type) id'))
        .from('readings')
        .orderByRaw('station_id, sensor_type, recorded_at DESC');
    });

  if (sensorType) {
    query = query.where('r.sensor_type', sensorType);
  }

  return query.orderBy('r.alert_level', 'desc').orderBy('s.name');
}
