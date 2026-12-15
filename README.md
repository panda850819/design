# design

An agent skill for end-to-end interface design: brief → references → taste → plan → build → verify in a real browser.

It works on its own and hands steps to other skills when they are installed: `extract-taste` for taste extraction, `impeccable` for critique, any browser-automation skill for verification.

## Install

Clone into your agent's skills folder:

```sh
git clone https://github.com/panda850819/design ~/.claude/skills/design
```

## Contents

- `SKILL.md` — the six-step flow and house rules (dependency budget, tokens first, reduced motion).
- `references/libraries.md` — inspiration galleries plus component and template libraries, with dependencies and the date checked.
- `references/verify.md` — the browser verification checklist.
- `references/skills.md` — which specialist skills ([ibelick/skills](https://github.com/ibelick/skills), [emilkowalski/skills](https://github.com/emilkowalski/skills)) to hand each step to.

## License

MIT
