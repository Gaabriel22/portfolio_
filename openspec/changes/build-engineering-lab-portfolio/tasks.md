## 1. Baseline and worktree boundaries

- [x] 1.1 Record the current `git status --short`, preserve all pre-existing deletions and untracked user files, and confirm that private context and concept-reference files remain untracked.
- [x] 1.2 Record the current Node, npm, Next.js, React, TypeScript, and dependency-tree baseline with `node --version`, `npm --version`, and `npm ls --depth=0`.
- [x] 1.3 Run the starter `npm run lint` and `npm run build`, recording exact pass or failure state before replacement.
- [x] 1.4 Read the installed Next.js 16.3 guides relevant to each implementation area before code changes, including metadata, JSON-LD, CSP, accessibility, fonts, images, and lazy loading.
- [x] 1.5 Verify `openspec.cmd validate build-engineering-lab-portfolio --strict` before apply and record the baseline result.

## 2. Formatting and quality foundation

- [x] 2.1 Add Prettier configuration with `semi: false`, project-appropriate ignores, `format`, and `format:check` scripts.
- [x] 2.2 Add explicit `typecheck` and production `build` quality scripts without weakening strict TypeScript or ESLint rules.
- [x] 2.3 Add Vitest, Testing Library, jest-dom, and jsdom configuration for unit and component tests.
- [x] 2.4 Add Playwright configuration for Chromium, Firefox, and WebKit with deterministic viewport, reduced-motion, console, page-error, request-failure, and screenshot helpers.
- [x] 2.5 Add axe-core integration for component and Playwright accessibility checks.
- [x] 2.6 Add Lighthouse CI configuration and scripts for the production build and agreed mobile profile.
- [x] 2.7 Add focused scripts for unit, accessibility, E2E, visual capture, Lighthouse, and the final aggregate quality suite.
- [x] 2.8 Run `npm ci`, require completion, and verify the clean dependency tree with `npm ls --depth=0`.
- [x] 2.9 Run `npm run format:check`, `npm run lint`, `npm run typecheck`, the starter unit test, and `npm run build`; fix the foundation until all gates pass.
- [x] 2.10 Record checkpoint evidence and confirm the diff is limited to tooling and quality foundation before the checkpoint commit.

## 3. Source architecture and typed content

- [x] 3.1 Create responsibility-based directories for layout, sections, motion, graph, UI, content, SEO, schema, security, validation, styles, and tests.
- [x] 3.2 Define TypeScript contracts for profile, experience, education, technology categories, technology nodes, relationships, projects, evidence, and trusted external links.
- [x] 3.3 Add build-time validation for unique IDs, graph edge integrity, required public fields, allowed URL schemes and hosts, and enabled-project consistency.
- [x] 3.4 Populate factual Portuguese profile, experience, education, stack, contact, and project records from approved information without referencing the private source file.
- [x] 3.5 Make selected projects independently enabled and ordered, with explicit fiction disclosure data for Faro Energia.
- [x] 3.6 Add unit tests covering content validation, unsafe URLs, duplicate IDs, dangling relationships, and disabled project behavior.
- [x] 3.7 Present the enabled-project list and core public copy for Gabriel's content acceptance; update typed content from that decision before visual implementation.
- [x] 3.8 Run `npm run format:check`, `npm run lint`, `npm run typecheck`, focused unit tests, and `npm run build`.
- [x] 3.9 Record checkpoint evidence and confirm the diff is limited to architecture and content before the checkpoint commit.

## 4. Visual tokens and semantic shell

- [x] 4.1 Define graphite, off-white, neutral, blue-accent, semantic-state, typography, spacing, radius, border, motion, and z-index tokens in one theme.
- [x] 4.2 Test every planned foreground/background pair and lock only tokens meeting 4.5:1 text and 3:1 graphical/focus contrast requirements.
- [x] 4.3 Configure the approved display and mono font sources with minimal weights, stable fallbacks, and no runtime font CDN.
- [x] 4.4 Replace starter metadata, language, global CSS, and page wrapper with a semantic static shell containing skip link, header, single-line desktop navigation, main landmarks, and footer.
- [x] 4.5 Add global focus-visible, selection, forced-colors, text-spacing-safe, reduced-motion, and overflow protections.
- [x] 4.6 Add tests for landmarks, H1 count, heading order, document language, skip-link behavior, token contrast, and page-level horizontal overflow.
- [x] 4.7 Capture and inspect Playwright screenshots at 320px, mobile, tablet, desktop, and 2560px widths before accepting the shell.
- [x] 4.8 Run `npm run format:check`, `npm run lint`, `npm run typecheck`, focused tests, Playwright shell smoke, axe, and `npm run build`.
- [x] 4.9 Record checkpoint evidence and confirm the diff is limited to visual foundation and shell before the checkpoint commit.

