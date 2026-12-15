# Catalog

The shelf step 2 picks options from. Two kinds of cards:

- **styles/**: a visual direction (type, color, motion character). Each lists the products that pair with it.
- **products/**: one component, effect or template, with its source, stack and dependencies.

Galleries for browsing beyond the catalog: [galleries.md](galleries.md).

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

`scripts/lint.py` checks every field, the date format, that `pairs_with` names existing cards, and that previews and relative sources exist.

## Reading a component without installing it

Componentry and other shadcn-registry libraries publish each component as JSON with full source and dependencies:

```sh
curl -s https://componentry.dev/r/<name>.json | jq '{dependencies, files: [.files[].path]}'
curl -s https://componentry.dev/r/<name>.json | jq -r '.files[0].content'
```

Registry `dependencies` omit what the shared `cn` helper (`@/lib/utils`) pulls in: `clsx` and `tailwind-merge`. Cards already count them.

## Adding a card

1. Look at the item in a browser, in motion.
2. Read its source and dependencies (registry JSON or repo).
3. Write the card; link it from at least one style's `pairs_with` or pair it with an existing card.
4. Run `python3 scripts/lint.py`.

Previews: only images you made yourself (for example from `examples/`). Link to third-party sites instead of copying their screenshots.
