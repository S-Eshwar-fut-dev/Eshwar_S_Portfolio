# Validation · January 1, 2027

## Build and browser checks

Node 24, npm and headless Chromium. Lint, strict TypeScript, Vite production compilation and the local route and metadata checks passed. The client bundle was about 84 kB gzipped, with a separate Three.js chunk of about 136 kB gzipped. Vite warns about the uncompressed size of the latter. No network assets or keys are required to operate the demonstrations.

Playwright loaded the compiled assets through local request fulfillment. The home page, six project pages and 404 page passed overflow checks at 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920 and 2560 CSS pixels. The width matrix uses the WebGL-disabled fallback. A separate Chromium run rendered the live mesh at 1440 × 900 and 390 × 844. These are viewport tests, not physical-device testing.

- Ctrl K opened project search and navigating to Vista and back worked. Mobile navigation, copy feedback, project service selection and fallback rendering passed.
- The browser suite verified retention of the selected domain after a timeout, a threshold change, one write and one read on the lost-acknowledgement path, mock rejection and rollback, retrieval changes, fleet selection, load increments, cache eviction and toolbox selection.
- The motion smoke test exercised play, pointer drag, pause, packet injection, resume and scrolling the canvas out of view. No application errors were recorded in the main suite. The suite checks the controls and observable state, not pixel-perfect frames.
- npm test covers generated paths, local asset references and fragments. npm run qa runs the browser matrix. node tests/motion.mjs exercises the WebGL path. node tests/check.mjs generates the clean background captures and hero previews.

## Lighthouse

One local Lighthouse 13.9.1 mobile navigation run against the final production files on the CPU-rendered browser measured the following.

| Measure | Value |
|---|---:|
| Performance | 85 |
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 100 |
| FCP | 1.1 s |
| LCP | 1.1 s |
| CLS | 0 |
| Total blocking time | 590 ms |

Performance missed the 90 target. The CPU renderer shows the poster until interaction. The audit measures this startup path, not a physical GPU, deployed network conditions or sustained 3D playback. Lighthouse scores vary with load. No 60 fps, field INP or real-device score is claimed. The software path caps its draw cadence to conserve CPU. Physical iOS and Android devices, Safari, Firefox and manual screen reader runs remain untested.

## Refinement log

1. Adjusted the light bands, resolved intermittent orange stripes, separated the surname initial and changed narrow-screen framing. Checked the mesh against both viewport captures.
2. Reviewed the full editorial sequence, separated the qualification caption and outcome, changed the case screenshot scroll position, and corrected the contrast of entering sections.
3. Replaced many independently animated dots with scalable patterns. Detected software rendering and deferred the scene on that path after an early automatic software-rendering test timed out waiting for load. Rechecked motion and fallback. Rejected a content-visibility experiment after its performance score fell to 80.

## Evidence boundaries

The case studies are explanations based on the supplied profile. They do not execute the original backends or models. Graph scores, delivery identifiers and status events are demonstrations. A local term overlap vector stands in for Project Eon's embeddings. The fleet view uses synthetic routes and readings. No authenticated product screenshots, third-party service uptime checks or ranking verification are claimed. External GitHub, LinkedIn and Render destinations can change independently. The original research and a visual comparison are in RESEARCH.md.
