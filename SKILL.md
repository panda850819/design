---
name: design
description: End-to-end interface design flow for websites and app UI. Reads the user's intent and the current design system, offers 3–5 fitting options from a curated catalog of styles and components for the user to choose, then builds within a strict dependency budget and verifies in a real browser with checkable gates. Use when asked to design, redesign or restyle a page, landing page, hero, portfolio or product screen, to add animation or "polish", or to pick a component, effect or template for a UI. Not for diagrams, charts or dashboards of data.
license: MIT
metadata:
  version: "0.5.1"
---

# Design

You act like a good shop assistant: understand what the user wants and what they already have, bring them 3–5 options worth choosing between, then make the chosen one work.

The flow does not rely on your taste being right. Each step writes an output under its heading (`### 1. Brief` …) before the next step starts, and step 5 is a table of gates that each need evidence. When a gate fails, the table at the end says which step to go back to.

## 0. Route

| Request looks like | Path | Options in step 2 are | Wait for the user |
|---|---|---|---|
| "Add an effect / animation to X", "pick a component for X" | **Component** | products | after step 2 |
| "Restyle / polish this section or page" | **Restyle** | styles, each with its products | after step 2 |
| "Design a new page", "redesign the site", new brand look | **New** | styles, each with its products | after step 2 and after step 3 |
| "Review / critique this design", no build asked | **Review** | none | run 1, then 5 only; report, do not edit |

When unsure between two rows, pick the one lower in the table (it waits for the user more). **Output:** path and one sentence why.

## 1. Brief: intent and what exists

- **Intent:** goal, audience, the words the user used for the feel ("more crafted", "lighter", "bolder"), and any constraint ("don't hurt performance").
- **Current system:** `DESIGN.md`, then tokens (CSS variables, Tailwind theme), a `/styleguide` route, then the most polished page. Note palette, fonts, motion character.
- **Stack and budget:** framework (none, React, Next.js, …) and the animation, 3D and UI packages already installed. The **dependency budget** is exactly those packages: anything else is over budget unless the user allowed it.
- **Past references and rules:** the user's `AGENTS.md`, `CLAUDE.md`, a knowledge base, earlier design decisions, and any [example](examples/) for the same kind of request. Read-only lookups, following the user's own rules for querying. Their decisions win.
- **Actions:** the page's primary CTA and the links inside the area being changed, each followed to where it ends. A dead end is noted.
- **Project quirks:** the project's own verification skill or test commands, first-visit overlays, caches. Project rules win over step 5 where they conflict; say which you followed.

**Output:** intent · current system · stack and installed packages · relevant past decisions · actions and where they lead · quirks.

## 2. Options: bring 3–5 worth choosing

Pick from [catalog/](catalog/README.md) first (styles and products with sources, dependencies and pairings), then [galleries](catalog/galleries.md) when nothing fits. Shortlist from the cards, then look at the top 2–3 in a browser: two screenshots per candidate (start and mid-motion) are enough. When a preview will not run, read its source.

Every option must answer the whole intent (for example both "memorable motion" and "stays light"); options differ in intensity, not in which half of the request they answer. Include one that stays close to the current system, one that pushes further, and one in between. Drop any option that breaks the dependency budget without a reason the user stated. A card written for another stack is still an option: mark it "port" and count the porting in Effort.

**Output,** one block per option:

```
A. <name> — <card link(s)>
   Looks like: <one sentence the user can picture>
   Why it fits: <the intent words it answers> · <how it uses the current palette/type>
   Preview: <public URL, or the card's preview image>
   Adds: <dependencies, or "none"> · Port: <yes/no> · Effort: <small / medium / large>
```

Then ask the user to pick (or mix). With no one to ask (a sub-agent, a scheduled run), take the option closest to the intent and write why. If a browser is available and the user wants to compare visually, build a quick local page with the options side by side and give its URL.

## 3. Decide and plan

From the chosen option and its card's `pairs_with`:

- **Tokens:** extend existing ones; never import a reference's palette wholesale. With no tokens yet, define palette roles, font pairing, type scale, spacing, radius, motion character.
- **Fonts:** fallback on each platform (macOS/iOS, Windows, Android). If the look depends on one platform's font, load a web font or choose a design that survives the fallback.
- **Signature moment:** one sentence. Everything else stays quiet.
- **Build list:** sections or components in order (existing / adapted / new) · each new dependency with purpose, size class (tiny / medium / heavy like three.js) and why installed packages cannot do it · reduced-motion behavior per animation · neighboring areas that must change to stay consistent.

**Output:** the four items above. On path **New**, or when a dependency or a brand change (new font family, new palette color, logo) is added, show it and wait.

## 4. Build within the budget

- **Dependencies.** Prefer zero-dependency code and installed packages. Heavy dependencies only for the signature moment, lazy-loaded, never blocking first paint.
- **Match the stack.** No framework: port the mechanism to CSS/SVG/JS; do not add a framework for one effect. React: adapt imports to the project (`framer-motion` → `motion/react` when it uses `motion`), drop demo data.
- **Tokens first.** No raw hex or pixel values in components when a token exists.
- **Motion.** `prefers-reduced-motion` shows the final state. UI feedback under ~300 ms. Entrance and signature motion 600–1000 ms at most, never delaying reading or input. Keyboard focus shows the final state immediately. Hover effects need a non-hover equivalent for touch.
- **Whole page.** Apply the consistency list from step 3.
- **Lean.** No dead variants, unused props or demo leftovers.

## 5. Verify: gates, not impressions

Fill the gate table in [references/verify.md](references/verify.md). A gate without evidence counts as failed; "not checked" needs a reason.

**Output:** the filled table, files changed, dependencies added, what was not checked.

## When a gate fails, go back

| Failure | Go back to |
|---|---|
| Looks generic, signature moment does not land | 2 (another option) or 3 (stronger moment) |
| Clashes with the rest of the page | 3 (consistency list), then 4 |
| Breaks on mobile, overflow, overlap, focus, contrast, reduced motion | 4 |
| Font looks wrong on another platform | 3 |
| An action dead-ends | 3 (fix in scope) or report it to the user |
| Over budget or slower | 3 |

Two loops on the same gate: stop and ask the user, showing the evidence.

## Other skills

[references/skills.md](references/skills.md) maps specialist skills to steps. Use them by tier:

- **Required:** a browser you can drive. Without one, steps 2 and 5 cannot pass: say so and ask the user to look.
- **Light (whenever a step has a doubt):** single-pass skills that read and advise: animation review, UX copy, worst-case data, accessibility review.
- **Heavy (path New, or when the user asks for a full review):** anything that spawns sub-agents, downloads tools, writes outside the target files, or runs for more than a few minutes.

Never install skills or packages globally during the flow.

## Afterward

Update `DESIGN.md` if the project has one (tokens, signature moment, component sources). Offer to record durable design decisions in the user's knowledge base. When a new pattern worked, suggest adding it to the catalog.
