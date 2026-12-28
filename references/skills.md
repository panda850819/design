# Companion skills

Specialist skills this flow hands steps to when they are installed: two skill packs, `impeccable`, Anthropic's `design` plugin, and tools around the flow. Each is optional: without it, do the step by hand as `SKILL.md` describes. Pick the smallest set the task needs; do not run all of them.

**Tiers** (defined in `SKILL.md`): skills that only read and advise in one pass are **light**; anything that spawns sub-agents, downloads tools, writes outside the target files or runs for more than a few minutes is **heavy** and runs only on path New or a requested full review. Heavy in this map: `impeccable` `critique`/`audit`/`live`/`generate`, `extract-taste`/`refine-taste`, `improve-ui`, `improve-animations audit`, `fix-layout-shift`, `prototype`, the canvas skills, and the presenting skills.

Both packs are MIT. Checked 2026-12-28.

- **ibelick/skills** — https://github.com/ibelick/skills — `npx skills add ibelick/skills`. Taste extraction, canvases, `DESIGN.md`, UI audits, accessibility, motion performance.
- **emilkowalski/skills** — https://github.com/emilkowalski/skills — `npx skills@latest add emilkowalski/skills`, or in Claude Code `/plugin marketplace add emilkowalski/skills` then `/plugin install emil@emilkowalski` (skills are then called `/emil:<name>`). Animation craft and UI robustness, from Emil Kowalski (Vercel, Linear; author of Sonner and Vaul). Each skill has a page at https://aiforui.dev/skills. Names follow version 2.0.0, which merged several motion skills into `improve-animations`; the word after that name picks one of its six ways.

## By step

| Step | Skill | Use it for |
|---|---|---|
| 1. Brief | `create-design-md` (ibelick) | The project has no `DESIGN.md`: document its existing tokens and conventions first |
| 2. Options | `pick-ui-library` (emil) | Choosing a trusted library for a primitive (toast, dialog, drawer) instead of hand-rolling or installing an abandoned package |
| 2. Options | `component-canvas`, `create-canvas` (ibelick) | Comparing several references or component variants side by side |
| 3. Decide | `extract-taste`, then `refine-taste` (ibelick) | Turning the strongest reference into a canvas of palette, fonts, type scale and key elements; refining it toward the original |
| 3. Decide | `animation-vocabulary` (emil) | Naming the motion you want precisely before building it |
| 3. Decide | `prototype` (emil) | Several directions for one UI piece, compared through a switcher |
| 3. Decide | `improve-animations find`, `improve-animations remove` (emil) | Deciding what should move, and what should not |
| 4. Build | `emil-design-eng` (emil) | Building motion with the right easing, duration and properties |
| 4. Build | `choreograph` (emil) | Several elements animating together: lead, follow, parallel, still |
| 4. Build | `gestures`, `mobile-native` (emil); `animate-expo` for React Native | Drag, swipe and sheets; making a web app feel native on phones |
| 4. Build | `baseline-ui` (ibelick) | Cleaning spacing, hierarchy, typography and layout |
| 5. Verify | `improve-animations review`, `improve-animations interrupt` (emil) | Strict review of motion; interrupting every animation halfway |
| 5. Verify | `break-ui` (emil) | Worst-case data: long names, huge counts, empty lists |
| 5. Verify | `fix-layout-shift` (emil) | Layout shift on slow connections, mobile and desktop |
| 5. Verify | `fixing-accessibility`, `fixing-motion-performance` (ibelick); `improve-animations performance` (emil) | Accessibility issues; dropped frames and jank |
| 5. Verify | `improve-ui` (ibelick), `improve-animations audit` (emil) | Whole-surface audits that produce implementation plans |
| Afterward | `learn-taste` (emil) | Turning the user's design corrections from the session into rules in `DESIGN.md` |
| Presenting | `device-frames`, `photographing-software`, `filming-software` (ibelick) | Screenshots and films of the result in device frames |

Routers, when unsure which to use: `ui-skills-root` (ibelick) and `ask-emil` (emil).

## impeccable

**impeccable** — https://github.com/pbakaus/impeccable (Apache-2.0; a Claude Code plugin). One skill with sub-commands that cover the whole flow and a strong design judgment of its own. Checked against v4.8.0 on 2026-12-15. When it is installed, prefer it for judgment calls (direction, critique, refinement) and keep this flow's dependency budget and browser verification.

| Step | Command | Use it for |
|---|---|---|
| 1. Brief | `init`, `document` | Capture product context in `PRODUCT.md`; generate `DESIGN.md` from existing code |
| 3. Decide | `extract` | Pull reusable tokens and components into the design system |
| 3. Decide | `shape` | Plan UX and UI before writing code |
| 3. Decide | `generate`, `live` | Variants of one element to choose from in the browser |
| 4. Build | `typeset`, `layout`, `colorize`, `animate`, `delight`, `bolder`, `quieter`, `overdrive` | Targeted passes on type, spacing, color, motion, personality, intensity |
| 4. Build | `clarify`, `onboard`, `adapt` | UX copy; first-run and empty states; other devices and screen sizes |
| 5. Verify | `critique`, `audit` | Heuristic UX review; technical checks (accessibility, performance, responsive) |
| 5. Verify | `polish`, `harden`, `optimize`, `distill` | Final pass; errors, i18n and edge cases; UI performance; removing complexity |

## Anthropic `design` plugin

**design** — https://github.com/anthropics/knowledge-work-plugins/tree/main/design (Apache-2.0). Skills are namespaced, for example `design:design-critique`. Stronger on product-design process than on visual craft.

| Step | Skill | Use it for |
|---|---|---|
| 1. Brief | `user-research`, `research-synthesis` | Planning research; turning interviews, surveys and tickets into insights |
| 1. Brief | `design-system` | Auditing or documenting an existing system: naming, hard-coded values |
| 4. Build | `ux-copy` | Microcopy, error messages, empty states, CTAs |
| 5. Verify | `design-critique`, `accessibility-review` | Structured feedback on usability and hierarchy; a WCAG 2.1 AA audit |
| Afterward | `design-handoff` | A developer spec: layout, tokens, component props, interactions |

## Around the flow

- **Browser automation** (any browser skill or tool that can navigate, screenshot and evaluate scripts): needed for step 2 references in motion and for all of step 6.
- **Canva plugin** (Canva MCP): when the deliverable is a Canva design (social posts, flyers, resizing, brand-kit checks) rather than code.
- **Not this flow:** diagrams (`diagram-design`, https://diagramdesign.dev; `archify`) and charts or data dashboards (a data-visualization skill). Hand those off.