## 5. Hero and professional proposition

- [x] 5.1 Implement a server-rendered asymmetric hero with Gabriel's name, role, concise proposition, one work intent, and one contact intent.
- [x] 5.2 Create the first engineering-laboratory visual composition using meaningful structural modules rather than particles, space, terminal, dashboard, or generic glow motifs.
- [x] 5.3 Ensure hero headline, proposition, and primary actions fit the initial viewport at representative desktop and mobile heights.
- [x] 5.4 Implement tactile hover, active, and focus states without adding automatic hero motion yet.
- [x] 5.5 Add unit and accessibility tests for hero content, CTA names, safe destinations, focus states, and no-JavaScript availability.
- [x] 5.6 Capture and manually inspect hero screenshots on mobile, desktop, wide desktop, forced colors, focus-visible, and no-JavaScript states.
- [x] 5.7 Run `npm run format:check`, `npm run lint`, `npm run typecheck`, focused tests, Playwright visual/smoke, axe, and `npm run build`.
- [x] 5.8 Record checkpoint evidence and confirm the diff is limited to the hero before the checkpoint commit.

## 6. Professional narrative and experience

- [x] 6.1 Implement a concise server-rendered professional proposition section with concrete full-stack scope and no unsupported expertise claim.
- [x] 6.2 Implement experience as an engineering-capability progression rather than a generic card grid or decorative timeline.
- [x] 6.3 Preserve confidential-work restrictions and avoid private interfaces, URLs, code, clients, users, and invented impact metrics.
- [x] 6.4 Implement education and supporting professional facts only where they strengthen the narrative and remain scannable.
- [x] 6.5 Add tests for factual content, chronological ordering, disabled data, semantic headings, and no-JavaScript reading order.
- [x] 6.6 Capture and inspect desktop/mobile screenshots for hierarchy, density, text wrapping, and absence of repetitive layout families.
- [x] 6.7 Run `npm run format:check`, `npm run lint`, `npm run typecheck`, focused tests, Playwright visual/smoke, axe, and `npm run build`.
- [x] 6.8 Record checkpoint evidence and confirm the diff is limited to professional narrative and experience before the checkpoint commit.

## 7. Static stack graph

- [x] 7.1 Build the graph data adapter that groups technologies and calculates only declared relationships.
- [x] 7.2 Implement the static technology node layout with recognizable approved icons, visible text labels, and responsive category composition.
- [x] 7.3 Implement the SVG route layer with deterministic paths, non-color relationship cues, and no decorative random edges.
- [x] 7.4 Add a semantic textual representation that exposes all categories and relationships without SVG, CSS effects, or JavaScript.
- [x] 7.5 Add unit tests for graph rendering, relationship mapping, accessible labels, icon treatment, and static fallback equivalence.
- [x] 7.6 Capture and inspect graph screenshots at mobile, tablet, desktop, 200% zoom, 400% reflow, and forced colors.
- [x] 7.7 Run `npm run format:check`, `npm run lint`, `npm run typecheck`, focused tests, Playwright visual/smoke, axe, and `npm run build`.
- [x] 7.8 Record checkpoint evidence and confirm the diff is limited to the static graph before the checkpoint commit.

## 8. Interactive graph with Motion

- [x] 8.1 Install `motion` and record the production bundle delta before implementing interaction.
- [x] 8.2 Isolate graph interaction in a client-leaf component while leaving labels, categories, and descriptions server-rendered.
- [x] 8.3 Implement equivalent hover, keyboard focus/activation, and touch selection states with restrained node scale and meaningful route emphasis.
- [x] 8.4 Implement a nearby textual explanation for the selected technology and relationships without noisy live-region announcements on mere hover.
- [x] 8.5 Add a reduced-motion mode that removes signal travel and scaling while retaining static selected and related states.
- [x] 8.6 Add component and Playwright tests for keyboard, pointer, touch, selection replacement/dismissal, reduced motion, and no-JavaScript fallback.
- [x] 8.7 Profile graph interactions for layout shift, long tasks, and unnecessary rerenders; optimize or simplify any failure.
- [x] 8.8 Capture and inspect default, hover, focus, touch-selected, reduced-motion, and forced-colors screenshots on mobile and desktop.
- [x] 8.9 Run `npm run format:check`, `npm run lint`, `npm run typecheck`, focused tests, Playwright visual/E2E, axe, bundle check, and `npm run build`.
- [x] 8.10 Record exact bundle and interaction evidence and confirm the diff is limited to interactive graph work before the checkpoint commit.

