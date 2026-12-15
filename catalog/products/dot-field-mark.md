---
name: Dot-field mark
kind: product
source: ../../examples/lin-studio-dot-mark/mark.js
license: MIT
stack: any (canvas 2D + JS)
dependencies: none
checked: '2026-12-15'
summary: A glyph or short mark drawn as a dot grid that gathers on load and ripples on tap.
fits: a one-character or one-word mark as the hero's signature
pairs_with: [quiet-ink, dithered-logo]
preview: ../../examples/lin-studio-dot-mark/after.png
---

# Dot-field mark

A glyph or short mark drawn as a dot grid that gathers on load and ripples on tap.

**Take:** Render the glyph to an offscreen canvas, sample its alpha on a regular grid, then animate the dots in a 2D canvas: gather over ~900 ms, a tap sends a ripple, a mouse parts them. Colors and timing come from CSS tokens. About 1.9 KB gzipped, loaded with `defer`, no animation frame runs when idle. Reduced motion, or a page loaded in a background tab, draws the finished mark once.

**Watch out:** Reserve the space with `aspect-ratio` to avoid layout shift. A regular grid reads like LED or cross-stitch, not like error-diffusion dithering. Thin strokes of a serif fallback thin out the dots. The canvas is decorative: `aria-hidden`, out of the tab order.
