import { db } from '../config/database.js';

const CACHE_DURATION_MS = 15 * 60 * 1000;
const CFR_BASE = 'https://cfr.toscana.it/monitoraggio';

export interface StationDetail {
  pluvio?: {
    date: string;
    [key: string]: string;
  };
  idro?: {
    date: string;
    value: string;
    id: string;
    other: string;
    hydro_model: string;
  };
  termo?: {
    date: string;
    value: string;
    id: string;
  };
}

export async function getStationDetail(stationId: string): Promise<StationDetail | null> {
  // Check cache
  const cached = await db('station_details')
    .where({ station_id: stationId })
    .orderBy('fetched_at', 'desc')
    .first();

  if (cached && (Date.now() - new Date(cached.fetched_at).getTime()) < CACHE_DURATION_MS) {
    return cached.detail_data;
  }

  // Fetch fresh
  return fetchAndStoreDetail(stationId);
}

async function fetchAndStoreDetail(stationId: string): Promise<StationDetail | null> {
  try {
    const url = `${CFR_BASE}/actions.php?action=station&id=${stationId}`;
    const response = await fetch(url);
    const text = await response.text();

    if (!text || text.trim() === '') return null;

    const data = JSON.parse(text) as StationDetail;
    const now = new Date();

    // Upsert: delete old, insert fresh
    await db('station_details')
      .where({ station_id: stationId })
      .delete();

    await db('station_details').insert({
      station_id: stationId,
      detail_data: JSON.stringify(data),
      recorded_at: now,
      fetched_at: now,
    });

    return data;
  } catch (err) {
    console.error(`[stationDetail] Failed for ${stationId}:`, err);
    return null;
  }
}
