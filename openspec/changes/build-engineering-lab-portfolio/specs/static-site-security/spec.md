## ADDED Requirements

### Requirement: No visitor-data collection

The initial release SHALL contain no persisted contact form, analytics, advertising, tracking cookies, session replay, authentication, database, or visitor profiling.

#### Scenario: Network activity is inspected

- **WHEN** the deployed homepage loads and its interactions are exercised
- **THEN** no visitor data is sent to an unapproved application or third-party endpoint

### Requirement: HTTPS and security headers

Production SHALL use HTTPS and send tested HSTS, CSP, `X-Content-Type-Options`, `Referrer-Policy`, and minimal `Permissions-Policy` headers.

#### Scenario: Production headers are audited

- **WHEN** the canonical page and static assets are requested over HTTPS
- **THEN** required headers are present with intended values, HTTP does not serve an insecure duplicate, and the page has no mixed content

### Requirement: Restrictive Content Security Policy

CSP SHALL begin in report-only validation and move to enforcement with self-first directives, `object-src 'none'`, `base-uri 'self'`, `frame-ancestors 'none'`, narrow origin allowlists, and no production `unsafe-eval`.

#### Scenario: CSP is enforced

- **WHEN** all primary interactions, metadata, JSON-LD, fonts, icons, and animations run in the production build
- **THEN** there is no unexpected CSP violation and any unavoidable inline exception is constrained, documented, and covered by a regression test

### Requirement: Trusted assets and links

The implementation SHALL use local or explicitly approved assets and typed trusted URLs, with safe relationships on external links opened in a new tab.

#### Scenario: External links are inspected

- **WHEN** a link uses `target="_blank"`
- **THEN** it includes `noopener noreferrer`, has a descriptive accessible name, and points to an approved scheme and host

### Requirement: Safe content rendering

The site MUST NOT use `eval`, unsanitized arbitrary HTML, runtime CDN scripts, or unsanitized JSON-LD serialization.

#### Scenario: Security source audit runs

- **WHEN** source and production output are scanned
- **THEN** prohibited execution patterns are absent and any native JSON-LD script uses the documented safe serializer

### Requirement: Dependency and secret hygiene

Dependencies SHALL be reviewed separately for production and development risk, secrets SHALL be absent from tracked files and public bundles, and forced audit upgrades are prohibited.

#### Scenario: Security gate runs

- **WHEN** release dependency and secret checks execute
- **THEN** production vulnerabilities are zero or explicitly block release, development findings are accurately reported, no secret is detected, and no `npm audit fix --force` has been used
