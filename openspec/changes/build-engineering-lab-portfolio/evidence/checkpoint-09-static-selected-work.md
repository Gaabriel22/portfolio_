# Checkpoint 09: static selected work

Date: 2026-08-19

## Implemented scope

- Added a server-rendered selected-work section driven only by enabled, ordered typed project content.
- Presented problem, role, architecture, key decision, technology, verified evidence, and trusted public links for Atlasia, NestJS Hexagonal Boilerplate, and Faro Energia.
- Built three project-specific visual models without images: Atlasia's bilingual data flow, the boilerplate's enforced architecture boundaries, and Faro Energia's demonstrative conversion path.
- Kept Faro Energia's complete fiction disclosure visible beside its summary and associated with the project article through `aria-describedby`.
- Preserved vertical DOM and reading order at every viewport, without client JavaScript, hidden panels, duplicated content, or empty slots for disabled projects.
- Removed the former project placeholder and retained only the contact placeholder assigned to its later checkpoint.
- Removed generic explanatory copy from the visual modules after review; project facts and useful structural labels remain.

## Automated validation

- `npm run format:check`: passed.
- `npm run lint`: passed.
- `npm run typecheck`: passed.
- `npm run test`: 11 files and 35 tests passed.
- Selected-work tests cover enabled ordering, disabled removal without an empty slot, exact evidence, architecture decisions, safe external links, fiction disclosure association, image absence, and heading order.
- Full component axe scan: zero violations.
- `npm run test:e2e`: 38 tests passed across Chromium, Firefox, WebKit, Chromium mobile, and Chromium reduced motion; 17 profile-specific skips were intentional.
- The no-JavaScript flow confirms Atlasia and the Faro fiction disclosure remain in server output.
- `npx playwright test --grep "@visual captures every selected-work" --project chromium-desktop`: passed and generated six project-level review captures.
- `npm run build`: passed; `/` remains statically prerendered.
- `openspec.cmd validate build-engineering-lab-portfolio --strict`: passed.

## Manual visual review

Inspected each of the three project modules at 390px mobile and 1440px desktop.

- Atlasia uses a data-volume anchor and three-step catalog flow without resembling a product screenshot.
- NestJS Hexagonal Boilerplate uses explicit dependency boundaries that recompose from a horizontal desktop chain into a vertical mobile sequence.
- Faro Energia keeps its fictional scope prominent and visually separates the demonstrative journey from laboratory quality evidence.
- Mobile preserves all copy, stack tokens, evidence, and public actions in one vertical reading flow without horizontal overflow.
- Desktop retains large editorial hierarchy, meaningful negative space, and three distinct technical compositions rather than repeated card layouts.
- Generated review images remain ignored under `artifacts/`.

## Worktree boundary

The checkpoint diff is limited to static selected-work composition, project visual models, page composition, placeholder cleanup, focused tests, OpenSpec task state, and this evidence. Private files under `docs/` remain untracked and excluded.
