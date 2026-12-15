---
name: design
description: End-to-end interface design flow for websites and app UI, from brief to verified build. Covers reading the project's existing design system, finding references (component and template libraries), extracting a taste from them, choosing one signature moment, building with a strict dependency budget, and verifying in a real browser on desktop and mobile. Use when asked to design, redesign or restyle a page, landing page, hero, portfolio or product screen, to add animation or "polish", or to pick a component, effect or template for a UI. Not for diagrams, charts or dashboards of data.
license: MIT
metadata:
  version: "0.3.0"
---

# Design

One flow, six steps. Do them in order; each step has an output you can point to. Skip a step only when its output already exists (for example, the project already has a `DESIGN.md`).

If a step names another skill and it is installed, use it for that step. If not, do the step by hand as described here. [references/skills.md](references/skills.md) maps specialist skills (ibelick/skills, emilkowalski/skills, `impeccable`, Anthropic's `design` plugin, a browser skill) to each step; pick the smallest set the task needs.

## 1. Brief: what exists, what is asked

Read before proposing anything:

- The request: goal of the page, audience, the one action a visitor should take.
- The project's design source of truth, in this order: `DESIGN.md`, design tokens (CSS variables, Tailwind theme, `tokens.*`), a `/styleguide` route, then the most polished existing page.
- `package.json`: which animation, 3D and UI packages are already installed. This is the dependency budget for step 5.
- Any notes the user keeps on their own taste or past design decisions (a knowledge base, `AGENTS.md`, `CLAUDE.md`). Their decisions win over anything below.

**Output:** a 5-line brief: goal, audience, primary action, existing system (or "none"), installed motion/UI packages.

## 2. References: look before you invent

Find 2–4 real references for the hard part of the request (the hero, the transition, the layout), not for the whole site.

- Start with the catalog in [references/libraries.md](references/libraries.md): inspiration galleries (landing pages, SaaS sites, mobile apps, motion, brands, fonts, icons) for what good looks like, then component and template libraries, how to read their source without installing, and what each depends on.
- Look at references in a real browser, in motion. Screenshots of animated components hide what matters.
- Prefer references that already fit the installed stack from step 1.

**Output:** a short list: reference URL, what to take from it (one sentence), its dependencies.

## 3. Taste: turn references into decisions

Extract, from the references and the existing system:

- Palette (with roles: background, surface, text, muted, accent), font pairing, type scale, spacing rhythm, radius, motion character (snappy, springy, slow).
- **One signature moment**: the single interaction or visual the page will be remembered for. Everything else stays quiet so it can land.

With `extract-taste` installed, run it on the strongest reference and build from its canvas. If the project already has tokens, only extend them; never fork a second palette.

**Output:** token additions (or "none needed") and one sentence naming the signature moment.

## 4. Plan the build

Before writing code, list:

- Sections in order, each with its component (existing, adapted from a reference, or new).
- For every new dependency: what it is for, its install size class (tiny / medium / heavy like three.js), and why an installed package cannot do it.
- Reduced-motion behavior for every animation.

Show the plan to the user when the change is large (new page, new dependency, or brand change). Otherwise proceed.

## 5. Build within the budget

House rules:

- **Dependency budget.** Prefer zero-dependency components and packages already installed. A heavy dependency (three.js, WebGL frameworks, shader libraries) is allowed only for the signature moment, lazy-loaded, never above-the-fold blocking.
- **Adapt, do not import blindly.** When taking a component's source, rename imports to what the project uses (for example `framer-motion` → `motion/react`), remove demo data, and wire it to the project's tokens instead of hard-coded colors.
- **Tokens first.** Add or change tokens, then use them; no raw hex or pixel values in components when a token exists.
- **Motion respects the user.** Honor `prefers-reduced-motion`; no motion that blocks reading or input; animations under ~400 ms for UI feedback.
- **Lean code.** No dead variants, unused props or leftover demo files.

## 6. Verify in a real browser

Follow [references/verify.md](references/verify.md). In short: run the app, open the page in a browser, screenshot desktop (1440 px) and mobile (390 px), test the signature moment and reduced motion, check contrast and keyboard focus, and compare against the references from step 2.

With `impeccable` installed, run its critique on the result and fix what it ranks highest before reporting.

**Output to the user:** what changed, the screenshots, dependencies added (or "none"), and anything left undone.

## Afterward: record the decisions

If the project has a `DESIGN.md`, update it with new tokens, the signature moment and component sources; with `learn-taste` installed, run it to turn the user's corrections into rules there. If the user keeps a knowledge base, offer to record durable design decisions there. Do not record progress or todo items as design decisions.
