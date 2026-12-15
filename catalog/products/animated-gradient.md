---
name: Animated Gradient
kind: product
source: https://componentry.dev/docs/components/animated-gradient
license: MIT
stack: React
dependencies: clsx, tailwind-merge (via cn)
checked: '2026-12-15'
summary: Slowly moving WebGL2 gradient background.
fits: quiet hero backgrounds
pairs_with: [expressive-webgl]
---

# Animated Gradient

Slowly moving WebGL2 gradient background.

**Take:** A WebGL2 fragment shader, shipped with an error boundary for devices without WebGL. Without WebGL, borrow only the idea: two blurred CSS radial gradients drifting with `transform`.

**Watch out:** Keep contrast of text on top measurable at every frame.