## 9. Selected-work evidence in static flow

- [x] 9.1 Implement selected-work modules from enabled typed content using problem, role, architecture, decision, stack, verified result, and public links.
- [x] 9.2 Create distinct image-free visual evidence for each project from truthful architecture and data relationships instead of fabricated screenshots.
- [x] 9.3 Keep Faro Energia's fiction disclosure visible and programmatically associated with its project content.
- [x] 9.4 Implement a complete vertical static layout that will remain the mobile, high-zoom, reduced-motion, and no-JavaScript fallback.
- [x] 9.5 Add tests for enabled/disabled projects, exact evidence, external links, fiction disclosure, semantic reading order, and empty-slot absence.
- [x] 9.6 Capture and inspect every selected-work module on mobile and desktop before horizontal enhancement.
- [x] 9.7 Run `npm run format:check`, `npm run lint`, `npm run typecheck`, focused tests, Playwright visual/smoke, axe, and `npm run build`.
- [x] 9.8 Record checkpoint evidence and confirm the diff is limited to static selected work before the checkpoint commit.

## 10. Reveal motion layer

- [ ] 10.1 Define a small shared Motion reveal vocabulary for hierarchy, sequencing, and direct feedback with transform/opacity only.
- [ ] 10.2 Add reveals to approved key moments without animating every section or delaying critical content.
- [ ] 10.3 Ensure reveals trigger once where repetition adds no value and remain fully disabled under reduced motion.
- [ ] 10.4 Add tests for static initial HTML, reveal completion, reduced-motion behavior, focus stability, and cleanup.
- [ ] 10.5 Capture and inspect entry, settled, reduced-motion, and low-height viewport states.
- [ ] 10.6 Profile the composed page for long tasks, layout shifts, and frame drops after Motion reveals.
- [ ] 10.7 Run `npm run format:check`, `npm run lint`, `npm run typecheck`, focused tests, Playwright visual/E2E, axe, performance trace, and `npm run build`.
- [ ] 10.8 Record exact motion evidence and confirm the diff is limited to reveal choreography before the checkpoint commit.

## 11. Bounded horizontal storytelling with GSAP

- [ ] 11.1 Install `gsap` and `@gsap/react`, register ScrollTrigger once, and record the production bundle delta.
- [ ] 11.2 Implement the desktop pinned section with native vertical input, a transform-only child track, `start: "top top"`, calculated end distance, scrubbed progress, and `ease: "none"`.
- [ ] 11.3 Keep Motion and GSAP ownership in separate DOM subtrees and add deterministic `useGSAP` or context cleanup.
- [ ] 11.4 Implement responsive invalidation and refresh behavior without custom smooth scrolling or continuous React scroll state.
- [ ] 11.5 Activate immediate vertical fallback for reduced motion, narrow viewports, coarse-pointer constraints, high zoom, and no JavaScript.
- [ ] 11.6 Ensure tab focus never lands in an off-screen panel, remains unobscured, and follows unchanged DOM order in both directions.
- [ ] 11.7 Add Playwright tests for section entry, midpoint, exit, reverse scroll, resize, keyboard traversal, touch/mobile fallback, reduced motion, and cleanup.
- [ ] 11.8 Capture and inspect entry, multiple midpoints, exit, reverse, focused-control, mobile, high-zoom, and reduced-motion screenshots.
- [ ] 11.9 Profile the entire sequence on the agreed mobile emulation and require no application-authored task over 50ms, at least 55 FPS target, and zero visible CLS.
- [ ] 11.10 Run `npm run format:check`, `npm run lint`, `npm run typecheck`, focused tests, full Playwright visual/E2E, axe, bundle check, trace check, and `npm run build`.
- [ ] 11.11 Record exact bundle, trace, and browser evidence and confirm the diff is limited to horizontal storytelling before the checkpoint commit.

## 12. Three.js decision spike

- [ ] 12.1 Review the complete SVG/CSS/Motion/GSAP experience and write one concrete problem that only 3D could materially improve, or close the spike as unnecessary.
- [ ] 12.2 If no unique information value exists, document the no-install decision and complete this checkpoint without adding Three.js.
- [ ] 12.3 If a unique value is approved, prototype it outside the critical path with semantic, reduced-motion, no-JavaScript, bundle, transfer, long-task, and frame-rate evidence.
- [ ] 12.4 Remove the prototype and dependency if any acceptance condition fails; do not keep an unused or merely decorative Three.js package.
- [ ] 12.5 Run `npm run format:check`, `npm run lint`, `npm run typecheck`, relevant spike tests, budget checks, and `npm run build` before recording the decision.
- [ ] 12.6 Record the accepted no-3D or approved-3D outcome as an independently reviewable checkpoint before the checkpoint commit.

