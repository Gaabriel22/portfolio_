## ADDED Requirements

### Requirement: Engineering laboratory art direction

The interface SHALL use a precise digital-engineering language based on typography, meaningful geometry, connected modules, controlled depth, and system behavior.

#### Scenario: Visual language is reviewed

- **WHEN** the composed homepage is inspected at desktop and mobile widths
- **THEN** it does not rely on particles, space scenery, floating orbs, code rain, fake terminals, fake dashboards, cyberpunk decoration, generic AI gradients, or equal three-card template rows

### Requirement: Single accessible accent system

The interface SHALL use one approved blue accent family consistently across interactive emphasis while reserving red for semantic states or explicitly approved exceptional emphasis.

#### Scenario: Accent appears on text or controls

- **WHEN** accent color is used against any surface
- **THEN** normal text reaches at least 4.5:1 contrast, large text reaches at least 3:1, and graphical or focus indicators reach at least 3:1

#### Scenario: Palette tokens are audited

- **WHEN** all rendered sections are inspected
- **THEN** no unrelated accent family or unapproved decorative red appears

### Requirement: Consistent typography and shape

The visual system SHALL define reusable tokens for type, spacing, color, border, radius, elevation, motion, and layer order.

#### Scenario: New section uses the system

- **WHEN** a section is implemented
- **THEN** it consumes shared semantic tokens and follows the documented shape and layer rules rather than introducing isolated values without rationale

### Requirement: Distinct responsive compositions

Each major section SHALL define intentional desktop and mobile compositions while preserving the same content and reading order.

#### Scenario: Layout crosses the mobile breakpoint

- **WHEN** the viewport becomes narrower than the section's multi-column breakpoint
- **THEN** asymmetric layouts recompose into a legible single-column or native scroll-snap arrangement without shrinking desktop geometry beyond usability
