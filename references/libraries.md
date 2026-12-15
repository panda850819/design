# Reference libraries

Curated sources for step 2. Facts carry the date they were checked; counts, prices and dependencies change, so re-check the source before adopting anything.

## How to read a shadcn-registry component without installing it

Many libraries publish a shadcn registry. Each item is a JSON file with the full source and its dependencies:

```sh
curl -s https://<site>/r/<name>.json | jq '{dependencies, files: [.files[].path]}'
curl -s https://<site>/r/<name>.json | jq -r '.files[0].content'
```

Use this to judge size and dependencies before choosing, and to copy the source when the project does not use the shadcn CLI.

## Animated components

### Componentry — https://componentry.dev/

React animated components with editable source, MIT ([harshjdhv/componentry](https://github.com/harshjdhv/componentry)). About 55 components with live previews and props tables. Registry: `https://componentry.dev/r/{name}.json`; install with `npx shadcn@latest add @componentry/<name>`; also usable through the shadcn MCP server. Checked 2026-12-15.

Dependencies as read from the registry on 2026-12-15:

| Category | Components (dependencies) |
|---|---|
| Text | Kinetic Text Reveal (framer-motion), Text Morph (clsx, tailwind-merge), Letter Cascade (framer-motion), Velocity Scroll (framer-motion), Signature (framer-motion, opentype.js), Flipping Word Swap, Text Repel, Particle Typography |
| Scroll | Sticky Scroll Cards, Scroll Tilted Grid (framer-motion, lenis), Scroll Choreography, Scroll Split Card |
| Backgrounds | Animated Gradient (none), Heatmap Logo (@paper-design/shaders-react), Aurora Flow, Silk Aurora, Prism Gradient, Dither Gradient, Matrix Rain, Circuit Board |
| Image / WebGL | Dithered Logo (none), Image Ripple Effect (three, @react-three/fiber, @react-three/drei), Liquid Glass Carousel (gsap, three), Image Trail, Infinite Image Field |
| Cards / widgets | Case Study Flip Stack (framer-motion), GitHub Calendar (framer-motion), Lens Clock (framer-motion), Magnetic Dock (framer-motion; ~79 KB of embedded icons), Music Player, Newsletter Bookshelf |

Notes: registry `dependencies` omit what the shared `cn` helper (`@/lib/utils`) pulls in, usually `clsx` and `tailwind-merge`; count them when the project lacks that helper. Components import `framer-motion`; in projects on the renamed `motion` package, change imports to `motion/react`. Its "Blocks" section was not yet released on 2026-12-15.

## Templates

### Square UI — https://square.lndevui.com/

Full-app interface templates on Next.js, Tailwind CSS and shadcn/ui (some free templates also in Radix UI and Base UI). Covers dashboards, CRM, finance, HR and payroll, tasks, calendar, mail, AI chat, files, maps, bookmarks, habit tracking. Free templates have source on GitHub; others are paid (Square UI Pro). On 2026-08-25 it listed 40 templates, 21 free. Use a template as a starting point for information architecture, then replace branding, data model and flows.

## Inspiration galleries

For step 2 when the question is "what do good ones look like", before picking components. Look, do not copy: take structure and one idea per reference. Most of this list comes from a design-resources post by Abraham John ([x.com/Abmankendrick](https://x.com/Abmankendrick/status/2129511973175922854), 2026-12-06). The sites were checked to respond on 2026-12-15; landing.love and saaspo.com block scripted requests, so open them in a browser.

| Need | Site |
|---|---|
| General design library | https://curations.supply/ |
| Landing pages | https://landing.love/ |
| SaaS websites | https://saaspo.com/, https://www.saascrisp.com/ (scored and annotated) |
| Mobile app screens and flows | https://mobbin.com/ |
| Motion (iOS app animations; for patterns, not web code) | https://60fps.design/ |
| Design systems and component patterns | https://component.gallery/ |
| Brand identities | https://www.rebrand.gallery/ |
| Fonts | https://uncut.wtf/ (free, independent typefaces) |
| Icons | https://hugeicons.com/ |
| UI kits, templates, fonts | https://craftwork.design/ |
| AI mobile app builder | https://sleek.design/ |

## Adding a library

Add an entry with: URL, license, what it is good for, how to get source (registry, repo, copy-paste), dependency profile, and the date you checked. Only add libraries you have looked at in a browser.
