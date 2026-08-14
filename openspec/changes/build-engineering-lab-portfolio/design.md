## Context

The repository is a clean Next.js 16.3 App Router project with React 19, TypeScript, Tailwind CSS 4, and no active OpenSpec change before this proposal. The current page is the Create Next App starter, so this is a greenfield portfolio rather than a visual migration.

The primary audiences are recruiters, technical leaders, and prospective clients who need to understand Gabriel's full-stack range quickly and verify it through concrete experience, architecture, public links, and measured engineering quality. The experience must create an Awwwards-level first impression while remaining usable with keyboard, touch, screen readers, zoom, reduced motion, constrained devices, and JavaScript failure.

The approved visual metaphor is a digital engineering laboratory: precise geometry, meaningful system relationships, controlled motion, and interfaces that behave like instruments. It explicitly excludes space, particles, floating orbs, code rain, fake terminals, fake dashboards, cyberpunk decoration, and generic AI gradients.

Normative baselines are WCAG 2.2 AA, current Google Search guidance, Schema.org, Core Web Vitals, OWASP-aligned browser controls, and the versioned documentation shipped with the installed Next.js package. Lighthouse is a regression tool, not a complete accessibility certification.

## Goals / Non-Goals

**Goals:**

- Create a memorable single-page portfolio with a coherent engineering-laboratory language.
- Make the connected stack graph the core visual signature and a truthful explanation of technical relationships.
- Use one purposeful pinned horizontal sequence inside otherwise native vertical scrolling.
- Keep the full reading and navigation order logical without animation or JavaScript.
- Reach WCAG 2.2 AA with automated and manual evidence.
- Target Lighthouse 100 in Performance, Accessibility, Best Practices, and SEO under the controlled final audit, with an explicit Performance release floor of 95 because lab scores vary.
- Meet Core Web Vitals good thresholds and stricter laboratory budgets.
- Build crawlable, server-rendered, people-first content that is also easy for search and AI systems to understand and cite.
- Emit accurate JSON-LD only for visible and verified entities.
- Ship a hardened static-first site with no visitor-data collection.
- Keep implementation separated by responsibility and delivered through small verified checkpoints.

**Non-Goals:**

- Blog, CMS, authentication, database, private API, or persisted contact form.
- Analytics, advertising, cookies, session replay, or visitor profiling in the initial release.
- Light theme unless a later change explicitly introduces it.
- WebGL, Three.js, particles, ambient 3D, audio, custom cursor, or artificial smooth scrolling by default.
- Invented client work, testimonials, business metrics, project screenshots, or professional claims.
- Ranking or citation guarantees for Google, ChatGPT, or any other search or AI product.
- Special GEO schema, keyword stuffing, hidden content, mass-generated pages, or fake third-party mentions.

## Decisions

### 1. One-page information architecture with server-rendered truth

The homepage will contain, in DOM and reading order: navigation, hero, professional proposition, interactive stack, experience, selected work evidence, engineering principles, and contact. Content will be rendered by Server Components from typed local data. Interactive layers will enhance existing HTML rather than own critical content.

Why: a single strong route matches the available verified material, minimizes navigation friction, and keeps the experimental experience comprehensible. Server rendering makes content available without waiting for client JavaScript.

Alternative considered: separate project-detail routes. Deferred until the selected work has enough original narrative and assets to justify indexable standalone pages.

### 2. Content is typed, factual, and independently configurable

Professional facts, experience entries, technology nodes, relationships, selected work, external links, and SEO copy will live in typed content modules. Each selected work item can be enabled or removed without changing its rendering component. Initial content may include Atlasia, NestJS Hexagonal Boilerplate, and Faro Energia, but its acceptance checkpoint must confirm which entries remain public.

Project proof will use problem, role, architecture, technical decision, verified result, repository, and demo where available. It will not depend on screenshots. Faro Energia must remain visibly identified as fictional.

Why: Gabriel is uncertain about project inclusion. A content contract separates that editorial decision from the page architecture and prevents invented visual proof.

Alternative considered: omit all work. Rejected as default because experience plus public evidence establishes credibility; configuration still allows removal.

### 3. Visual system: dark engineering laboratory with accessible blue accent

The initial palette uses deep graphite surfaces, warm off-white text, cool neutral secondary text, and one electric/cobalt blue accent. Exact tokens will be locked only after contrast testing. Accent-colored normal text must meet 4.5:1 against every surface; graphical objects and focus indicators must meet 3:1. Red is reserved for errors or exceptional semantic emphasis, not decoration.

