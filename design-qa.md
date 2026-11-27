# GaugeLineage design QA

## Final release check

November 27, 2026 · Local production build

- The build and all four delivery tests passed. The static client and Sites adapter were both generated.
- All 24 routes rendered at 779 and 390 CSS pixels without horizontal page overflow. The 779 px route sweep found no failed loaded images. The desktop hero was checked at 1280 × 800.
- Hero replay, pause and resume worked on desktop. The mobile menu opened and closed, and the footer control activated reduced motion.
- The simulated review saved the shift issue log follow-up for LT-433C. The original release remained Released and gauge usage remained Unknown. The second case opened issued report RPT-217. The pilot form focused the first required field on an empty submission.
- Direct requests returned the site, the example JSON, and the production-build favicon formats with the expected content types.
- The pilot, contact, feedback and sign-in screens are concept-preview flows. The production URL and Git integration remain to be verified after Vercel import.

## Earlier design review

The comparison inputs below were captured in the original design workspace.

## Comparison inputs

- Selected loom storyboard, 795 × 1979 px. The reference is a static portrait capture without a specified CSS viewport.
- Desktop hero, thread scene, investigation map, missing evidence and workbench. Browser captures at 1280 × 800 CSS px with matching image density.
- Mobile hero and mobile workbench, browser-captured at 390 × 844 CSS px with matching image density.
- Side-by-side hero and thread comparison and focused gap and review comparison. Compared at a common displayed width. The page builds on the selected four-section composition with the requested map, cards and secondary content. The focused comparison pairs the reference preview card with the working review interface to verify that the same case facts and reviewer action carry through.

## Findings and fixes

- P2 · The first render showed a rectangular backdrop behind the loom. Changed hero compositing to darken against the page surface and feathered the image edge. The final desktop and mobile captures show the object and shadow blending into the background.
- P2 · The narrow-screen menu control was visible with the desktop navigation. Restricted it to the intended breakpoint. The desktop capture shows the full navigation alone. The mobile capture and menu interaction show the compact header and working disclosure.
- P3 · The story anchor left twice the intended clearance below the header. Removed the duplicate Lenis offset. The rebuilt page settles at 88 px from the viewport top with the 76 px desktop header.
- Typeface and layout. The final hero retains the selected heading, three-line hierarchy, supporting text, CTA and dominant right-side loom. Newsreader and Instrument Sans are served locally. The implemented navigation adds the product and resource menus. At mobile width the same hierarchy stacks above the image.
- Colors and imagery. The warm paper, cool blue, ink and cobalt roles match the selected direction. Two distinct weave magnifications carry the object between scenes. The missing record is expressed as an obscured strand and a text status. The review includes text labels for release and gauge usage.
- Copy and state. The prototype uses the adopted product pitch and the authored fictional case. The production workbench separates the suggested gauge identity, unknown use, original release and locally recorded next action.

## Browser and build checks

- All 24 declared routes rendered in the production preview at 1280 CSS px. No horizontal page overflow or browser warnings or errors were observed in the clean production run.
- At 390 CSS px, the homepage, product navigation and single-column workbench rendered without page overflow. The mobile map is in reading order.
- The desktop map pinned at the header boundary. The highlighted stage advanced when scrolling down and reversed when scrolling up. The footer reduced-motion control removed the pin and preserved the content.
- The fictional workbench opened the source comparison, confirmed the matching serial, kept LT-433C in review, recorded the shift issue log follow-up, and exported verified JSON with Released, Unknown and Open states. The second case opened its issued report.
- Blank pilot submission focused the first required field. Synthetic values prepared a local draft with an explicit download action.
- Vite production build and four existing delivery tests passed. The local preview currently serves the homepage, direct demo route and sample JSON.

## Annotated homepage revision

Final result: passed

- Reviewed the refreshed production page at the annotated 779 × 805 viewport and at 390 × 844. The loom fills the midnight hero. The two frames visibly differ, and replay, pause, resume and skip respond to input. The mobile view loads the smaller hero still and neither viewport has horizontal page overflow.
- Confirmed the missing-link image covers its entire chapter and fills it with the cobalt crossing while the lot and missing-tool status remain legible.
- The workbench brings the three lot rows and their details into view with a stagger. Its playback advances to the missing-evidence case, preserves the review action, and stops when the workbench leaves the viewport. Selecting a lot manually updates the detail and restarts its transition.
- The comparison introduces the certificate and register separately and highlights MX-18427 on both before drawing the connector. The comparison separates Suggested match for gauge identity from Tool ID missing for LT-433C. Its CTA opens the source-comparison view in the demo.
- The footer motion control removes the motion-only overlay and controls. The static hero artwork, workbench data and serial comparison remain available.
- The revised production build and all four existing delivery tests passed. No warnings or errors were observed in the production browser check.
