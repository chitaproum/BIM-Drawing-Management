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

Desktop, document detail, tablet and mobile layouts were rendered and visually inspected. No blocking overlap, missing content or unexpected blank areas were found. On narrow mobile screens the register deliberately scrolls horizontally within its container.

Not tested: Safari/Firefox/Edge independently, live static hosting, actual Revit/IFC parsing (not included), production authentication or durable backend storage (not included). This is a session-only demonstration.
