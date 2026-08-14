## ADDED Requirements

### Requirement: WCAG 2.2 AA target

The released site SHALL satisfy all applicable WCAG 2.2 Level A and AA success criteria with documented automated and manual evidence.

#### Scenario: Accessibility release audit runs

- **WHEN** the final production build is audited
- **THEN** axe reports zero serious or critical violations, Lighthouse Accessibility scores 100, and the manual WCAG checklist has no unresolved A or AA failure

### Requirement: Semantic navigation and structure

The page SHALL use valid landmarks, one descriptive H1, logical heading levels, a skip link, descriptive link purposes, and Portuguese document language.

#### Scenario: Screen-reader user navigates by structure

- **WHEN** the page is explored through landmarks and headings
- **THEN** regions and content order communicate the same hierarchy as the visual composition

### Requirement: Complete keyboard operation

All functionality SHALL work with keyboard alone using visible, non-obscured focus in a logical order and without a keyboard trap.

#### Scenario: Keyboard-only journey completes

- **WHEN** a user navigates from the skip link through navigation, graph, selected work, external links, and contact
- **THEN** every control is reachable and operable, focus order matches reading order, and focus never disappears behind sticky or pinned content

### Requirement: Responsive reflow and zoom

The page SHALL support widths from 320px through 2560px, 200% browser zoom, and WCAG reflow at 400% without loss of content or page-level horizontal scrolling.

#### Scenario: Page is viewed at narrow width or high zoom

- **WHEN** the effective content viewport is 320 CSS pixels wide
- **THEN** text, controls, diagrams, and navigation reflow without clipping, overlap, two-dimensional page scrolling, or inaccessible hidden content

### Requirement: Input and preference support

The site SHALL support touch targets, non-pointer alternatives, reduced motion, forced colors, high contrast, and text-spacing overrides.

#### Scenario: User increases text spacing

- **WHEN** WCAG text spacing overrides are applied
- **THEN** no text, label, control, or relationship explanation is clipped or lost

#### Scenario: User enables forced colors

- **WHEN** forced-colors mode is active
- **THEN** controls, focus, selected states, and graph relationships remain perceivable without relying on background images or color alone

### Requirement: Manual assistive-technology validation

The release process SHALL include keyboard, NVDA, touch, zoom, reduced-motion, and no-JavaScript validation on representative flows.

#### Scenario: Manual evidence is recorded

- **WHEN** final accessibility validation completes
- **THEN** the checked browser, assistive technology, viewport, flow, result, and any accepted limitation are documented
