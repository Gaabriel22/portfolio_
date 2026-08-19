# Checkpoint 10: reveal motion layer

Date: 2026-08-19

## Implemented scope

- Added one shared reveal vocabulary with three restrained roles: heading, content, and system. Durations range from 240 ms to 360 ms with an ease-out curve and at most 210 ms of bounded sequence delay.
- Applied the vocabulary to ten meaningful moments across the professional narrative, stack introduction, experience, formation, selected-work introduction, and project introductions. The hero, interactive graph, large project diagrams, and contact placeholder do not receive automatic reveal motion.
- Kept the page server-rendered and visible by default. A tiny client gate loads the enhancer during browser idle time, and the enhancer prepares only content still below the viewport.
- Used transform-only motion after an opacity experiment exposed transient WCAG contrast failures. No reveal changes layout geometry, text contrast, DOM order, or semantic content.
- Triggered every reveal once. Focus immediately settles its nearest reveal without moving focus, reduced motion settles every target without animation, and cleanup disconnects the observer, stops controls, removes temporary styles, and removes event listeners.
- Kept Motion in a deferred chunk and used direct DOM enhancement without React state or scroll-driven rerenders.

## Bundle evidence

After the production build:

- Initial JavaScript: 173,014 bytes (168.96 KiB) gzip.
- Delta from checkpoint 08's 168.79 KiB initial JavaScript: +0.17 KiB.
- Remaining margin below the 170 KiB budget: 1.04 KiB.
- Deferred reveal/Motion enhancer chunk: 3.60 KiB gzip.
- Tiny initial gate chunk containing the deferred import reference: 0.69 KiB gzip.

Measurements use unique JavaScript assets referenced by the statically generated `.next/server/app/index.html`, compressed with gzip after a production build.

## Automated validation

- `npm run format:check`: passed.
- `npm run lint`: passed.
- `npm run typecheck`: passed.
- `npm run test`: 12 files and 39 tests passed.
- Reveal unit coverage verifies complete visible static HTML, one-shot entry and completion, reduced-motion bypass, focus stability, observer behavior, animation stopping, and cleanup.
- `npm run test:e2e`: 40 tests passed across Chromium, Firefox, WebKit, Chromium mobile, and Chromium reduced motion; 25 profile-specific skips were intentional.
- Full-page axe checks pass while reveals are active. The initial opacity approach was rejected because transient faded text failed WCAG contrast.
- `npx playwright test --project=chromium-desktop --workers=3 --grep '@visual' --reporter=list`: six Chromium visual scenarios passed, including the four checkpoint-10 states.
- `npx playwright test --project=chromium-desktop --workers=1 --grep '@profile' --reporter=list`: one isolated Chromium profile passed. Local baselines produced 57.14 FPS before entry and 55.61 FPS during entry, equivalent to 58.39 FPS normalized to a 60 Hz baseline, with zero layout shift and no long tasks over 50 ms.
- `npm run build`: passed; `/` remains statically prerendered.

## Manual visual review

Inspected `checkpoint-10-reveal-entry.png`, `checkpoint-10-reveal-settled.png`, `checkpoint-10-reveal-reduced-motion.png`, and `checkpoint-10-reveal-low-height.png`.

- Entry uses a short vertical offset while preserving full text contrast and layout dimensions.
- Settled state removes every temporary transform and `will-change` hint.
- Reduced motion presents the same hierarchy immediately without motion or hidden content.
- The 540px-high viewport keeps the sticky header and revealed experience content separated, readable, and unclipped horizontally.
- Generated review images remain ignored under `artifacts/`.

## Placeholder cleanup

Removed all six tracked `.gitkeep` files. Motion and section directories now contain real files; future SEO, schema, and security directories will be created with their actual checkpoint work rather than empty placeholders.

## Worktree boundary

The checkpoint diff is limited to reveal choreography, its small client boundary, focused tests and scripts, stale placeholder removal, OpenSpec task state, and this evidence. Private files under `docs/` remain untracked and excluded.
