const CFR_BASE = 'https://cfr.toscana.it/monitoraggio';
const REQUEST_DELAY = 500; // ms between requests
let lastRequestTime = 0;

async function throttledFetch(url: string): Promise<Response> {
  const now = Date.now();
  const elapsed = now - lastRequestTime;
  if (elapsed < REQUEST_DELAY) {
    await new Promise((r) => setTimeout(r, REQUEST_DELAY - elapsed));
  }
  lastRequestTime = Date.now();

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`CFR API error: ${response.status} ${response.statusText} for ${url}`);
  }
  return response;
}

export interface CfrStation {
  IDStazione: string;
  Nome: string;
  Provincia: string;
  Comune: string;
  SiglaZona: string;
  Fiume: string;
  Lat: string;
  Lon: string;
}

export interface CfrReading {
  Lat: string;
  Lon: string;
  Valore: string;
  Colore: string;
  IDStazione: string;
  Nome: string;
}

export async function fetchStationList(sensorType: string): Promise<CfrStation[]> {
  const url = `${CFR_BASE}/actions.php?action=list&type_gauge=${sensorType}`;
  const response = await throttledFetch(url);
  const data = await response.json();
  // Response is a GeoJSON FeatureCollection: { type: "featureCollection", features: [...] }
  return data.features as CfrStation[];
}

export async function fetchLatestReadings(sensorType: string): Promise<{ data: CfrReading[]; meta: string }> {
  const url = `${CFR_BASE}/actions.php?action=${sensorType.toUpperCase()}`;
  const response = await throttledFetch(url);
  const text = await response.text();
  if (!text || text.trim() === '') {
    // Some sensor types return empty responses
    return { data: [], meta: '' };
  }
  const data = JSON.parse(text);
  // Response is: { data: [...], meta: "del 14/02/2026 12.55 (ora solare)" }
  return data;
}
