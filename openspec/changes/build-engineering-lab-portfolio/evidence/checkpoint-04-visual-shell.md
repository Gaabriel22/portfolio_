# Checkpoint 04: visual tokens and semantic shell

Date: 2026-08-14

## Implemented scope

- Replaced the starter page with a static, server-rendered Portuguese shell containing skip link, banner, named navigation, one main landmark, one H1, ordered section headings, and contentinfo.
- Centralized graphite, off-white, neutral, blue accent, state, spacing, border, radius, motion, and layer tokens in `styles/tokens.css`.
- Kept `app/globals.css` to 82 lines of Tailwind theme mapping, reset, global canvas treatment, focus, selection, and user-preference behavior. Responsive composition remains colocated as Tailwind utilities in components.
- Selected Bricolage Grotesque as the variable display/body family and IBM Plex Mono at weights 400 and 600 for technical labels. Next.js self-hosts the generated font assets, so no runtime font CDN is required.
- Changed the Playwright server from development to the already-built production server to avoid a Next development-lock conflict and exercise deploy-equivalent output.

## Contrast evidence

Automated token tests require at least 4.5:1 for all planned text pairs and at least 3:1 for the focus indicator. The accepted palette includes:

- Off-white on graphite: 18.02:1.
- Muted neutral on graphite: 10.73:1.
- Blue text/focus on graphite: 7.65:1.
- Off-white on solid blue: 5.09:1.

## Automated validation

- `npm run format:check`: passed.
- `npm run lint`: passed.
- `npm run typecheck`: passed.
- `npm run test:unit`: 3 files and 15 tests passed.
- `npm run test:accessibility`: 2 files and 3 tests passed.
- `npx playwright test --grep-invert '@visual' --workers=2`: 15 tests passed across Chromium desktop, Firefox desktop, WebKit desktop, Chromium mobile, and Chromium reduced motion.
- `npx playwright test --grep '@visual' --project=chromium-desktop --workers=1`: 1 matrix test passed and produced five local review images.
- `npm run build`: passed; `/` remained statically prerendered.
- `git diff --check`: passed, with only the existing Windows line-ending notices.

The first browser attempt reused a stale development server and failed on missing Next development chunks. A second attempt also exposed PowerShell consuming an unquoted `@visual` argument. Neither run was accepted as evidence. The quoted production-server run above is the clean result.

## Manual visual review

Inspected local full-page screenshots at 320x720, 390x844, 768x1024, 1440x900, and 2560x1440. The shell showed:

- no clipping or page-level horizontal overflow;
- one-line priority navigation at every width;
- readable Portuguese wrapping and stable hierarchy;
- intentional asymmetric whitespace on desktop and bounded content on ultrawide;
- a stacked footer at 320px and a balanced inline footer elsewhere;
- no particle field, space scene, fake terminal, fake dashboard, generic card grid, or green accent.

Generated screenshots remain ignored under `artifacts/`.

## Worktree boundary

The checkpoint diff is limited to the visual foundation, semantic shell, focused validation helpers, Playwright production-server correction, and this OpenSpec evidence. Private files under `docs/` remain untracked and excluded from the checkpoint.
