"use client";

import * as React from "react";
import { RotateCcw, SlidersHorizontal } from "lucide-react";
import { useModel } from "@/lib/store";
import type { ScenarioLevers } from "@/lib/model/assumptions";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/dashboard/card";
import { Slider } from "@/components/ui/dashboard/slider";
import { Button } from "@/components/ui/dashboard/button";
import { Badge } from "@/components/ui/dashboard/badge";
import { AnimatedNumber, Reveal, SectionHeading } from "./primitives";
import { bdtCompact, count, multiple, pct } from "@/lib/model/format";

interface LeverSpec {
  key: keyof ScenarioLevers;
  label: string;
  hint: string;
  min: number;
  max: number;
  step: number;
  format: (n: number) => string;
}

const LEVERS: LeverSpec[] = [
  {
    key: "regMultiplier",
    label: "Acquisition multiplier",
    hint: "Applied to the monthly registration vector. 1.0 is the founder's plan.",
    min: 0.2,
    max: 2.5,
    step: 0.05,
    format: (n) => multiple(n, 2),
  },
  {
    key: "mauRate",
    label: "Active users as % of registered",
    hint: "Health apps are low-frequency. 40% is already strong for the category.",
    min: 0.15,
    max: 0.6,
    step: 0.01,
    format: (n) => pct(n, 0),
  },
  {
    key: "payingRate",
    label: "Paid conversion (% of active)",
    hint: "South Asian freemium health benchmark is 1–3%. Anything above needs the Care Circle lock-in to work.",
    min: 0.005,
    max: 0.09,
    step: 0.0025,
    format: (n) => pct(n, 2),
  },
  {
    key: "collabMultiplier",
    label: "Collab Centre rollout",
    hint: "Highest-revenue line in Year 1 and the one most dependent on unsigned partnerships.",
    min: 0.2,
    max: 2.5,
    step: 0.05,
    format: (n) => multiple(n, 2),
  },
  {
    key: "consultPerMau",
    label: "Consultations per active user",
    hint: "Monthly rate. Drives the BDT 35 platform take per BDT 350 consult.",
    min: 0.01,
    max: 0.15,
    step: 0.005,
    format: (n) => n.toFixed(3),
  },
  {
    key: "auraMultiplier",
    label: "Sentinel unit sales",
    hint: "Near-zero product margin — this moves cash out almost as fast as it moves revenue in.",
    min: 0,
    max: 3,
    step: 0.1,
    format: (n) => multiple(n, 1),
  },
  {
    key: "y2Multiple",
    label: "Y2 revenue vs M12 run-rate",
    hint: "The multiple applied to the Month-12 exit run-rate to get the Year-2 monthly average.",
    min: 1,
    max: 4.5,
    step: 0.1,
    format: (n) => multiple(n, 1),
  },
  {
    key: "y3Multiple",
    label: "Y3 revenue vs Y2 average",
    hint: "Compounds on top of Year 2. Small changes here swing the return waterfall hard.",
    min: 1,
    max: 4.5,
    step: 0.1,
    format: (n) => multiple(n, 1),
  },
];

export function LeversSection() {
  const { model, setLever, resetLevers, isDirty, scenario } = useModel();
  const t = model.totals;

  return (
    <section aria-labelledby="levers">
      <SectionHeading
        eyebrow="Stress test"
        title="Move an assumption, watch the whole model answer"
        note="These are the drivers on the Assumptions tab. Nothing on this page is a stored result — every figure above recomputes from these eight numbers plus the locked cost base."
        source="Assumptions sections E and F"
        action={
          isDirty ? (
            <Button variant="outline" size="sm" onClick={resetLevers} className="gap-1.5">
              <RotateCcw className="h-3.5 w-3.5" />
              Reset to {scenario}
            </Button>
          ) : (
            <Badge variant="outline">
              <SlidersHorizontal className="h-3 w-3" />
              At {scenario} defaults
            </Badge>
          )
        }
      />

      <div className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <Card>
            <CardContent className="grid gap-x-8 gap-y-5 p-5 sm:grid-cols-2 sm:p-6">
              {LEVERS.map((l) => {
                const value = model.levers[l.key];
                return (
                  <div key={l.key}>
                    <div className="mb-2 flex items-baseline justify-between gap-3">
                      <label
                        htmlFor={`lever-${l.key}`}
                        className="text-sm font-medium leading-tight"
                      >
                        {l.label}
                      </label>
                      <span className="tnum shrink-0 font-mono text-sm font-bold text-clinic">
                        {l.format(value)}
                      </span>
                    </div>
                    <Slider
                      id={`lever-${l.key}`}
                      value={[value]}
                      min={l.min}
                      max={l.max}
                      step={l.step}
                      onValueChange={([v]) => setLever(l.key, v)}
                      aria-label={l.label}
                    />
                    <p className="mt-1.5 text-[11px] leading-snug text-muted-foreground">{l.hint}</p>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={0.08}>
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle>Live result</CardTitle>
              <CardDescription>What those settings produce right now.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <LiveFigure
                label="Year 1 net revenue"
                value={t.netRevenue}
                format={(n) => bdtCompact(n)}
                tone="clinic"
              />
              <LiveFigure
                label="Year 1 EBITDA"
                value={t.ebitda}
                format={(n) => bdtCompact(n)}
                tone={t.ebitda >= 0 ? "thrive" : "burn"}
              />
              <LiveFigure
                label="Cash at Month 12"
                value={t.closingCash}
                format={(n) => bdtCompact(n)}
                tone={t.closingCash > 0 ? "thrive" : "burn"}
              />
              <LiveFigure
                label="Lowest cash point"
                value={t.lowestCashMonth.closingCash}
                format={(n) => `${bdtCompact(n)} · ${t.lowestCashMonth.label}`}
                tone={t.lowestCashMonth.closingCash > 0 ? "collab" : "burn"}
              />
              <LiveFigure
                label="Breakeven month"
                value={t.firstEbitdaPositiveMonth ?? 13}
                format={(n) => (t.firstEbitdaPositiveMonth ? `M${Math.round(n)}` : "Not in Y1")}
                tone={t.firstEbitdaPositiveMonth ? "thrive" : "burn"}
              />
              <LiveFigure
                label="Registered users at M12"
                value={model.months[11].cumulativeRegistered}
                format={(n) => count(n)}
                tone="aura"
              />

              {t.lowestCashMonth.closingCash < 0 ? (
                <p className="rounded-lg bg-burn/10 p-3 text-xs leading-relaxed text-burn">
                  At these settings the company runs out of cash in {t.lowestCashMonth.label}. Either
                  the round is too small, the tranche timing is wrong, or the cost base has to come
                  down before launch.
                </p>
              ) : (
                <p className="rounded-lg bg-thrive/8 p-3 text-xs leading-relaxed text-muted-foreground">
                  Cash stays positive all twelve months at these settings. The binding constraint is
                  acquisition volume, not margin — check the Collab Centre throughput number above.
                </p>
              )}
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}

function LiveFigure({
  label,
  value,
  format,
  tone,
}: {
  label: string;
  value: number;
  format: (n: number) => string;
  tone: "clinic" | "aura" | "collab" | "thrive" | "burn";
}) {
  const color = {
    clinic: "text-clinic",
    aura: "text-aura",
    collab: "text-collab",
    thrive: "text-thrive",
    burn: "text-burn",
  }[tone];

  return (
    <div className="border-b border-border/50 pb-3 last:border-0 last:pb-0">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
      <p className={`mt-1 font-display text-xl font-bold ${color}`}>
        <AnimatedNumber value={value} format={format} duration={0.5} />
      </p>
    </div>
  );
}
