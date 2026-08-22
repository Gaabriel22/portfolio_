# Checkpoint 17 — Performance optimization and Lighthouse

## Implemented optimization

- Replaced the 41,236-byte variable display font and both IBM Plex Mono files with a self-hosted 22,364-byte static Bricolage Grotesque Latin font plus a native mono stack. The OFL license is stored beside the font.
- Replaced 25 repeated inline icon paths with one generated external SVG sprite while preserving visible labels and the semantic graph fallback.
- Removed duplicated graph descriptions from interactive nodes and reused the persistent textual fallback through stable ARIA references.
- Deferred reveal code until the first user intent, kept GSAP isolated, and materialized `content-visibility: auto` sections before reveal or pinning work reaches them.
- Added calibrated intrinsic sizes for below-fold sections and retained static, no-JavaScript, reduced-motion, zoom, touch, and forced-colors fallbacks.
- Hardened Lighthouse CI on Windows with one Puppeteer-managed Chromium endpoint and explicit median/pessimistic assertion groups.

## Resource budgets

| Budget                   |        Final audited value |                                Limit | Result               |
| ------------------------ | -------------------------: | -----------------------------------: | -------------------- |
| Initial script transfer  | 141,365 bytes (138.05 KiB) |              174,080 bytes (170 KiB) | Pass                 |
| Initial total transfer   | 229,485 bytes (224.11 KiB) |              1,048,576 bytes (1 MiB) | Pass                 |
| Self-hosted display font |               22,364 bytes | Previous variable file: 41,236 bytes | 18,872 bytes removed |

The production build reports `/` as statically prerendered. Browser/network checks found no client-side data fetch for page content and Lighthouse recorded CLS `0` in all final runs.

## Final Lighthouse CI

The production build was audited three times with the configured mobile profile.

| Run | Performance | Accessibility | Best Practices | SEO |    FCP |      LCP |   TBT | CLS |
| --- | ----------: | ------------: | -------------: | --: | -----: | -------: | ----: | --: |
| 1   |          98 |           100 |            100 | 100 | 914 ms | 2,291 ms | 40 ms |   0 |
| 2   |          97 |           100 |            100 | 100 | 914 ms | 2,546 ms | 82 ms |   0 |
| 3   |          97 |           100 |            100 | 100 | 920 ms | 2,416 ms | 98 ms |   0 |

- Performance median: `97`; no run below `97`.
- LCP median: `2,416 ms`, passing the enforced `2,500 ms` median gate. One laboratory outlier reached `2,546 ms` and is retained here rather than hidden.
- TBT maximum: `98 ms`; CLS maximum: `0`.
- INP field data is unavailable for this new site. It is not reported as passed; focused interaction traces are the available laboratory proxy.

## Interaction profiles

- Horizontal sequence: normalized `60 FPS` desktop and `61 FPS` mobile, with no application-authored task above `50 ms` and no visible CLS.
- Reveal sequence: normalized `56.1 FPS`, with no application-authored long task and no visible CLS.
- Graph interaction: focused desktop and touch profiles completed with no application-authored long task or layout shift.

## Validation

- `npm run format:check`: passed.
- `npm run lint`: passed.
- `npm run typecheck`: passed.
- `npx vitest run --maxWorkers=1 --no-file-parallelism`: 17 files and 58 tests passed.
- `npm run build`: passed; all public routes were statically prerendered.
- Focused Chromium visual shell: 1 test passed with one worker; mobile and desktop hero captures were inspected and retained the accepted composition.
- Chromium functional E2E: 31 tests passed with one worker before the cross-browser runner changed projects.
- Full Playwright cross-browser gate: not complete. Firefox repeatedly failed inside Playwright at `browserContext.newPage` with `Cannot read properties of undefined (reading '_page')`; this runner failure reproduced in a Firefox-only process and is not claimed as product evidence.

## Checkpoint boundary

The intended tracked diff is limited to font and icon delivery, semantic graph deduplication, below-fold containment, deferred enhancement behavior, Lighthouse assertions, focused regression tests, OpenSpec task state, and this evidence. Private `docs/`, Lighthouse reports, screenshots, videos, traces, and temporary browser logs remain excluded.
