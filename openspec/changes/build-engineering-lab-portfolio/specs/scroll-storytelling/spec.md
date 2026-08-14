## ADDED Requirements

### Requirement: Purposeful reveal choreography

Scroll-linked reveals SHALL communicate hierarchy, relationship, or narrative order and SHALL remain bounded to key moments.

#### Scenario: Content enters the viewport

- **WHEN** a reveal-enabled section reaches its trigger
- **THEN** content becomes available through transform and opacity without delaying reading, moving focus, or replaying excessively

### Requirement: Single bounded horizontal sequence

The page SHALL contain at most one section where native vertical scrolling drives a pinned horizontal track, after which native vertical flow resumes.

#### Scenario: Visitor enters and exits the sequence

- **WHEN** the visitor scrolls through the section with default motion preferences on a supported desktop viewport
- **THEN** the section pins at its top boundary, the child track progresses horizontally in direct proportion to vertical scroll, and the page returns to vertical scrolling at the defined end

#### Scenario: Visitor reverses direction

- **WHEN** the visitor scrolls backward through the sequence
- **THEN** the horizontal progress reverses predictably without jumping, losing content, or changing DOM order

### Requirement: Accessible fallback modes

The horizontal sequence SHALL become a normal vertical sequence when reduced motion is active, zoom or viewport constraints make pinning unsafe, or the implementation detects an unsupported interaction context.

#### Scenario: Reduced motion user reaches the section

- **WHEN** `prefers-reduced-motion: reduce` is active
- **THEN** no pinning or scrubbed horizontal translation occurs and all panels appear in logical vertical order

#### Scenario: Mobile or high-zoom user reaches the section

- **WHEN** the section is viewed on a narrow viewport, coarse pointer profile, or 400% reflow condition
- **THEN** content uses native vertical flow or optional native scroll-snap without requiring horizontal wheel, drag, or precision gestures

### Requirement: Focus and scroll safety

The scroll experience SHALL preserve native browser scrolling, visible focused elements, and deterministic cleanup.

#### Scenario: Keyboard focus enters the sequence

- **WHEN** a user tabs through interactive content inside the section
- **THEN** focus follows DOM order, remains visible and unobscured, and does not become trapped in an off-screen panel

#### Scenario: Component unmounts or layout changes

- **WHEN** the animated component unmounts or its measured layout changes
- **THEN** ScrollTrigger instances and animation contexts are cleaned or refreshed without stale pin spacers, event handlers, or console errors