Typography will pair a distinctive modern grotesk display face with a restrained mono face for technical labels. Fonts will use `next/font` or local files, restricted weights, explicit fallbacks, and metric-compatible loading to avoid layout shift. The shape system will be consistent and mostly sharp with small controlled radii.

Why: blue reads as precise and technical without turning the whole experience into a warning state. High contrast and restrained materiality keep the complex motion legible.

Alternatives considered: red accent as the primary palette, generic neon green, purple-blue gradients, and mixed light/dark sections. Red was rejected as the default due to semantic overload; the others conflict with the approved direction.

### 4. Stack graph uses semantic HTML plus an SVG connection layer

Technology nodes will be real buttons or links only when they perform an action; otherwise they will be focusable semantic group items with accessible names and descriptions. The connection layer will use SVG paths derived from an explicit relationship model. It will never encode a relationship through color or animation alone.

Pointer hover, keyboard focus, and touch selection will produce the same state: selected node scales within a restrained range, related nodes and routes gain emphasis, and a nearby textual explanation updates. A persistent text/list representation will expose the same categories and relationships to assistive technology and no-JavaScript users.

Why: DOM and SVG provide crisp responsive geometry with much less cost and complexity than WebGL while preserving semantics.

Alternatives considered: canvas, WebGL, and Three.js. They add rendering and accessibility cost without unique value for this graph.

### 5. Motion is split by responsibility

Motion (`motion/react`) will handle component entry, state transitions, graph emphasis, and direct-interaction feedback. GSAP with ScrollTrigger will handle the single pinned horizontal storytelling sequence because it needs precise scroll-to-progress mapping, pinning, and cleanup. These libraries will be isolated in separate client-leaf components and will not animate the same elements.

The horizontal sequence will animate a child track using transform only, with `ease: "none"`, bounded pin duration, and native vertical scroll before and after. It will never replace the browser scrollbar or use a smooth-scroll proxy. Dynamic measurements will be read in batches, invalidated on resize, and cleaned with `useGSAP` or `gsap.context`.

All motion must communicate hierarchy, system relationships, progress, or interaction feedback. Decorative perpetual loops are excluded. `prefers-reduced-motion: reduce` removes pinning, scrubbing, translation, and scaling, preserving content as a static vertical sequence. Motion remains optional enhancement.

Why: each library is used where it is strongest while avoiding a monolithic client page.

Alternatives considered: Motion for everything, GSAP for everything, native CSS only, and Three.js. Motion-only makes the pinned sequence harder to maintain; GSAP-only expands imperative code; CSS alone is insufficient for the bounded narrative; Three.js does not fit the approved visual metaphor.

### 6. Three.js is gated by an evidence-based spike

No Three.js dependency will be installed in the baseline. A later spike may propose one concrete 3D interaction only if it satisfies all of these conditions:

- It conveys information that SVG, CSS, Motion, and GSAP cannot convey comparably.
- It has an equivalent semantic and reduced-motion representation.
- It is lazy-loaded below the fold and does not affect initial content.
- The route still meets JavaScript, transfer, Lighthouse, interaction, and animation-frame budgets on the agreed mobile profile.
- The spike is approved before merging the dependency.

Failing any condition closes the spike with no Three.js dependency.

### 7. Accessibility is a layered conformance process

The implementation will target WCAG 2.2 AA, including semantic landmarks, logical headings, skip navigation, descriptive links, visible and unobscured focus, keyboard parity, target sizes, reflow, text spacing, 200% zoom, 400% reflow checks, reduced motion, contrast, non-color cues, and alternatives to dragging or pointer-only gestures.

Automated checks will use ESLint accessibility rules, axe-core in unit/component and Playwright flows, and Lighthouse Accessibility. Manual checks will cover keyboard-only navigation, NVDA on Windows, browser zoom and text spacing, forced colors/high contrast, reduced motion, touch interaction, and readable content without JavaScript. Lighthouse 100 and zero axe violations are necessary but not sufficient.

The pinned section must not trap focus, obscure focused controls, alter DOM order, or require horizontal wheel/drag input. Focused content must remain visible while the track moves.

### 8. Responsive behavior is composed, not scaled down

Supported CSS viewport width is 320px through 2560px. Desktop may use asymmetry and horizontal pinning. Below the design breakpoint, on coarse pointers, at high zoom, or when reduced motion is enabled, the graph and storytelling content recompose into a vertical sequence with native overflow behavior. No page-level horizontal overflow is allowed.