## 13. Contact and closing composition

- [ ] 13.1 Implement the closing section so visual connection routes converge into one clear contact intent without a persisted form.
- [ ] 13.2 Add email, LinkedIn, and GitHub actions with descriptive labels, trusted URLs, and safe external-link relationships.
- [ ] 13.3 Implement the footer without build numbers, atmospheric location/time strips, duplicate CTA intents, or decorative status indicators.
- [ ] 13.4 Add tests for contact destinations, safe link attributes, keyboard order, visible focus, and no network submission.
- [ ] 13.5 Capture and inspect closing composition on mobile, desktop, keyboard focus, and forced-colors modes.
- [ ] 13.6 Run `npm run format:check`, `npm run lint`, `npm run typecheck`, focused tests, Playwright visual/E2E, axe, and `npm run build`.
- [ ] 13.7 Record checkpoint evidence and confirm the diff is limited to contact and footer before the checkpoint commit.

## 14. Complete responsive and accessibility pass

- [ ] 14.1 Test and fix layouts across 320px, representative phones, tablet, 1024px desktop, standard desktop, ultrawide, and 2560px widths.
- [ ] 14.2 Test and fix 200% zoom, 400% reflow, WCAG text-spacing overrides, browser font enlargement, and page-level overflow.
- [ ] 14.3 Test and fix keyboard-only navigation, skip link, focus order, focus visibility, focus obscuration, and keyboard traps across the full page.
- [ ] 14.4 Test and fix NVDA reading, landmark navigation, heading navigation, link purpose, graph alternatives, and dynamic-state announcements.
- [ ] 14.5 Test and fix reduced motion, forced colors, high contrast, coarse pointer, touch targets, orientation changes, and no-JavaScript behavior.
- [ ] 14.6 Run axe component checks and full-page axe flows with zero serious or critical violations and resolve all applicable lower-impact findings.
- [ ] 14.7 Complete the applicable WCAG 2.2 A/AA checklist with environment, evidence, result, and limitation fields.
- [ ] 14.8 Capture and manually inspect the full visual matrix in Chromium, Firefox, and WebKit, including critical interaction states and console/network health.
- [ ] 14.9 Run `npm run format:check`, `npm run lint`, `npm run typecheck`, unit/component tests, accessibility tests, full Playwright visual/E2E, and `npm run build`.
- [ ] 14.10 Record exact accessibility and responsive evidence and confirm the diff is limited to remediation before the checkpoint commit.

## 15. SEO, AI discovery, and structured data

- [ ] 15.1 Implement canonical production metadata, Portuguese title and description, robots directives, Open Graph/Twitter fields, icons, and a permanent social image using current Next.js conventions.
- [ ] 15.2 Implement `robots.ts` and `sitemap.ts` with the canonical origin, only indexable routes, and explicit non-blocking of `OAI-SearchBot`.
- [ ] 15.3 Review visible copy for clear people-first professional and project passages that remain accurate when extracted without adding hidden AI-only text.
- [ ] 15.4 Implement stable server-rendered JSON-LD `@graph` entities for `Person`, `WebSite`, and `ProfilePage`, plus conditional visible `CreativeWork` entries.
- [ ] 15.5 Implement safe JSON-LD serialization that escapes `<` and excludes private, unknown, disabled, or unsupported properties.
- [ ] 15.6 Add automated tests for metadata, canonical origin, social image, robots, sitemap, crawler access, JSON-LD IDs, schema-content parity, and disabled projects.
- [ ] 15.7 Validate the rendered production JSON-LD with Schema.org Validator and Google's Rich Results Test, recording errors, warnings, and supported-feature scope.
- [ ] 15.8 Run a production crawl/link check and Lighthouse SEO, requiring zero broken public links, no temporary metadata, and SEO 100.
- [ ] 15.9 Document that Google needs no special AI schema and ignores `llms.txt`, and do not add speculative GEO artifacts without an approved consumer.
- [ ] 15.10 Run `npm run format:check`, `npm run lint`, `npm run typecheck`, SEO/schema tests, Playwright crawler/no-JavaScript checks, Lighthouse SEO, and `npm run build`.
- [ ] 15.11 Record exact SEO, AI-discovery, and schema evidence and confirm the diff is limited to discoverability before the checkpoint commit.

## 16. Security hardening

