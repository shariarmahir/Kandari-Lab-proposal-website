# Kandari-Lab Investor Proposal Website — Design Spec

Date: 2026-08-25

## Purpose

Recreate the Kandari-Lab investor proposal, currently authored as a Claude
Design HTML/CSS/JS prototype (`Kandari-Lab Investor Proposal.dc.html` +
`support.js`), as a production Next.js website. The prototype is a
single-page, scroll-driven investor pitch for a Bangladesh healthtech
startup (seed round, ৳16L ask). The rebuild must match the prototype's
visual output and interaction behavior pixel-for-pixel; it does not need to
reuse the prototype's internal DC-runtime plumbing.

## Scope note (resolved during brainstorming)

The user separately attached video frames / screenshots of an unrelated
site ("Sophisticated Traders" — a French trading/crypto platform, dark
theme, preloader). That material does not describe this project and is
excluded from scope. This build targets only the content and visual design
in `Kandari-Lab Investor Proposal.dc.html`.

Third-party component libraries the user initially named (Vengeance UI,
Skiper UI, AnimUI/animmasterlib) are **not** used — their registries/APIs
are unverified. All effects are implemented with shadcn/ui primitives,
Tailwind CSS, and Framer Motion.

Bengali-script labels present in the source (e.g. "শুখ", "যত্ন",
"মাটির ব্যাংক", the Bengali tagline under the logo) are **dropped**.
English-only content throughout, per explicit user correction.

## Stack

- Next.js 15 (App Router), TypeScript
- Tailwind CSS v4
- shadcn/ui — `Accordion`, `Button` (minimal use; most surfaces are custom
  since the source design doesn't map to typical shadcn card/dialog
  patterns)
- Framer Motion — scroll-triggered reveal/scramble animations
- `next/font/google` — Martian Mono, JetBrains Mono

## Information architecture

Single route (`app/page.tsx`), one long scrolling page, anchor-navigated
sections matching the source's `id`s: `#top`, `#ecosystem`, `#market`,
`#model`, `#ask`, (risks, unanchored), `#team`, `#faq`, `#contact`.

## Component breakdown

```
app/
  layout.tsx            - fonts, metadata, global providers
  page.tsx              - composes all sections in order
  globals.css           - Tailwind base + design tokens (colors, keyframes)

components/
  site-header.tsx        - sticky, blurred nav bar
  site-footer.tsx         - footer link columns + legal line
  dot-field-canvas.tsx    - reusable particle-field <canvas> (props: dark?)
  scramble-text.tsx       - client component; wraps a heading span, plays
                            character-scramble reveal on scroll-into-view
  preloader.tsx           - full-viewport loading veil, 0-100% counter,
                            fades out once, then unmounts
  sections/
    hero.tsx
    mission-quote.tsx
    ecosystem-carousel.tsx  - horizontal scroll-snap, prev/next buttons
    market.tsx
    revenue-model.tsx
    year-one.tsx             - bar chart (CSS bars, not a chart lib) + cards
    the-ask.tsx
    risks.tsx
    team.tsx
    faq.tsx                  - shadcn Accordion
    contact-cta.tsx
```

## Visual design tokens (ported verbatim from source)

- Background: `#F2F3F5`; ink: `#0B0C0D`; accent blue: `#2E86F5`
- Secondary text: `#5A6068`; tertiary/muted: `#8A9099`
- Dark sections (`#model`, footer CTA): `#08090A` bg, `#F2F3F5` text,
  `#9AA0A8` / `#6E747C` muted tones
- Fonts: Martian Mono (headings/numerics, weight 400/300), JetBrains Mono
  (body, weight 300–600)
- Border treatment: 1px `rgba(11,12,13,.1)` hairlines throughout; corner
  bracket decorations on the mission-quote blockquote
- Radius: pill buttons (`999px`), otherwise square/sharp panels
- Responsive type via CSS `clamp()`, ported directly into Tailwind arbitrary
  values or inline styles where clamp is needed

## Behavior parity

1. **Preloader** — mounts on first client render only (not on every
   route change, since there's only one route). Random-increment counter
   0→100, ~90ms tick, then 420ms hold, then fades (opacity+visibility
   transition) and unmounts. Triggers the heading-scramble pass on unmount.
2. **Scramble text** — `IntersectionObserver` (threshold 0.35) per
   `data-scramble`-equivalent span; on first intersection, cycles random
   characters from a fixed pool over the final text, settling
   left-to-right, matching the source's timing curve. Respects
   `prefers-reduced-motion` (skips straight to final text).
3. **Dot field canvas** — per-instance particle system: N particles sized
   by canvas area, drifting upward, with a subset tinted accent-blue;
   underlying concentric rings pulse via `sin(t)`. Light variant (hero,
   preloader) and dark variant (contact CTA) via a `dark` prop controlling
   stroke/fill alpha.
4. **Ecosystem carousel** — flex row, `scroll-snap-type: x mandatory`,
   scrollbar hidden, prev/next buttons call `scrollBy({left: ±320,
   behavior: 'smooth'})`.
5. **FAQ accordion** — shadcn `Accordion` (type="single", collapsible),
   numbered index badges, chevron/plus indicator rotates on open.

## Content

All copy, figures, and structure (hero stats strip, mission quote, six
ecosystem cards, TAM/SAM/SOM funnel, revenue model table, unit economics,
year-1 monthly chart + scenario cards, the ask + cap table + use of funds,
six risk cards, team grid + intern bench, seven FAQ items, closing CTA,
footer) are transcribed verbatim from the source HTML, English-only.

## Out of scope

- The `support.js` DC-runtime (template compiler, `x-import`, prop
  streaming) — authoring-tool infrastructure, not application code.
- CMS/backend, forms that submit anywhere (mailto: link only, matching
  source), analytics.
- Any content/visual style from the unrelated "Sophisticated Traders"
  video reference.

## Testing / verification

- `next build` passes with no type errors.
- Manual browser check (dev server) of: preloader → scramble reveal,
  carousel scroll buttons, FAQ accordion open/close, responsive layout at
  mobile/tablet/desktop breakpoints, dark section contrast.
