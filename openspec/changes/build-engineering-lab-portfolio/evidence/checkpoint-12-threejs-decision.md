# Checkpoint 12: Three.js decision spike

Date: 2026-08-21

## Decision

The spike is closed with no Three.js installation and no prototype. The complete SVG, CSS, Motion, and GSAP experience already communicates every approved relationship, state, and narrative transition. Adding a spatial scene would be decorative rather than informative.

## Unique-value test

The strongest possible 3D proposal was a spatial architecture model in which visitors could rotate or travel through interface, service, data, quality, and delivery layers. It did not pass the entry condition:

- The approved content has topology and sequence, but no factual third spatial dimension. Depth, occlusion, camera movement, and object placement would be invented presentation data.
- The deterministic SVG graph already communicates technology relationships with labels, declared edges, non-color cues, pointer, keyboard, touch, and an equivalent textual representation.
- Motion already communicates selection and state changes. The reveal layer communicates hierarchy, while the bounded GSAP sequence communicates engineering order and progression.
- Project evidence already uses truthful two-dimensional architecture and decision diagrams. A 3D version would not add a verifiable claim or make an existing claim clearer.

No concrete professional question remained that only a 3D scene could answer materially better.

## Acceptance-condition review

- **Information value:** failed. Spatial depth would add spectacle, not new or clearer verified information.
- **Semantic equivalence:** possible only by maintaining the existing DOM, SVG, and text experience beside the canvas, duplicating presentation paths without content gain.
- **Reduced motion and no JavaScript:** would still require the current static experience as the complete fallback, making WebGL optional decoration.
- **Responsive and input support:** camera controls, occlusion, zoom, coarse pointers, high reflow, forced colors, and keyboard navigation introduce additional failure modes with no compensating value.
- **Performance:** the current initial JavaScript is already close to its 170 KiB limit. Deferred Three.js would avoid the initial budget only if carefully isolated, but would still add a substantial below-fold transfer, WebGL initialization, GPU work, context-loss handling, and main-thread risk.
- **Visual coherence:** the precise flat geometry and legible routes match the approved engineering-laboratory language. A rotatable scene would pull the site toward the generic ambient-3D portfolio language explicitly excluded from the brief.

Because the first acceptance condition failed, prototyping would not produce decision-relevant evidence. The correct low-risk result is to keep the dependency absent.

## Dependency and budget evidence

- `package.json` and `package-lock.json` contain no `three`, `@react-three/fiber`, or `@react-three/drei` dependency.
- The production route remains statically prerendered.
- Initial gzip JavaScript remains 173,322 bytes (169.26 KiB), leaving 758 bytes (0.74 KiB) below the 170 KiB budget.
- No client boundary, asset, network origin, canvas, WebGL context, or CSP requirement was added by this checkpoint.

## Automated validation

- `npm run test:quality`: passed; Prettier, ESLint, strict TypeScript, 13 Vitest files with 40 tests, and the production build completed successfully.
- `npm run build`: passed and reported `/` as statically prerendered.
- `npm ls --depth=0`: passed with the expected direct dependency tree and no Three.js package.
- The production HTML asset accounting reproduced 173,322 gzip bytes of initial JavaScript and the 758-byte budget margin.
- `openspec.cmd validate build-engineering-lab-portfolio --strict`: passed.
- `git diff --check`: passed.

## Worktree boundary

The intended tracked diff is limited to the Three.js decision, conditional-task closure, and this evidence. Private files under `docs/` remain untracked and excluded.
