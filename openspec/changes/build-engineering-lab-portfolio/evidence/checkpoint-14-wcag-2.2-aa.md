# WCAG 2.2 A/AA checklist: portfolio home

Date: 2026-08-22

## Evaluation environment

- Scope: the single public route `/`, including the interactive technology graph, GSAP horizontal story, contact paths, reduced-motion fallback, forced-colors state, no-JavaScript state, and responsive layouts.
- Browsers: Playwright Chromium, Firefox, and WebKit; Chromium mobile and reduced-motion profiles.
- Viewports: 320x720, 390x844, 768x1024, 1024x768, 1440x900, 1920x1080, and 2560x1440 CSS pixels.
- Adaptation checks: effective 200% zoom, 400% reflow at 320 CSS pixels, 125% root font enlargement, WCAG text-spacing overrides, portrait/landscape, coarse pointer, touch, forced colors, reduced motion, and JavaScript disabled.
- Automation: axe-core component tests and full-page Playwright flows, semantic assertions, keyboard traversal, target-size measurement, overflow diagnostics, and console/network health fixtures.
- Manual inspection: full-page visual matrix in Chromium, Firefox, and WebKit, with detailed crops at 320 and 1024 CSS pixels plus forced-colors focus captures.

## Perceivable

| Criterion                        | Result | Evidence                                                                                                                                                                   | Limitation                                                                                         |
| -------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 1.1.1 Non-text Content           | Pass   | Technology icons have adjacent visible labels; the graph has a complete textual model and relationships fallback. Decorative paths are hidden from the accessibility tree. | Screen-reader pronunciation remains part of the NVDA handoff.                                      |
| 1.2.1-1.2.5 Time-based Media     | N/A    | The route contains no audio or video.                                                                                                                                      | None.                                                                                              |
| 1.3.1 Info and Relationships     | Pass   | One H1, ordered headings, named landmarks, lists, articles, definition lists, and named navigations are asserted in Playwright and axe.                                    | NVDA navigation is not yet manually confirmed.                                                     |
| 1.3.2 Meaningful Sequence        | Pass   | DOM order stays vertical and meaningful; keyboard mode removes horizontal pinning without reordering content. No-JavaScript output preserves the same sequence.            | Manual NVDA reading order remains pending.                                                         |
| 1.3.3 Sensory Characteristics    | Pass   | Instructions use action and names rather than position, shape, or color alone.                                                                                             | None.                                                                                              |
| 1.3.4 Orientation                | Pass   | Portrait and landscape touch contexts preserve all content and native vertical flow.                                                                                       | Physical-device rotation was not used.                                                             |
| 1.3.5 Identify Input Purpose     | N/A    | There are no form inputs.                                                                                                                                                  | None.                                                                                              |
| 1.4.1 Use of Color               | Pass   | Labels, borders, text, selection state, and relationship descriptions carry meaning beyond color. Forced-colors captures preserve states.                                  | Platform-specific high-contrast themes outside browser forced-colors emulation were not inspected. |
| 1.4.2 Audio Control              | N/A    | No audio exists.                                                                                                                                                           | None.                                                                                              |
| 1.4.3 Contrast (Minimum)         | Pass   | axe reports no contrast violations in tested states; the design tokens and forced-colors state remain legible.                                                             | Automation cannot replace every display/OS combination.                                            |
| 1.4.4 Resize Text                | Pass   | 125% browser-font enlargement and effective 200% zoom retain content and controls without clipping.                                                                        | Higher custom user styles beyond the defined matrix were not sampled.                              |
| 1.4.5 Images of Text             | Pass   | Visible copy is HTML text; technology marks do not replace their adjacent names.                                                                                           | None.                                                                                              |
| 1.4.10 Reflow                    | Pass   | 320 CSS pixel and effective 400% reflow checks report no page-level horizontal overflow. The desktop graph becomes a textual fallback.                                     | Full-page height grows substantially by design.                                                    |
| 1.4.11 Non-text Contrast         | Pass   | Controls, focus rings, graph boundaries, and routes remain distinguishable in normal and forced-colors captures.                                                           | Exact contrast of every browser-drawn forced color is controlled by the user agent.                |
| 1.4.12 Text Spacing              | Pass   | WCAG spacing overrides preserve every core section, contact action, and page reflow with no horizontal overflow.                                                           | Manual inspection sampled the defined matrix.                                                      |
| 1.4.13 Content on Hover or Focus | Pass   | Graph hover only previews; focus/activation exposes persistent content, Escape clears selection, and no dismissible overlay obscures content.                              | NVDA announcement timing is pending.                                                               |

## Operable

