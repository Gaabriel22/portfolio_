## ADDED Requirements

### Requirement: Meaningful technology model

The stack graph SHALL derive its categories, nodes, and edges from typed data representing genuine relationships between interface, services, data, quality, and delivery technologies.

#### Scenario: Graph renders from content

- **WHEN** stack content is loaded
- **THEN** every visible icon, label, category, and connection corresponds to an explicit typed record and no random decorative connection is introduced

### Requirement: Equivalent pointer, keyboard, and touch interaction

Every graph selection state SHALL be reachable and reversible with pointer hover, keyboard focus or activation, and touch activation.

#### Scenario: Keyboard user focuses a technology

- **WHEN** a graph node receives keyboard focus
- **THEN** its label and description are available, related nodes and routes are emphasized, focus remains visible, and no pointer action is required

#### Scenario: Touch user selects a technology

- **WHEN** a graph node is tapped
- **THEN** the same relationship explanation shown for hover or focus is presented and can be dismissed or replaced without a drag gesture

### Requirement: Non-visual and no-JavaScript equivalence

The stack section SHALL expose all technologies, categories, and relevant relationships as semantic text independent of the SVG connection layer and client behavior.

#### Scenario: Assistive technology reads the stack

- **WHEN** the visual graph is ignored or unavailable
- **THEN** a logical semantic structure communicates the same technology categories and relationship explanations without duplicate noise

#### Scenario: JavaScript is disabled

- **WHEN** the page loads without client JavaScript
- **THEN** the complete stack content remains visible and understandable in a static layout

### Requirement: Controlled graph motion

Graph animations SHALL use transform, opacity, or SVG stroke presentation without causing layout shift or encoding information solely through motion.

#### Scenario: Reduced motion is requested

- **WHEN** `prefers-reduced-motion: reduce` is active
- **THEN** signal travel, scaling, and animated routing stop while selected and related states remain distinguishable through static shape, weight, text, or contrast
