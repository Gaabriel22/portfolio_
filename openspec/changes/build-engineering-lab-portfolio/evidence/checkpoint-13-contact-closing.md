# Checkpoint 13: connected contact closing

Date: 2026-08-21

## Implemented scope

- Replaced the temporary closing placeholder with a server-rendered contact section whose three factual conversation routes converge into one primary email action.
- Added direct email, LinkedIn, and GitHub paths from validated typed content. External new-tab links use descriptive accessible names and `noopener noreferrer`.
- Kept contact stateless: no form, submission handler, visitor-data persistence, analytics, or new network endpoint was introduced.
- Changed the hero contact intent to the internal `#contato` destination, leaving the closing section as the single direct email action.
- Simplified the footer to Gabriel's name, role, and one return-to-start link. It contains no duplicated contact CTA, build number, location strip, clock, availability status, or decorative indicator.
- Removed the obsolete `ShellMap` placeholder. Updated the horizontal-flow E2E assertion to use the real contact heading after the pinned sequence.
- Included the approved Tailwind 4 arbitrary-value syntax normalization in the existing skip link; behavior and appearance are unchanged.

## Automated validation

- `npm run test:quality`: passed; Prettier, ESLint, strict TypeScript, 14 Vitest files with 42 tests, and the production build completed. `/` remained statically prerendered.
- Focused contact and hero component run: 3 files and 6 tests passed, including axe coverage, factual destinations, semantic structure, safe links, no form, and the internal hero contact intent.
- Focused cross-browser reproduction: 6 tests passed with one worker across Chromium, Firefox, and WebKit, covering the contact flow and exit from horizontal storytelling.
- `npm run test:e2e`: 54 tests passed across Chromium, Firefox, WebKit, Chromium mobile, and Chromium reduced motion; 41 profile-inapplicable skips were intentional.
- Focused contact visual run: 2 tests passed, generating mobile, desktop, keyboard-focus, and forced-colors captures.
- `npm ls --depth=0`: passed with the expected direct dependency tree.
- UTF-8 source audit found no HTML character entities, mojibake signatures, or Unicode escape substitutions in visible TypeScript and TSX copy.

## Accessibility and browser behavior

- Contact links are declared in email, LinkedIn, and GitHub DOM order. Chromium and Firefox verify sequential Tab traversal. WebKit verifies the same DOM order plus direct focusability because Safari's default keyboard preference skips links during Tab traversal.
- Every contact path exposes a visible name, keyboard focus, and a focus outline at least 3 CSS pixels wide.
- The functional browser test records all non-GET requests and reports none while exercising the closing section.
- Full-page axe coverage reports zero violations under the configured automated rules.

## Bundle evidence

The contact section is a Server Component and added no client dependency or client boundary. Deduplicated JavaScript assets referenced by the production HTML remain:

- Initial JavaScript: 173,322 bytes (169.26 KiB) gzip.
- Remaining margin below the 170 KiB budget: 758 bytes (0.74 KiB).
- Delta from checkpoint 12: 0 bytes.

## Manual visual review

Inspected `checkpoint-13-contact-mobile.png`, `checkpoint-13-contact-desktop.png`, `checkpoint-13-contact-focus.png`, and `checkpoint-13-contact-forced-colors.png`.

- Mobile and desktop preserve the asymmetric heading, readable wrapping, converging connection routes, and one clear dominant email action without page-level overflow or clipping.
- Keyboard focus remains strongly visible without shifting the captured composition.
- Forced colors preserves section boundaries, route structure, link recognition, and focus indication.
- No capture contains particles, space imagery, generic card repetition, decorative status UI, or placeholder copy.
- Review images remain ignored under `artifacts/`.

## Worktree boundary

The intended tracked diff is limited to the contact and footer replacement, its direct hero and horizontal-flow integration, focused tests, the user-approved skip-link Tailwind syntax normalization, OpenSpec task state, and this evidence. Private files under `docs/` remain untracked and excluded.
