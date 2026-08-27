"use client";

import * as React from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/dashboard/card";
import { Badge } from "@/components/ui/dashboard/badge";

/* ------------------------------------------------------------------ */
/* AnimatedNumber — counts to the new value whenever the model changes */
/* ------------------------------------------------------------------ */

export function AnimatedNumber({
  value,
  format,
  className,
  duration = 0.85,
}: {
  value: number;
  format: (n: number) => string;
  className?: string;
  duration?: number;
}) {
  const reduce = useReducedMotion();
  const [display, setDisplay] = React.useState(value);
  const from = React.useRef(value);
  const raf = React.useRef<number | undefined>(undefined);

  React.useEffect(() => {
    // Reduced motion skips the tween entirely; `value` is rendered directly
    // below, so there is no state to sync here.
    if (reduce) {
      from.current = value;
      return;
    }
    const start = performance.now();
    const a = from.current;
    const b = value;
    const ms = duration * 1000;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / ms);
      // easeOutExpo: fast settle, no bounce — reads as precise, not bouncy.
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setDisplay(a + (b - a) * eased);
      if (t < 1) raf.current = requestAnimationFrame(tick);
      else from.current = b;
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
      from.current = display;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, reduce, duration]);

  return (
    <span className={cn("tnum", className)} aria-label={format(value)}>
      {format(reduce ? value : display)}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Reveal — one scroll-triggered rise, never repeated                  */
/* ------------------------------------------------------------------ */

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={cn("h-full", className)}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={inView || reduce ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* SectionHeading                                                      */
/* ------------------------------------------------------------------ */

export function SectionHeading({
  eyebrow,
  title,
  note,
  source,
  action,
}: {
  eyebrow: string;
  title: string;
  note?: string;
  source?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <div className="mb-1.5 flex items-center gap-2">
          <span className="h-3 w-[3px] rounded-full bg-gradient-to-b from-clinic to-aura" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            {eyebrow}
          </span>
        </div>
        <h2 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">{title}</h2>
        {note ? <p className="mt-1 max-w-3xl text-sm text-muted-foreground">{note}</p> : null}
        {source ? (
          <p className="mt-1 font-mono text-[11px] text-muted-foreground/70">Source: {source}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* StatTile                                                            */
/* ------------------------------------------------------------------ */

const ACCENTS = {
  clinic: { text: "text-clinic", bg: "bg-clinic", soft: "bg-clinic/10", ring: "ring-clinic/20" },
  aura: { text: "text-aura", bg: "bg-aura", soft: "bg-aura/10", ring: "ring-aura/20" },
  collab: { text: "text-collab", bg: "bg-collab", soft: "bg-collab/10", ring: "ring-collab/20" },
  thrive: { text: "text-thrive", bg: "bg-thrive", soft: "bg-thrive/10", ring: "ring-thrive/20" },
  flag: { text: "text-[#9A5B00]", bg: "bg-flag", soft: "bg-flag/15", ring: "ring-flag/25" },
  burn: { text: "text-burn", bg: "bg-burn", soft: "bg-burn/10", ring: "ring-burn/20" },
} as const;

export type AccentKey = keyof typeof ACCENTS;

export function StatTile({
  label,
  value,
  format,
  caption,
  accent = "clinic",
  icon: Icon,
  badge,
  badgeVariant = "outline",
  progress,
}: {
  label: string;
  value: number;
  format: (n: number) => string;
  caption?: string;
  accent?: AccentKey;
  icon?: React.ComponentType<{ className?: string }>;
  badge?: string;
  badgeVariant?: React.ComponentProps<typeof Badge>["variant"];
  progress?: number;
}) {
  const a = ACCENTS[accent];
  return (
    <Card className="group relative flex h-full flex-col overflow-hidden">
      {/* Hairline accent that grows on hover — the only per-tile flourish. */}
      <span
        className={cn(
          "absolute inset-x-0 top-0 h-[3px] origin-left scale-x-[0.18] rounded-full transition-transform duration-500 ease-out group-hover:scale-x-100",
          a.bg,
        )}
      />
      <CardContent className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {label}
            </p>
            <p className={cn("mt-2 font-display text-[26px] font-bold leading-none tracking-tight sm:text-[30px]", a.text)}>
              <AnimatedNumber value={value} format={format} />
            </p>
          </div>
          {Icon ? (
            <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-xl ring-1", a.soft, a.ring)}>
              <Icon className={cn("h-[18px] w-[18px]", a.text)} />
            </span>
          ) : null}
        </div>

        {typeof progress === "number" ? (
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
            <motion.div
              className={cn("h-full rounded-full", a.bg)}
              initial={{ width: 0 }}
              animate={{ width: `${Math.max(0, Math.min(100, progress))}%` }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        ) : null}

        <div className="mt-3 flex flex-1 flex-col justify-end gap-2">
          {badge ? <Badge variant={badgeVariant} className="w-fit">{badge}</Badge> : null}
          {caption ? <p className="text-xs leading-snug text-muted-foreground">{caption}</p> : null}
        </div>
      </CardContent>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* ChartTooltip — one shared style for every Recharts surface          */
/* ------------------------------------------------------------------ */

export function ChartTooltip({
  active,
  payload,
  label,
  formatter,
  labelPrefix = "Month ",
}: {
  active?: boolean;
  payload?: Array<{ name?: string; value?: number; color?: string; dataKey?: string }>;
  label?: string | number;
  formatter: (n: number, key?: string) => string;
  labelPrefix?: string;
}) {
  if (!active || !payload?.length) return null;
  const rows = payload.filter((p) => typeof p.value === "number" && p.value !== 0);
  return (
    <div className="max-w-[min(15rem,calc(100vw-2rem))] rounded-lg border border-border bg-popover/95 px-3 py-2 shadow-lift backdrop-blur">
      <p className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        {labelPrefix}
        {String(label).replace(/^M/, "")}
      </p>
      <div className="space-y-1">
        {rows.length === 0 ? (
          <p className="text-xs text-muted-foreground">No activity yet</p>
        ) : (
          rows.map((p) => (
            <div key={p.dataKey ?? p.name} className="flex items-center justify-between gap-3 text-xs sm:gap-6">
              <span className="flex min-w-0 items-center gap-1.5">
                <span className="h-2 w-2 rounded-full" style={{ background: p.color }} />
                <span className="min-w-0 break-words text-muted-foreground">{p.name}</span>
              </span>
              <span className="tnum shrink-0 font-semibold">{formatter(p.value as number, p.dataKey)}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Small labelled figure row, used inside dense panels                 */
/* ------------------------------------------------------------------ */

export function FigureRow({
  label,
  value,
  hint,
  tone = "default",
}: {
  label: string;
  value: string;
  hint?: string;
  tone?: "default" | "good" | "warn" | "bad" | "muted";
}) {
  const toneClass = {
    default: "text-foreground",
    good: "text-thrive",
    warn: "text-[#9A5B00]",
    bad: "text-burn",
    muted: "text-muted-foreground",
  }[tone];

  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-border/50 py-2 last:border-0">
      <div className="min-w-0">
        <p className="text-sm">{label}</p>
        {hint ? <p className="mt-0.5 text-xs leading-snug text-muted-foreground">{hint}</p> : null}
      </div>
      <p className={cn("tnum shrink-0 font-mono text-sm font-semibold", toneClass)}>{value}</p>
    </div>
  );
}
