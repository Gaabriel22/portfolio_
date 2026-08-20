# Checkpoint 11: bounded horizontal storytelling

Date: 2026-08-20

## Implemented scope

- Added one four-stage engineering sequence between selected work and contact: problem and context, executable boundaries, verifiable evidence, and maintainable evolution. The image-free composition uses large typography, a continuous route, restrained blue signals, and partial neighboring panels instead of cards, particles, fake terminals, or dashboards.
- Kept the full heading, panel copy, details, and links server-rendered in unchanged DOM order. Without JavaScript the sequence is a complete vertical document.
- Installed exact `gsap@3.15.0` and `@gsap/react@2.1.2`. The deferred enhancer registers `useGSAP` and `ScrollTrigger` once, then uses native vertical input to drive a transform-only child track with `start: "top top"`, measured end distance, `scrub: true`, `ease: "none"`, and `invalidateOnRefresh: true`.
- Reused the existing tiny enhancement gate. It does not request the GSAP chunk until the section is within a 1200 px margin and the viewport matches at least 64 rem wide, 42 rem high, hover, fine pointer, and no reduced-motion preference.
- Kept Motion reveal targets outside the GSAP-owned subtree. `useGSAP` owns the animation context; custom cleanup cancels frames, disconnects `ResizeObserver`, removes focus and keyboard listeners, kills the tween and trigger, clears transforms, removes enhancement state, and restores vertical layout.
- Added responsive refresh without a custom scroll engine, smooth-scroll layer, React scroll state, or continuous React rerenders.
- Added immediate vertical fallback for narrow/effective high-zoom viewports, short viewports, coarse pointers, touch/mobile profiles, reduced motion, no IntersectionObserver support, and no JavaScript.
- Added focus-aware progress. Tab and Shift+Tab keep the four internal links in their original DOM order while moving the pinned track before focus can remain in an off-screen panel.

## Bundle evidence

Production HTML references were deduplicated, each JavaScript asset was gzip-compressed, and sizes were summed after `next build`.

- Before GSAP: 173,010 bytes (168.96 KiB) initial JavaScript.
- After the complete checkpoint: 173,322 bytes (169.26 KiB) initial JavaScript.
- Initial delta: +312 bytes (+0.30 KiB).
- Remaining margin below the 170 KiB budget: 758 bytes (0.74 KiB).
- Deferred horizontal enhancer, GSAP, ScrollTrigger, and React integration chunk: 44,729 bytes (43.68 KiB) gzip.
- The route remains statically prerendered and GSAP is absent from the initial asset list.

## Automated validation

- `npm run test:quality`: passed; formatting, ESLint, strict TypeScript, 13 Vitest files with 40 tests, and the production build all completed.
- Component axe coverage includes the complete server-rendered page and reports zero violations under the configured jsdom-compatible rules.
- `npm run test:e2e`: 49 tests passed across Chromium, Firefox, WebKit, Chromium mobile, and Chromium reduced motion; 41 profile-inapplicable skips were intentional.
- The horizontal sequence itself passed forward progress, two midpoints, exit, reverse scroll, resize cleanup, bidirectional keyboard traversal, wide touch fallback, mobile fallback, reduced-motion fallback, and no-JavaScript coverage. Forward/reverse progression passed in Chromium, Firefox, and WebKit.
- `npx playwright test --project=chromium-desktop --workers=1 --grep "@visual" --reporter=list`: 7 visual scenarios passed. An earlier three-worker run finished all seven scenarios but its helper server did not exit before timeout, so only the completed one-worker rerun is counted.
- `npx playwright test --project=chromium-desktop --workers=1 --grep "@profile" --reporter=list`: 3 profiles passed.
  - Horizontal desktop: 60.00 FPS normalized, CLS 0, and no application-authored task over 50 ms.
  - Mobile emulation vertical fallback at 412 x 915 CSS pixels, touch, mobile layout, and 2.625 device scale: 59.99 FPS normalized, CLS 0, and no application-authored task over 50 ms.
  - Existing reveal composition: 57.81 FPS normalized, CLS 0, and no application-authored task over 50 ms.
- `npm ls --depth=0`: passed with the expected direct dependency tree.
- `npm run build`: passed and reported `/` as static.

## Manual visual review

Inspected the nine generated checkpoint captures: entry, two midpoints, exit, reverse, focused control, mobile, effective high zoom, and reduced motion.

- Desktop entry exposes the next numbered stage at the right edge, making direction understandable without an instruction label or custom cursor.
- Midpoints preserve readable hierarchy while showing bounded fragments of adjacent stages; borders, indices, route dots, and accent marks remain aligned during forward and reverse travel.
- Focus is strongly visible and the focused link stays wholly inside the viewport.
- The 390 px mobile composition becomes a clean vertical sequence with no horizontal page overflow, clipping, sticky-header collision, or two-dimensional gesture requirement.
- The 720 px effective high-zoom and desktop reduced-motion captures retain the full ordered content in native vertical flow.
- No capture showed visible layout shift, generic card repetition, decorative particles, or unrelated accent colors.
- Review images remain ignored under `artifacts/`.

## Worktree boundary

The tracked diff is limited to GSAP dependencies, the server-rendered engineering sequence, its deferred enhancement gate and enhancer, focused unit and Playwright coverage, OpenSpec task state, and this evidence. Private files under `docs/` remain untracked and excluded.
