# Case cards: ink fill

A Next.js personal site with an existing token set, gsap and lenis. Request: "make the cases section feel more crafted, add one memorable interaction, don't hurt performance." Run by a small model (Haiku) following the skill.

**Before**

![before](before.png)

**After (hover on the first card)**

![after](after.png)

- **Style:** [quiet-ink](../../catalog/styles/quiet-ink.md)
- **Product:** [ink-fill-hover](../../catalog/products/ink-fill-hover.md), plus CSS-counter numbering and a scroll-driven rise.
- **Changed:** one CSS file, +67 / −4. Dependencies: none.
- **Verify found:** a stale dev-server cache served old CSS. The `/about` page keeps the old card style, which was listed as out of scope.