- [ ] 16.1 Create a static-site threat checklist covering injection, unsafe URLs, framing, content-type confusion, referrer leakage, overbroad permissions, dependency compromise, secret exposure, and unapproved network calls.
- [ ] 16.2 Implement HTTPS expectations, HSTS deployment plan, `X-Content-Type-Options`, strict `Referrer-Policy`, minimal `Permissions-Policy`, and frame protection.
- [ ] 16.3 Implement the narrow CSP in report-only mode and test all production fonts, icons, scripts, JSON-LD, images, Motion, GSAP, and Next.js runtime behavior.
- [ ] 16.4 Resolve CSP violations, document any constrained inline compatibility exception, prohibit production `unsafe-eval`, and move the tested policy to enforcement.
- [ ] 16.5 Add automated checks for required headers, CSP directives, safe external links, allowed URL schemes, mixed content, runtime CDN absence, prohibited execution patterns, and public secret exposure.
- [ ] 16.6 Run production and development dependency audits separately, remediate deliberately, and do not use `npm audit fix --force`.
- [ ] 16.7 Exercise the full production flow while asserting zero unexpected CSP, console, page, network, or mixed-content error.
- [ ] 16.8 Run `npm run format:check`, `npm run lint`, `npm run typecheck`, security tests, Playwright security flow, dependency audits, and `npm run build`.
- [ ] 16.9 Record exact security evidence and residual risks and confirm the diff is limited to hardening before the checkpoint commit.

## 17. Performance optimization and Lighthouse

- [ ] 17.1 Record production-route baseline and final bundle composition with explicit framework/runtime accounting.
- [ ] 17.2 Enforce the 170 KiB compressed initial JavaScript and 1.0 MiB initial transfer budgets; defer, split, subset, or remove features that exceed them.
- [ ] 17.3 Optimize font loading, critical CSS, icons, SVG paths, client boundaries, motion imports, and below-fold execution without changing accepted visuals.
- [ ] 17.4 Verify static generation, stable dimensions, no layout shift from fonts or diagrams, and no unnecessary client-side data fetch.
- [ ] 17.5 Record performance traces for hero load, graph interaction, horizontal sequence, and contact navigation; eliminate application-authored long tasks over 50ms in critical flows.
- [ ] 17.6 Run the agreed animation profile and meet the 55 FPS target or simplify the offending effect.
- [ ] 17.7 Run Lighthouse CI three times against the production build, targeting 100 in every category and enforcing Performance median at least 95 with no run below 93 plus 100 Accessibility, Best Practices, and SEO in every run.
- [ ] 17.8 Require LCP at most 2.5s, TBT at most 200ms, CLS at most 0.1, and INP at most 200ms when measurable; report unavailable field data honestly.
- [ ] 17.9 Run `npm run format:check`, `npm run lint`, `npm run typecheck`, full tests, bundle checks, trace checks, Lighthouse CI, and `npm run build`.
- [ ] 17.10 Record exact scores, metrics, budgets, and accepted variance and confirm the diff is limited to optimization before the checkpoint commit.

## 18. Final release validation and documentation

- [ ] 18.1 Run a clean `npm ci`, wait for completion, and require `npm ls --depth=0` to confirm install integrity before release gates.
- [ ] 18.2 Run the aggregate quality suite covering format, lint, typecheck, unit/component, axe, Chromium, Firefox, WebKit, visual, no-JavaScript, preference, security, bundle, production build, and Lighthouse checks.
- [ ] 18.3 Manually inspect final Playwright screenshots for every agreed viewport and critical state, and resolve every clipping, overlap, hierarchy, contrast, generic-pattern, or motion issue.
- [ ] 18.4 Verify zero unexpected console, hydration, page, network, CSP, mixed-content, or failed-resource error across the final browser matrix.
- [ ] 18.5 Deploy a Vercel preview and validate the canonical-origin behavior, HTTPS, headers, crawling, social card, JSON-LD, responsive visuals, and Lighthouse against the deployed environment.
- [ ] 18.6 Write the README only after implementation gates pass, documenting factual scope, architecture, animation rationale, accessibility, SEO/AI/GEO position, schema, security, performance budgets, commands, and exact validation results.
- [ ] 18.7 Keep implementation and final documentation in separate commit-ready checkpoints and exclude private context, temporary references, generated review images, and test artifacts from tracked output.
- [ ] 18.8 Run `openspec.cmd validate build-engineering-lab-portfolio --strict` and confirm every completed task matches actual evidence before release acceptance.
- [ ] 18.9 Present final status with exact pass counts, Lighthouse runs, Core Web Vitals, accessibility manual coverage, dependency-audit split, known limitations, and deployment URL without overstating any result.
