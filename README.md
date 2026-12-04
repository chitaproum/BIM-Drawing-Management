# Forma CDE — Staff-assigned three-project BIM demo (v5)

## Open the demo
Extract the ZIP and open `index.html` in a current browser. No installation, server, build or account required. Internet is optional for fonts. All project names, numbers, documents, trackers and quantities are illustrative sample data.

## Staff directory and demo assignments — new in v5
The source image contains **11 staff entries**. IDs, names, sex, positions and the supplied Architect/QS/Structure/MEP groups are transcribed as supplied. The two ungrouped Deputy Heads are labeled **Ungrouped (source)**; their department is not inferred.

Use **Staff & assignments** to search the directory and manage the active project's team. **Staff** at the top right, the dashboard member selector and each row's **Act as** button select a named demo identity. The existing role selector picks the first available team member with that demo role.

Each project has independent membership and simulated-role allocations. All staff are initially included in all three projects for demonstration. Initial allocations and assignments are **sample choices, not confirmed employment duties or project participation**. In particular, the Environmental Engineer's Site Team persona is a demo permission mapping, not a changed professional position.

- A Coordinator, Approver or Document Controller may save team membership and demo-role assignments.
- The active member cannot be removed. Assignments to absent staff are blocked; team removal is blocked while that staff member owns documents or tracker records. Clear/reassign those responsibilities first.
- Editable WIP/Shared document owners may be assigned to a project staff member with the same simulated authoring discipline. Published, Archived and external baseline owners are locked.
- Tracker owners can be assigned to active team members. Assignment alone never grants approval or other permissions. Tracker action permissions continue to follow the selected persona.
- Staff names and IDs are recorded in new document and tracker audit actions and formal issues. Historical sample actors are seeded with the listed staff; client-issued records keep Client Design Team ownership.
- Search and group filters, current-team counts, scoped document/task workloads and JSON assignment export are included.
- All staff/project/assignment changes are session-only and reset on reload. No authentication, payroll, HR integration or notification delivery is included.

## Three switchable project samples
Use the three project cards above the dashboard, or the project switcher in the left sidebar. The switcher remains available as an icon on mobile.

| Project | Delivery type | Demonstrated focus |
| --- | --- | --- |
| Riverside Tower | Design Consultancy | Design calculations, specifications, drawing approvals and design milestone sign-off |
| Harbour Exchange | Design–Build | Design development, procurement packages, construction phase tracking and delivery milestones |
| Civic Library | Build Only | Client-issued drawings, contractor shop drawings, RFIs, Variation Orders (VOs) and BOQ quantity verification |

Each project has **separate** documents, revision histories, transmittals, activity and tracker records. Switching projects preserves its changes within the current browser session; a reload resets all three. Display size and contrast remain active when switching. The named identity is retained if assigned to the destination project; its destination-project demo role applies. Otherwise an available team identity is selected. Document and dashboard filters reset on project change to avoid stale scope.

## Project workflow trackers
Open the project-specific tracker buttons on the dashboard, or **Project workflow** in the sidebar.

- Design milestones: review and sign-off gates. The Approver can record sign-off for a milestone marked In review. The Coordinator can advance a pending milestone to review. These are simulated project gates, separate from document publication.
- Procurement: Ordered → Delivered → Accepted, with supplier, dates and notes. Coordinator, Controller and Approver can record the next sample status.
- Construction phases: Planned → In progress → Complete. Coordinator, Site Team and Approver can record the next status. Phase counts are not weighted physical progress percentages.
- RFIs: Open → Answered → Closed. Coordinator/Approver can record an answer; Approver can close an answered RFI. Actual text is recorded in a required note. Site Team views replies but cannot simulate design approval.
- VOs: Draft → Submitted → Approved. Coordinator/Controller/QS can submit; Approver can approve, with a required note. No real contractual authority or costing is implied.
- BOQ verification: contract quantity versus sample measured quantity, units and computed difference. QS/Coordinator/Approver can verify a matching quantity or flag a discrepancy. A discrepancy cannot be marked Verified. No costs, rates or contract values are fabricated.

Tracker updates use a required note, change the dashboard instantly and append project activity. All tracker records are shared sample metadata across roles in this demo. Document links obey the existing document access rules. The discipline filter applies to document-readiness metrics only; delivery trackers are clearly marked project-wide and independent of that filter.

The sample status date is **4 December 2026**; dates are illustrative, not a live scheduling system.

## Preserved CDE features
- WIP (discipline-private) → Shared (coordination/QS) → Published (formal approval).
- Superseded records are automatically Archived only when a replacement issue is published.
- Role-filtered document register, search, status/discipline filters, formal transmittals, current construction view and revision archive.
- Readiness gates and required approval sign-off; immutable published issues in the UI.
- Build Only client-issued baseline documents are explicitly marked external and cannot be revised by the contractor. Contractor shop documents may follow the normal CDE revision workflow.
- Local file attachments up to 25 MB, downloadable unchanged within the session. No server upload or geometry parsing.
- Dashboard metrics and click-through discipline charts calculated from accessible document records. JSON export includes active project metadata and its tracker snapshot; CSV export includes active-project documents only.
- Display Settings: Standard/Large/Extra-large/Maximum (100/115/130/150%), compact/comfortable/spacious table rows, higher contrast. Settings apply to all three projects and dialogs.

## Demo boundaries
This is a front-end demo, not a secure production CDE or an engineering/contractual tool. Role switching simulates UI permissions. All sample data are visible in source code. No backend, database, durable audit storage, real authentication, e-signature, clash detection, quantity extraction from BIM, live programme, notifications or certified ISO 19650 implementation is included. Do not use confidential data.

Every preview is an illustrative 2D SVG, not extracted from Revit/IFC and not for construction. The same schematic is adapted and labeled for each project. No real signed construction drawings are provided. “IFC” as a file extension means Industry Foundation Classes; Issued for Construction is a distinct issue purpose.

Dashboard readiness is a document metric, not physical project completion: current Published/A1 records divided by all accessible current revision records, excluding Archive. Pending replacements count separately. Role restrictions can produce a 100% scoped readiness figure without indicating overall completion.

## Files
- `index.html`, `styles.css` — responsive interface
- `app.js` — document workflow and simulated access
- `settings.js` — session-only display settings
- `dashboard.js` — data-linked document status dashboard
- `projects.js` — three isolated project samples and project workflow trackers
- `staff.js` — source staff roster, simulated identity and project/document/task assignments
- `sample-design.svg`, `sample-design-build.svg`, `sample-build.svg`, `sample-drawing.svg` — illustrative previews (original retained as startup fallback)
- `QA.md` — checks completed for this version
