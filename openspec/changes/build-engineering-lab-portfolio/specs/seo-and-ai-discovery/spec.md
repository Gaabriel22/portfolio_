## ADDED Requirements

### Requirement: Crawlable canonical homepage

The site SHALL expose the canonical public homepage as indexable server-rendered HTML with a successful response, stable canonical URL, Portuguese language declaration, and no critical content hidden behind client interaction.

#### Scenario: Search crawler requests the homepage

- **WHEN** a crawler requests `https://gabrielamaral.vercel.app/`
- **THEN** the response contains the primary identity, professional proposition, experience, visible work, stack summary, contact paths, canonical, title, description, and H1 without requiring client JavaScript

### Requirement: Complete search and social metadata

The homepage SHALL provide unique title and description, canonical, robots directives, Open Graph data, Twitter card data, icons, and a permanent social image that match visible content.

#### Scenario: Metadata is inspected in production

- **WHEN** a search or social crawler reads the deployed page
- **THEN** every absolute URL uses the canonical production origin and no starter, localhost, temporary, or contradictory metadata remains

### Requirement: Robots and sitemap discovery

The site SHALL publish valid `robots.txt` and `sitemap.xml` through supported Next.js conventions.

#### Scenario: Discovery files are requested

- **WHEN** `/robots.txt` and `/sitemap.xml` are fetched in production
- **THEN** they return valid content, reference the canonical origin, include only indexable routes, and do not block ordinary search crawlers or `OAI-SearchBot`

### Requirement: People-first AI-readable content

The site SHALL use direct, factual, self-contained descriptions of Gabriel's role, capabilities, experience, and visible work without writing hidden or duplicated copy solely for AI systems.

#### Scenario: Key passage is extracted alone

- **WHEN** a search or AI system extracts a professional or project summary
- **THEN** the passage remains accurate, attributable, understandable, and consistent with surrounding visible content

### Requirement: No speculative GEO tactics

The implementation MUST NOT add special AI schema, keyword stuffing, fabricated authority, hidden content, mass-generated variants, or `llms.txt` without a documented consumer and approval.

#### Scenario: GEO implementation is reviewed

- **WHEN** SEO and AI-discovery artifacts are audited
- **THEN** every tactic maps to crawlability, people-first content, accurate structured data, official crawler policy, or measurable monitoring rather than an unsupported ranking promise

### Requirement: Discoverability validation

The release SHALL validate rendered metadata, crawl directives, social previews, links, and production indexability.

#### Scenario: SEO gate runs

- **WHEN** the production build and preview are checked
- **THEN** Lighthouse SEO scores 100, metadata tests pass, no broken public link is found, and the deployment is eligible for indexing without guaranteeing ranking or citation
