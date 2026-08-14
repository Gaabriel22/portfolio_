## ADDED Requirements

### Requirement: Accurate JSON-LD graph

The homepage SHALL render a server-side JSON-LD `@graph` containing `Person`, `WebSite`, and `ProfilePage` entities based only on approved visible data.

#### Scenario: Structured data is rendered

- **WHEN** the homepage HTML is inspected
- **THEN** the entities use stable `@id` values, canonical absolute URLs, consistent names and descriptions, and relationships that connect the profile page and website to Gabriel

### Requirement: Conditional creative-work entities

Each enabled visible public project SHALL be represented as `CreativeWork`, and disabled or hidden projects MUST NOT appear in structured data.

#### Scenario: Visible projects change

- **WHEN** a project is enabled, disabled, or reordered in typed content
- **THEN** the generated `CreativeWork` graph remains synchronized with visible project content and public links

### Requirement: No unsupported or private claims

Structured data MUST NOT expose private company identity or invent ratings, reviews, clients, salary, availability, employer details, project outcomes, or unsupported rich-result properties.

#### Scenario: Schema content is compared with the page

- **WHEN** a schema audit compares JSON-LD to visible approved content
- **THEN** every factual property is traceable to visible content and optional unknown properties are omitted

### Requirement: Safe JSON-LD serialization

JSON-LD SHALL be serialized in a native server-rendered script element with `<` escaped as `\u003c` and no untrusted runtime input.

#### Scenario: Serialized payload contains markup-like characters

- **WHEN** content is converted to JSON-LD
- **THEN** the resulting payload cannot terminate the script element or introduce executable markup

### Requirement: Structured-data validation

The final JSON-LD SHALL pass Schema.org Validator without errors and SHALL be inspected in Google's Rich Results Test for supported eligibility diagnostics.

#### Scenario: Validation gate runs

- **WHEN** production structured data is submitted to both validators
- **THEN** Schema.org errors are zero, Google errors are zero for supported features, warnings are resolved or explicitly documented, and no rich-result appearance is guaranteed
