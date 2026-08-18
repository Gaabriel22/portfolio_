# Checkpoint 08: interactive stack graph

Date: 2026-08-18

## Implemented scope

- Installed the exact `motion` version `13.1.0` and used the deferred `motion/mini` entry point for the graph enhancer.
- Kept every graph node, category, description, relationship, and nearby explanation server-rendered. A small client gate loads the DOM enhancer only near the desktop graph.
- Added equivalent pointer preview, keyboard focus and activation, wide-touch activation, persistent selection, selection replacement, explicit dismissal, and Escape dismissal.
- Added selected, related, dimmed, and idle states with restrained node scaling and animated route travel. Labels, route geometry, and arrowheads keep meaning independent of color.
- Added a fixed-height nearby explanation with direct relationships. Its live region announces committed selection changes only, never pointer or focus previews.
- Added a reduced-motion path that removes scaling and route travel while preserving every static selection state.
- Preserved the complete server-rendered semantic fallback for small screens, high zoom, no JavaScript, and assistive technology before enhancement.

## Bundle evidence

The pre-interaction production baseline was 172,094 bytes (168.06 KiB) gzip of initial JavaScript. After this checkpoint:

- Initial JavaScript: 172,846 bytes (168.79 KiB) gzip.
- Initial JavaScript delta: +752 bytes (+0.73 KiB).
- Remaining margin below the 170 KiB budget: 1.21 KiB.
- Initial CSS: 7,042 bytes (6.88 KiB) gzip.
- Deferred graph/Motion enhancer: 4,225 bytes (4.13 KiB) gzip.
- The tiny initial interaction gate chunk is 547 bytes gzip; Motion is not part of initial page JavaScript.

Measurements use the assets referenced by the statically generated `.next/server/app/index.html`, compressed with gzip after a production build.

## Automated validation

- `npm run format:check`: passed.
- `npm run lint`: passed.
- `npm run typecheck`: passed.
- `npm run test:unit`: five files and 20 tests passed, including interaction-model mapping, preview, persistent selection, replacement, Escape dismissal, and reduced-motion behavior.
- `npm run test:accessibility`: five files and 10 tests passed, including all 25 graph controls, accessible names, descriptions, pressed state, semantic fallback, and axe checks.
- `npm run test:e2e`: 33 tests passed across Chromium, Firefox, WebKit, Chromium mobile, and Chromium reduced motion; 17 profile-specific skips were intentional.
- The E2E matrix covers pointer, focus, keyboard activation, touch activation at a wide touch viewport, replacement, clear, Escape, reduced motion, and no-JavaScript content.
- Chromium interaction profiling measured zero layout shift and no interaction long tasks over 50 ms after the initial-load measurements were reset.
- The enhancer mutates the isolated graph DOM without React state, so interaction does not trigger React rerenders.
- `npx playwright test --grep "@visual captures interactive graph states" --project chromium-desktop`: passed and generated eight review images.
- `npm run build`: passed; `/` remains statically prerendered.

## Manual visual review

Inspected default, pointer-hover, keyboard-focus, persistent-selection, reduced-motion, forced-colors, wide-touch-selected, and mobile-fallback captures.

- Desktop states keep the active node and direct routes dominant while dimming unrelated nodes without hiding their labels.
- The selected state exposes its description, direct relationship labels, and a visible clear action in the nearby panel.
- Keyboard focus remains visibly distinct from graph selection.
- Reduced motion retains the same readable state hierarchy without scale or moving route signals.
- Forced colors preserves node boundaries, focus indication, labels, routes, and arrow direction.
- The mobile capture keeps the complete vertical textual model and declared relationships without horizontal overflow or dependence on interaction.
- Generated review images remain ignored under `artifacts/`.

## Dependency note

`npm install motion@13.1.0 --save-exact` reported the repository's existing audit summary of 10 issues: two low, one moderate, and seven high. No forced dependency mutation was applied; dependency exposure remains assigned to the dedicated security audit checkpoint.

## Worktree boundary

The checkpoint diff is limited to the interactive graph, its exact Motion dependency, focused tests, OpenSpec task state, and this evidence. Private files under `docs/` remain untracked and excluded.
