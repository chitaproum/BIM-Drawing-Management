# Demo verification

Tested in headless Chromium using the extracted website opened directly as a local file. Optional network fonts were disabled to verify offline fallback.

- PASS: Page loads directly from index.html with no server or build
- PASS: Coordinator sees two Architecture WIP, three Shared and three Published current documents
- PASS: WIP is discipline-private
- PASS: architecture register permission count = 8
- PASS: structure register permission count = 7
- PASS: mep register permission count = 7
- PASS: approver register permission count = 6
- PASS: qs register permission count = 6
- PASS: site register permission count = 2
- PASS: controller register permission count = 6
- PASS: coordinator register permission count = 8
- PASS: Search filters titles
- PASS: Discipline filter works
- PASS: Status filter works
- PASS: Empty state displayed for unmatched search
- PASS: Approver cannot publish without readiness checks
- PASS: Unverified WIP release is blocked
- PASS: Checked WIP moves to Shared with a required release note
- PASS: Coordinator readiness saved to document and audit trail
- PASS: Formal publication without sign-off is blocked
- PASS: Approved Shared document publishes as contractual revision C01
- PASS: Publication creates formal transmittal with matching revision
- PASS: New construction issue becomes visible to Site Team
- PASS: Site view excludes tender, shared, WIP and archived drawings
- PASS: Site Team cannot add private WIP documents
- PASS: Creating replacement WIP keeps prior Published issue current
- PASS: Prior Published revision is automatically archived on replacement publication
- PASS: Next contractual issue increments C02 to C03
- PASS: Exactly one current Published revision exists per drawing number
- PASS: Superseded C02 appears in accessible Archive register
- PASS: Archived records have no mutation controls
- PASS: Transmittal history retains all original and new formal issues
- PASS: Downloaded issue record contains correct formal revision
- PASS: CSV export contains current contractual revision
- PASS: User-supplied markup remains escaped visible text
- PASS: User title cannot inject markup
- PASS: Selected source-file bytes can be downloaded unchanged
- PASS: Duplicate drawing numbers are rejected
- PASS: Audit view contains recorded workflow activity
- PASS: Workflow guide opens in accessible dialog
- PASS: Reload resets session data as documented
- PASS: No page-wide horizontal overflow at 768px; register scrolls inside its container
- PASS: No page-wide horizontal overflow at 390px; register scrolls inside its container
- PASS: No page-wide horizontal overflow at 320px; register scrolls inside its container
- PASS: No browser JavaScript errors during tested workflows
- PASS: Sample SVG is structurally valid XML and visibly watermarked
- PASS: HTML uses an external application script, with no inline executable scripts

Desktop, document detail, tablet and mobile layouts were rendered for visual inspection.

Not tested: Safari/Firefox/Edge independently, live static hosting, actual Revit/IFC parsing (not included), production authentication or durable backend storage (not included). This is a session-only demonstration.

## Readability update verification

- PASS: Default drawing titles enlarged from 11 to 16 px
- PASS: Default table text enlarged from 10 to 14 px
- PASS: Sidebar Settings opens the display menu
- PASS: Extra-large setting scales drawing titles instantly to 20.8 px
- PASS: Spacious spacing increases row padding to 24 px
- PASS: Higher contrast applies across the workspace
- PASS: Display settings survive navigation without modifying project data
- PASS: Construction view remains correct with larger text
- PASS: Reset defaults restores all three display options
- PASS: Compact spacing reduces padding to 10 px
- PASS: No page-wide horizontal overflow at 1920px / 100% text
- PASS: Settings panel has no horizontal clipping at 1920px / 100%
- PASS: No page-wide horizontal overflow at 1920px / 115% text
- PASS: Settings panel has no horizontal clipping at 1920px / 115%
- PASS: No page-wide horizontal overflow at 1920px / 130% text
- PASS: Settings panel has no horizontal clipping at 1920px / 130%
- PASS: No page-wide horizontal overflow at 1920px / 150% text
- PASS: Settings panel has no horizontal clipping at 1920px / 150%
- PASS: No page-wide horizontal overflow at 1440px / 100% text
- PASS: Settings panel has no horizontal clipping at 1440px / 100%
- PASS: No page-wide horizontal overflow at 1440px / 115% text
- PASS: Settings panel has no horizontal clipping at 1440px / 115%
- PASS: No page-wide horizontal overflow at 1440px / 130% text
- PASS: Settings panel has no horizontal clipping at 1440px / 130%
- PASS: No page-wide horizontal overflow at 1440px / 150% text
- PASS: Settings panel has no horizontal clipping at 1440px / 150%
- PASS: No page-wide horizontal overflow at 768px / 100% text
- PASS: Settings panel has no horizontal clipping at 768px / 100%
- PASS: No page-wide horizontal overflow at 768px / 115% text
- PASS: Settings panel has no horizontal clipping at 768px / 115%
- PASS: No page-wide horizontal overflow at 768px / 130% text
- PASS: Settings panel has no horizontal clipping at 768px / 130%
- PASS: No page-wide horizontal overflow at 768px / 150% text
- PASS: Settings panel has no horizontal clipping at 768px / 150%
- PASS: No page-wide horizontal overflow at 390px / 100% text
- PASS: Settings panel has no horizontal clipping at 390px / 100%
- PASS: No page-wide horizontal overflow at 390px / 115% text
- PASS: Settings panel has no horizontal clipping at 390px / 115%
- PASS: No page-wide horizontal overflow at 390px / 130% text
- PASS: Settings panel has no horizontal clipping at 390px / 130%
- PASS: No page-wide horizontal overflow at 390px / 150% text
- PASS: Settings panel has no horizontal clipping at 390px / 150%
- PASS: No page-wide horizontal overflow at 320px / 100% text
- PASS: Settings panel has no horizontal clipping at 320px / 100%
- PASS: No page-wide horizontal overflow at 320px / 115% text
- PASS: Settings panel has no horizontal clipping at 320px / 115%
- PASS: No page-wide horizontal overflow at 320px / 130% text
- PASS: Settings panel has no horizontal clipping at 320px / 130%
- PASS: No page-wide horizontal overflow at 320px / 150% text
- PASS: Settings panel has no horizontal clipping at 320px / 150%
- PASS: Workflow dialog remains usable with enlarged typography
- PASS: Reload restores session-only display defaults as documented
- PASS: No JavaScript errors in settings or revised layouts

