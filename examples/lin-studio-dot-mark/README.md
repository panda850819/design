# Lin Studio dot mark

The same studio site as [Lin Studio hero](../lin-studio-hero/README.md), from the same starting point, run on version 0.6. Request: 「首頁太普通了，想讓人看一眼就記得我們，可以加一點動態，但網站不要變重。」 ("The home page is too plain; make people remember us at a glance, some motion is fine, but keep the site light.")

**Step 2** offered four options on one phone page, each as a before/after with a draggable divider. The mocks show the settled state at 3× resolution:

![options page](options.png)

The user chose D, the most expressive one.

| Before | After |
|---|---|
| ![before](before.png) | ![after](after.png) |

- **Path:** Restyle. Budget: no dependencies installed, so none added.
- **Product:** [dot-field-mark](../../catalog/products/dot-field-mark.md), ported from Componentry's Dithered Logo (React) to a 2D canvas: [mark.js](mark.js).
- **Signature moment:** dots gather into 「林」 on load and ripple under a tap.
- **Verify found:** the nav link had the browser's default blue underline, and the contact email was plain text. Both are fixed. A stale cached stylesheet gave a wrong first layout. One-shot headless screenshots captured only the first animation frame.
