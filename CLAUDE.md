# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Full-stack application for real-time hydrogeological monitoring of all sensor stations in Tuscany, Italy. Data sourced from the Tuscany Regional Functional Center (cfr.toscana.it). The original `index.html` (5 stations via iframes) is kept for reference; the full-stack app replaces it.

### Language
All UI text is in Italian. Code and comments in English.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite + TypeScript + Tailwind CSS |
| State | TanStack Query (server) + Zustand (UI/favorites) |
| Map | Leaflet + leaflet.markercluster + react-leaflet types |
| Charts | Recharts |
| Backend | Node.js + Express + TypeScript |
| Database | PostgreSQL 16 + PostGIS |
| Query builder | Knex |
| Scheduled jobs | node-cron |
| Container | Docker + Docker Compose |

## Development

```bash
docker compose up          # Start dev environment (postgres + server + client with HMR)
docker compose down        # Stop
docker compose up --build  # Rebuild after dependency changes
```

- Client: http://localhost:5173 (Vite dev server with HMR)
- Server: http://localhost:3001 (Express with tsx watch)
- DB: postgres://monitor:monitor_dev@localhost:5432/monitor_idro

### Production

```bash
POSTGRES_PASSWORD=secret docker compose -f docker-compose.prod.yml up --build -d
```

Nginx serves React static build on port 80, proxies `/api/` to Express.

## Project Structure

```
monitorIdrogeologicoCFR/
├── docker-compose.yml              # Dev (hot reload)
├── docker-compose.prod.yml         # Prod (nginx + multi-stage builds)
├── package.json                    # npm workspaces root
├── index.html                      # Original single-file app (legacy)
├── packages/
│   ├── shared/src/                 # Shared TypeScript types
│   │   └── types/                  # station.ts, reading.ts, api.ts
│   ├── server/
│   │   ├── Dockerfile.dev          # Dev (tsx watch)
│   │   ├── Dockerfile              # Prod (multi-stage)
│   │   └── src/
│   │       ├── index.ts            # Express app entry, migrations, initial sync
│   │       ├── config/             # database.ts (Knex), env.ts, knexfile.ts
│   │       ├── db/migrations/      # 5 Knex migrations (stations, readings, time_series, station_details, geo_tables)
│   │       ├── routes/             # health, stations, readings, timeseries, map, filters
│   │       ├── services/           # cfrClient, stationService, readingService, timeSeriesService, timeSeriesParser, stationDetailService, geoService
│   │       ├── jobs/               # scheduler, syncStations, fetchReadings, fetchGeoData, cleanupOldData
│   │       ├── middleware/         # errorHandler, logger
│   │       └── utils/              # colorParser
│   └── client/
│       ├── Dockerfile.dev          # Dev (Vite)
│       ├── Dockerfile              # Prod (multi-stage + nginx)
│       ├── nginx.conf              # SPA fallback + API proxy + gzip
│       └── src/
│           ├── App.tsx             # React Router: /map, /dashboard, /station/:id, /favorites
│           ├── api/                # client.ts, stations.ts, readings.ts, timeseries.ts, map.ts
│           ├── hooks/              # useStations, useReadings, useTimeSeries, useMapStations, useFavorites, useFilters, useGeoLayers
│           ├── store/              # filterStore.ts (Zustand: sensorType, provincia, zona, search)
│           ├── components/
│           │   ├── layout/         # Header (responsive + hamburger), Layout
│           │   ├── map/            # StationMap, MarkerPopup, MapLegend, GeolocationButton, AlertZoneLayer, RiverLayer
│           │   ├── dashboard/      # StationCard, SensorTypeTabs, FilterPanel, AlertBadge
│           │   ├── station/        # TimeSeriesChart, PluvioSummary, SensorReadings
│           │   └── common/         # SearchBar, FavoriteButton, RefreshTimer, Loading, ErrorBoundary
│           └── pages/              # MapPage, DashboardPage, StationDetailPage, FavoritesPage
```

