# design

An agent skill that designs web UI the way a good shop assistant sells: it reads what you asked for and what your site already looks like, brings you 3–5 options worth choosing between, then builds the one you pick and proves it works in a real browser.

| Before | After |
|---|---|
| ![before](examples/lin-studio-hero/before.png) | ![after](examples/lin-studio-hero/after.png) |

*"Make the hero feel more crafted, with one memorable motion, keep the site light." No dependencies added. [How it got there](examples/lin-studio-hero/README.md).*

## Install

```sh
git clone https://github.com/panda850819/design ~/.claude/skills/design
```

Any agent that reads `SKILL.md` folders works; put it where your agent loads skills from. A browser the agent can drive (navigate, screenshot, run scripts) is required for the options and verify steps.

## Use

Ask for a design change in plain words. The skill triggers on requests like:

- "Make the hero feel more crafted, keep it light."
- "Add a memorable interaction to the case-study cards."
- "Pick a scroll effect for this section."
- "This page is too busy and feels AI-generated, clean it up."
- "Review this page's design." (review only, no edits)

What happens:

1. **Route.** Component, Restyle, New, or Review, which decides how far the flow goes and when it stops to ask you.
2. **Brief.** Screenshots the page and lists its 5 biggest hierarchy and density problems, then writes down who the page is for, what they decide on it, and every piece of information it holds, then reads your intent, the current tokens and fonts, installed packages, your own rules (`AGENTS.md`, `DESIGN.md`), and where your CTAs actually lead.
3. **Options.** 3–5 options from the [catalog](catalog/README.md), each with what it looks like, why it fits, a preview, what it removes and what it adds. One stays close to your current design, one pushes further, one sits between. With a browser, you also get a local comparison page (phone-friendly) where each option is a before/after of your page with a draggable divider. You pick or mix.
4. **Decide and build.** Page order and weight from the audience's questions, tokens (with no system yet: one spacing scale, one type scale, at most 5 colors, no gradients), font fallbacks, one signature moment, a build list, then code within a dependency budget.
5. **Verify.** A [gate table](references/verify.md): desktop and mobile screenshots, signature moment mid-motion, whole-page consistency, CTA path, information kept, density (words, interactive elements and colors before → after), overflow, reduced motion, contrast, keyboard, console, font fallback, weight, touch, and performance when you asked for it. Every row needs evidence.

When a gate fails, the skill goes back to the step that caused it, and asks you after two failed loops.

## What is in the catalog

| Styles | Products |
|---|---|
| [Editorial warm](catalog/styles/editorial-warm.md) · [Quiet ink](catalog/styles/quiet-ink.md) · [Numbers forward](catalog/styles/numbers-forward.md) · [Expressive WebGL](catalog/styles/expressive-webgl.md) | 3 patterns from the examples, 14 [Componentry](https://componentry.dev/) components, [Square UI](https://square.lndevui.com/) templates. Each card lists stack, dependencies and what it pairs with. |

Beyond the catalog: [galleries](catalog/galleries.md) for landing pages, SaaS sites, mobile apps, motion, brands, fonts and icons.

## Examples

Four runs of the skill, with before/after screenshots and what verification caught:

- [Lin Studio dot mark](examples/lin-studio-dot-mark/README.md): static site, four options on a phone comparison page, dot-field 「林」 mark chosen.
- [Lin Studio hero](examples/lin-studio-hero/README.md): static site, hand-drawn circle.
- [Case cards: ink fill](examples/cases-ink-fill/README.md): Next.js site, run by a small model.
- [Case cards: before → after roll](examples/cases-before-after/README.md): same request, run by a large model.

## Works with

Optional specialist skills slot into specific steps, by cost tier: [references/skills.md](references/skills.md) maps [impeccable](https://github.com/pbakaus/impeccable), [emilkowalski/skills](https://github.com/emilkowalski/skills), [ibelick/skills](https://github.com/ibelick/skills) and Anthropic's design plugin to the steps where they help.

## Contribute

Add a catalog card or an example; see [catalog/README.md](catalog/README.md). Before a pull request:

```sh
python3 scripts/lint.py
```

It checks the skill's frontmatter, every relative link and image, card fields and pairings, and rejects tracking parameters and local file paths. CI runs the same check.

## License

MIT
