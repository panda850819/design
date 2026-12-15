---
name: Ink fill hover
kind: product
source: ../../examples/cases-ink-fill/README.md
license: MIT
stack: any (CSS)
dependencies: none
checked: '2026-12-15'
summary: On hover or keyboard focus, ink rises from the bottom of a card and the text flips to the page background.
fits: a small group of linked cards (cases, projects)
pairs_with: [quiet-ink, hover-transition]
---

# Ink fill hover

On hover or keyboard focus, ink rises from the bottom of a card and the text flips to the page background.

**Take:** A ::before layer translated 101% → 0 in ~200 ms; wrap hover in @media (hover: hover) and mirror it on :focus-visible.

**Watch out:** Touch devices never hover: the focus and default states must read well alone.
