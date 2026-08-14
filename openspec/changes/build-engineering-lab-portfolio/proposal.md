## Why

Gabriel needs a new personal portfolio that communicates full-stack engineering depth through a distinctive, award-caliber experience without falling into generic developer, terminal, dashboard, particle, or outer-space aesthetics. The site must combine visual impact with measurable accessibility, responsiveness, discoverability, performance, security, and maintainable architecture from the first implementation checkpoint.

## What Changes

- Replace the default Next.js starter with a Portuguese single-page portfolio built around a precise "digital engineering laboratory" visual language.
- Create a strong typographic hero and a connected technology graph whose nodes and routes communicate real relationships between frontend, backend, data, quality, and delivery tools.
- Add purposeful scroll storytelling, including reveal sequences and one bounded vertical-to-horizontal-to-vertical section with accessible linear fallbacks.
- Present professional identity, experience, technical capabilities, selected work evidence, and contact information using only approved and verifiable facts.
- Support image-free project presentations through architecture, decisions, stack, links, and proven quality evidence rather than invented screenshots.
- Establish a responsive design system using deep neutral surfaces, off-white text, and one accessible blue accent; red remains reserved for semantic states unless the palette checkpoint changes this decision.
- Meet WCAG 2.2 AA through semantic HTML, keyboard and assistive-technology support, visible focus, zoom/reflow, touch alternatives, reduced motion, and manual plus automated testing.
- Implement technical SEO, AI-search readiness, GEO foundations, and accurate Schema.org JSON-LD without AI-specific gimmicks, fabricated authority signals, or unsupported schema.
- Harden the static public site with HTTPS expectations, restrictive security headers, tested CSP, safe external links, dependency review, no visitor-data persistence, and no exposed secrets.
- Enforce performance budgets, Core Web Vitals targets, Lighthouse CI gates, Playwright cross-browser E2E and visual inspection, Prettier with `semi: false`, linting, type checking, unit tests, and production builds.
- Organize content, domain data, presentational sections, motion islands, SEO, schemas, tests, and shared primitives into explicit responsibilities.

## Capabilities

### New Capabilities

- `portfolio-content`: Factual Portuguese portfolio narrative, configurable selected-work evidence, professional experience, stack data, and contact paths.
- `engineering-lab-visual-system`: Responsive visual tokens, typography, blue-accent palette, layout rules, and non-generic engineering-laboratory art direction.
- `interactive-stack-graph`: Semantic and accessible technology relationship graph with meaningful focus, hover, touch, and reduced-motion behavior.
- `scroll-storytelling`: Purposeful reveal choreography and one bounded horizontal storytelling sequence with vertical fallbacks and native navigation behavior.
- `accessibility-and-responsive-ux`: WCAG 2.2 AA, keyboard, screen-reader, zoom, reflow, contrast, touch, preference, and multi-viewport requirements.
- `seo-and-ai-discovery`: Crawlability, metadata, canonicals, social cards, sitemap, robots policy, people-first extractable content, and AI/GEO monitoring foundations.
- `structured-professional-data`: Accurate Schema.org JSON-LD for the person, website, profile page, and visible creative work where applicable.
- `performance-and-observability`: Core Web Vitals, resource and JavaScript budgets, Lighthouse CI, animation performance, and regression evidence.
- `static-site-security`: Threat-scoped headers, CSP, HTTPS, privacy, safe links, asset restrictions, secrets hygiene, and dependency auditing.
- `quality-architecture`: Responsibility-based file structure, server-first rendering, isolated client motion, typed content, and checkpoint validation gates.

### Modified Capabilities

None.

## Impact

- Replaces the current starter UI and metadata under `app/`.
- Adds responsibility-based source modules, permanent visual assets, typed content, tests, and quality configuration.
- Adds only dependencies justified by the approved implementation design: Motion for component-level interaction, GSAP with ScrollTrigger for the bounded horizontal sequence, icon assets, Playwright, unit and accessibility test tooling, Prettier, and Lighthouse CI. Three.js remains behind a measured spike and is excluded unless it creates unique value within accessibility and performance budgets.
- Introduces build-time metadata, JSON-LD, robots, sitemap, social images, and production security headers.
- Keeps the portfolio static-first with no authentication, database, CMS, analytics, cookies, visitor tracking, or persisted contact form in the initial release.
- Uses the canonical public URL `https://gabrielamaral.vercel.app/` and deploys to Vercel only after all release gates pass.
