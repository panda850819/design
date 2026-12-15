# Verify a design change

Done means every gate below has evidence. A gate with no evidence is a failed gate, not a skipped one; if you truly cannot run it, write "not checked" and why.

## Setup

1. Run the app (dev server, or the production build when weight matters) and note the URL.
2. Use a browser you can drive. Set the viewport explicitly before **each** capture (for example CDP `Emulation.setDeviceMetricsOverride`); some tools reset it between runs.
3. Some automation browsers hide console messages by default; enable them before loading the page (for example CDP `Runtime.enable`, after disabling any automation-stealth mode the tool documents).

## Gates

Copy this table into your output and fill every row.

| Gate | How | Evidence |
|---|---|---|
| Desktop look | Screenshot 1440 × 900, full page scrolled | path + one-line observation |
| Mobile look | Screenshot 390 × 844, full page scrolled | path + one-line observation |
| Signature moment | Trigger it (load, hover, scroll, click); capture mid-motion and end state on both sizes. Scroll-driven motion: set scroll positions for start, middle and end | paths + does it land, does it collide with neighbors |
| Whole-page consistency | Compare the changed area with the sections above and below: fonts, colors, link styles, spacing | list of mismatches (or "none") |
| Primary action | Click the CTA; follow it to the end | where it lands; dead end = fail |
| Overflow | `document.documentElement.scrollWidth` equals viewport width at both sizes | the two numbers |
| Reduced motion | Emulate `prefers-reduced-motion: reduce`; reload | `document.getAnimations().length` and a screenshot of the final state |
| Contrast | Body text ≥ 4.5:1, large text and UI ≥ 3:1, against the real background | the ratios |
| Keyboard | Tab through; every interactive element reachable with a visible focus ring | order + screenshot of one focus state |
| Console | No errors or hydration warnings on load and after the signature moment | count of errors |
| Font fallback | Override the display font with the fallback another platform would use (for example force the generic `serif`) and screenshot | path + does the design survive |
| Weight | Dependencies added; heavy ones lazy-loaded and off first paint | list (or "none") |
| Performance (when the user named it) | Before and after: CLS and LCP from `PerformanceObserver` (`layout-shift`, `largest-contentful-paint`) on the same page and viewport | the four numbers |
| Touch | Emulate a touch device (`Emulation.setEmulatedMedia` with `hover: none`, or a real phone) | non-hover state screenshot + observation |
| References | Put the result next to the chosen option's references from step 2 | one thing that matches, one that does not, and why |

Every screenshot needs its one-line observation. A saved screenshot nobody looked at does not count.

## Report

Give the user: the filled gate table, what changed (files), dependencies added (or "none"), screenshot paths, and what was not checked.
