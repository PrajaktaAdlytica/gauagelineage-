# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## GaugeLineage direction

Use the approved loom artwork and cobalt thread as a recurring object. Each substantial copy section has a matched visual, evidence card, case interface, or data map. Use Lenis and GSAP ScrollTrigger with directional entrances, a reversible evidence trace, and complete mobile and reduced-motion reading paths. Keep all public product cases and interactions honestly scoped as fictional or preview behavior.

## Homepage revision

The loom hero uses an oversized, full-bleed midnight cobalt stage. Animate from a tactile thread close-up into the wider object and provide replay controls. The missing-evidence macro fills its chapter. Workbench motion demonstrates the three fictional findings, and comparison motion aligns the two source serials. For identity exploration, favor recognizable measurement or record-keeping objects and human-shaped editorial lettering.
