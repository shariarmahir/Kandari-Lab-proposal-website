# Kandari-Lab Investor Proposal Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the Kandari-Lab investor proposal (currently a Claude
Design HTML/CSS/JS prototype) as a production Next.js 15 + TypeScript +
Tailwind CSS + shadcn/ui website, matching the source design's visuals and
interaction behavior.

**Architecture:** Single-route (`app/page.tsx`) Next.js App Router site.
One section component per prototype `<section>`. Two reusable client
components (`DotFieldCanvas`, `ScrambleText`) power the two repeated
effects (particle canvas, scramble-reveal headings). A `Preloader` client
component gates first paint. All content is static/hardcoded — no CMS, no
forms that submit anywhere (mailto link only).

**Tech Stack:** Next.js 15 (App Router, TypeScript), Tailwind CSS v4,
shadcn/ui (Accordion, Button), Framer Motion, `next/font/google` (Martian
Mono, JetBrains Mono).

## Global Constraints

- English-only content throughout — no Bengali script text (user correction
  during brainstorming; overrides the source `.dc.html`, which does include
  Bengali labels).
- Do not use "Vengeance UI", "Skiper UI", or "AnimUI"/animmasterlib —
  unverified third-party registries, excluded per brainstorming decision.
  Use shadcn/ui + Tailwind + Framer Motion only.
- Do not port `support.js` (the Claude Design DC-runtime) — it is
  authoring-tool infrastructure, not application code.
- Ignore the "Sophisticated Traders" video/screenshot reference entirely —
  confirmed out of scope during brainstorming.
- Color tokens (exact hex, from spec): bg `#F2F3F5`, ink `#0B0C0D`, accent
  `#2E86F5`, secondary text `#5A6068`, muted `#8A9099`, dark section bg
  `#08090A`, dark muted `#9AA0A8` / `#6E747C`.
- Fonts: Martian Mono (headings/numerics), JetBrains Mono (body), loaded
  via `next/font/google`.
- Respect `prefers-reduced-motion` in `ScrambleText` (skip straight to
  final text).
- All monetary/stat figures and copy are transcribed verbatim from
  `Kandari-Lab Investor Proposal.dc.html` (provided in conversation
  context), English-only.

---

## File Structure

```
kandari-lab-proposal/                  (Next.js project root)
  app/
    layout.tsx
    page.tsx
    globals.css
  components/
    site-header.tsx
    site-footer.tsx
    dot-field-canvas.tsx
    scramble-text.tsx
    preloader.tsx
    sections/
      hero.tsx
      mission-quote.tsx
      ecosystem-carousel.tsx
      market.tsx
      revenue-model.tsx
      year-one.tsx
      the-ask.tsx
      risks.tsx
      team.tsx
      faq.tsx
      contact-cta.tsx
    ui/                                (shadcn-generated: accordion.tsx, button.tsx)
  lib/
    utils.ts                           (shadcn-generated cn() helper)
```

---

### Task 1: Scaffold the Next.js project

**Files:**
- Create: entire Next.js project at
  `m:/Kandari-Lab/Kandari-Lab-proposal-website/` (project root — no
  subfolder, since the directory is currently empty)
- Create: `app/globals.css` (Tailwind + design tokens)
- Modify: `app/layout.tsx` (fonts, metadata)

**Interfaces:**
- Consumes: nothing (first task)
- Produces: a running Next.js dev server; Tailwind v4 configured; design
  token CSS custom properties available globally (`--color-bg`,
  `--color-ink`, `--color-accent`, `--color-muted`, `--color-muted-2`,
  `--color-dark-bg`, `--color-dark-muted`, `--color-dark-muted-2`); fonts
  exposed as `font-mono-heading` (Martian Mono) and `font-mono-body`
  (JetBrains Mono) Tailwind utility classes.

- [ ] **Step 1: Scaffold with create-next-app**

Run from `m:/Kandari-Lab/Kandari-Lab-proposal-website`:

```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir=false --import-alias "@/*" --use-npm --yes
```

Expected: project files created (`app/`, `package.json`,
`tsconfig.json`, `next.config.ts`, `postcss.config.mjs`), no `.git` conflict
prompt (directory was empty).

- [ ] **Step 2: Verify dev server boots**

Run: `npm run dev -- --port 3100 &` then `curl -s -o /dev/null -w "%{http_code}" http://localhost:3100`

Expected: `200`. Stop the dev server afterward (`kill %1` or equivalent).

- [ ] **Step 3: Initialize shadcn/ui**

Run:

```bash
npx shadcn@latest init -d
```

Expected: creates `components.json`, `lib/utils.ts`, updates
`app/globals.css` with shadcn CSS variables and `tailwindcss-animate` (or
v4 equivalent) plugin wiring.

- [ ] **Step 4: Add shadcn components used by this build**

Run:

```bash
npx shadcn@latest add accordion button
```

Expected: creates `components/ui/accordion.tsx` and
`components/ui/button.tsx`.

- [ ] **Step 5: Configure fonts in `app/layout.tsx`**

```tsx
import type { Metadata } from "next";
import { JetBrains_Mono, Martian_Mono } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const martianMono = Martian_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-martian-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kandari-Lab — Investor Proposal",
  description:
    "Seed round proposal: Kandari-Lab is building the health infrastructure of Bangladesh — one super-app, one AI diagnostic layer, one wearable.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${jetbrainsMono.variable} ${martianMono.variable} font-body bg-[#F2F3F5] text-[#0B0C0D] antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 6: Add design tokens and font utilities to `app/globals.css`**

Append to the end of `app/globals.css` (after the shadcn-generated
`@import "tailwindcss";` and theme blocks — do not remove what
`shadcn init` generated):

```css
@theme inline {
  --font-body: var(--font-jetbrains-mono), ui-monospace, monospace;
  --font-heading: var(--font-martian-mono), ui-monospace, monospace;
}

@layer utilities {
  .font-body {
    font-family: var(--font-body);
  }
  .font-heading {
    font-family: var(--font-heading);
  }
}

::selection {
  background: #2e86f5;
  color: #fff;
}

@keyframes km-pulse {
  0%,
  100% {
    opacity: 0.25;
  }
  50% {
    opacity: 1;
  }
}

[data-scroller] {
  scrollbar-width: none;
}
[data-scroller]::-webkit-scrollbar {
  display: none;
}
```

- [ ] **Step 7: Verify build passes**

Run: `npm run build`

Expected: build completes with no type errors (default `app/page.tsx` from
scaffold is still in place at this point, which is fine).

- [ ] **Step 8: Commit**

```bash
git init
git add -A
git commit -m "chore: scaffold Next.js + Tailwind + shadcn project"
```

---

### Task 2: `DotFieldCanvas` component

**Files:**
- Create: `components/dot-field-canvas.tsx`

**Interfaces:**
- Consumes: nothing external (self-contained client component)
- Produces: `DotFieldCanvas` React component,
  `{ dark?: boolean; className?: string }` props, default export. Later
  tasks (Hero, Preloader, ContactCta) render `<DotFieldCanvas />` /
  `<DotFieldCanvas dark />` absolutely positioned inside a `position:
  relative` parent.

- [ ] **Step 1: Implement the component**

Port the `field(canvas)` logic from `support.js` (lines defining
`field`) into a self-contained React client component. Source behavior:
canvas resizes to its bounding rect (capped devicePixelRatio 2), draws N
dots (`N = min(120, (w*h)/9000)`) drifting upward with per-dot speed/phase,
~42% tinted accent-blue, plus 7 pulsing concentric rings centered at
`(w*0.5, h*0.46)`.

```tsx
"use client";

import { useEffect, useRef } from "react";

interface DotFieldCanvasProps {
  dark?: boolean;
  className?: string;
}

interface Dot {
  x: number;
  y: number;
  s: number;
  v: number;
  p: number;
  blue: boolean;
}