Playwright projects will cover representative mobile, tablet, desktop, and wide desktop viewports across Chromium, Firefox, and WebKit. Screenshots will be captured for hero, graph states, horizontal section entry/middle/exit, reduced motion, focus visibility, and mobile layouts. Each run will assert no unexpected console error, page error, failed request, hydration warning, or CSP violation.

### 9. SEO, AI discovery, and GEO share the same people-first foundation

The canonical URL is `https://gabrielamaral.vercel.app/`. The page will use unique Portuguese title and description, canonical metadata, language and locale, indexable server-rendered copy, semantic headings, descriptive internal anchors, Open Graph/Twitter metadata, a permanent social image, icons, `robots.txt`, and `sitemap.xml` generated through current Next.js conventions.

Content will state Gabriel's role, location, capabilities, experience, and work in direct factual language. Key claims will remain understandable outside their surrounding visual effect. Verified project metrics will include context and source links where public. There will be no copy written solely for bots.

Robots policy will permit normal search crawling and will not block `OAI-SearchBot`. Training-specific crawler policy remains an explicit editorial/privacy choice rather than being conflated with search inclusion. `llms.txt` is not required because Google states it neither helps nor harms Google visibility; it may only be added later for a documented consumer.

Why: official Google guidance treats AEO/GEO as foundational SEO plus valuable original content, not a separate markup trick. OpenAI guidance specifically identifies `OAI-SearchBot` for ChatGPT search discovery.

### 10. Structured data is accurate, server-rendered, and sanitized

The homepage will emit a JSON-LD `@graph` containing `Person`, `WebSite`, and `ProfilePage`. Visible public projects may be represented as `CreativeWork` entries related to the person. `sameAs`, `knowsAbout`, alumni information, job information, URLs, and descriptions must match visible approved content.

The private company identity will not be emitted as `Organization`. The site will not use unsupported ratings, testimonials, `FAQPage`, `Product`, or employment claims. JSON-LD serialization will escape `<` as `\u003c`, remain server-rendered, and be validated with Schema.org Validator. Google Rich Results Test will be used for eligibility diagnostics without assuming that every valid Schema.org type produces a rich result.

### 11. Static-first security is threat-scoped

The initial site accepts no untrusted form input and stores no visitor data. Security work therefore focuses on browser delivery and supply chain:

- HTTPS-only production and HSTS after deployment validation.
- CSP developed in report-only mode, then enforced with `default-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `frame-ancestors 'none'`, narrow script/style/image/font/connect sources, and no production `unsafe-eval`.
- `X-Content-Type-Options: nosniff`, strict `Referrer-Policy`, minimal `Permissions-Policy`, and frame protection through CSP.
- No runtime CDN dependencies, arbitrary HTML, unsanitized URLs, exposed secrets, or unnecessary third-party origins.
- External new-tab links use `noopener noreferrer` and URLs come from trusted typed content.
- Production and development dependency audits are reported separately; forced audit upgrades are prohibited.

A CSP compatibility spike will choose the strictest policy that preserves static rendering and Next.js runtime behavior. If a limited inline exception is unavoidable, it must be documented, tested, and constrained rather than silently weakening the policy.

### 12. Performance budgets govern visual ambition

The target route is statically generated. Server Components remain the default; every interactive feature is a small client leaf. Motion libraries and non-critical graph code will be loaded only where needed. Fonts and icons are subsetted, below-fold work is deferred, and animations use transform/opacity.

Release targets under the agreed mobile Lighthouse profile:

- Stretch: 100 in Performance, Accessibility, Best Practices, and SEO.
- Hard gate: Performance at least 95; Accessibility, Best Practices, and SEO exactly 100.
- Final evidence: three production-build runs, median Performance at least 95 with no run below 93; the other categories must remain 100 in every run.
- Lab LCP at most 2.5s, TBT at most 200ms, and CLS at most 0.1.
- Field-oriented goals: LCP at most 2.5s, INP at most 200ms, and CLS at most 0.1 at p75 when field data exists.
- Homepage initial compressed JavaScript budget: 170 KiB, documented with framework/runtime accounting.
- Initial transferred resources budget: 1.0 MiB on the audited route.
- No application-authored long task over 50ms during critical interactions in the performance trace.
- Main scroll choreography target: at least 55 FPS on the agreed emulated mobile profile, with no visible layout shift.

Budgets are measured before and after adding the graph, Motion, GSAP, and any optional visual spike. A missed budget blocks the checkpoint until the effect is optimized, simplified, deferred, or removed.

### 13. File architecture follows responsibility

Planned structure:

```text
app/
  layout.tsx
  page.tsx
  globals.css
  robots.ts
  sitemap.ts
  opengraph-image.tsx
