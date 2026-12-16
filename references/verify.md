# Verify a design change

Done means every gate below has evidence. A gate with no evidence is a failed gate, not a skipped one; if you truly cannot run it, write "not checked" and why.

## Setup

1. Run the app (dev server, or the production build when weight matters) and note the URL.
2. Use a browser you can drive. Set the viewport explicitly before **each** capture (for example CDP `Emulation.setDeviceMetricsOverride`); some tools reset it between runs.
3. Some automation browsers hide console messages by default; enable them before loading the page (for example CDP `Runtime.enable`, after disabling any automation-stealth mode the tool documents).
4. Disable the cache (for example CDP `Network.setCacheDisabled`), or a stale stylesheet measures the old layout.
5. Screenshots the user will see: device pixel ratio 2–3 (`deviceScaleFactor` in `setDeviceMetricsOverride`, then `Page.captureScreenshot`). Gate evidence can stay at 1.
6. One-shot `--screenshot` modes of headless browsers may not run `requestAnimationFrame`, so they capture the first frame of canvas or JS motion. Capture the end state with reduced motion emulated, or drive the browser and wait. That first frame is also what a slow device shows: it must not be noise.

## Gates

Copy this table into your output and fill every row.

| Gate | How | Evidence |
|---|---|---|
| Desktop look | Screenshot 1440 × 900, full page scrolled | path + one-line observation |
| Mobile look | Screenshot 390 × 844, full page scrolled | path + one-line observation |
| Signature moment | Trigger it (load, hover, scroll, click); capture mid-motion (about 40% of its duration) and end state on both sizes. Scroll-driven motion: set scroll positions for start, middle and end | paths + does it land, does it collide with neighbors |
| Whole-page consistency | Compare the changed area with the sections above and below: fonts, colors, link styles, spacing. Look for browser defaults left unstyled anywhere on the page: blue underlined links, default buttons, default focus rings | list of mismatches (or "none") |
| Density | Re-measure the [baseline](#density) at both sizes | before → after for words, interactive elements, colors; any increase needs a reason the user stated |
| Information kept | Check each kept or merged item of the information inventory (path Reduce, or a Subtract option) against the new page | items found / items expected; each missing item and each information cut with its reason |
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
| References | Put the result next to the chosen option's preview or mock from step 2, and the card's source | one thing that matches, one that does not, and why |

Every screenshot needs its one-line observation. A saved screenshot nobody looked at does not count.

## Density

Measure in the browser at each viewport; the baseline is taken in step 1, the after values in step 5, on the same page and state.

```js
const vis = el => { const r = el.getBoundingClientRect(), s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.opacity !== '0'; };
const text = document.body.innerText;
const words = (text.match(/[A-Za-z0-9]+/g) || []).length + (text.match(/[\u3400-\u9fff]/g) || []).length; // CJK counts per character
const interactive = [...document.querySelectorAll('a[href],button,input,select,textarea,[role=button],[tabindex]:not([tabindex="-1"])')].filter(vis).length;
const colors = new Set([...document.querySelectorAll('body *')].filter(vis).flatMap(el => { const s = getComputedStyle(el); return [s.color, s.backgroundColor, s.borderTopColor].filter(c => c !== 'rgba(0, 0, 0, 0)'); })).size;
({ words, interactive, colors });
```

## Report

Give the user: the filled gate table, what changed (files), dependencies added (or "none"), screenshot paths, and what was not checked.
