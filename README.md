# rapideye-preflight

A job sample by Dhruv Paleja for RapidEye's Customer Success Engineer role. Not RapidEye's code, not affiliated.

Live page: https://dhruvpaleja.github.io/rapideye-preflight/

## fix/: send the pages.dev copy home

`rapideye-seo-tools.pages.dev` serves a full, indexable copy of rapideyeinspections.com. Two web searches on 2026-12-08 returned 12 RapidEye links, and all 12 pointed at the copy.

`fix/functions/_middleware.js` is a Cloudflare Pages Function. It 301s every path on that exact host to the same path on rapideyeinspections.com. Preview deploys (`<hash>.rapideye-seo-tools.pages.dev`) are left alone. `cd fix && npm test` runs 3 tests.

## src/Preflight.jsx: a video check before upload

It runs in the browser and nothing is uploaded. It samples 4 frames a second at 144px wide and measures:

- brightness: under 45 is too dark;
- sharpness (variance of the Laplacian): under 160 is blurry;
- change between frames: over 25 twice in a row is turning too fast.

It also compares the video's length with the home's size, using the guide's rule of about one minute per 300 sq ft. The advice text follows RapidEye's own recording guide. The thresholds were tuned on test clips and would need tuning on real recordings.

The demo clip (`public/video/demo-walkthrough.mp4`) is built with ffmpeg from photos on rapideyeinspections.com. A dark room, a fast turn and a blurry stretch were added on purpose.

## Build

Vite + React + Tailwind 4 + framer-motion + lenis. `npm run build`.
