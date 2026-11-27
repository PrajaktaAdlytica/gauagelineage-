# GaugeLineage

GaugeLineage is a React and Vite concept website for calibration impact review. The homepage follows a cobalt thread across an original loom, a scroll-driven investigation map and a simulated review workbench.

## Run and verify

- `npm ci`
- `npm run dev`
- `npm run build`
- `npm run test:sites`

The Vite build emits deployable static client files in `dist/client`. The checked-in Vercel configuration supports client-side routes. The build also emits the included Sites Worker adapter for compatibility. This project does not require environment variables to run locally.

## Preview behavior

The website includes 24 routes, four product pages, three use cases, two fictional cases and a JSON review export. The pilot, contact and feedback forms prepare local drafts. The sign-in page previews the flow. These screens have no live submission or identity provider.

Lenis smooths desktop wheel scrolling. GSAP sequences the hero reveal, directional entrances, scroll-linked art and desktop investigation map. Touch keeps native scroll. The footer motion setting and system reduced-motion setting restore a complete still view.

Original artwork and the wordmark are served locally. The first hero artwork and alternate sizes are WebP. Fonts are bundled locally.