Screenshots prepared for a batched visual review of the enlarged desktop, drawing detail, settings, mobile default and mobile maximum-text layouts.

## Project status dashboard verification

- PASS: Project status is the new landing view
- PASS: Dashboard and register are separate views
- PASS: Default construction-ready metric is 2 of 8 accessible records
- PASS: Shared queue has 3 records, 1 blocked
- PASS: Default readiness is 25 percent, computed from accessible records
- PASS: A record missing both checks is counted once in blocked total
- PASS: Each discipline stacked chart reconciles to its current record total
- PASS: All nonzero discipline state segments render
- PASS: Dashboard filters stay accessible while scrolling
- PASS: Dashboard role architecture has correct scoped totals (8, 2, 3, 1)
- PASS: Dashboard role architecture excludes inaccessible records
- PASS: Dashboard role structure has correct scoped totals (7, 2, 3, 1)
- PASS: Dashboard role structure excludes inaccessible records
- PASS: Dashboard role mep has correct scoped totals (7, 2, 3, 1)
- PASS: Dashboard role mep excludes inaccessible records
- PASS: Dashboard role approver has correct scoped totals (6, 2, 3, 1)
- PASS: Dashboard role approver excludes inaccessible records
- PASS: Dashboard role qs has correct scoped totals (6, 2, 3, 1)
- PASS: Dashboard role qs excludes inaccessible records
- PASS: Dashboard role site has correct scoped totals (2, 2, 0, 0)
- PASS: Dashboard role site excludes inaccessible records
- PASS: Dashboard role controller has correct scoped totals (6, 2, 3, 1)
- PASS: Dashboard role controller excludes inaccessible records
- PASS: Dashboard role coordinator has correct scoped totals (8, 2, 3, 1)
- PASS: Dashboard role coordinator excludes inaccessible records
- PASS: Structure filter calculates 1 construction-ready of 2 current records
- PASS: Discipline filter limits chart to selected discipline
- PASS: Chart click drills into discipline-filtered Shared review register
- PASS: Blocked KPI expands detail-on-demand queue
- PASS: Blocked detail queue reconciles with KPI count
- PASS: Queue opens the correct document detail
- PASS: Dashboard updates immediately after readiness is recorded
- PASS: Ready-for-sign-off queue increases after checks
- PASS: Approval removes record from dashboard Shared queue
- PASS: Approval updates construction readiness to 3 of 6, 50 percent
- PASS: Latest formal issue panel updates after publication
- PASS: Site dashboard shows only current Published construction issues
- PASS: Site dashboard does not disclose archive counts
- PASS: Dashboard JSON export reconciles to the visible site metrics
- PASS: JSON export enforces the role scope and hides restricted archives
- PASS: Dashboard JSON export respects discipline filters
- PASS: Role switch retains active discipline scope
- PASS: Reload restores original role, scope and demo data
- PASS: Dashboard has no page-wide overflow at 1920px / 100% text
- PASS: Dashboard has no page-wide overflow at 1920px / 115% text
- PASS: Dashboard has no page-wide overflow at 1920px / 130% text
- PASS: Dashboard has no page-wide overflow at 1920px / 150% text
- PASS: Dashboard has no page-wide overflow at 1440px / 100% text
- PASS: Dashboard has no page-wide overflow at 1440px / 115% text
- PASS: Dashboard has no page-wide overflow at 1440px / 130% text
- PASS: Dashboard has no page-wide overflow at 1440px / 150% text
- PASS: Dashboard has no page-wide overflow at 768px / 100% text
- PASS: Dashboard has no page-wide overflow at 768px / 115% text
- PASS: Dashboard has no page-wide overflow at 768px / 130% text
- PASS: Dashboard has no page-wide overflow at 768px / 150% text
- PASS: Dashboard has no page-wide overflow at 390px / 100% text
- PASS: Dashboard has no page-wide overflow at 390px / 115% text
- PASS: Dashboard has no page-wide overflow at 390px / 130% text
- PASS: Dashboard has no page-wide overflow at 390px / 150% text
- PASS: Dashboard has no page-wide overflow at 320px / 100% text
- PASS: Dashboard has no page-wide overflow at 320px / 115% text
- PASS: Dashboard has no page-wide overflow at 320px / 130% text
- PASS: Dashboard has no page-wide overflow at 320px / 150% text
- PASS: No browser JavaScript errors in dashboard filters, charts, queues and exports

Dashboard visual review completed for desktop (1920 px), laptop (1440 px), expanded action queue, tablet (768 px), mobile (390 px), and maximum-text/high-contrast mobile. No blocking overlap, missing chart content or unintended horizontal overflow was found. Sticky filters remain available during scrolling.

Combined verification: 47 existing workflow checks, 53 display-settings checks and 64 dashboard checks passed. No browser JavaScript errors in tested flows. No production backend or live deployment verification is claimed.
