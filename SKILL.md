---
name: design
description: End-to-end interface design flow for websites and app UI, from brief to verified build. Routes the request to the right path, reads the project's existing design system, finds references (component and template libraries), turns them into decisions, builds with a strict dependency budget, and verifies in a real browser on desktop and mobile with checkable gates. Use when asked to design, redesign or restyle a page, landing page, hero, portfolio or product screen, to add animation or "polish", or to pick a component, effect or template for a UI. Not for diagrams, charts or dashboards of data.
license: MIT
metadata:
  version: "0.4.0"
---

# Design

The flow does not rely on your taste being right. It relies on gates: each step produces a written output, and you do not start the next step until that output exists. When a check fails, go back to the step the table at the end names. Any model that follows the gates reaches a good result; a strong model gets there faster.

Write every step's output in your working notes or reply under its step heading (`### 1. Brief` …). Short is fine; missing is not.

## 0. Route: pick the path

Classify the request, then run only the steps its row marks. When unsure between two rows, pick the larger one.

| Request looks like | Path | Steps |
|---|---|---|
| "Add an effect / animation to X", "pick a component for X" | **Component** | 1, 2, 5, 6 |
| "Restyle / polish this section or page" | **Restyle** | 1, 2, 3, 5, 6 |
| "Design a new page", "redesign the site", new brand look | **New** | 1–6, and the step 4 plan goes to the user before building |
| "Review / critique this design", no build asked | **Review** | 1, then 6 only, and report findings without editing |

**Output:** the path name and one sentence why.

## 1. Brief: what exists, what is asked

Read before proposing anything:

- The request: goal, audience, the one action a visitor should take (the **primary action**).
- The project's design source of truth, in this order: `DESIGN.md`, design tokens (CSS variables, Tailwind theme, `tokens.*`), a `/styleguide` route, then the most polished existing page.
- The stack: framework (none, React, Next.js, Vue, …) and, from `package.json`, the animation, 3D and UI packages already installed. This is the dependency budget for step 5.
- The user's own rules and past design decisions (`AGENTS.md`, `CLAUDE.md`, a knowledge base). A read-only lookup is enough; follow the user's own rules for how to query it. Their decisions win over anything below.
- **Primary-action path:** follow the CTA in the current page to where it ends (form, booking link, `mailto:`, nothing). Note it if it is a dead end.

**Output:** goal · audience · primary action and where it leads · existing system (or "none") · stack and installed motion/UI packages.

## 2. References: look before you invent

Find 2–4 real references for the hard part of the request (the hero, the transition, the layout).

- Use [references/libraries.md](references/libraries.md): inspiration galleries for what good looks like, then component and template libraries with their source and dependencies.
- Look at references in a real browser, in motion. Screenshots of animated components hide what matters.
- Prefer references that fit the stack from step 1. A component written for another stack is a **technique reference**: take its mechanism, not its code.

**Output:** for each reference: URL · what to take (one sentence) · dependencies · "code" or "technique only".

## 3. Taste: turn references into decisions

- **Project already has tokens:** extend them. Take only the signature moment and motion character from the references; never import a reference's palette or fonts wholesale.
- **No tokens yet:** define palette (with roles: background, surface, text, muted, accent), font pairing, type scale, spacing, radius, motion character. A taste extractor (see tiers below) may help.
- **Fonts:** name the fallback on each platform (macOS/iOS, Windows, Android). If the look depends on a font only one platform has, load a web font or choose a design that survives the fallback.
- **One signature moment:** the single interaction or visual the page will be remembered for. Everything else stays quiet.

**Output:** token additions (or "none") · font stack with fallbacks · the signature moment in one sentence.

## 4. Plan the build

**Output:** sections in order, each with its component (existing / adapted / new) · every new dependency with what it is for, size class (tiny / medium / heavy like three.js) and why an installed package cannot do it · reduced-motion behavior for every animation · which neighboring sections must change to stay consistent (step 6 checks this).

Show this plan to the user and wait when any of these is true: path is **New**, a new dependency is added, or it is a brand change (a new font family, a new palette color, a logo change). Otherwise proceed.

## 5. Build within the budget

- **Dependency budget.** Prefer zero-dependency code and packages already installed. Heavy dependencies (three.js, WebGL frameworks, shader libraries) only for the signature moment, lazy-loaded, never blocking first paint.
- **Match the stack.** With no framework, port technique references to plain CSS/SVG/JS; do not add a framework for one effect. With React, adapt imports to what the project uses (for example `framer-motion` → `motion/react`) and drop demo data.
- **Tokens first.** Add or change tokens, then use them; no raw hex or pixel values in components when a token exists.
- **Motion.** Honor `prefers-reduced-motion` (final state shown, no movement). UI feedback (hover, press, toggle) under ~300 ms. Entrance and signature motion may run 600–1000 ms if they never delay reading or input.
- **Whole page.** Apply the step 4 consistency list: links, type and color in neighboring sections must match the new work.
- **Lean code.** No dead variants, unused props or leftover demo files.

## 6. Verify: gates, not impressions

Follow [references/verify.md](references/verify.md). Every gate needs evidence: a number, a screenshot with a one-line observation, or a command output. A gate without evidence counts as failed.

**Output:** the gate table from verify.md, filled in, plus dependencies added (or "none") and what was not checked.

## When a gate fails, go back

| Failure | Go back to |
|---|---|
| Looks generic, signature moment does not land | 3 (pick a stronger moment) or 2 (better references) |
| Clashes with the rest of the page | 4 (add sections to the consistency list), then 5 |
| Breaks on mobile, overflow, overlap | 5 |
| Font looks wrong on another platform | 3 (font stack) |
| Primary action dead-ends | 4 (add the fix to the plan, or list it for the user if out of scope) |
| Over budget (heavy dependency, slow paint) | 4 |
| Contrast, focus, reduced-motion fails | 5 |

After two loops on the same gate, stop and ask the user, showing the evidence.

## Skill tiers

Other skills help at specific steps; [references/skills.md](references/skills.md) maps them. Use them by tier, not just because they are installed:

- **Required:** a browser you can drive (navigate, screenshot, run scripts). Without one, steps 2 and 6 cannot pass: say so and ask the user to check in their browser.
- **Light (use freely when a step has a doubt):** single-pass skills that only read and advise, such as an animation review, UX copy, worst-case data checks (`break-ui`), an accessibility review.
- **Heavy (only on path New, or when the user asks for a full review):** anything that spawns sub-agents, downloads tools, writes files outside the target, or runs longer than a few minutes, such as a full `impeccable` critique or audit, a taste-extraction canvas (`extract-taste`), whole-surface audits.

Never install skills or packages globally during the flow.

## Afterward: record the decisions

If the project has a `DESIGN.md`, update it with new tokens, the signature moment and component sources; `learn-taste` can turn the user's corrections into rules there. If the user keeps a knowledge base, offer to record durable design decisions there. Not progress or todo items.
