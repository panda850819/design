# Verify a design change

Done means seen working in a browser, not "the build passes".

## 1. Run it

Start the dev server (or the production build when performance matters) and note the URL.

## 2. Look at it

Use a browser automation tool if one is installed; otherwise ask the user to look.

- Screenshot the changed page at **1440 × 900** and **390 × 844**. Look at the screenshots; do not only save them.
- Scroll the full page at both sizes: overflow, clipped text, overlapping layers and jumpy layout show up here.
- Trigger the signature moment (hover, scroll, click) and confirm it reads as intended.

## 3. Check the basics

- **Reduced motion:** emulate `prefers-reduced-motion: reduce` (for example CDP `Emulation.setEmulatedMedia` with `prefers-reduced-motion`) and confirm animations stop or simplify and content is still reachable.
- **Contrast:** body text ≥ 4.5:1, large text and UI ≥ 3:1 against their real background.
- **Keyboard:** Tab through the page; every interactive element is reachable with a visible focus ring.
- **Console:** no errors or hydration warnings.
- **Weight:** list dependencies added; heavy ones must be lazy-loaded and off the first paint.

## 4. Compare

Put the result next to the references from step 2. Name one thing that matches and one that does not, and fix or explain the gap.

## 5. Report

Give the user: the screenshots, what changed, dependencies added (or "none"), checks run with results, and what was not checked.
