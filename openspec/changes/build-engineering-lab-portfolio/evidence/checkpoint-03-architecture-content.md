# Checkpoint 03 — Architecture and content

Date: 2026-08-14

## Architecture

- Added framework-independent contracts for profile, experience, education, technology graph, projects, evidence, and trusted links.
- Separated typed content from validation and future presentation modules.
- Added responsibility directories for layout, sections, motion, graph, UI, SEO, schema, security, styles, and tests.
- Added runtime validation for required public fields, unique IDs, trusted URL protocols and hosts, project ordering, fiction disclosure, technology categories, and graph-edge integrity.

## Accepted content

- Gabriel approved the core public proposition and the enabled project list without changes on 2026-08-14.
- Enabled projects: Atlasia, NestJS Hexagonal Boilerplate, and Faro Energia.
- Faro Energia includes explicit structured fiction-disclosure content.
- Phone, private business identity, and private source references are absent from public modules.

## Checkpoint gates

- `npm run format:check`: passed.
- `npm run lint`: passed.
- `npm run typecheck`: passed.
- `npm run test:unit`: 2 files passed, 6 tests passed.
- `npm run build`: passed; route `/` remains statically prerendered.

The diff is limited to typed content, validation, architecture placeholders, focused tests, OpenSpec task state, and this evidence file. Private `docs/` content remains untracked.
