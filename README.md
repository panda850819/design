# design

A library of interface details you can touch, tests of the skills behind them, and an agent skill that designs web UI.

[![Design Library: eight books on a shelf, one for each detail](library/cover.jpg)](https://pdzeng-design.pages.dev/)

**[Open the Design Library](https://pdzeng-design.pages.dev/)**

| | What it is |
|---|---|
| [Gallery](https://pdzeng-design.pages.dev/) | Eight small details, such as a drawer, a rolling number and a place card. Each has a before and an after, how it works, when to use it, and the skill behind it. |
| [Tune](https://pdzeng-design.pages.dev/#tune) | The same content every time. Drag one value, such as size, distance or contrast, and watch where it starts to work. |
| [Posters](https://pdzeng-design.pages.dev/#posters) | Six pairs of posters. In each pair, one was made with a list of things to leave out. Pick the better one, then see which it was. |
| [Tests](library/exam/README.md) | Do the skills help? Models built the same thing with and without them. A program tried to break the results, and a person picked the posters blind. |
| [Design skill](#the-design-skill) | Reads your request and your site, offers 3–5 options, builds the one you pick, and checks it in a real browser. |

To run the library on your own computer:

```sh
git clone https://github.com/panda850819/design
python3 -m http.server 8790 --bind 127.0.0.1 -d design/library
```

Then open <http://localhost:8790/>.

## The design skill

It reads your request and your current site, then offers 3–5 design options. You pick one. The skill builds it and checks the result in a real browser.

| Before | After |
|---|---|
| ![before](examples/lin-studio-hero/before.png) | ![after](examples/lin-studio-hero/after.png) |

The request was "make the hero feel more crafted, with one memorable motion, keep the site light." The skill added no dependencies. Read [how the Lin Studio hero was made](examples/lin-studio-hero/README.md).

### Install

For Claude Code, clone the repo into your skills folder:

```sh
git clone https://github.com/panda850819/design ~/.claude/skills/design
```

For another agent that reads `SKILL.md` folders, clone it into the folder where that agent loads skills. The agent needs a browser that it can drive: open pages, take screenshots, and run scripts. Without one, the options and verify steps cannot pass.

### Ask for a design change

Use plain words. These requests trigger the skill:

- "Make the hero feel more crafted, keep it light."
- "Add a memorable interaction to the case-study cards."
- "Pick a scroll effect for this section."
- "This page is too busy and feels AI-generated, clean it up."
- "Review this page's design." The skill reports problems and edits nothing.

### What the skill does

1. **Route.** It picks a path: Component, Restyle, New, or Review. The path decides which steps run and when the skill waits for you.
2. **Brief.** It screenshots the page and lists the 5 biggest hierarchy and density problems. It writes down who the page is for, what they decide there, and what information the page holds. It also reads your tokens, fonts, installed packages, and rules (`AGENTS.md`, `DESIGN.md`), and follows your CTAs to where they lead.
3. **Options.** It offers 3–5 options, from the [catalog](catalog/README.md) first. Each option says how it looks, why it fits, what it removes, and what it adds, and has a preview. One stays close to your current design, one goes further, and one sits between. You pick one or mix them. With a browser, you compare them on a local page, where a draggable divider shows each option over your current page.
4. **Decide and build.** It orders the page by the questions your audience asks. It plans tokens, font fallbacks, and one signature moment, the only part of the page that stands out. Then it writes the code. Your installed packages are the dependency budget.
5. **Verify.** It fills in a [table of gates](references/verify.md), such as mobile layout, contrast, keyboard access, and information kept. A gate without evidence fails.

When a gate fails, the skill goes back to the step that caused the failure. After two failed loops on the same gate, it asks you. [SKILL.md](SKILL.md) has the full rules for each step.

### What is in the catalog

- **4 styles.** [Editorial warm](catalog/styles/editorial-warm.md), [Quiet ink](catalog/styles/quiet-ink.md), [Numbers forward](catalog/styles/numbers-forward.md), and [Expressive WebGL](catalog/styles/expressive-webgl.md).
- **19 products.** 4 patterns from the examples, 14 [Componentry](https://componentry.dev/) components, and the [Square UI](https://square.lndevui.com/) templates. Each card lists the stack, the dependencies, and what the product pairs with.

When nothing in the catalog fits, the skill looks in the [galleries](catalog/galleries.md) of sites, apps, motion, brands, fonts, and icons.

### Examples

Each example has before and after screenshots and lists what the verify step caught.

- [Lin Studio dot mark](examples/lin-studio-dot-mark/README.md): a static site. The user compared four options on a phone page and chose a 「林」 mark made of dots.
- [Lin Studio hero](examples/lin-studio-hero/README.md): the same static site, with a hand-drawn circle.
- [Case cards: ink fill](examples/cases-ink-fill/README.md): a Next.js site, run by a small model.
- [Case cards: before → after roll](examples/cases-before-after/README.md): the same site and request, run by a large model.

### Works with other skills

Other design skills can help with specific steps. All of them are optional. [references/skills.md](references/skills.md) shows where each one fits: [impeccable](https://github.com/pbakaus/impeccable), [emilkowalski/skills](https://github.com/emilkowalski/skills), [ibelick/skills](https://github.com/ibelick/skills), and Anthropic's `design` plugin.

## Contribute

To add a catalog card, follow [Adding a card](catalog/README.md#adding-a-card). The lint checks the `SKILL.md` frontmatter, relative links and images, and catalog cards. It rejects tracking parameters and local file paths. CI runs the same check. Run the lint before you open a pull request:

```sh
python3 scripts/lint.py
```

## License

MIT. The fonts in `library/fonts` are under the SIL Open Font License; each has its licence next to it.
