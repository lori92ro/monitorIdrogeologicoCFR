import { db } from '../config/database.js';

const GEOSERVER_BASE = 'https://cfr.toscana.it/geoserver/ows';
const FETCH_TIMEOUT = 30_000; // 30 seconds

interface GeoJSONFeature {
  type: 'Feature';
  geometry: Record<string, unknown>;
  properties: Record<string, unknown>;
}

interface GeoJSONFeatureCollection {
  type: 'FeatureCollection';
  features: GeoJSONFeature[];
}

async function fetchWFS(typeName: string): Promise<GeoJSONFeatureCollection> {
  const url = `${GEOSERVER_BASE}?service=WFS&version=1.0.0&request=GetFeature&typeName=${typeName}&outputFormat=application/json`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT);

  try {
    const response = await fetch(url, { signal: controller.signal });

    if (!response.ok) {
      throw new Error(`GeoServer responded with ${response.status} ${response.statusText}`);
    }

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('json')) {
      const text = await response.text();
      throw new Error(`GeoServer returned non-JSON response (${contentType}): ${text.substring(0, 200)}`);
    }

    const data = await response.json() as GeoJSONFeatureCollection;

    if (!data || data.type !== 'FeatureCollection' || !Array.isArray(data.features)) {
      throw new Error('GeoServer response is not a valid GeoJSON FeatureCollection');
    }

    return data;
  } finally {
    clearTimeout(timeout);
  }
}

export async function fetchAlertZones(): Promise<number> {
  const data = await fetchWFS('cfr:zone_allertamento');

  if (data.features.length === 0) {
    console.warn('[GEO] No alert zone features returned from GeoServer');
    return 0;
  }

  let count = 0;

  for (const feature of data.features) {
    const props = feature.properties || {};
    const zoneCode = String(props.zona || props.codice || props.ZONA || props.CODICE || `zone_${count}`);
    const zoneName = String(props.nome || props.descrizione || props.NOME || props.DESCRIZIONE || '');
    const geometryJson = JSON.stringify(feature.geometry);

    await db.raw(`
      INSERT INTO alert_zones (zone_code, zone_name, geometry, properties, updated_at)
      VALUES (?, ?, ST_SetSRID(ST_GeomFromGeoJSON(?), 4326), ?, NOW())
      ON CONFLICT (zone_code) DO UPDATE SET
        zone_name = EXCLUDED.zone_name,
        geometry = EXCLUDED.geometry,
        properties = EXCLUDED.properties,
        updated_at = NOW()
    `, [zoneCode, zoneName, geometryJson, JSON.stringify(props)]);

    count++;
  }

  return count;
}

export async function fetchMonitoredRivers(): Promise<number> {
  const data = await fetchWFS('cfr:corsi_acqua_monitorati');

  if (data.features.length === 0) {
    console.warn('[GEO] No monitored river features returned from GeoServer');
    return 0;
  }

  let count = 0;

  for (const feature of data.features) {
    const props = feature.properties || {};
    const riverName = String(props.nome || props.NOME || props.name || '');
    const segmentId = String(props.id || props.ID || props.cod_tratto || props.COD_TRATTO || `seg_${count}`);
    const geometryJson = JSON.stringify(feature.geometry);

    await db.raw(`
      INSERT INTO monitored_rivers (river_name, segment_id, geometry, properties, updated_at)
      VALUES (?, ?, ST_SetSRID(ST_GeomFromGeoJSON(?), 4326), ?, NOW())
      ON CONFLICT (segment_id) DO UPDATE SET
        river_name = EXCLUDED.river_name,
        geometry = EXCLUDED.geometry,
        properties = EXCLUDED.properties,
        updated_at = NOW()
    `, [riverName, segmentId, geometryJson, JSON.stringify(props)]);

    count++;
  }

  return count;
}

export async function getAlertZonesGeoJSON() {
  const rows = await db.raw(`
    SELECT
      zone_code,
      zone_name,
      ST_AsGeoJSON(geometry)::json AS geometry,
      properties
    FROM alert_zones
    ORDER BY zone_code
  `);

  return {
    type: 'FeatureCollection',
    features: rows.rows.map((row: any) => ({
      type: 'Feature',
      geometry: row.geometry,
      properties: {
        zone_code: row.zone_code,
        zone_name: row.zone_name,
        ...row.properties,
      },
    })),
  };
}

export async function getMonitoredRiversGeoJSON() {
  const rows = await db.raw(`
    SELECT
      river_name,
      segment_id,
      ST_AsGeoJSON(geometry)::json AS geometry,
      properties
    FROM monitored_rivers
    ORDER BY river_name
  `);

  return {
    type: 'FeatureCollection',
    features: rows.rows.map((row: any) => ({
      type: 'Feature',
      geometry: row.geometry,
      properties: {
        river_name: row.river_name,
        segment_id: row.segment_id,
        ...row.properties,
      },
    })),
  };
}
