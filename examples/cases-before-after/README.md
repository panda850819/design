# Case cards: before → after roll

Same site and request as [cases-ink-fill](../cases-ink-fill/README.md), run by a large model (Opus). Comparing the two shows how much the result depends on the model and how much on the flow.

**Before**

![before](before.png)

**After (hover on the first card)**

![after](after.png)

- **Style:** [numbers-forward](../../catalog/styles/numbers-forward.md)
- **Product:** [before-after-roll](../../catalog/products/before-after-roll.md): the arrow draws and the after value rolls up as the card scrolls in; hover strikes the before value.
- **Changed:** CSS, the card markup, data and the project's tests (+115 / −19). Dependencies: none.
- **Verify found:** keyboard focus showed the card before its number had rolled in (fixed: focus shows the final state); a glyph edge peeked out of the clip before the roll (fixed: start offset 110% → 140%).
