# Checkpoint 05: hero and professional proposition

Date: 2026-08-14

## Implemented scope

- Replaced the visual-shell placeholder with a server-rendered hero containing Gabriel's accepted name, role, proposition, work intent, and direct email intent.
- Added an image-free engineering flow from problem through architecture to product. Its connected stages carry the visual language without particles, space scenery, terminals, dashboards, or fabricated product interfaces.
- Kept the diagram out of the accessibility tree because it visually restates the proposition; all professional content and actions remain semantic HTML.
- Added 48px action targets with distinct hover, active, and 3px focus-visible states. No automatic hero motion or client component was introduced.
- Split the temporary section map into its own server component so the hero remains independently replaceable and testable.

## Automated validation

- `npm run format:check`: passed after formatting.
- `npm run lint`: passed.
- `npm run typecheck`: passed.
- `npm run test:unit`: 3 files and 15 tests passed.
- `npm run test:accessibility`: 3 files and 5 tests passed.
- `npx playwright test --grep-invert '@visual' --workers=2`: 26 tests passed and 4 viewport-test skips were intentional outside the Chromium desktop project.
- The E2E matrix covered Chromium, Firefox, WebKit, mobile emulation, reduced motion, full-page axe, no-JavaScript rendering, focus indicators, and page overflow.
- `npx playwright test --grep '@visual' --project=chromium-desktop --workers=1`: 1 visual matrix test passed.
- `npm run build`: passed; `/` remained statically prerendered.

## Manual visual review

Inspected full-page hero screenshots at 320x720, 390x844, 768x1024, 1440x900, and 2560x1440, plus desktop focus-visible, forced-colors, and no-JavaScript states.

- At representative 390x844 and 1440x900 viewports, the H1, proposition, and both actions fit before the initial viewport boundary.
- At 320px, the actions stack without clipping and the engineering flow remains legible.
- At desktop and ultrawide widths, the name and flow form a balanced asymmetric composition bounded by the shared content maximum.
- The focused primary action has a visible blue outline separated from its fill.
- Forced colors preserve headings, actions, borders, diagram stages, and the focus indicator.
- The no-JavaScript capture matches the server-rendered experience.

Generated review images remain ignored under `artifacts/`.

## Worktree boundary

The checkpoint diff is limited to hero composition, extraction of the existing shell map, focused hero tests, local visual capture updates, OpenSpec task state, and this evidence. Private files under `docs/` remain untracked and excluded.
