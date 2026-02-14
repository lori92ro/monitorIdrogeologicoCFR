import { db } from '../config/database.js';
import type { CfrStation } from './cfrClient.js';

export async function upsertStations(stations: CfrStation[], sensorType: string): Promise<number> {
  let count = 0;

  for (const s of stations) {
    const lat = parseFloat(s.Lat);
    const lon = parseFloat(s.Lon);

    if (isNaN(lat) || isNaN(lon)) continue;

    await db.raw(`
      INSERT INTO stations (station_id, sensor_type, name, provincia, comune, sigla_zona, fiume, location)
      VALUES (?, ?, ?, ?, ?, ?, ?, ST_SetSRID(ST_MakePoint(?, ?), 4326))
      ON CONFLICT (station_id, sensor_type) DO UPDATE SET
        name = EXCLUDED.name,
        provincia = EXCLUDED.provincia,
        comune = EXCLUDED.comune,
        sigla_zona = EXCLUDED.sigla_zona,
        fiume = EXCLUDED.fiume,
        location = EXCLUDED.location,
        is_active = true,
        updated_at = NOW()
    `, [s.IDStazione, sensorType, s.Nome, s.Provincia, s.Comune, s.SiglaZona, s.Fiume, lon, lat]);

    count++;
  }

  return count;
}

export async function getStations(filters: {
  type?: string;
  provincia?: string;
  zona?: string;
  search?: string;
}) {
  let query = db('stations')
    .select(
      'id',
      'station_id',
      'sensor_type',
      'name',
      'provincia',
      'comune',
      'sigla_zona',
      'fiume',
      db.raw('ST_Y(location::geometry) as lat'),
      db.raw('ST_X(location::geometry) as lon'),
      'is_active',
      'created_at',
      'updated_at'
    )
    .where('is_active', true);

  if (filters.type) {
    query = query.where('sensor_type', filters.type);
  }
  if (filters.provincia) {
    query = query.where('provincia', filters.provincia);
  }
  if (filters.zona) {
    query = query.where('sigla_zona', filters.zona);
  }
  if (filters.search) {
    query = query.where(function () {
      this.whereILike('name', `%${filters.search}%`)
        .orWhereILike('fiume', `%${filters.search}%`)
        .orWhereILike('comune', `%${filters.search}%`);
    });
  }

  return query.orderBy('name');
}
