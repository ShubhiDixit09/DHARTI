# SRS Chapter 22: Officer Workflow & Dynamic Ingestion Synchronization

## 1. System Requirement Overview
When an officer injects custom or real-world data (via Universal File Upload [.csv, .geojson, .json], Google Drive, live external REST APIs, or preset corridor files), the DHARTI platform must automatically calculate physical continuity (PCI), synchronize the physical Broken Highway ribbon, update the Evaluator Spotlight Strip, and render a 4-step actionable officer workflow console.

---

## 2. Functional Requirements

### FR-INGEST-SYNC-01: Centralized Corridor Normalizer & Synchronizer
- The system must provide `window.app.syncIngestedCorridor(metadata, parcels)`.
- Automatically synthesizes valid WKT boundary polygons if absent.
- Updates `window.dataStore.parcels`, `window.dataStore.project`, and bitemporal audit logs.
- Centrally notifies Leaflet map, dashboard charts, and physical ribbons.

### FR-INGEST-SYNC-02: Dynamic Physical Highway Ribbon
- The system must provide `window.projectTracker.updateHighwayRibbonFromParcels(p, parcels)`.
- Calculates continuous unsevered frontage from chainage 0.0 Km.
- Identifies the first critical bottleneck parcel, chainage span, and statutory stay reason.
- Derives dynamic milestone markers and asphalt road segments (paved, gap, and isolated islands).
- Automatically triggers on arbitrary or uploaded project IDs.

### FR-INGEST-SYNC-03: Active Ingested Dataset & Recommended Officer Workflow Console
- Prominently rendered in `#active-ingestion-guidance-container` at the top of the Cockpit.
- Displays active corridor name, chainage span, total parcels, continuous frontage (PCI), and statutory status.
- Provides 4 direct 1-click tactile action cards:
  1. **Step 1: Inspect GIS Cadastral Alignment** - Zooms map to the bottleneck parcel.
  2. **Step 2: Calculate Statutory Award (Sec 23)** - Opens Statutory Award Calculator with pre-selected parcel.
  3. **Step 3: Direct Citizen Grievance (Kisan Seva)** - Opens Kisan Seva Portal with landowner data pre-loaded.
  4. **Step 4: Unlock Contiguous Frontage (PCI 100%)** - Simulates statutory stay vacation and paves the ribbon to 100% PCI.

### FR-INGEST-SYNC-04: Non-Negotiable Compliance Invariants
- Zero em dashes (`\u2014` or `-`) allowed across the platform.
- Bitemporal audit trail maintained for all corridor synchronization events.
