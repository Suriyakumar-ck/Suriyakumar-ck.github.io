# Suriya CK • The Listening Room

With Node.js installed, extract the ZIP, open the folder containing server.cjs, type cmd in the Windows Explorer address bar and press Enter. Run node server.cjs or npm start. Open the localhost URL printed in the terminal. Stop with Ctrl+C. No install or internet connection is required for the site itself.

Scroll, swipe up or click the center monitor to browse the project carousel. Arrow keys change projects and Escape returns to the room. Click the current project name to open the full page. The chart on the first screen illustrates the manufacturing concept using simulated values. Click a screen to fly to About, Projects or Experience. The top bar is an alternate route. Tap the cat to pet it, the keyboard to type and the lamp to dim the room. Click the tower for turbo mode or the equalizer for locally generated rain noise. Motion can be paused at the bottom right. The intro plays once per tab. Open a fresh tab to replay it. Reduced motion skips camera travel automatically.

## Changing projects

Edit projects.json, add any new WebP covers in art/ and run node build.mjs in this directory. Each project uses a unique lowercase slug with hyphens, title, category, status, tools, intro, body, note and art (the file name without .webp). The optional url is a repository name under Suriyakumar-ck. Reorder or remove whole objects to reorder or remove projects. Keep generated.json for cleanup. The homepage is a single room. The gallery lives on work.html. Existing sample widgets are keyed to the five original slugs. For a custom widget edit demo in build.mjs and its handler in site.js.

The generated HTML is ready for static hosting. Use a web server, as ES modules require an HTTP origin. Only HTML, CSS, site.js, desk.js, mark.svg, art/ and lib/ are needed at runtime. No database, analytics, remote fonts or tracking.

## Credits

The illustrated backgrounds, seated character, cat and five project covers are AI-generated art for this portfolio. Covers are illustrations. They do not depict actual client sites or live property listings. The two analytics projects are works in progress. Interactive samples use fictional data and do not place orders. The sound is generated with Web Audio. No reel footage, audio or characters were imported.

- [Three.js r180](https://github.com/mrdoob/three.js/tree/r180/build) renders curved displays, monitor housings, the depth surface, focus shader and perspective camera with WebGL 2. MIT notice in lib/THREE-LICENSE.txt.
- [GSAP and ScrollTrigger 3.13](https://github.com/greensock/GSAP/tree/3.13.0/dist) run timelines, cuts and scroll progress. See original headers and [GSAP license](https://gsap.com/standard-license/).
- [Lenis 1.3](https://github.com/darkroomengineering/lenis/tree/v1.3.0/packages/core) supplies wheel smoothing on interior pages, compiled to ES modules. MIT notice in lib/LENIS-LICENSE.txt.
- [Manrope](https://github.com/google/fonts/tree/main/ofl/manrope), [IBM Plex Mono](https://github.com/google/fonts/tree/main/ofl/ibmplexmono) and [Instrument Serif](https://github.com/google/fonts/tree/main/ofl/instrumentserif) are self-hosted with SIL Open Font License notices in art/.



## Rendering

The desktop and phone illustrations are original generated keyframes. Three.js renders a depth mesh using a projected texture, separate screen geometry, live CanvasTexture applications and a depth-of-field shader. This is a constrained camera shot. The person, PC, cat and room use the artwork with local animation and lighting effects. They are not full 360-degree models. The simpler layout for browsers without WebGL keeps navigation available. Reduced motion takes visitors directly to the Projects page.
