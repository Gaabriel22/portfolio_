# Checkpoint 06: professional narrative and experience

Date: 2026-08-14

## Implemented scope

- Added a server-rendered professional narrative from the accepted profile summary, with concrete web, API, automation, integration, AI-product, architecture, and delivery scope.
- Added a three-step capability ledger for understanding, building, and sustaining software without turning the section into a process-card row.
- Rendered experience in reverse chronological order as an editorial engineering record rather than a decorative timeline or repeated card family.
- Preserved the approved confidentiality notes and exposed no private interface, URL, code, client, user, or invented metric.
- Added concise education rows subordinate to the experience section.
- Removed the experience placeholder from the temporary remaining-section map so every page ID stays unique.

## Automated validation

- `npm run format:check`: passed.
- `npm run lint`: passed.
- `npm run typecheck`: passed.
- `npm run test:accessibility`: 4 files and 8 tests passed after adding factual narrative, chronology, article-count, formation, and heading-order coverage.
- `npm run test`: 7 files and 23 tests passed, including the existing disabled-project behavior coverage.
- `npx playwright test --grep-invert '@visual' --workers=2`: 26 tests passed and 4 project-specific viewport skips were intentional.
- The no-JavaScript flow asserts both experience organizations are visible in server output.
- `npx playwright test --grep '@visual' --project=chromium-desktop --workers=1`: 2 visual tests passed.
- `npm run build`: passed; `/` remained statically prerendered.

## Manual visual review

Inspected full-page 390x844 and 1440x900 screenshots after rejecting element-level screenshots that produced a sticky-header stitching artifact.

- Mobile content wraps without clipping, maintains readable line lengths, and separates narrative, experience, and formation clearly.
- Desktop uses asymmetric editorial columns with deliberate negative space and no repeated cards.
- Experience dates, organizations, capabilities, and confidentiality notes remain scannable at both widths.
- Formation remains visually subordinate to professional experience.
- The new sections preserve the graphite, off-white, neutral, and blue-only accent system.

Generated review images remain ignored under `artifacts/`.

## Worktree boundary

The checkpoint diff is limited to professional narrative, experience, formation, removal of the corresponding placeholder, focused tests, OpenSpec task state, and this evidence. Private files under `docs/` remain untracked and excluded.