| Criterion                            | Result | Evidence                                                                                                                                            | Limitation                                                              |
| ------------------------------------ | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| 2.1.1 Keyboard                       | Pass   | Full-page Tab traversal reaches more than 35 controls, graph nodes support Space/Escape, and the horizontal story switches to native vertical flow. | Verified in Chromium; DOM focusability is also asserted cross-browser.  |
| 2.1.2 No Keyboard Trap               | Pass   | Traversal reaches the footer and reverses through the horizontal-story links without cycles or traps.                                               | None.                                                                   |
| 2.1.4 Character Key Shortcuts        | N/A    | No single-character shortcut exists.                                                                                                                | None.                                                                   |
| 2.2.1-2.2.6 Enough Time              | N/A    | There are no time limits, auto-updating deadlines, or auto-playing content.                                                                         | None.                                                                   |
| 2.3.1 Three Flashes                  | Pass   | No flashing content exists.                                                                                                                         | None.                                                                   |
| 2.4.1 Bypass Blocks                  | Pass   | The first Tab exposes the skip link and Enter moves focus to `main`.                                                                                | None.                                                                   |
| 2.4.2 Page Titled                    | Pass   | The route has a descriptive Portuguese title through Next metadata.                                                                                 | Discoverability metadata is expanded in checkpoint 15.                  |
| 2.4.3 Focus Order                    | Pass   | The complete traversal follows DOM order; switching the story to vertical flow does not reorder controls.                                           | Safari system settings may change whether links enter native Tab order. |
| 2.4.4 Link Purpose                   | Pass   | Every link has a descriptive visible or accessible name; empty link names are asserted as zero.                                                     | NVDA pronunciation remains pending.                                     |
| 2.4.5 Multiple Ways                  | N/A    | The site is a single-page portfolio route.                                                                                                          | None.                                                                   |
| 2.4.6 Headings and Labels            | Pass   | Headings and control labels describe their section or destination.                                                                                  | Manual NVDA heading navigation remains pending.                         |
| 2.4.7 Focus Visible                  | Pass   | Focus remains visible throughout traversal and in forced-colors captures.                                                                           | Browser/OS focus rendering varies.                                      |
| 2.4.11 Focus Not Obscured (Minimum)  | Pass   | Automated bounds checks reject sticky-header overlap and off-viewport focus.                                                                        | The exhaustive traversal runs in Chromium.                              |
| 2.4.12 Focus Not Obscured (Enhanced) | Pass   | Tested focus targets remain fully inside the viewport, not merely partially visible.                                                                | The exhaustive traversal runs in Chromium.                              |
| 2.4.13 Focus Appearance              | Pass   | Existing focus indicators are at least 3 CSS pixels in focused component checks and survive forced colors.                                          | Exact perimeter contrast can vary by forced-colors palette.             |
| 2.5.1 Pointer Gestures               | Pass   | No multipoint or path-based gesture is required; scrolling remains native vertical input.                                                           | None.                                                                   |
| 2.5.2 Pointer Cancellation           | Pass   | Actions use standard links/buttons and activate on completion.                                                                                      | None.                                                                   |
| 2.5.3 Label in Name                  | Pass   | Visible labels are contained in accessible names.                                                                                                   | None.                                                                   |
| 2.5.4 Motion Actuation               | N/A    | No device-motion input exists.                                                                                                                      | None.                                                                   |
| 2.5.7 Dragging Movements             | N/A    | No drag interaction is required.                                                                                                                    | None.                                                                   |
| 2.5.8 Target Size (Minimum)          | Pass   | All visible links and buttons measured at least 24x24 CSS pixels at 320 and 1440 widths.                                                            | Browser zoom variants inherit the same responsive controls.             |

## Understandable and robust

| Criterion                       | Result       | Evidence                                                                                                                        | Limitation                                                          |
| ------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| 3.1.1 Language of Page          | Pass         | The document language is Portuguese (`pt-BR`).                                                                                  | Screen-reader voice selection remains user-controlled.              |
| 3.1.2 Language of Parts         | Pass         | Short technology/product names do not form passages requiring alternate language markup.                                        | Proper-name pronunciation varies by voice.                          |
| 3.2.1 On Focus                  | Pass         | Focus does not navigate or submit; keyboard-mode layout adaptation preserves the current destination.                           | None.                                                               |
| 3.2.2 On Input                  | N/A          | There are no form inputs.                                                                                                       | None.                                                               |
| 3.2.3 Consistent Navigation     | Pass         | Header navigation remains consistent across the only route and tested states.                                                   | None.                                                               |
| 3.2.4 Consistent Identification | Pass         | Repeated destinations and controls retain consistent labels.                                                                    | None.                                                               |
| 3.2.6 Consistent Help           | N/A          | No help mechanism is repeated across multiple pages.                                                                            | None.                                                               |
| 3.3.1-3.3.8 Input Assistance    | N/A          | The portfolio has no form or data-entry workflow.                                                                               | None.                                                               |
| 4.1.2 Name, Role, Value         | Pass         | Axe and role assertions cover landmarks, links, buttons, graph state, and named navigation.                                     | Actual NVDA output is pending.                                      |
| 4.1.3 Status Messages           | Undetermined | The graph live region is silent on hover, announces selection on Space, and announces clearing on Escape in browser assertions. | A human must confirm the announcement wording and timing with NVDA. |

## Human screen-reader handoff

NVDA was not claimed as executed: this environment cannot reliably hear, interpret, or record its speech output. The remaining manual pass should use current NVDA with Firefox or Chrome and verify:

1. landmark navigation reaches banner, main, both named navigations, and contentinfo once each;
2. heading navigation announces one H1 followed by the visible H2/H3/H4 structure without skipped context;
3. link navigation communicates every destination without surrounding copy;
4. the mobile/textual graph alternative reads categories, technologies, and declared relationships in a useful sequence;
5. graph Space and Escape announcements are concise, occur once, and do not announce hover previews;
6. keyboard entry into the engineering story reads the same four panels in vertical DOM order.

Until that handoff is performed, task 14.4 and complete WCAG conformance remain explicitly unclaimed.
