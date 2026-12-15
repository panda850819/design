# Companion skills

Specialist skills this flow hands steps to when they are installed. Each is optional: without it, do the step by hand as `SKILL.md` describes. Pick the smallest set the task needs; do not run all of them.

Both packs are MIT. Checked 2026-12-15.

- **ibelick/skills** — https://github.com/ibelick/skills — `npx skills add ibelick/skills`. Taste extraction, canvases, `DESIGN.md`, UI audits, accessibility, motion performance.
- **emilkowalski/skills** — https://github.com/emilkowalski/skills — `npx skills@latest add emilkowalski/skills`, or in Claude Code `/plugin marketplace add emilkowalski/skills` then `/plugin install emil@emilkowalski` (skills are then called `/emil:<name>`). Animation craft and UI robustness, from Emil Kowalski (Vercel, Linear; author of Sonner and Vaul). Each skill has a page at https://aiforui.dev/skills.

## By step

| Step | Skill | Use it for |
|---|---|---|
| 1. Brief | `create-design-md` (ibelick) | The project has no `DESIGN.md`: document its existing tokens and conventions first |
| 2. References | `pick-ui-library` (emil) | Choosing a trusted library for a primitive (toast, dialog, drawer) instead of hand-rolling or installing an abandoned package |
| 2. References | `component-canvas`, `create-canvas` (ibelick) | Comparing several references or component variants side by side |
| 3. Taste | `extract-taste`, then `refine-taste` (ibelick) | Turning the strongest reference into a canvas of palette, fonts, type scale and key elements; refining it toward the original |
| 3. Taste | `animation-vocabulary` (emil) | Naming the motion you want precisely before building it |
| 4. Plan | `prototype` (emil) | Several directions for one UI piece, compared through a switcher |
| 4. Plan | `find-animation-opportunities`, `remove-animations` (emil) | Deciding what should move, and what should not |
| 5. Build | `emil-design-eng`, `animate` (emil) | Building motion with the right easing, duration and properties |
| 5. Build | `choreograph` (emil) | Several elements animating together: lead, follow, parallel, still |
| 5. Build | `gestures`, `mobile-native` (emil); `animate-expo` for React Native | Drag, swipe and sheets; making a web app feel native on phones |
| 5. Build | `baseline-ui` (ibelick) | Cleaning spacing, hierarchy, typography and layout |
| 6. Verify | `review-animations`, `interrupt-ui` (emil) | Strict review of motion; interrupting every animation halfway |
| 6. Verify | `break-ui` (emil) | Worst-case data: long names, huge counts, empty lists |
| 6. Verify | `fix-layout-shift` (emil) | Layout shift on slow connections, mobile and desktop |
| 6. Verify | `fixing-accessibility`, `fixing-motion-performance` (ibelick); `animation-performance` (emil) | Accessibility issues; dropped frames and jank |
| 6. Verify | `improve-ui` (ibelick), `improve-animations` (emil) | Whole-surface audits that produce implementation plans |
| Afterward | `learn-taste` (emil) | Turning the user's design corrections from the session into rules in `DESIGN.md` |
| Presenting | `device-frames`, `photographing-software`, `filming-software` (ibelick) | Screenshots and films of the result in device frames |

Routers, when unsure which to use: `ui-skills-root` (ibelick) and `ask-emil` (emil).
