# PACE Administrator Portal — v1.0

A React + Vite + TypeScript administrator frontend for PACE — Intelligent Transport & Fleet Management System. This repository is frontend-first: the API and realtime boundaries currently use a seeded, localStorage-persisted mock adapter. No backend, MongoDB, Socket.IO server, or FastAPI ML service is included.

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open the URL printed by Vite (normally http://localhost:5173).

**Demo login**
- Email: `admin@pace.demo`
- Password: `admin123`

## Build

```bash
npm run build
npm run preview
```

## Architecture

```text
src/
  app/                    # reserved app-level composition
  components/
    motion/               # reserved shared motion primitives
    three/                # reserved 3D scenes
    Layout.tsx            # admin shell and navigation
    UI.tsx                # shared panels, fields, badges, modals
    LiveMap.tsx           # Leaflet / OSM map
    TelemetryGlobe.tsx    # React Three Fiber login visualization
  data/mockSeed.ts        # synthetic Pakistan fleet seed records
  lib/format.ts           # PKR, PKT and freshness formatting
  pages/Pages.tsx         # all 12 portal modules and detail screens
  services/
    api/mockApi.ts        # persistent mock engine and REST endpoint map
    socket/mockSocket.ts  # realtime adapter boundary
  types/index.ts          # domain types
```

## Modules

1. Authentication and administrator route guard (`/login`)
2. KPI dashboard (`/dashboard`)
3. Live vehicle tracking (`/live-tracking`)
4. Fleet: drivers, vehicles, assignments (`/fleet`)
5. Trips and trip detail (`/trips`, `/trips/:id`)
6. Approval Center (`/approvals`)
7. Finance, profitability, advances and closure (`/finance`)
8. Reports and filtered CSV export (`/reports`)
9. ML advisory and alert review (`/ml-alerts`)
10. Notifications and audit log (`/notifications`, `/audit-log`)
11. Detection thresholds and settings (`/settings`)
12. Phase 2 operations (`/operations`)

## SRS governance represented in the mock adapter

- Five independent trip statuses are stored separately.
- A driver/vehicle cannot be selected for a new trip if inactive; active trip conflicts are rejected.
- Administrator-entered initial budgets are stored as approved; proposals and expenses use pending approvals.
- Reject and request-revision decisions require a written reason.
- Financial calculations count verified revenue and approved expenses only. Cash advances are excluded from expenses.
- Financial closure checks completed trip, approved budget, no pending approval items, and verified revenue or no-revenue state. Reopening requires a written reason.
- Score formula is `max(0, 100 - 5*speeding - 4*harsh_braking - 3*harsh_acceleration)` with configurable weights and score version.
- Live positions show Fresh (<=30s), Stale (30s–5m), Lost (>5m); tile failure can be demonstrated with coordinate fallback.
- ML alerts are advisory and never change approval status.
- PKR amounts and Asia/Karachi timestamps are used in presentation.

## API integration seam

`src/services/api/mockApi.ts` contains `apiEndpoints` with the SRS route groups and documents the adapter boundary. Replace the mock methods with `fetch`/Axios calls to the Express REST API while keeping UI components independent. Replace `src/services/socket/mockSocket.ts` with `socket.io-client`; retain polling fallback for disconnected realtime transport.

The current frontend does not claim a production-secure authentication implementation. The local demo login is intentionally a mock. Production must validate signed bearer tokens, enforce role/ownership on the server, hash passwords, validate every payload, and protect receipt access as required by the SRS.

## Demo controls

- Live tracking: simulate Socket disconnect/reconnect and map tile failure.
- Settings: change thresholds, scoring weights, receipt threshold and document reminder days.
- Approvals: inspect a receipt, approve/verify, reject with reason, request revision with reason.
- Finance: close an eligible completed trip or reopen with written reason.
- Reports: filter and export matching trip rows as CSV.
- Operations: add Phase 2 demonstration records.
- Browser localStorage key: `pace-admin-state-v1`. Clear this key to reset to the original seed. The `api.reset()` function also restores seed data.

## Important scope note

This is a frontend demonstration adapter. It does not perform real GPS collection, background tracking, production Socket.IO transport, backend-side authorization, real machine learning inference, or persistent database storage. Those remain backend/mobile/ML deliverables in the SRS.
