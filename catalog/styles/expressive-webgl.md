---
name: Expressive WebGL
kind: style
source: https://componentry.dev/docs
license: MIT
stack: React
dependencies: three.js or canvas (heavy)
checked: '2026-12-15'
summary: One immersive visual (ripples, particles, shaders) carries the page; everything else is plain.
fits: launches, creative studios, a single hero that must stop the scroll
pairs_with: [image-ripple-effect, dithered-logo, animated-gradient]
---

# Expressive WebGL

One immersive visual (ripples, particles, shaders) carries the page; everything else is plain.

**Take:** Spend the whole dependency budget on one effect, lazy-loaded below the first paint.

**Watch out:** Heavy: needs a static fallback for reduced motion, low-power devices and failed WebGL.
