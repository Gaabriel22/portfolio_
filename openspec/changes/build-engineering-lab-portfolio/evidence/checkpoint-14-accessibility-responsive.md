# Checkpoint 14: responsive and accessibility remediation

Date: 2026-08-22

## Implemented scope

- Added a dedicated Playwright matrix for seven supported widths, zoom/reflow, WCAG text spacing, browser-font enlargement, keyboard traversal, focus obscuration, target size, semantics, dynamic graph announcements, alternate input, preferences, orientation, no JavaScript, axe, and cross-browser visual evidence.
- Removed the graph canvas fixed minimum height that made its aspect ratio wider than the viewport at 1024 CSS pixels and under enlarged root fonts.
- Preserved horizontal GSAP storytelling for native scroll while switching the same unchanged DOM sequence to a native vertical layout when keyboard navigation enters it. The focused destination is moved explicitly in document order, remains visible, and avoids a large-area animated transition.
- Updated the focused horizontal-story contract to assert the keyboard-specific vertical fallback rather than expecting an off-screen transform.

## Automated validation

- Focused accessibility/responsive flow: 10 passed and 20 intentionally profile-inapplicable tests skipped.
- Keyboard regression repetition: the full-page traversal and focused horizontal-story path passed three repetitions each after the final remediation; an earlier five-repeat run also isolated the original focus defect.
- Cross-browser visual matrix: 3 passed and 2 profile-inapplicable tests skipped, producing Chromium, Firefox, and WebKit captures for seven widths plus text-spacing and forced-colors focus states.
- Full E2E suite: 64 passed and 61 profile-inapplicable tests skipped across Chromium, Firefox, WebKit, Chromium mobile, and Chromium reduced motion.
- `npm run test:quality`: Prettier, ESLint, strict TypeScript, 14 Vitest files with 42 tests, and the production build passed; `/` remained statically prerendered.
- Axe component coverage and full-page browser analysis report zero violations in the tested states.

## Manual visual review

- Reviewed the complete Chromium page in detailed 320 and 1024 CSS pixel slices, covering hero, professional narrative, textual graph fallback, desktop graph, experience, all selected projects, horizontal-story fallback, contact, and footer.
- Spot-checked the same critical 1024 compositions and closing state in Firefox and WebKit. Font rasterization differs, but layout, hierarchy, content, and boundaries remain intact.
- Inspected forced-colors focus captures in all three engines. Controls remain recognizable and focus remains visible; browser-selected palettes differ as expected.
- The 320 layout is intentionally long because the complete graph model is exposed as text. No information is removed, clipped, or placed behind horizontal scrolling.
- Review PNGs and temporary crop files remain ignored under `artifacts/`.

## Operational note

The first full E2E invocation after a production build reused a stale Next server on port 3100. That process returned HTTP 500 for a removed hashed chunk and caused broad hydration failures. The exact listening PID was stopped, and the suite was rerun with a fresh `next start`; the clean result is 64 passed and 61 intentional skips. The stale-server result is not counted as product evidence.

## WCAG status and limitation

The applicable WCAG 2.2 A/AA checklist is recorded in `checkpoint-14-wcag-2.2-aa.md` with environment, evidence, result, and limitation fields. Automated and manual-browser checks do not establish complete conformance by themselves.

Actual NVDA speech output has not been tested because this environment cannot reliably hear or assess it. A concrete NVDA handoff is included in the checklist. Task 14.4 and complete WCAG conformance remain pending until a human performs that pass; no screen-reader result is fabricated.

## Worktree boundary

The intended tracked diff is limited to the responsive graph remediation, accessible keyboard behavior for horizontal storytelling, the updated horizontal-story test, the new accessibility/responsive E2E matrix, OpenSpec task state, and these evidence files. Private files under `docs/` remain untracked and excluded.