## Data Source (cfr.toscana.it API)

| Endpoint | Data | Polling |
|----------|------|---------|
| `actions.php?action=list&type_gauge={type}` | Station list (GeoJSON FeatureCollection) | 6h |
| `actions.php?action={TYPE}` | Real-time readings (IDRO/PLUVIO/TERMO/ANEMO/IGRO/NIVO) | 5min |
| `actions.php?action=station&id={ID}` | Multi-sensor detail (JSON) | On-demand, 15min cache |
| `dettaglio.php?id={ID}&type={type}` | 48h time series (HTML with obfuscated JS arrays) | On-demand, 15min cache |

### Known API quirks

- **Station list** returns `{ type: "featureCollection", features: [...] }` — access `data.features`, not `data` directly.
- **TERMO/ANEMO/IGRO** readings endpoints often return empty responses — check for empty body before `JSON.parse`.
- **PostgreSQL DECIMAL** returns strings to Node.js (e.g., `"3.000"` not `3.0`) — always `parseFloat()` before `.toFixed()`.
- **Time series HTML** uses obfuscated variable names: `var edfbdeacdebd = new Array(); edfbdeacdebd[0] = new Array("70","13/02/2026 00.00","1.22","");` — regex in `timeSeriesParser.ts` handles this.
- **PLUVIO Nome** field contains embedded measurements: `"Stazione\r\n0.2 mm/15'"` — split on `\r\n`.
- **CFR date format**: `dd/mm/yyyy HH.mm` with CET timezone (UTC+1).
- **GeoServer WFS** is not publicly accessible (returns 404). The backend handles this gracefully.

## Database Schema

5 tables: `stations` (with PostGIS Point), `readings`, `time_series`, `station_details` (JSONB), `alert_zones` (MultiPolygon), `monitored_rivers` (MultiLineString). Migrations auto-run on server startup.

### Retention policy (daily cleanup at 3AM)
- `readings`: 30 days
- `time_series`: 7 days
- `station_details`: 7 days

## API Endpoints

```
GET /api/health                      — Health + DB status
GET /api/stations?type=&provincia=&zona=&search=  — Filtered station list
GET /api/stations/:stationId         — Single station metadata
GET /api/stations/:stationId/detail  — Multi-sensor detail (pluvio/idro/termo)
GET /api/readings/latest?type=       — Latest readings by sensor type
GET /api/timeseries/:stationId?type= — 48h time series
GET /api/map/stations?type=&provincia=&zona= — GeoJSON FeatureCollection with latest values
GET /api/map/alert-zones             — GeoJSON alert zone polygons
GET /api/map/rivers                  — GeoJSON monitored river lines
GET /api/filters/provinces           — Distinct province list
GET /api/filters/zones               — Distinct zone list
GET /api/filters/rivers              — Distinct river list
```

## Scheduled Jobs

| Job | Schedule | Description |
|-----|----------|-------------|
| syncStations | Every 6h | Sync all 6 sensor types from CFR station list |
| fetchReadings | Every 5min | Fetch latest readings for all sensor types |
| cleanupOldData | Daily 3:00 AM | Delete old readings/time_series/details |
| fetchGeoData | Daily 4:00 AM | Fetch alert zones + rivers from GeoServer WFS |

## Key Architectural Decisions

- **Knex raw SQL** for PostGIS functions (`ST_MakePoint`, `ST_AsGeoJSON`, `ST_Y`, `ST_X`).
- **MarkerPopup** uses inline styles (not Tailwind) because Leaflet popups render outside React's DOM tree.
- **Throttled CFR requests**: 500ms delay between requests via `cfrClient.ts` to avoid rate limiting.
- **On-demand caching**: time series and station details are fetched on first request, then cached for 15 minutes (delete-and-replace strategy).
- **Favorites** stored in Zustand with `localStorage` persistence (no backend needed).
- **Sensor types**: idro, pluvio, termo, anemo, igro, nivo — defined as enum in `packages/shared/src/types/station.ts`.
