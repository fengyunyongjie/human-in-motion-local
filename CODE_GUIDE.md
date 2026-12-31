# Human in Motion code guide

The downloaded site keeps the original module boundaries and runtime contracts.
The site-owned JavaScript has been parsed and reformatted with Prettier; no
logic, asset URL, export name, or control flow was intentionally changed.

## Modules

| File | Responsibility | Public entry points |
| --- | --- | --- |
| `site/human-in-motion.ai/app.js` | Application bootstrap, Three.js scene, controls, and animation loop | Browser entry module |
| `site/human-in-motion.ai/asset-runtime.js` | Binary asset decoding, request retries, prefetching, progress tracking, and fetch compatibility | `prefetchAssets`, `assetProgress`, `retryRequest` |
| `site/human-in-motion.ai/part-BX47ENXK.js` | Vector/quaternion math, interpolation, timers, and 2D transforms | Short aliases consumed by the other modules |
| `site/human-in-motion.ai/part-PKHAJ34E.js` | Shared materials, shaders, renderer helpers, post-processing, and occlusion | Rendering helpers |
| `site/human-in-motion.ai/part-YGWLDYU4.js` | Binary/compressed asset loading, WebAssembly cloth runtime, and garment updates | Body and cloth helpers |
| `site/human-in-motion.ai/part-OLOMCKEL.js` | Muscles and skeleton internal-view scene | `createInside` |
| `site/human-in-motion.ai/i18n.js` | English/Chinese locale selection and DOM translation | Browser-side language switcher |

## Readability notes

The original deployment was produced as a bundled build and does not include
source maps or the original source files. That means local variable names in
some generated sections cannot be recovered reliably from the bundle alone.
They remain unchanged to avoid introducing behavior changes. Formatting,
indentation, statement separation, module comments, and the module guide make
the code navigable while preserving the downloaded program byte-for-byte in
meaning.

The two `vendor/three*.js` files were already distributed as readable Three.js
source with license headers, so they were left untouched.

## Main application flow

The most important runtime stages in `app.js` now have descriptive names:

- `startApplication()` checks WebGL, starts loading, builds the Three.js scene,
  wires controls, and starts the animation loop.
- `asset-runtime.js` owns the downloaded site's packed binary envelope decoder,
  low-priority prefetch queue, retry behavior, and progress accounting.
- `prefetchAssets()` warms the low-priority cloth and hair requests while the
  main body resources load.
- `loadBodyAssets()` loads the body rig, geometry, and deformation runtimes.
- `createMusicControl()` and `createPianoPlayer()` own the music button and
  generated piano playback.
- `createAnatomyScene()`, `toggleAnatomyLayer()`, and
  `syncAnatomyLayers()` own the lazy muscles/skeleton scene and its layer
  state.
- `renderFrame()` advances the simulation and renders one frame.

The anatomy-view helpers keep their original generated names for now, but have
comments describing the layer synchronization, lazy scene creation, and layer
activation responsibilities.
