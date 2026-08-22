# Checkpoint 18 — Final release validation and documentation

## Clean install and dependency integrity

- `npm ci`: completed in 6 minutes; 747 packages installed and 748 audited.
- `npm ls --depth=0`: passed with every declared direct dependency resolved.
- `npm audit --omit=dev`: 0 production vulnerabilities.
- Full `npm audit`: 10 development-only findings (2 low, 1 moderate, 7 high) inherited through Lighthouse CI dependencies. The suggested force fix would replace `@lhci/cli` with an incompatible version and was not applied.
- npm reported a blocked `unrs-resolver@1.12.2` postinstall script. Lint, typecheck and production builds passed without approving it.

## Aggregate quality gates

- `npm run test:quality`: passed.
  - Prettier: passed.
  - ESLint: passed.
  - TypeScript: passed.
  - Vitest: 17 files and 58 tests passed.
  - Next.js production build: passed; static generation completed 8/8 pages.
- Final functional Playwright matrix with one worker: 94 passed, 61 intentional project-scope skips, 0 failed in 2.5 minutes.
- Browser coverage: Chromium desktop, Firefox desktop, WebKit desktop, Chromium mobile and Chromium reduced-motion.
- Final visual Playwright run with one worker: 9 passed in 36.5 seconds.
- Browser-health fixtures reported no unexpected console, hydration, page, network, CSP, mixed-content or failed-resource error in the local production matrix.

The earlier Firefox `_page` failure reproduced only under the isolated `CodexSandboxOffline` Windows account. A five-line Playwright script and the full Firefox project succeeded outside that sandbox. Firefox then passed 17 applicable tests with 26 intentional skips; WebKit independently passed the same 17 applicable tests.

## Accessibility remediation found during deployed audit

The first preview Lighthouse audit found that the e-mail link's `aria-label` replaced its visible address, failing label-in-name. The redundant ARIA was removed, a literal separator was preserved in the computed name, and focused unit plus E2E coverage passed. The updated preview reports audit score `1` (pass) for `label-content-name-mismatch` and Accessibility 100.

NVDA is not installed in the available Windows environment. The dedicated manual NVDA reading, landmark, heading, link-purpose and announcement pass remains unverified rather than being replaced with axe-core or browser accessibility-tree evidence.

## Manual visual inspection

- Reviewed the full-page 320 px and 1440 px captures, selected graph state, horizontal midpoint, contact states, and real preview viewports.
- Mobile and desktop preview hero captures have no clipping, overlap, page-level overflow or hidden primary action.
- Graph selection preserves labels, relation emphasis and its persistent textual explanation.
- The horizontal midpoint exposes adjacent stages without obscuring the active stage.
- A skip-link visible in the cropped mobile contact artifact was reproduced as a Playwright `locator.screenshot()` compositing artifact. On the deployed page, focus remained on `body`, the link did not match `:focus`, and its bounding box stayed entirely above the viewport.
- Generated screenshots and Lighthouse output remain ignored under `artifacts/`.

## Schema and discovery validation

- Schema.org Validator against `https://gabrielamaral.vercel.app/`: 1 item, 0 errors, 0 warnings.
- Detected graph includes `Person`, `WebSite`, `ProfilePage` and three `CreativeWork` entities with stable identifiers and visible-content parity.
- Google Rich Results Test was attempted by URL. The tool returned `Faça login e tente novamente`; no Google pass is claimed.
- Google documents `ProfilePage` as supported structured data for a page focused on one affiliated person, but eligibility never guarantees display.

## Vercel preview

Updated preview: `https://portfolio-kqg8iemk0-gabriel-amarals-projects-eb46ffda.vercel.app/`

- Deployment `dpl_AgMHcRgZtkLCYcHhhxSzrYdf1mC2`: READY.
- HTTPS returned 200 with CSP, HSTS, Permissions-Policy, Referrer-Policy, `nosniff` and framing protections.
- Rendered HTML uses `pt-BR`, contains one JSON-LD block and keeps canonical `https://gabrielamaral.vercel.app`.
- Production `robots.txt`, `sitemap.xml` and Open Graph image return 200 with the expected content types.
- Real preview screenshots were inspected at iPhone 13 and 1440 × 900 viewports.

### Deployed Lighthouse

The updated preview produced one mobile Lighthouse run:

| Performance | Accessibility | Best Practices | SEO |      FCP |      LCP |    TBT | CLS |      Transfer |
| ----------: | ------------: | -------------: | --: | -------: | -------: | -----: | --: | ------------: |
|          98 |           100 |             93 |  66 | 1,181 ms | 1,663 ms | 127 ms |   0 | 219,561 bytes |

The preview-specific Best Practices deductions come from the Vercel feedback toolbar attempting to load from `vercel.live` and being blocked by the site's CSP. The SEO deduction comes from Vercel's automatic `X-Robots-Tag: noindex` on preview deployments. Neither condition exists in the production/local three-run Lighthouse evidence, where Accessibility, Best Practices and SEO remained 100 in all runs.

## Release boundary and limitations

- Implementation checkpoint: commit `41305a5`.
- This working diff contains the final accessibility remediation, tests, README, OpenSpec task state and release evidence only.
- Private `docs/`, `.env.local`, Vercel linkage, screenshots, videos, traces, Lighthouse reports and other test artifacts remain excluded.
- Known limitations: manual NVDA coverage is unavailable; Google Rich Results Test requires an authenticated retry; INP field data does not exist yet; development-only LHCI audit findings remain upstream.
