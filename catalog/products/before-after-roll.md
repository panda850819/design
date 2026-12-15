---
name: Before → after roll
kind: product
source: ../../examples/cases-before-after/README.md
license: MIT
stack: any (CSS scroll-driven animations)
dependencies: none
checked: '2026-12-15'
summary: As a card scrolls in, the arrow draws and the after value rolls up from a clip; hover strikes the before value.
fits: metrics that show a change
pairs_with: [numbers-forward, flipping-word-swap]
---

# Before → after roll

As a card scrolls in, the arrow draws and the after value rolls up from a clip; hover strikes the before value.

**Take:** animation-timeline: view() inside @supports, so unsupported browsers show the final state.

**Watch out:** Cards already in view on load never animate; keyboard focus must show the final state immediately.
