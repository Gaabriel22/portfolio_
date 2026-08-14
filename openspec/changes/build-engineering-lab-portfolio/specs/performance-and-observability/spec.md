## ADDED Requirements

### Requirement: Static-first delivery

The primary route SHALL be statically generated unless a later accepted requirement proves dynamic rendering necessary.

#### Scenario: Production build completes

- **WHEN** the route output is inspected
- **THEN** the homepage is reported as static and its critical text and layout are present without client-side data fetching

### Requirement: Client JavaScript isolation

Server Components SHALL remain the default, and browser-only graph or animation behavior SHALL be isolated in small client-leaf components loaded only where required.

#### Scenario: Bundle composition is inspected

- **WHEN** the production bundle is analyzed
- **THEN** static section content is absent from unnecessary client boundaries and optional motion code does not inflate unrelated components

### Requirement: Lighthouse release gates

The controlled final audit SHALL target 100 in all four Lighthouse categories and SHALL enforce Performance at least 95 plus Accessibility, Best Practices, and SEO at 100.

#### Scenario: Three final Lighthouse runs complete

- **WHEN** the production build is audited three times with the agreed mobile profile
- **THEN** median Performance is at least 95, no Performance run is below 93, and Accessibility, Best Practices, and SEO equal 100 in every run

### Requirement: Core Web Vitals and laboratory budgets

The page SHALL meet LCP at most 2.5 seconds, INP at most 200 milliseconds when measurable, CLS at most 0.1, and TBT at most 200 milliseconds under the agreed profiles.

#### Scenario: Performance evidence is collected

- **WHEN** Lighthouse and interaction traces run against the production build
- **THEN** each measured metric meets its limit and any unavailable field metric is reported as unavailable rather than treated as passed

### Requirement: Resource budgets

The homepage SHALL keep initial compressed JavaScript at or below 170 KiB and initial transferred resources at or below 1.0 MiB under the documented accounting method.

#### Scenario: Motion dependency is added

- **WHEN** Motion, GSAP, ScrollTrigger, or another visual dependency enters the production bundle
- **THEN** before-and-after bundle evidence is recorded and a budget regression blocks the checkpoint until optimized, deferred, simplified, or removed

### Requirement: Animation performance budget

Critical scroll and graph interactions SHALL avoid application-authored long tasks over 50 milliseconds and target at least 55 FPS on the agreed emulated mobile profile.

#### Scenario: Horizontal sequence is profiled

- **WHEN** the complete sequence is recorded in a performance trace
- **THEN** it uses compositor-friendly properties, avoids layout thrashing, shows no visible layout shift, and meets the long-task and frame-rate budgets or is simplified

### Requirement: Performance regression evidence

Each visual checkpoint SHALL record relevant Lighthouse, bundle, trace, or Core Web Vitals evidence instead of deferring performance work to final release.

#### Scenario: A checkpoint completes

- **WHEN** a major visual or motion feature is accepted
- **THEN** its focused performance gate and the current budget status are documented with exact results