export function DotFieldCanvas({ dark = false, className }: DotFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dots: Dot[] = [];
    let w = 0;
    let h = 0;
    let t = 0;
    let raf = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots.length = 0;
      const n = Math.round(Math.min(120, (w * h) / 9000));
      for (let i = 0; i < n; i++) {
        dots.push({
          x: Math.random() * w,
          y: Math.random() * h,
          s: 0.6 + Math.random() * 1.4,
          v: 0.06 + Math.random() * 0.22,
          p: Math.random() * 6.28,
          blue: Math.random() < 0.42,
        });
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const draw = () => {
      t += 0.006;
      ctx.clearRect(0, 0, w, h);
      const cx = w * 0.5;
      const cy = h * 0.46;
      ctx.lineWidth = 1;
      for (let i = 1; i <= 7; i++) {
        const rad = Math.min(w, h) * 0.16 * i + Math.sin(t + i) * 5;
        ctx.beginPath();
        ctx.strokeStyle = dark
          ? `rgba(255,255,255,${0.05 - i * 0.005})`
          : `rgba(11,12,13,${0.055 - i * 0.006})`;
        ctx.arc(cx, cy, rad, 0, 6.2832);
        ctx.stroke();
      }
      dots.forEach((d) => {
        d.y -= d.v;
        d.p += 0.02;
        if (d.y < -4) {
          d.y = h + 4;
          d.x = Math.random() * w;
        }
        const a = 0.28 + Math.sin(d.p) * 0.3;
        ctx.fillStyle = d.blue
          ? `rgba(46,134,245,${Math.max(0.08, a)})`
          : dark
            ? `rgba(255,255,255,${Math.max(0.05, a * 0.5)})`
            : `rgba(11,12,13,${Math.max(0.05, a * 0.42)})`;
        ctx.fillRect(d.x, d.y, d.s, d.s);
      });
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [dark]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className ?? ""}`}
    />
  );
}
```

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc --noEmit`

Expected: no errors referencing `dot-field-canvas.tsx`.

- [ ] **Step 3: Commit**

```bash
git add components/dot-field-canvas.tsx
git commit -m "feat: add DotFieldCanvas particle background component"
```

---

### Task 3: `ScrambleText` component

**Files:**
- Create: `components/scramble-text.tsx`

**Interfaces:**
- Consumes: nothing external
- Produces: `ScrambleText` component,
  `{ children: string; className?: string; as?: "span" }` props, default
  export. Later section components wrap heading fragments:
  `<ScrambleText>WE ARE BUILDING THE</ScrambleText>`.

- [ ] **Step 1: Implement the component**

Port the `scramble(root)` / `run(el)` logic from `support.js` into a
component that scrambles its own text on scroll-into-view.

```tsx
"use client";

import { useEffect, useRef, useState } from "react";

const POOL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&/";

interface ScrambleTextProps {
  children: string;
  className?: string;
}

export function ScrambleText({ children, className }: ScrambleTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(children);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) {
      setDisplay(children);
      return;
    }

    const run = () => {
      if (done.current) return;
      done.current = true;
      const chars = [...children];
      let f = 0;
      const id = setInterval(() => {
        f++;
        const lead = (f - 4) * 1.15;
        setDisplay(
          chars
            .map((c, i) => {
              if (c === " ") return " ";
              return i < lead ? c : POOL[Math.floor(Math.random() * POOL.length)];
            })
            .join(""),
        );
        if (f > chars.length / 1.15 + 6) {
          clearInterval(id);
          setDisplay(children);
        }
      }, 32);
    };

    if (!("IntersectionObserver" in window)) {
      run();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            run();
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [children]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
```

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc --noEmit`

Expected: no errors referencing `scramble-text.tsx`.

- [ ] **Step 3: Commit**

```bash
git add components/scramble-text.tsx
git commit -m "feat: add ScrambleText scroll-reveal heading component"
```

---

### Task 4: `Preloader` component

**Files:**
- Create: `components/preloader.tsx`

**Interfaces:**
- Consumes: `DotFieldCanvas` (Task 2) — `<DotFieldCanvas />`
- Produces: `Preloader` component, `{ onDone?: () => void }` props, no
  other props. Rendered once in `app/page.tsx` as the first child, wrapping
  nothing (it's a fixed-position overlay, siblings render normally
  underneath).

- [ ] **Step 1: Implement the component**

Port the `preload(root)` logic: random-increment 0→100 counter (~90ms
tick), 420ms hold at 100, then fade out and unmount.

```tsx
"use client";

import { useEffect, useState } from "react";
import { DotFieldCanvas } from "@/components/dot-field-canvas";

interface PreloaderProps {
  onDone?: () => void;
}

export function Preloader({ onDone }: PreloaderProps) {
  const [percent, setPercent] = useState(0);
  const [dots, setDots] = useState(".");
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    let v = 0;
    const counterId = setInterval(() => {
      v = Math.min(100, v + Math.random() * 9 + 2);
      setPercent(Math.floor(v));
      if (v >= 100) {
        clearInterval(counterId);
        const holdId = setTimeout(() => {
          setVisible(false);
          onDone?.();
          const unmountId = setTimeout(() => setMounted(false), 700);
          return () => clearTimeout(unmountId);
        }, 420);
        return () => clearTimeout(holdId);
      }
    }, 90);

    const dotsId = setInterval(() => {
      setDots(".".repeat(1 + (Math.floor(Date.now() / 300) % 3)));
    }, 300);

    return () => {
      clearInterval(counterId);
      clearInterval(dotsId);
    };
  }, [onDone]);

  if (!mounted) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#F2F3F5] transition-[opacity,visibility] duration-700 ease-out"
      style={{ opacity: visible ? 1 : 0, visibility: visible ? "visible" : "hidden" }}
    >
      <DotFieldCanvas />
      <div className="absolute inset-[40px] border border-[rgba(11,12,13,0.07)]" />
      <div className="relative text-center">
        <div className="text-[10px] uppercase tracking-[0.22em] text-[#8A9099]">
          Please wait
        </div>
        <div className="my-[10px] font-heading text-[52px] font-normal tracking-[-0.03em]">
          <span>{percent}</span>
          <span className="text-[#2E86F5]">%</span>
        </div>
        <div className="text-[10px] uppercase tracking-[0.22em] text-[#8A9099]">
          Loading<span>{dots}</span>
        </div>
      </div>
      <div className="absolute bottom-14 text-center">
        <div className="mb-1.5 text-[9px] uppercase tracking-[0.24em] text-[#8A9099]">
          Welcome to
        </div>
        <div className="text-[10px] uppercase tracking-[0.26em] text-[#2E86F5]">
          Kandari-Lab
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc --noEmit`

Expected: no errors referencing `preloader.tsx`.

- [ ] **Step 3: Commit**

```bash
git add components/preloader.tsx
git commit -m "feat: add Preloader loading-veil component"
```

---

### Task 5: `SiteHeader` and `SiteFooter` components

**Files:**
- Create: `components/site-header.tsx`
- Create: `components/site-footer.tsx`

**Interfaces:**
- Consumes: nothing external
- Produces: `SiteHeader`, `SiteFooter` components, no props, default
  exports. Rendered directly in `app/page.tsx`.

- [ ] **Step 1: Implement `SiteHeader`**

Port the `<header>` block: sticky, `backdrop-blur`, logo mark, nav links
(`Ecosystem`, `Market`, `Model`, `The Ask`, `Team`, `FAQ ↗`), "Data room ↗"
pulse-dot link, "Request deck" pill button. English-only (drop the Bengali
tagline span from the logo).

```tsx
export function SiteHeader() {
  const navLinks = [
    { href: "#ecosystem", label: "Ecosystem" },
    { href: "#market", label: "Market" },
    { href: "#model", label: "Model" },
    { href: "#ask", label: "The Ask" },
    { href: "#team", label: "Team" },
    { href: "#faq", label: "FAQ ↗" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[rgba(11,12,13,0.07)] bg-[rgba(242,243,245,0.82)] backdrop-blur-md">
      <div className="mx-auto flex min-h-[62px] max-w-[1280px] flex-wrap items-center justify-between gap-x-6 gap-y-2.5 px-4 py-2.5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5 text-[#0B0C0D]">
          <span className="flex h-[22px] w-[22px] items-center justify-center border border-[#0B0C0D] text-[9px] font-semibold">
            K
          </span>
          <span className="text-[10px] uppercase leading-[1.15] tracking-[0.2em]">
            Kandari-Lab
          </span>
        </a>
        <nav className="flex flex-wrap items-center gap-x-[22px] gap-y-2 text-[11px] tracking-[0.1em]">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-[#0B0C0D]">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-3">
          <a
            href="#ask"
            className="flex items-center gap-1.5 text-[11px] tracking-[0.1em] text-[#0B0C0D]"
          >
            <span className="h-1.5 w-1.5 animate-[km-pulse_2.4s_infinite] rounded-full bg-[#2E86F5]" />
            Data room ↗
          </a>
          <a
            href="#contact"
            className="rounded-full bg-[#2E86F5] px-4 py-2 text-[11px] tracking-[0.08em] text-white"
          >
            Request deck
          </a>
        </div>
      </div>
    </header>
  );
}
```

- [ ] **Step 2: Implement `SiteFooter`**

Port the `<footer>` block: brand column, "Proposal /" links, "Company /"
links, "Top of page ↑" link, legal line.

```tsx
export function SiteFooter() {
  return (
    <footer className="border-t border-[rgba(11,12,13,0.08)] px-4 py-11 sm:px-8">
      <div className="mx-auto grid max-w-[1280px] grid-cols-[repeat(auto-fit,minmax(150px,1fr))] items-start gap-x-10 gap-y-7">
        <div>
          <div className="mb-3.5 flex items-center gap-2.5">
            <span className="flex h-[22px] w-[22px] items-center justify-center border border-[#0B0C0D] text-[9px] font-semibold">
              K
            </span>
            <span className="text-[10px] uppercase leading-[1.15] tracking-[0.2em]">
              Kandari-Lab
            </span>
          </div>
          <p className="max-w-[260px] text-[11px] text-[#8A9099]">
            Semiconductor, IoT and applied AI, built in Bangladesh for
            Bangladeshi problems.
          </p>
        </div>
        <div>
          <div className="mb-3 text-[9px] uppercase tracking-[0.2em] text-[#8A9099]">
            Proposal /
          </div>
          <div className="flex flex-col gap-1.5 text-[11px]">
            <a href="#ecosystem" className="text-[#0B0C0D]">
              Ecosystem
            </a>
            <a href="#market" className="text-[#0B0C0D]">
              Market sizing
            </a>
            <a href="#model" className="text-[#0B0C0D]">
              Revenue model
            </a>
            <a href="#ask" className="text-[#0B0C0D]">
              The ask
            </a>
          </div>
        </div>
        <div>
          <div className="mb-3 text-[9px] uppercase tracking-[0.2em] text-[#8A9099]">
            Company /
          </div>
          <div className="flex flex-col gap-1.5 text-[11px]">
            <a href="#team" className="text-[#0B0C0D]">
              Team
            </a>
            <a href="#faq" className="text-[#0B0C0D]">
              FAQ
            </a>
            <a href="#contact" className="text-[#0B0C0D]">
              Data room
            </a>
          </div>
        </div>
        <a href="#top" className="text-[10px] uppercase tracking-[0.16em] text-[#0B0C0D]">
          Top of page ↑
        </a>
      </div>
      <div className="mx-auto mt-8 flex max-w-[1280px] flex-wrap justify-between gap-6 border-t border-[rgba(11,12,13,0.08)] pt-4.5 text-[10px] tracking-[0.1em] text-[#8A9099]">
        <span>Confidential — for prospective investors only</span>
        <span>© 2026 Kandari-Lab. Figures per financial model, August 2026.</span>
      </div>
    </footer>
  );
}
```

- [ ] **Step 3: Verify compiles**

Run: `npx tsc --noEmit`

Expected: no errors referencing `site-header.tsx` or `site-footer.tsx`.

- [ ] **Step 4: Commit**

```bash
git add components/site-header.tsx components/site-footer.tsx
git commit -m "feat: add SiteHeader and SiteFooter components"
```

---

### Task 6: `Hero` and `MissionQuote` sections

**Files:**
- Create: `components/sections/hero.tsx`
- Create: `components/sections/mission-quote.tsx`

**Interfaces:**
- Consumes: `DotFieldCanvas` (Task 2), `ScrambleText` (Task 3)
- Produces: `Hero`, `MissionQuote` components, no props, default exports.

- [ ] **Step 1: Implement `Hero`**

Port the `#top` section: eyebrow badge, 3-line scrambled H1, subhead
paragraph, two CTA buttons, 4-column stat strip (৳16L / 70% / M10 / 5.8×).

```tsx
import { DotFieldCanvas } from "@/components/dot-field-canvas";
import { ScrambleText } from "@/components/scramble-text";

const stats = [
  { value: "৳16L", label: "Raising for 20% equity" },
  { value: "70%", label: "App already built" },
  { value: "M10", label: "First EBITDA-positive month" },
  { value: "5.8×", label: "LTV to CAC, base case" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-4 pb-24 pt-[120px] sm:px-8">
      <DotFieldCanvas />
      <div className="pointer-events-none absolute inset-y-6 left-8 right-8 border-x border-[rgba(11,12,13,0.06)]" />
      <div className="relative mx-auto max-w-[1000px] text-center">
        <div className="inline-flex items-center gap-2.5 border border-[rgba(11,12,13,0.14)] bg-white/70 px-3.5 py-1.5 text-[9px] uppercase tracking-[0.24em] text-[#5A6068]">
          Seed round · Bangladesh healthtech <span className="text-[#2E86F5]">›</span>
        </div>
        <h1 className="mx-auto mt-7 font-heading text-[clamp(30px,4.6vw,60px)] font-normal leading-[1.14] tracking-[-0.045em] text-balance">
          <ScrambleText>WE ARE BUILDING THE</ScrambleText>
          <br />
          <ScrambleText className="text-[#2E86F5]">HEALTH INFRASTRUCTURE</ScrambleText>
          <br />
          <ScrambleText>OF BANGLADESH</ScrambleText>
        </h1>
        <p className="mx-auto mt-6.5 max-w-[520px] text-[13px] text-[#5A6068]">
          One super-app, one AI diagnostic layer and one wearable, aimed at
          the single window where a preventable death is still preventable.
          73% of Bangladeshi health spending is already out of pocket — the
          market does not need to be created, only reached.
        </p>
        <div className="mt-8.5 flex flex-wrap justify-center gap-3">
          <a
            href="#ask"
            className="rounded-full bg-[#2E86F5] px-5.5 py-3 text-[11px] tracking-[0.1em] text-white"
          >
            Review the ৳16L ask ↗
          </a>
          <a
            href="#ecosystem"
            className="rounded-full border border-[rgba(11,12,13,0.2)] px-5.5 py-3 text-[11px] tracking-[0.1em] text-[#0B0C0D]"
          >
            See the product
          </a>
        </div>
      </div>
      <div className="relative mx-auto mt-[76px] grid max-w-[1180px] grid-cols-[repeat(auto-fit,minmax(170px,1fr))] border border-[rgba(11,12,13,0.1)] bg-white/62">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`px-6 py-5.5 ${i < stats.length - 1 ? "border-r border-[rgba(11,12,13,0.1)]" : ""}`}
          >
            <div className="font-heading text-[26px] tracking-[-0.04em]">{stat.value}</div>
            <div className="mt-1.5 text-[10px] uppercase tracking-[0.14em] text-[#8A9099]">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Implement `MissionQuote`**

Port the bordered-corner blockquote section (Golden Two Hours quote,
founder attribution).

```tsx
export function MissionQuote() {
  return (
    <section className="px-4 py-[110px] sm:px-8">
      <div className="relative mx-auto max-w-[820px] px-10 py-13 text-center">
        <div className="absolute left-0 top-0 h-5 w-5 border-l border-t border-[rgba(11,12,13,0.3)]" />
        <div className="absolute right-0 top-0 h-5 w-5 border-r border-t border-[rgba(11,12,13,0.3)]" />
        <div className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-[rgba(11,12,13,0.3)]" />
        <div className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-[rgba(11,12,13,0.3)]" />
        <div className="mx-auto mb-6.5 flex h-5 w-5 items-center justify-center border border-[rgba(11,12,13,0.2)] text-[9px] text-[#2E86F5]">
          ●
        </div>
        <p className="font-heading text-[clamp(15px,1.8vw,21px)] font-light leading-[1.62] tracking-[-0.02em] text-[#5A6068]">
          In every critical event there is a window we call the{" "}
          <span className="text-[#0B0C0D]">Golden Two Hours</span> — the
          period in which primary response still changes the outcome.
          Bangladesh loses lives inside that window for reasons that are
          logistical, not medical: cost, distance, and the absence of early
          detection. <span className="text-[#0B0C0D]">Kandari-Lab exists to close that window</span>,
          with software and hardware built here, for here.
        </p>
        <div className="mt-7.5 text-[10px] uppercase tracking-[0.2em] text-[#8A9099]">
          Mahir Shariar Mahin · Founder &amp; CEO
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Verify compiles**

Run: `npx tsc --noEmit`

Expected: no errors referencing `hero.tsx` or `mission-quote.tsx`.

- [ ] **Step 4: Commit**

```bash
git add components/sections/hero.tsx components/sections/mission-quote.tsx
git commit -m "feat: add Hero and MissionQuote sections"
```

---

### Task 7: `EcosystemCarousel` section

**Files:**
- Create: `components/sections/ecosystem-carousel.tsx`

**Interfaces:**
- Consumes: `ScrambleText` (Task 3)
- Produces: `EcosystemCarousel` component, no props, default export,
  client component (needs scroll ref + button handlers).

- [ ] **Step 1: Implement the component**

Port the `#ecosystem` section: heading + prev/next buttons, horizontal
scroll-snap row of 6 cards (Shukh, JotnoAI, Aura wearable, Collab Centres,
Matir-Bank, The data layer — last card dark). Drop Bengali labels from card
titles (e.g. render "Shukh" not "Shukh শুখ").

```tsx
"use client";

import { useRef } from "react";
import { ScrambleText } from "@/components/scramble-text";

const cards = [
  {
    n: "01",
    title: "Shukh",
    body: "The patient super-app. Care Circle profiles for wife, baby and parents, hospital directory, blood network, report vault and a recovery tracker. ~70% built today.",
    tag: "app screen",
    dark: false,
  },
  {
    n: "02",
    title: "JotnoAI",
    body: "RAG medical assistant plus trained CNN classifiers for reports and images, and a four-level prescription risk engine: Safe, Minor, Major, Critical. Both models exist.",
    tag: "risk output",
    dark: false,
  },
  {
    n: "03",
    title: "Aura wearable",
    body: "ECG, PPG for SpO₂ and heart rate, skin temperature and EDA, resolved into a daily stress and energy score that streams into Shukh. Working prototype; ৳2,500 retail.",
    tag: "device shot",
    dark: false,
  },
  {
    n: "04",
    title: "Collab Centres",
    body: "Partner medical shops running Shukh at the counter with a clinic-grade AURA unit. Our distribution, our cheapest acquisition channel, and 10% of every routed basket.",
    tag: "counter photo",
    dark: false,
  },
  {
    n: "05",
    title: "Matir-Bank",
    body: "2% cashback held as non-withdrawable in-app credit. Scoped deliberately below Bangladesh Bank PSP territory until a licence path is chosen.",
    tag: "wallet screen",
    dark: false,
  },
  {
    n: "06",
    title: "The data layer",
    body: "Every consultation, report, vital and route is a longitudinal record on a population that currently has none. The app is the product; the record is the moat.",
    tag: "data diagram",
    dark: true,
  },
];

export function EcosystemCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const nudge = (dx: number) => {
    scrollerRef.current?.scrollBy({ left: dx, behavior: "smooth" });
  };

  return (
    <section id="ecosystem" className="pb-[110px]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="mb-8.5 flex flex-wrap items-end justify-between gap-8">
          <div>
            <div className="mb-4.5 inline-flex items-center gap-2 border border-[rgba(11,12,13,0.14)] px-3 py-1.5 text-[9px] uppercase tracking-[0.22em] text-[#5A6068]">
              Product ecosystem <span className="text-[#2E86F5]">›</span>
            </div>
            <h2 className="font-heading text-[clamp(26px,3.4vw,42px)] font-normal tracking-[-0.045em]">
              <ScrambleText>FOUR PARTS,</ScrambleText>{" "}
              <ScrambleText className="text-[#2E86F5]">ONE LOOP</ScrambleText>
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => nudge(-320)}
              aria-label="Scroll left"
              className="flex h-9 w-9 items-center justify-center border border-[rgba(11,12,13,0.2)] text-xs text-[#0B0C0D]"
            >
              ‹
            </button>
            <button
              onClick={() => nudge(320)}
              aria-label="Scroll right"
              className="flex h-9 w-9 items-center justify-center border border-[rgba(11,12,13,0.2)] text-xs text-[#0B0C0D]"
            >
              ›
            </button>
          </div>
        </div>
      </div>
      <div
        ref={scrollerRef}
        data-scroller
        className="mx-auto flex max-w-[1280px] gap-4 overflow-x-auto px-4 pb-2 pt-0.5 [scroll-snap-type:x_mandatory] sm:px-8"
      >
        {cards.map((card) => (
          <article
            key={card.n}
            className={`flex min-h-[340px] w-[300px] flex-shrink-0 flex-col border p-5.5 [scroll-snap-align:start] ${
              card.dark
                ? "border-[#0B0C0D] bg-[#0B0C0D] text-[#F2F3F5]"
                : "border-[rgba(11,12,13,0.1)] bg-white"
            }`}
          >
            <div className="text-[9px] tracking-[0.2em] text-[#2E86F5]">{card.n}</div>
            <h3 className="my-3 font-heading text-base font-normal tracking-[-0.03em]">
              {card.title}
            </h3>
            <p className={`text-xs ${card.dark ? "text-[#9AA0A8]" : "text-[#5A6068]"}`}>
              {card.body}
            </p>
            <div
              className={`mt-auto flex h-[112px] items-center justify-center border text-[9px] uppercase tracking-[0.16em] ${
                card.dark
                  ? "border-white/14 text-[#6E747C]"
                  : "border-[rgba(11,12,13,0.1)] text-[#8A9099]"
              }`}
              style={{
                backgroundImage: `repeating-linear-gradient(135deg, rgba(46,134,245,${card.dark ? 0.22 : 0.1}) 0 6px, transparent 6px 12px)`,
              }}
            >
              {card.tag}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify compiles**

Run: `npx tsc --noEmit`

Expected: no errors referencing `ecosystem-carousel.tsx`.

- [ ] **Step 3: Commit**

```bash
git add components/sections/ecosystem-carousel.tsx
git commit -m "feat: add EcosystemCarousel section"
```

---

### Task 8: `Market` section

**Files:**
- Create: `components/sections/market.tsx`

**Interfaces:**
- Consumes: `ScrambleText` (Task 3)
- Produces: `Market` component, no props, default export.

- [ ] **Step 1: Implement the component**

Port the `#market` section: TAM/SAM/SOM funnel card (with proportional bar
widths 100%/28%/10%) + note strip, and the right-column stat rows + dark
"why pricing was corrected" callout.

```tsx
import { ScrambleText } from "@/components/scramble-text";

export function Market() {
  return (
    <section id="market" className="border-t border-[rgba(11,12,13,0.08)] px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-4.5 inline-flex items-center gap-2 border border-[rgba(11,12,13,0.14)] px-3 py-1.5 text-[9px] uppercase tracking-[0.22em] text-[#5A6068]">
          Market, bottom-up <span className="text-[#2E86F5]">›</span>
        </div>
        <h2 className="mb-10 max-w-[760px] font-heading text-[clamp(26px,3.4vw,42px)] font-normal tracking-[-0.045em]">
          <ScrambleText>NO TOP-DOWN</ScrambleText>{" "}
          <ScrambleText className="text-[#2E86F5]">PERCENTAGES</ScrambleText>
        </h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] items-start gap-x-10 gap-y-8">
          <div className="border border-[rgba(11,12,13,0.1)] bg-white">
            <div className="flex items-center justify-between border-b border-[rgba(11,12,13,0.1)] px-5.5 py-4.5">
              <div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-[#8A9099]">TAM</div>
                <div className="mt-1 text-xs text-[#5A6068]">Consolidated Bangladesh healthtech</div>
              </div>
              <div className="font-heading text-[22px] tracking-[-0.04em]">৳9,000cr</div>
            </div>
            <div className="h-2 w-full bg-[#2E86F5]" />
            <div className="flex items-center justify-between border-b border-[rgba(11,12,13,0.1)] px-5.5 py-4.5">
              <div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-[#8A9099]">SAM · 28%</div>
                <div className="mt-1 text-xs text-[#5A6068]">Teleconsult + lab + pharmacy + ambulance</div>
              </div>
              <div className="font-heading text-[22px] tracking-[-0.04em]">৳2,520cr</div>
            </div>
            <div className="h-2 bg-[#2E86F5]" style={{ width: "28%" }} />
            <div className="flex items-center justify-between border-b border-[rgba(11,12,13,0.1)] px-5.5 py-4.5">
              <div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-[#8A9099]">SOM · 35% of SAM</div>
                <div className="mt-1 text-xs text-[#5A6068]">Dhaka plus seven divisional cities</div>
              </div>
              <div className="font-heading text-[22px] tracking-[-0.04em]">৳882cr</div>
            </div>
            <div className="h-2 bg-[#2E86F5]" style={{ width: "10%" }} />
            <div className="bg-[#F7F8F9] px-5.5 py-4.5 text-xs text-[#5A6068]">
              Year-1 revenue is <span className="text-[#0B0C0D]">0.014% of SOM</span>. The
              plan does not require beating DocTime, Shukhee or Praava. It
              requires taking a rounding error off the edge of the market.
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-4 border border-[rgba(11,12,13,0.1)] bg-white px-5 py-4.5">
              <span className="text-xs text-[#5A6068]">Out-of-pocket share of health spend</span>
              <span className="font-heading text-xl tracking-[-0.04em]">73%</span>
            </div>
            <div className="flex items-baseline justify-between gap-4 border border-[rgba(11,12,13,0.1)] bg-white px-5 py-4.5">
              <span className="text-xs text-[#5A6068]">Unique internet users</span>
              <span className="font-heading text-xl tracking-[-0.04em]">6.8cr</span>
            </div>
            <div className="flex items-baseline justify-between gap-4 border border-[rgba(11,12,13,0.1)] bg-white px-5 py-4.5">
              <span className="text-xs text-[#5A6068]">Urban household monthly health spend</span>
              <span className="font-heading text-xl tracking-[-0.04em]">৳1,605</span>
            </div>
            <div className="border border-[rgba(11,12,13,0.1)] bg-[#0B0C0D] p-5 text-[#F2F3F5]">
              <div className="mb-2.5 text-[10px] uppercase tracking-[0.18em] text-[#2E86F5]">
                Why pricing was corrected
              </div>
              <p className="text-xs text-[#9AA0A8]">
                ৳1,605 is the whole monthly health budget of an urban
                household. Subscriptions are priced under it — Gold ৳199,
                Platinum ৳499 — not above it.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify compiles**

Run: `npx tsc --noEmit`

Expected: no errors referencing `market.tsx`.

- [ ] **Step 3: Commit**

```bash
git add components/sections/market.tsx
git commit -m "feat: add Market section"
```

---

### Task 9: `RevenueModel` section

**Files:**
- Create: `components/sections/revenue-model.tsx`

**Interfaces:**
- Consumes: `ScrambleText` (Task 3)
- Produces: `RevenueModel` component, no props, default export.

- [ ] **Step 1: Implement the component**

Port the `#model` dark section: tiering table (Gold/Platinum feature rows),
3-column card row (commission lines, Aura hardware, unit economics). Use a
plain CSS repeating-linear-gradient background div for the vertical rule
pattern (`background: repeating-linear-gradient(90deg, ...)`), no canvas
needed here (source uses a static CSS background, not a canvas, for this
section).

```tsx
import { ScrambleText } from "@/components/scramble-text";

const tierRows = [
  { label: "AI symptom search", gold: "Capped", platinum: "Unlimited" },
  { label: "Lab report & prescription analysis", gold: "3 / month", platinum: "Unlimited" },
  { label: "Dedicated consultant & audio calls", gold: "—", platinum: "Included" },
  { label: "Care Circle profiles & record vault", gold: "30 MB", platinum: "Unmetered" },
  { label: "Priority ambulance dispatch", gold: "—", platinum: "Included" },
];

const commissionLines = [
  { label: "Doctor visit ৳350", value: "10% · ৳35" },
  { label: "Lab test", value: "10%" },
  { label: "E-shop order", value: "5%" },
  { label: "Ambulance ride", value: "10%" },
  { label: "Collab Centre basket", value: "10%" },
];

const auraLines = [
  { label: "Retail price", value: "৳2,500" },
  { label: "BOM & assembly", value: "৳2,300" },
  { label: "Product margin", value: "8%", accent: "#FF7A5A" },
  { label: "Care plan", value: "৳299/mo", accent: "#2E86F5" },
];

const unitEconLines = [
  { label: "Blended CAC", value: "৳29.25" },
  { label: "LTV, 25-month life", value: "৳169.62" },
  { label: "LTV : CAC", value: "5.8×", accent: "#2E86F5" },
  { label: "CAC payback", value: "4.3 months" },
];

export function RevenueModel() {
  return (
    <section
      id="model"
      className="relative overflow-hidden px-4 py-24 text-[#F2F3F5] sm:px-8"
      style={{ background: "#08090A" }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0 1px, transparent 1px 88px)",
        }}
      />
      <div className="relative mx-auto max-w-[1280px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-8">
          <h2 className="font-heading text-[clamp(26px,3.4vw,42px)] font-normal leading-[1.16] tracking-[-0.045em]">
            <ScrambleText>REVENUE</ScrambleText>
            <br />
            <ScrambleText className="text-[#2E86F5]">MODEL</ScrambleText>
          </h2>
          <p className="max-w-[400px] text-xs text-[#9AA0A8]">
            Two subscription tiers, five commission lines, one hardware
            line. Every rate below is the founder&apos;s own, unchanged;
            only the subscription prices were repriced to what the market
            can pay.
          </p>
        </div>

        <div className="border border-white/12">
          <div className="flex flex-wrap">
            <div className="flex-[1_1_220px] border-r border-white/12 p-6">
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#6E747C]">Tiering</div>
            </div>
            <div className="relative flex-[1_1_180px] border-r border-white/12 p-6">
              <div className="absolute -top-px left-6 bg-[#2E86F5] px-2 py-0.5 text-[9px] tracking-[0.14em] text-white">
                Volume tier
              </div>
              <div className="mt-3.5 font-heading text-2xl tracking-[-0.04em]">
                ৳199<span className="text-[11px] text-[#6E747C]">/mo</span>
              </div>
              <div className="mt-1.5 text-[11px] text-[#9AA0A8]">Gold · ৳149 annual-equivalent</div>
            </div>
            <div className="flex-[1_1_180px] p-6">
              <div className="mt-3.5 font-heading text-2xl tracking-[-0.04em]">
                ৳499<span className="text-[11px] text-[#6E747C]">/mo</span>
              </div>
              <div className="mt-1.5 text-[11px] text-[#9AA0A8]">Platinum · ৳399 annual-equivalent</div>
            </div>
          </div>
          {tierRows.map((row) => (
            <div key={row.label} className="flex flex-wrap border-t border-white/12">
              <div className="flex-[1_1_220px] border-r border-white/12 px-6 py-4 text-xs">
                {row.label}
              </div>
              <div className="flex-[1_1_140px] border-r border-white/12 px-6 py-4 text-[11px] tracking-[0.1em] text-[#9AA0A8]">
                {row.gold}
              </div>
              <div className="flex-[1_1_140px] px-6 py-4 text-[11px] tracking-[0.1em] text-[#2E86F5]">
                {row.platinum}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4">
          <div className="border border-white/12 p-5.5">
            <div className="mb-3.5 text-[10px] uppercase tracking-[0.2em] text-[#6E747C]">
              Commission lines
            </div>
            <div className="flex flex-col gap-2.5 text-xs">
              {commissionLines.map((line) => (
                <div key={line.label} className="flex justify-between">
                  <span className="text-[#9AA0A8]">{line.label}</span>
                  <span>{line.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="border border-white/12 p-5.5">
            <div className="mb-3.5 text-[10px] uppercase tracking-[0.2em] text-[#6E747C]">
              Aura hardware
            </div>
            <div className="flex flex-col gap-2.5 text-xs">
              {auraLines.map((line) => (
                <div key={line.label} className="flex justify-between">
                  <span className="text-[#9AA0A8]">{line.label}</span>
                  <span style={line.accent ? { color: line.accent } : undefined}>{line.value}</span>
                </div>
              ))}
            </div>
            <p className="mt-3.5 text-[11px] text-[#6E747C]">
              Presented as subsidised acquisition recovered over 7.7 months
              of care plan — not as a product margin.
            </p>
          </div>
          <div className="border border-white/12 p-5.5">
            <div className="mb-3.5 text-[10px] uppercase tracking-[0.2em] text-[#6E747C]">
              Unit economics, base
            </div>
            <div className="flex flex-col gap-2.5 text-xs">
              {unitEconLines.map((line) => (
                <div key={line.label} className="flex justify-between">
                  <span className="text-[#9AA0A8]">{line.label}</span>
                  <span style={line.accent ? { color: line.accent } : undefined}>{line.value}</span>
                </div>
              ))}
            </div>
            <p className="mt-3.5 text-[11px] text-[#6E747C]">
              Fully loaded across paid digital and Collab-Centre counters,
              not marketing spend divided by signups.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify compiles**

Run: `npx tsc --noEmit`

Expected: no errors referencing `revenue-model.tsx`.

- [ ] **Step 3: Commit**

```bash
git add components/sections/revenue-model.tsx
git commit -m "feat: add RevenueModel section"
```

---

### Task 10: `YearOne` section

**Files:**
- Create: `components/sections/year-one.tsx`

**Interfaces:**
- Consumes: `ScrambleText` (Task 3)
- Produces: `YearOne` component, no props, default export.

- [ ] **Step 1: Implement the component**

Port the "Year one, month by month" section: 12-bar CSS chart (heights
ported directly from source px values), milestone legend, two right-column
stat cards (Year 1 base case, Years 2 & 3), and the 3-column scenario cards
(Conservative / Base / Optimistic).

```tsx
import { ScrambleText } from "@/components/scramble-text";

const monthBars = [
  { m: "M1", h: 1, filled: false },
  { m: "M2", h: 1, filled: false },
  { m: "M3", h: 1, filled: false },
  { m: "M4", h: 1, filled: false },
  { m: "M5", h: 2, filled: false, dark: true },
  { m: "M6", h: 21, color: "rgba(46,134,245,0.35)" },
  { m: "M7", h: 35, color: "rgba(46,134,245,0.42)" },
  { m: "M8", h: 51, color: "rgba(46,134,245,0.5)" },
  { m: "M9", h: 82, color: "rgba(46,134,245,0.6)" },
  { m: "M10", h: 110, color: "#2E86F5" },
  { m: "M11", h: 141, color: "#2E86F5" },
  { m: "M12", h: 187, color: "#0B0C0D" },
];

const year1Stats = [
  { label: "Gross transaction value", value: "৳82,27,209" },
  { label: "Net revenue", value: "৳12,59,953" },
  { label: "Take rate on GTV", value: "15.3%" },
  { label: "Gross margin", value: "52.1%" },
  { label: "Cash left at M12", value: "৳7,36,109", accent: true },
];

const year23Stats = [
  { label: "Y2 net revenue", value: "৳1,08,12,803" },
  { label: "Y2 EBITDA", value: "৳23,85,218 · 22.1%" },
  { label: "Y3 net revenue", value: "৳2,81,13,289" },
  { label: "Y3 EBITDA", value: "৳45,66,099" },
];

const scenarios = [
  {
    label: "Conservative",
    value: "৳4,79,847",
    note: "15,000 registered users by M12. Tight — raise again by M10.",
    dark: false,
  },
  {
    label: "Base",
    value: "৳12,59,953",
    note: "30,000 registered, 12,000 MAU, 40 Collab Centres. Funded through Year 1.",
    dark: true,
  },
  {
    label: "Optimistic",
    value: "৳28,24,113",
    note: "51,000 registered users, Year-1 EBITDA positive on the year.",
    dark: false,
  },
];

export function YearOne() {
  return (
    <section className="px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-4.5 inline-flex items-center gap-2 border border-[rgba(11,12,13,0.14)] px-3 py-1.5 text-[9px] uppercase tracking-[0.22em] text-[#5A6068]">
          Year one, month by month <span className="text-[#2E86F5]">›</span>
        </div>
        <h2 className="mb-10 font-heading text-[clamp(26px,3.4vw,42px)] font-normal tracking-[-0.045em]">
          <ScrambleText>FROM ZERO TO</ScrambleText>{" "}
          <ScrambleText className="text-[#2E86F5]">SELF-FUNDING</ScrambleText>
        </h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] items-stretch gap-4">
          <div className="border border-[rgba(11,12,13,0.1)] bg-white px-7 py-6.5">
            <div className="flex justify-between text-[10px] uppercase tracking-[0.16em] text-[#8A9099]">
              <span>Net revenue, base case</span>
              <span>৳375,445 at M12</span>
            </div>
            <div className="mt-6.5 flex h-[210px] items-end gap-2.5">
              {monthBars.map((bar) => (
                <div key={bar.m} className="flex flex-1 flex-col items-center gap-2">
                  <div
                    className="w-full"
                    style={{
                      height: bar.h,
                      background: bar.color ?? (bar.dark ? "#0B0C0D" : "rgba(11,12,13,0.18)"),
                    }}
                  />
                  <span
                    className="text-[9px]"
                    style={{ color: bar.color === "#2E86F5" ? "#2E86F5" : bar.dark ? "#0B0C0D" : "#8A9099" }}
                  >
                    {bar.m}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-5.5 flex flex-wrap gap-5.5 border-t border-[rgba(11,12,13,0.1)] pt-4.5 text-[11px] text-[#5A6068]">
              <span><span className="text-[#0B0C0D]">M5</span> app v1 live</span>
              <span><span className="text-[#0B0C0D]">M6</span> first revenue &amp; tranche 2</span>
              <span><span className="text-[#2E86F5]">M10</span> EBITDA positive</span>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="border border-[rgba(11,12,13,0.1)] bg-white px-6 py-5.5">
              <div className="mb-3.5 text-[10px] uppercase tracking-[0.18em] text-[#8A9099]">
                Year 1 · base case
              </div>
              <div className="flex flex-col gap-2.5 text-xs">
                {year1Stats.map((s) => (
                  <div key={s.label} className="flex justify-between">
                    <span className="text-[#5A6068]">{s.label}</span>
                    <span className={s.accent ? "text-[#2E86F5]" : undefined}>{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 border border-[rgba(11,12,13,0.1)] bg-white px-6 py-5.5">
              <div className="mb-3.5 text-[10px] uppercase tracking-[0.18em] text-[#8A9099]">
                Years 2 &amp; 3
              </div>
              <div className="flex flex-col gap-2.5 text-xs">
                {year23Stats.map((s) => (
                  <div key={s.label} className="flex justify-between">
                    <span className="text-[#5A6068]">{s.label}</span>
                    <span>{s.value}</span>
                  </div>
                ))}
              </div>
              <p className="mt-3.5 text-[11px] text-[#8A9099]">
                Years 2 and 3 assume a second raise. The ৳16 lakh funds Year
                1 only — to the point where the company can raise on
                evidence instead of a deck.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4">
          {scenarios.map((s) => (
            <div
              key={s.label}
              className={`px-6 py-5.5 ${
                s.dark
                  ? "border border-[#0B0C0D] bg-[#0B0C0D] text-[#F2F3F5]"
                  : "border border-[rgba(11,12,13,0.1)] bg-white"
              }`}
            >
              <div
                className={`text-[10px] uppercase tracking-[0.18em] ${s.dark ? "text-[#2E86F5]" : "text-[#8A9099]"}`}
              >
                {s.label}
              </div>
              <div className="my-2.5 font-heading text-[22px] tracking-[-0.04em]">{s.value}</div>
              <div className={`text-[11px] ${s.dark ? "text-[#9AA0A8]" : "text-[#5A6068]"}`}>
                {s.note}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify compiles**

Run: `npx tsc --noEmit`

Expected: no errors referencing `year-one.tsx`.

- [ ] **Step 3: Commit**

```bash
git add components/sections/year-one.tsx
git commit -m "feat: add YearOne section"
```

---

### Task 11: `TheAsk` section

**Files:**
- Create: `components/sections/the-ask.tsx`

**Interfaces:**
- Consumes: `ScrambleText` (Task 3)
- Produces: `TheAsk` component, no props, default export.

- [ ] **Step 1: Implement the component**

Port the `#ask` section: left column (heading, tranche table, milestone
callout), right column (cap table, use-of-funds bar + breakdown).

```tsx
import { ScrambleText } from "@/components/scramble-text";

const tranches = [
  { label: "Tranche 1 — at signing", value: "৳8,00,000" },
  { label: "Tranche 2 — Month 6", value: "৳8,00,000" },
  { label: "One-time capex, Month 1", value: "৳2,00,000" },
  { label: "Fixed opex per month", value: "৳1,00,000 → ৳1,15,000" },
];

const capTable = [
  { label: "Founder", proposed: "80%", recommended: "70%", highlight: false },
  { label: "ESOP pool — team & interns", proposed: "0%", recommended: "10%", highlight: true },
  { label: "Investor", proposed: "20%", recommended: "20%", highlight: false },
];

const useOfFunds = [
  { label: "Salaries & office — ৳9,00,000", pct: "62%", width: 62, color: "#0B0C0D" },
  { label: "Marketing — ৳1,20,000", pct: "15%", width: 15, color: "#2E86F5" },
  { label: "Aura tooling & capex — ৳2,00,000", pct: "9%", width: 9, color: "rgba(46,134,245,0.45)" },
  { label: "Cloud, AI inference, contingency", pct: "14%", width: 14, color: "rgba(11,12,13,0.18)" },
];

export function TheAsk() {
  return (
    <section id="ask" className="border-t border-[rgba(11,12,13,0.08)] px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(340px,1fr))] items-start gap-x-13 gap-y-7">
          <div>
            <div className="mb-4.5 inline-flex items-center gap-2 border border-[rgba(11,12,13,0.14)] px-3 py-1.5 text-[9px] uppercase tracking-[0.22em] text-[#5A6068]">
              The ask <span className="text-[#2E86F5]">›</span>
            </div>
            <h2 className="mb-5.5 font-heading text-[clamp(26px,3.4vw,42px)] font-normal leading-[1.16] tracking-[-0.045em]">
              <ScrambleText>৳16,00,000</ScrambleText>
              <br />
              <ScrambleText className="text-[#2E86F5]">FOR 20%</ScrambleText>
            </h2>
            <p className="mb-6.5 max-w-[440px] text-[#5A6068]">
              Post-money ৳80,00,000. Pre-money ৳64,00,000. That prices the
              round at 6.3× forward Year-1 revenue and under 1× Year-2
              revenue — the entry price is the argument.
            </p>
            <div className="flex flex-col gap-px border border-[rgba(11,12,13,0.1)] bg-[rgba(11,12,13,0.1)]">
              {tranches.map((t) => (
                <div key={t.label} className="flex justify-between bg-white px-5 py-4 text-xs">
                  <span className="text-[#5A6068]">{t.label}</span>
                  <span>{t.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 border border-[rgba(46,134,245,0.35)] bg-[rgba(46,134,245,0.06)] p-5">
              <div className="mb-2.5 text-[10px] uppercase tracking-[0.18em] text-[#2E86F5]">
                Tranche 2 gates on milestones, not the calendar
              </div>
              <div className="text-xs text-[#5A6068]">
                App v1 live · 5,000 registered users · 15 Collab Centres
                signed. Funds sit in a joint account requiring both the
                CEO&apos;s and the investor&apos;s signature to release.
              </div>
            </div>
          </div>
          <div>
            <div className="border border-[rgba(11,12,13,0.1)] bg-white">
              <div className="flex items-center justify-between border-b border-[rgba(11,12,13,0.1)] px-5.5 py-5">
                <div className="text-[10px] uppercase tracking-[0.18em] text-[#8A9099]">Cap table</div>
                <div className="flex gap-4.5 text-[9px] uppercase tracking-[0.14em] text-[#8A9099]">
                  <span>As proposed</span>
                  <span className="text-[#2E86F5]">Recommended</span>
                </div>
              </div>
              {capTable.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[1fr_auto_auto] gap-5.5 border-b border-[rgba(11,12,13,0.08)] px-5.5 py-4 text-xs"
                >
                  <span>{row.label}</span>
                  <span className="w-11 text-right text-[#8A9099]">{row.proposed}</span>
                  <span className={`w-11 text-right ${row.highlight ? "text-[#2E86F5]" : ""}`}>
                    {row.recommended}
                  </span>
                </div>
              ))}
              <div className="bg-[#F7F8F9] px-5.5 py-4 text-[11px] text-[#5A6068]">
                Three unpaid co-leads and four unpaid interns are carrying
                this build. The pool is carved from the founder&apos;s stake
                before the round, which is standard, and it is the only
                currency available to keep that team in Year 2.
              </div>
            </div>
            <div className="mt-4 border border-[rgba(11,12,13,0.1)] bg-white p-5.5">
              <div className="mb-3.5 text-[10px] uppercase tracking-[0.18em] text-[#8A9099]">
                Use of funds · Year 1
              </div>
              <div className="flex h-3 overflow-hidden">
                {useOfFunds.map((f) => (
                  <div key={f.label} style={{ width: `${f.width}%`, background: f.color }} />
                ))}
              </div>
              <div className="mt-4 flex flex-col gap-2 text-[11px] text-[#5A6068]">
                {useOfFunds.map((f) => (
                  <div key={f.label} className="flex justify-between">
                    <span>{f.label}</span>
                    <span>{f.pct}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify compiles**

Run: `npx tsc --noEmit`

Expected: no errors referencing `the-ask.tsx`.

- [ ] **Step 3: Commit**

```bash
git add components/sections/the-ask.tsx
git commit -m "feat: add TheAsk section"
```

---

### Task 12: `Risks` section

**Files:**
- Create: `components/sections/risks.tsx`

**Interfaces:**
- Consumes: `ScrambleText` (Task 3)
- Produces: `Risks` component, no props, default export.

- [ ] **Step 1: Implement the component**

Port the "What could go wrong" section: 6 risk cards (R1–R6).

```tsx
import { ScrambleText } from "@/components/scramble-text";

const risks = [
  {
    tag: "R1 · Brand",
    title: "Name collision with Shukhee",
    body: "Grameen Digital Healthcare runs Shukhee in the same country and category. Rename before a single taka of marketing is spent; renaming after 30,000 installs costs the user base.",
  },
  {
    tag: "R2 · Regulatory",
    title: "Aura is a medical device",
    body: "ECG and SpO₂ claims tied to clinical risk scoring put Aura in DGDA Class B/C territory: four to six months plus ISO 13485 groundwork. Budgeted into Year 3, not Year 1.",
  },
  {
    tag: "R3 · Data access",
    title: "NID verification needs NIRW",
    body: "Donor, doctor, midwife and ambulance verification all depend on a bilateral data-sharing agreement. Until it exists, verification runs on documents plus manual review.",
  },
  {
    tag: "R4 · Fintech",
    title: "The wallet is regulated if it moves",
    body: "Gifting or withdrawing cashback makes Matir-Bank e-money requiring a PSP licence. V1 ships it as non-transferable in-app credit only.",
  },
  {
    tag: "R5 · Technical",
    title: "Non-invasive glucose is unsolved",
    body: "Nobody has shipped it at this price point anywhere. Removed from the Aura v1 spec and labelled R&D, so no claim in this deck depends on it.",
  },
  {
    tag: "R6 · Growth",
    title: "The acquisition plan is a stretch",
    body: "৳15,000 a month buys about 1,250 installs. The Month-12 curve needs 4,750 more from Collab Centres and referral — roughly 119 signups per centre. Pilot it before committing.",
  },
];

export function Risks() {
  return (
    <section className="border-t border-[rgba(11,12,13,0.08)] px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-8">
          <h2 className="font-heading text-[clamp(26px,3.4vw,42px)] font-normal tracking-[-0.045em]">
            <ScrambleText>WHAT COULD</ScrambleText>{" "}
            <ScrambleText className="text-[#2E86F5]">GO WRONG</ScrambleText>
          </h2>
          <p className="max-w-[400px] text-xs text-[#5A6068]">
            Stated before an investor has to find them. Each one has a
            decision attached, not a reassurance.
          </p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4">
          {risks.map((risk) => (
            <div key={risk.tag} className="border border-[rgba(11,12,13,0.1)] bg-white p-5.5">
              <div className="text-[9px] tracking-[0.2em] text-[#2E86F5]">{risk.tag}</div>
              <h3 className="my-3 font-heading text-sm font-normal tracking-[-0.03em]">
                {risk.title}
              </h3>
              <p className="text-xs text-[#5A6068]">{risk.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify compiles**

Run: `npx tsc --noEmit`

Expected: no errors referencing `risks.tsx`.

- [ ] **Step 3: Commit**

```bash
git add components/sections/risks.tsx
git commit -m "feat: add Risks section"
```

---

### Task 13: `Team` section

**Files:**
- Create: `components/sections/team.tsx`

**Interfaces:**
- Consumes: `ScrambleText` (Task 3)
- Produces: `Team` component, no props, default export.

- [ ] **Step 1: Implement the component**

Port the `#team` section: 9-cell grid (portrait placeholders, founder card
spanning 2 rows, logo mark cell, intern-bench dark card spanning 2
columns), closing paragraph. Placeholder photo cells use a plain
`bg-[#EDEEF0]` or diagonal-stripe background matching the source (the
source has no real photos — everything is a styled placeholder).

```tsx
import { ScrambleText } from "@/components/scramble-text";

const teammates = [
  { name: "Luban", role: "IoT & Robotics · EEE" },
  { name: "Shabbin", role: "AI / ML Engineer · CSE" },
  { name: "Nabeel", role: "Ops & intern lead · EEE" },
];

const interns = ["Mehek · EEE", "Istiake · EEE", "Maria · EEE", "Fahad · CSE"];

const stripeBg = {
  backgroundImage:
    "repeating-linear-gradient(135deg, rgba(11,12,13,0.06) 0 6px, transparent 6px 12px)",
};

export function Team() {
  return (
    <section id="team" className="border-t border-[rgba(11,12,13,0.08)] px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-11 text-center">
          <div className="mb-4.5 inline-flex items-center gap-2 border border-[rgba(11,12,13,0.14)] px-3 py-1.5 text-[9px] uppercase tracking-[0.22em] text-[#5A6068]">
            Team <span className="text-[#2E86F5]">›</span>
          </div>
          <h2 className="font-heading text-[clamp(26px,3.6vw,44px)] font-normal tracking-[-0.045em]">
            <ScrambleText>THE</ScrambleText>{" "}
            <ScrambleText className="text-[#2E86F5]">KANDARI</ScrambleText>{" "}
            <ScrambleText>LAB</ScrambleText>
          </h2>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3.5">
          <div className="aspect-square border border-[rgba(11,12,13,0.08)] bg-[#EDEEF0]" />
          <div
            className="row-span-2 flex min-h-[280px] min-w-0 flex-col justify-end border border-[rgba(11,12,13,0.1)] p-4"
            style={stripeBg}
          >
            <div className="mb-auto text-[9px] uppercase tracking-[0.16em] text-[#8A9099]">portrait</div>
            <div className="font-heading text-[13px] tracking-[-0.02em]">Mahir Shariar Mahin</div>
            <div className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[#2E86F5]">
              Founder &amp; CEO
            </div>
          </div>
          {teammates.slice(0, 1).map((t) => (
            <div
              key={t.name}
              className="flex aspect-square flex-col justify-end border border-[rgba(11,12,13,0.1)] p-4"
              style={stripeBg}
            >
              <div className="mb-auto text-[9px] uppercase tracking-[0.16em] text-[#8A9099]">portrait</div>
              <div className="font-heading text-xs tracking-[-0.02em]">{t.name}</div>
              <div className="mt-1 text-[10px] text-[#5A6068]">{t.role}</div>
            </div>
          ))}
          <div className="flex aspect-square flex-col items-center justify-center gap-2 border border-[rgba(11,12,13,0.1)] bg-white">
            <span className="flex h-[22px] w-[22px] items-center justify-center border border-[#0B0C0D] text-[9px] font-semibold">
              K
            </span>
            <span className="text-[9px] uppercase tracking-[0.2em] text-[#8A9099]">Kandari-Lab</span>
          </div>
          {teammates.slice(1, 3).map((t) => (
            <div
              key={t.name}
              className="flex aspect-square flex-col justify-end border border-[rgba(11,12,13,0.1)] p-4"
              style={stripeBg}
            >
              <div className="mb-auto text-[9px] uppercase tracking-[0.16em] text-[#8A9099]">portrait</div>
              <div className="font-heading text-xs tracking-[-0.02em]">{t.name}</div>
              <div className="mt-1 text-[10px] text-[#5A6068]">{t.role}</div>
            </div>
          ))}
          <div className="aspect-square border border-[rgba(11,12,13,0.08)] bg-[#EDEEF0]" />
          <div className="col-span-2 flex min-w-0 flex-col justify-between border border-[rgba(11,12,13,0.1)] bg-[#0B0C0D] p-5 text-[#F2F3F5]">
            <div className="text-[9px] uppercase tracking-[0.2em] text-[#2E86F5]">Intern bench · unpaid</div>
            <div className="mt-5 grid grid-cols-2 gap-2 text-[11px]">
              {interns.map((i) => (
                <span key={i}>{i}</span>
              ))}
            </div>
            <p className="mt-4.5 text-[11px] text-[#9AA0A8]">
              R&amp;D, IoT, circuit and IC design, and office management. The
              ESOP pool exists for them.
            </p>
          </div>
          <div className="aspect-square border border-[rgba(11,12,13,0.08)] bg-[#EDEEF0]" />
        </div>
        <p className="mx-auto mt-10 max-w-[520px] text-center text-xs text-[#5A6068]">
          Four engineers and four interns have carried this to a 70% built
          app, a trained CNN model, a working RAG agent and a functioning
          Aura prototype — on no outside capital.
        </p>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify compiles**

Run: `npx tsc --noEmit`

Expected: no errors referencing `team.tsx`.

- [ ] **Step 3: Commit**

```bash
git add components/sections/team.tsx
git commit -m "feat: add Team section"
```

---

### Task 14: `Faq` section (shadcn Accordion)

**Files:**
- Create: `components/sections/faq.tsx`

**Interfaces:**
- Consumes: `components/ui/accordion.tsx` (Task 1, shadcn-generated) —
  `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent`
- Produces: `Faq` component, no props, default export.

- [ ] **Step 1: Implement the component**

Port the `#faq` section: left column (heading, intro, CTA button), right
column (7-item accordion with numbered badges).

```tsx
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Is Kandari-Lab the same thing as CJP?",
    a: "Kandari-Lab is the parent company. The Golden-Two-Hours framing, the AI orchestration and the AURA hardware are one body of work under one entity — they are not being run as two companies sharing the same models and devices.",
  },
  {
    q: "Why were the subscription prices changed?",
    a: "The original sheet charged more per month for a longer commitment, and set prices at ৳999–৳4,999 — 60–300% of what an urban household spends on all healthcare in a month. Gold is now ৳199 and Platinum ৳499, with annual commitment cheaper, not dearer.",
  },
  {
    q: "What does the ৳16 lakh actually buy?",
    a: "Twelve months of a locked ৳1,00,000–৳1,15,000 monthly cost base, ৳2,00,000 of one-time setup and Aura tooling, and the variable cost of running AI inference and payments — carrying the company to its first EBITDA-positive month in Month 10.",
  },
  {
    q: "Can the investor exit early?",
    a: "The first tranche funds Months 1–6. If milestones are missed the investor can stop at the halfway point rather than release the second tranche. All terms are executed on stamped paper, with funds in a joint account requiring both signatures.",
  },
  {
    q: "Who is already competing here?",
    a: "DocTime on teleconsult volume, Praava at the premium hybrid end, Arogga and MedEasy on pharmacy logistics, Tonic on telco-billed subscriptions. Of 113+ registered telemedicine startups in Bangladesh, only 8 are funded. The category is crowded and almost nobody has capital.",
  },
  {
    q: "Why sell hardware at 8% margin?",
    a: "৳2,500 is the price that gets Aura onto wrists in Bangladesh. It is an acquisition and data-capture instrument recovered over 7.7 months of the ৳299 care plan, and it is presented that way rather than as a profit line.",
  },
  {
    q: "What happens if growth comes in at the conservative case?",
    a: "Year-1 revenue lands at ৳4,79,847 with ৳2,57,053 of cash left at Month 12. The company survives the year but has to raise again by Month 10. That case assumes half the acquisition, 2% paid conversion and 60% of the Collab-Centre rollout.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="border-t border-[rgba(11,12,13,0.08)] px-4 py-24 sm:px-8">
      <div className="mx-auto grid max-w-[1280px] grid-cols-[repeat(auto-fit,minmax(300px,1fr))] items-start gap-x-16 gap-y-7">
        <div>
          <div className="mb-4.5 inline-flex items-center gap-2 border border-[rgba(11,12,13,0.14)] px-3 py-1.5 text-[9px] uppercase tracking-[0.22em] text-[#5A6068]">
            Kandari-Lab <span className="text-[#2E86F5]">›</span>
          </div>
          <h2 className="mb-4.5 font-heading text-[clamp(30px,4vw,52px)] font-normal tracking-[-0.05em]">
            FAQ
          </h2>
          <p className="mb-6 max-w-[320px] text-[#5A6068]">
            The questions a Bangladeshi investor asks in the first meeting,
            answered before the meeting.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#2E86F5] px-4.5 py-2.5 text-[11px] tracking-[0.1em] text-white"
          >
            Ask something else ↗
          </a>
        </div>
        <Accordion type="single" collapsible className="flex flex-col gap-2">
          {faqs.map((item, i) => (
            <AccordionItem
              key={item.q}
              value={`item-${i}`}
              className="border border-[rgba(11,12,13,0.12)] bg-white px-4.5"
            >
              <AccordionTrigger className="gap-3.5 py-4 text-xs hover:no-underline">
                <span className="flex items-center gap-3.5">
                  <span className="border border-[rgba(11,12,13,0.14)] px-1.5 py-0.5 text-[9px] text-[#8A9099]">
                    {i + 1}
                  </span>
                  {item.q}
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-4.5 pl-[calc(9px*4)] text-xs text-[#5A6068]">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify compiles**

Run: `npx tsc --noEmit`

Expected: no errors referencing `faq.tsx`.

- [ ] **Step 3: Commit**

```bash
git add components/sections/faq.tsx
git commit -m "feat: add Faq section using shadcn Accordion"
```

---

### Task 15: `ContactCta` section

**Files:**
- Create: `components/sections/contact-cta.tsx`

**Interfaces:**
- Consumes: `DotFieldCanvas` (Task 2, `dark` variant), `ScrambleText`
  (Task 3)
- Produces: `ContactCta` component, no props, default export.

- [ ] **Step 1: Implement the component**

Port the `#contact` dark closing section.

```tsx
import { DotFieldCanvas } from "@/components/dot-field-canvas";
import { ScrambleText } from "@/components/scramble-text";

export function ContactCta() {
  return (
    <section id="contact" className="px-4 pb-8 sm:px-8">
      <div className="relative mx-auto max-w-[1280px] overflow-hidden bg-[#08090A] px-4 py-22 text-center text-[#F2F3F5] sm:px-8">
        <DotFieldCanvas dark className="opacity-55" />
        <div className="relative">
          <div className="mx-auto mb-6 flex h-6.5 w-6.5 items-center justify-center border border-white/20 text-[10px] font-semibold">
            K
          </div>
          <h2 className="font-heading text-[clamp(24px,3.2vw,40px)] font-normal leading-[1.18] tracking-[-0.045em]">
            <ScrambleText>BACK THE PEOPLE</ScrambleText>
            <br />
            <ScrambleText>SOLVING IT THEMSELVES</ScrambleText>
          </h2>
          <p className="mx-auto mt-5 max-w-[440px] text-xs text-[#9AA0A8]">
            Full financial model, corrections log and product walkthrough
            available on request. First tranche closes on signature.
          </p>
          <div className="mt-7.5 flex flex-wrap justify-center gap-2.5">
            <a
              href="mailto:mahir@kandari-lab.com"
              className="rounded-full bg-[#2E86F5] px-5.5 py-3 text-[11px] tracking-[0.1em] text-white"
            >
              Request the data room ↗
            </a>
            <a
              href="#model"
              className="rounded-full border border-white/22 px-5.5 py-3 text-[11px] tracking-[0.1em] text-[#F2F3F5]"
            >
              Re-read the model
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify compiles**

Run: `npx tsc --noEmit`

Expected: no errors referencing `contact-cta.tsx`.

- [ ] **Step 3: Commit**

```bash
git add components/sections/contact-cta.tsx
git commit -m "feat: add ContactCta section"
```

---

### Task 16: Assemble `app/page.tsx`

**Files:**
- Modify: `app/page.tsx` (replace scaffold default content entirely)

**Interfaces:**
- Consumes: `Preloader` (Task 4), `SiteHeader`/`SiteFooter` (Task 5), all
  section components (Tasks 6–15)
- Produces: the rendered homepage. No further tasks depend on this one.

- [ ] **Step 1: Replace `app/page.tsx`**

```tsx
"use client";

import { Preloader } from "@/components/preloader";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/sections/hero";
import { MissionQuote } from "@/components/sections/mission-quote";
import { EcosystemCarousel } from "@/components/sections/ecosystem-carousel";
import { Market } from "@/components/sections/market";
import { RevenueModel } from "@/components/sections/revenue-model";
import { YearOne } from "@/components/sections/year-one";
import { TheAsk } from "@/components/sections/the-ask";
import { Risks } from "@/components/sections/risks";
import { Team } from "@/components/sections/team";
import { Faq } from "@/components/sections/faq";
import { ContactCta } from "@/components/sections/contact-cta";

export default function Home() {
  return (
    <div className="relative overflow-x-hidden bg-[#F2F3F5] text-[#0B0C0D]">
      <Preloader />
      <SiteHeader />
      <main>
        <Hero />
        <MissionQuote />
        <EcosystemCarousel />
        <Market />
        <RevenueModel />
        <YearOne />
        <TheAsk />
        <Risks />
        <Team />
        <Faq />
        <ContactCta />
      </main>
      <SiteFooter />
    </div>
  );
}
```

- [ ] **Step 2: Remove unused scaffold assets**

Run: `rm -f app/favicon.ico public/next.svg public/vercel.svg public/file.svg public/globe.svg public/window.svg` — only if these are the unused default Next.js scaffold assets and nothing else references them. Skip this step if any file is already customized.

- [ ] **Step 3: Run build**

Run: `npm run build`

Expected: build completes successfully with no type errors, no missing
imports.

- [ ] **Step 4: Run dev server and visually verify**

Run: `npm run dev -- --port 3100 &`

Then open `http://localhost:3100` in a browser (or use the Chrome DevTools
MCP tool: `mcp__plugin_ecc_chrome-devtools__navigate_page` +
`take_screenshot`) and verify:
- Preloader shows 0→100% then fades to reveal the hero
- Hero heading scramble-reveals on load
- Scrolling triggers scramble-reveal on subsequent headings
- Ecosystem carousel prev/next buttons scroll the row
- FAQ accordion items expand/collapse
- Dark sections (`#model`, `#contact`) render with correct dark background
  and light text
- No Bengali script text appears anywhere
- No console errors

Stop the dev server after verifying (`kill %1` or equivalent).

- [ ] **Step 5: Commit**

```bash
git add app/page.tsx
git commit -m "feat: assemble homepage from all sections"
```

---

### Task 17: Lint and final build verification

**Files:**
- No new files; verification only. Fix any files flagged by lint/build.

**Interfaces:**
- Consumes: entire project
- Produces: a lint-clean, build-clean project ready to ship.

- [ ] **Step 1: Run lint**

Run: `npm run lint`

Expected: no errors. If warnings/errors appear, fix them in the relevant
component file (e.g. missing `key` props, unescaped entities — note JSX
requires `&apos;` for apostrophes in text content, already used above).

- [ ] **Step 2: Run production build**

Run: `npm run build`

Expected: `✓ Compiled successfully`, no type errors, no lint errors blocking
the build.

- [ ] **Step 3: Commit any lint fixes**

```bash
git add -A
git commit -m "fix: resolve lint warnings"
```

(Skip this step if Step 1 produced no changes.)

---

## Self-Review Notes

- **Spec coverage:** Every spec section (header/nav, hero, mission quote,
  ecosystem carousel, market funnel, revenue model, year-one chart + cap
  table + risks + team + FAQ + contact CTA + footer) maps to Tasks 5–15.
  Preloader, ScrambleText, DotFieldCanvas behaviors are Tasks 2–4. Fonts
  and tokens are Task 1. Final assembly and verification are Tasks 16–17.
- **Placeholder scan:** No TBD/TODO markers; all copy is transcribed
  verbatim from the source document already in context.
- **Type consistency:** `DotFieldCanvas({ dark, className })`,
  `ScrambleText({ children, className })`, `Preloader({ onDone })` are
  defined once (Tasks 2–4) and consumed with matching signatures in Tasks
  6, 15, 16.
- **Bengali removal:** confirmed no Bengali-script strings appear in any
  task's code (header logo tagline, card titles, product names all
  English-only), correcting the source `.dc.html`, per explicit user
  instruction.
