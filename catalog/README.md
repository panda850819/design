# Catalog

Step 2 of the skill picks design options from these cards. There are two kinds:

- **`styles/`** holds visual directions: type, color, and motion. Each card lists the products that pair with it.
- **`products/`** holds components, effects, and templates. Each card gives the source, stack, and dependencies.

When no card fits, browse the sites in [galleries.md](galleries.md).

## Card format

```markdown
---
name: Ink fill hover
kind: product              # style | product
source: https://…          # or a relative path to an example
license: MIT
stack: any (CSS)           # what it is written for
dependencies: none         # what it adds to a project
checked: '2026-12-15'      # when source and dependencies were last verified
summary: One sentence: what the user sees.
fits: when to offer it
pairs_with: [quiet-ink, hover-transition]   # file names of other cards
preview: ../../examples/…/after.png         # optional, own images only
---

# Name

Summary.

**Take:** the mechanism to reuse.

**Watch out:** the failure mode or cost.
```

`scripts/lint.py` checks the date format and that every field from `name` to `summary` is present. It also checks that the cards in `pairs_with`, the previews, and the relative sources exist. It does not check `fits`.

## Reading a component without installing it

Componentry and other shadcn-registry libraries publish each component as JSON, with its source and dependencies. Replace `<name>` with the component name, such as `dithered-logo`:

```sh
curl -s https://componentry.dev/r/<name>.json | jq '{dependencies, files: [.files[].path]}'
curl -s https://componentry.dev/r/<name>.json | jq -r '.files[0].content'
```

The registry's `dependencies` list leaves out `clsx` and `tailwind-merge`, which the shared `cn` helper (`@/lib/utils`) needs. Include them in the card.

## Adding a card

1. Look at the item in a browser, in motion.
2. Read its source and dependencies in the registry JSON or the repo.
3. Write the card. Add it to a style's `pairs_with`, or list an existing card in its own `pairs_with`.
4. Run `python3 scripts/lint.py`.

Use only preview images that you made yourself, such as those in `examples/`. Link to third-party sites instead of copying their screenshots.
