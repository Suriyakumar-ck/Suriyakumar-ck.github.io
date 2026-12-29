# Suriya CK • Orbit

A static portfolio for Power BI development and administration. The home page moves through a custom 3D sculpture into a gallery. Work goes straight to the project index. About, Experience and Contact are separate pages.

## Run locally

Use Node 20 or newer. Extract the entire folder, then run `npm start` or `node server.cjs` there. No package install or Internet connection is needed. Open the localhost address printed by the server. The server starts at port 3000 and tries nearby ports if one is busy. Press Ctrl+C to stop.

Use HTTP for the full Three.js and Lenis experience. Opening index.html as a file may block JavaScript modules. The site includes a pre-rendered fallback. System reduced motion skips the camera choreography and native page transitions. Drag horizontally or tap the rotate control to turn the object. Double-click resets it. The small pause button stops idle rotation.

## Change the work

1. Edit projects.json. The first two projects are featured in order. Move entries to reorder them. Duplicate a complete object to add one or remove a whole object to take one out. Keep the commas between entries.
2. Use a unique lowercase slug containing letters, digits or hyphens. The category creates a filter on the Work page. The optional url field is just the repo name under Suriyakumar-ck. Use plain text for title, status, tools, intro, body and note.
3. Place a new landscape WebP cover in art and set art to its base filename without the extension. A ratio near 3:2 works well. Keep the important subject near the middle for mobile cropping. Use only images you have permission to publish.
4. Run `node build.mjs` and restart the server. Check the homepage and Work index. Commit the changed source, art, generated.json and generated HTML pages including deletions. Keep generated.json when rebuilding. It tracks obsolete case pages.

The five original slugs have interactive examples in build.mjs and site.js. New entries get a standalone page with navigation, cover, notes and optional repository link. To adjust the timeline, profile text, LinkedIn address or other site copy, edit build.mjs and rebuild. To change the sculpture material or geometry, edit sculpture.js. The still fallback is art/orbit.webp.

## Publishing

The page files, mark.svg, site.js, sculpture.js, site.css, art and lib can be served by GitHub Pages directly from a repository root. Use a preview branch until the project copy, dates, contact links and rights are approved. The repository does not require a running Node backend on GitHub Pages.

## Content

The two analytics projects are works in progress. Interactive project studies use illustrative inputs and local calculations. They do not load real business records or place orders. Project covers and the About illustration are generated editorial art, not screenshots, client photos or property listings. The illustrated character is fictional. No résumé PDF, telephone number, private address, visitor tracking or third-party embeds are included.

## Dependencies and notices

- [Three.js r180](https://github.com/mrdoob/three.js/tree/r180/build) for the mesh, camera and custom WebGL shader. MIT in lib/THREE-LICENSE.txt.
- [GSAP 3.13.0 and ScrollTrigger](https://github.com/greensock/GSAP/tree/3.13.0/dist) for scroll timelines, reveal motion and hover easing. Original headers retained. [GSAP standard license](https://gsap.com/standard-license/).
- [Lenis 1.3.0](https://github.com/darkroomengineering/lenis/tree/v1.3.0/packages/core) for mouse-wheel smoothing, compiled locally from TypeScript with relative ES module imports. MIT in lib/LENIS-LICENSE.txt.
- [Manrope](https://github.com/google/fonts/tree/main/ofl/manrope) and [Instrument Serif](https://github.com/google/fonts/tree/main/ofl/instrumentserif) are self-hosted. SIL Open Font License texts in art.

All visual effects run locally. GitHub and LinkedIn are ordinary external links.