components/
  layout/
  sections/
  motion/
  graph/
  ui/
content/
  profile.ts
  experience.ts
  projects.ts
  stack.ts
lib/
  seo/
  schema/
  security/
  motion/
  validation/
styles/
  tokens.css
tests/
  unit/
  accessibility/
  e2e/
  visual/
```

The exact directories may be adjusted to Next.js conventions, but content, visual sections, motion behavior, graph modeling, SEO/schema, and tests must not collapse into one page component.

### 14. Quality gates are checkpoint-local

Prettier will be configured at foundation time with `semi: false`; `format:check` runs at every checkpoint. Each implementation slice ends with its focused tests plus formatting, lint, type checking, and production build when relevant. Playwright visual and cross-browser flows start as soon as the first composed section exists, not only at final release.

Final quality aggregates formatting, lint, type checking, unit/component tests, axe, Playwright Chromium/Firefox/WebKit, no-JavaScript and preference modes, Lighthouse CI, schema validation, header/CSP checks, dependency audits, bundle budgets, and visual inspection.

## Risks / Trade-offs

- [Pinned horizontal scrolling can disorient users or trap navigation] -> Limit it to one bounded section, preserve vertical DOM order, provide immediate vertical fallbacks, test keyboard/touch/zoom/reduced motion, and never replace native scrolling.
- [Motion plus GSAP can inflate JavaScript and main-thread work] -> Keep server-first composition, isolate client leaves, lazy-load below-fold behavior, measure after each motion checkpoint, and remove effects that miss budgets.
- [Running Motion and GSAP can cause ownership conflicts] -> Assign each DOM subtree to one animation system and prohibit both libraries from controlling the same element.
- [The graph may become decorative or inaccessible] -> Derive paths from a typed relationship model, expose equivalent text, maintain focus/touch parity, and verify without SVG or JavaScript.
- [A blue accent may fail contrast on dark surfaces] -> Lock tokens only after automated ratio checks and use off-white text inside accent controls when required.
- [No project screenshots may weaken visual proof] -> Turn verifiable architecture, decisions, links, and metrics into bespoke diagrams; do not fabricate product imagery.
- [Lighthouse 100 Performance is sensitive to environment variance] -> Keep 100 as stretch target, enforce stable floors and direct metric budgets, run three final samples, and report exact results without rounding claims.
- [Strict CSP can conflict with Next.js inline runtime behavior or static rendering] -> Develop in report-only mode, test the production output, choose a documented hash/nonce/compatible exception strategy, and prefer static performance unless the threat reduction justifies dynamic rendering.
- [Schema can overstate facts or promise unsupported rich results] -> Generate only from approved visible data, validate twice, and keep optional fields absent rather than guessed.
- [AI-search tactics drift quickly] -> Follow official crawler and Search guidance, avoid ranking promises, and place monitoring/policy changes in later review tasks rather than hardcoding speculative hacks.
- [Three.js temptation can derail performance and art direction] -> Do not install it in baseline; require a separately approved spike with measurable unique value.

## Migration Plan

1. Record starter baseline, dirty-worktree boundaries, and dependency state.
2. Establish formatting, testing, quality scripts, typed content, and design tokens.
3. Replace starter metadata and shell while preserving static generation.
4. Build and accept static sections before adding motion.
5. Add the stack graph in semantic static form, then progressive interaction.
6. Add reveal choreography, then the bounded horizontal sequence behind its fallbacks.
7. Add SEO, AI-discovery, schema, and security delivery controls.
8. Optimize against budgets and complete cross-browser/manual audits.
9. Deploy a preview, validate production headers, crawling, social metadata, schema, and Lighthouse.
10. Promote only after all hard gates pass and the visual review is accepted.

Rollback is a Vercel deployment rollback to the last accepted checkpoint. Every checkpoint is designed as an independently reversible commit.

## Open Questions

- At the content acceptance checkpoint, confirm whether all three public projects remain visible or whether one or more should be disabled.
- At the palette acceptance checkpoint, confirm the final blue token family after real contrast and visual tests; changing to red requires a new semantic palette review.
- The Three.js spike is optional and closed by default. It opens only through explicit approval after the non-3D experience is visually reviewed.
