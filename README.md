# Forma CDE — BIM drawing management demo

A dependency-free interactive website based on the supplied four-state Common Data Environment flow. All names, project data, drawings and issue codes are illustrative.

## Open the demo
Extract the ZIP and open `index.html` in a current Chrome, Edge, Firefox or Safari browser. No build, installation, account or backend is required. You can also deploy the folder to any static website host. Optional Google Fonts fall back to system fonts when offline.

## Features
- Searchable register with discipline/status filters and four CDE state filters.
- Role-specific interface access, discipline-private WIP, Shared coordination/QS and construction-safe Published/A1 access.
- Add documents and optionally attach a local file (up to 25 MB). Bytes remain in browser memory, downloadable in the same session; no parsing or server upload.
- Discipline authoring check and release from WIP to Shared (S1 or S2).
- BIM Coordinator quality/coordination readiness checks, followed by Project Approver sign-off and publication (A1 construction or A2 tender).
- Locked formal issues and downloadable transmittal text records created at publication.
- New WIP revisions from Published; prior Published issue stays current until replacement is approved, then is automatically archived.
- Read-only revision archive, state-change history and role-filtered activity trail.
- CSV register export and JSON transmittal export.
- Sample 2D SVG preview and download, explicitly marked illustrative, not extracted from source files.
- Responsive desktop/tablet/mobile interface, keyboard shortcuts and accessible dialogs.

## Try a complete workflow
1. The default BIM Coordinator is assigned to Architecture. Only Architecture WIP is visible.
2. Open **Level 03 — General arrangement**, tick the discipline authoring check, enter a release note and release to Shared.
3. As Coordinator, record quality and coordination readiness checks.
4. Switch to **Project Approver**, open the same drawing, enter a sign-off note and approve for construction.
5. Switch to **Site Team / Subcontractor**; only current Published/A1 drawings are visible.
6. Test supersession: as Architecture Designer, create a new WIP revision from the Published **Level 02 — General arrangement**. Complete steps 2–4. The old Published revision moves to Archive only when its replacement is formally published.
7. Use Document Controller or Coordinator to inspect archived revisions and historical transmittals.

## Roles
- Architecture/Structure/MEP Designer: own-discipline WIP, create/revise/share; cross-discipline Shared and Published.
- BIM Coordinator: Architecture authoring rights; cross-discipline Shared readiness checks; Published and Archive access.
- Project Approver: Shared review, publication once both checks are recorded; Published; no WIP.
- Quantity Surveyor: Shared for preliminary cost/quantity estimates and Published; no WIP or Archive.
- Site Team/Subcontractor: current Published/A1 only; no tender, Shared, WIP or archived drawings. Historical A1 transmittals remain clearly marked as historical records, not current construction issue authority.
- Document Controller: Shared, Published, Archive and transmittals; no private WIP or approval rights.

## Important boundaries
**This is a front-end demonstration, not a secure production CDE.** Role switching simulates permissions in the interface; all sample records remain visible in the JavaScript source. Changes, selected file bytes, approvals and history live in memory and reset on reload. Do not use passwords or sensitive project files.

No backend, database, durable audit storage, actual electronic signature, Revit/IFC geometry parsing, clash detection engine, quantity calculation, email delivery, malware scanning or production authentication is included. Checkboxes and sign-off notes simulate approval. Transmittals are not legally signed documents. Status codes are illustrative and must be adapted to your BIM execution plan and contractual information standard. This is not certified ISO 19650 software.

`IFC` as a file extension means Industry Foundation Classes; “Issued for Construction” is an issue purpose. These are separate concepts.

## Files
- `index.html` — interface
- `styles.css` — responsive styling
- `app.js` — session state, filters, simulated permissions and workflows
- `sample-drawing.svg` — illustrative floor plan
- `README.md` — usage and limitations
- `QA.md` — verification results
