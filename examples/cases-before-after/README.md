# Case cards: before → after roll

Same site and request as [cases-ink-fill](../cases-ink-fill/README.md), run by a large model (Opus). Comparing the two shows how much the result depends on the model and how much on the flow.

**Before**

![before](before.png)

**After (hover on the first card)**

![after](after.png)

- **Style:** [numbers-forward](../../catalog/styles/numbers-forward.md)
- **Product:** [before-after-roll](../../catalog/products/before-after-roll.md): as the card scrolls in, the arrow draws and the after value rolls up. Hover strikes the before value.
- **Changed:** CSS, the card markup, data and the project's tests (+115 / −19). Dependencies: none.
- **Verify found:** two problems, both fixed. Keyboard focus showed the card before its number had rolled in, so focus now shows the final state. A glyph edge showed outside the clip before the roll, so the start offset went from 110% to 140%.
