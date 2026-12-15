---
name: Hand-drawn circle
kind: product
source: ../../examples/lin-studio-hero/README.md
license: MIT
stack: any (CSS + inline SVG)
dependencies: none
checked: '2026-12-15'
summary: An open hand-drawn loop draws itself around a key phrase on load.
fits: one phrase in a headline that carries the promise
pairs_with: [editorial-warm, annotated-text]
---

# Hand-drawn circle

An open hand-drawn loop draws itself around a key phrase on load.

**Take:** SVG path with pathLength=1, stroke-dashoffset 1 → 0 over ~900 ms, ease-out; reduced motion shows the finished loop.

**Watch out:** Do not combine vector-effect: non-scaling-stroke with pathLength (Chrome draws half). A stretched viewBox can overlap neighbors on mobile.
