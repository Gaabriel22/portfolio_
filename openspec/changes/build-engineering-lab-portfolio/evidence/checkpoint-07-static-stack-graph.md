# Checkpoint 07: static stack graph

Date: 2026-08-14

## Implemented scope

- Added a deterministic server-rendered graph adapter with 25 technology nodes, five factual categories, and 14 explicitly declared relationships.
- Added official Simple Icons through the exact `simple-icons` version `16.28.0`; icons are bundled at build time and do not require a runtime CDN or client JavaScript.
- Rendered the desktop graph as labeled nodes and SVG routes with dashed strokes and arrowheads so relationships do not rely on color alone.
- Added a complete semantic representation for smaller viewports, CSS-disabled consumption, assistive technology, and no-JavaScript output.
- Kept the graph static in this checkpoint. Motion and progressive enhancement remain isolated in checkpoint 08.
- Removed the completed stack placeholder while preserving the remaining projects and contact placeholders.

## Automated validation

- `npm run format:check`: passed.
- `npm run lint`: passed.
- `npm run typecheck`: passed.
- `npm run test:unit`: four files and 17 tests passed, including node coverage, category grouping, declared routes, deterministic geometry, and invalid-position rejection.
- `npm run test:accessibility`: five files and 10 tests passed, including official icon output, visible labels, semantic category headings, relationship descriptions, and heading order.
- `npm run test`: nine files and 27 tests passed.
- `npx playwright test --grep-invert '@visual' --workers=2`: 26 tests passed and four project-specific viewport skips were intentional.
- The no-JavaScript flow asserts graph headings and a declared TypeScript-to-Node.js relationship in server output.
- `npx playwright test --grep 'static graph' --project=chromium-desktop --workers=1`: one visual test passed across six inspected states.
- `npm run build`: passed; `/` remained statically prerendered with no graph client bundle.

## Manual visual review

Inspected graph screenshots at 390x844 mobile, 820x1180 tablet, 1440x900 desktop, a 720px-wide 200% zoom equivalent, 320x720 400% reflow, and forced colors.

- Desktop preserves the complete four-column engineering map plus the separate web-foundations row, with no label collisions after repositioning its category heading.
- Route strokes remain subordinate to the technology labels, and every visible icon has adjacent text.
- Tablet, mobile, zoom, and reflow states switch to a readable textual model with comfortable line length and no horizontal overflow.
- Forced colors preserves every node boundary, icon, label, category, and route shape.
- Generated review images remain ignored under `artifacts/`.

## Dependency note

`npm install` reported the repository's current audit summary of 10 issues: two low, one moderate, and seven high. No forced dependency mutation was applied. Production and development exposure will be classified deliberately during the security and dependency audit checkpoint.

## Worktree boundary

The checkpoint diff is limited to the static graph, its exact icon dependency, page composition, focused tests, OpenSpec task state, and this evidence. Private files under `docs/` remain untracked and excluded.
