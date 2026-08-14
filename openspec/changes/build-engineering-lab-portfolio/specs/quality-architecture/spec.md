## ADDED Requirements

### Requirement: Responsibility-based source structure

The codebase SHALL separate typed content, layout, visual sections, graph modeling, motion behavior, reusable UI, SEO, schema, security configuration, and tests into explicit modules.

#### Scenario: Architecture review runs

- **WHEN** the implementation is inspected
- **THEN** `app/page.tsx` composes modules without containing the full content model, graph engine, animation setup, schema generator, and all section markup in one file

### Requirement: Strict typed content contracts

Profile, experience, project, technology, relationship, external-link, metadata, and schema inputs SHALL have TypeScript contracts and build-time validation where invalid data could break public output.

#### Scenario: Invalid content is introduced

- **WHEN** a required field, unsafe URL, duplicate identifier, or dangling graph edge is added
- **THEN** type checking or focused validation fails before deployment

### Requirement: Formatting baseline

Prettier SHALL be configured with `semi: false` and a `format:check` script SHALL be a mandatory gate from the first checkpoint onward.

#### Scenario: Formatting diverges

- **WHEN** a tracked supported file is not formatted according to configuration
- **THEN** `npm run format:check` fails the checkpoint

### Requirement: Layered automated testing

The project SHALL provide unit or component tests for typed data and interactions, axe accessibility tests, Playwright E2E tests across Chromium, Firefox, and WebKit, visual screenshots, and Lighthouse CI.

#### Scenario: Main visitor journey is tested

- **WHEN** the cross-browser suite runs
- **THEN** navigation, graph interaction, selected-work traversal, contact links, reduced motion, responsive fallback, and console/network health are verified in each applicable browser

### Requirement: Playwright visual inspection

Playwright SHALL capture deterministic screenshots for representative viewports and critical visual states, and those captures SHALL be manually inspected at each visual checkpoint.

#### Scenario: Visual checkpoint completes

- **WHEN** hero, graph, or scroll-storytelling work is proposed for acceptance
- **THEN** desktop and mobile screenshots plus relevant focus, hover or touch, midpoint, and reduced-motion states are available and reviewed for clipping, overlap, hierarchy, contrast, and unintended generic patterns

### Requirement: Checkpoint-local quality gates

Each task group SHALL specify its focused verification and SHALL run formatting, linting, type checking, and relevant tests before its implementation commit.

#### Scenario: Checkpoint gate fails

- **WHEN** any required command fails, times out, or produces incomplete output
- **THEN** the checkpoint remains incomplete and the exact failure is reported without claiming a green suite

### Requirement: Production build integrity

Release SHALL require a clean dependency install, dependency-tree verification, successful production build, and absence of unexpected console, hydration, network, CSP, and page errors.

#### Scenario: Final quality suite completes

- **WHEN** release validation runs from a clean install
- **THEN** install integrity, format, lint, typecheck, all test suites, production build, browser health, and quality reports complete successfully with exact counts and results recorded
