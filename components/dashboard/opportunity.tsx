"use client";

import * as React from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  LabelList,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowRight, Globe2, HeartPulse, Users, Wallet } from "lucide-react";
import { useModel } from "@/lib/store";
import { MARKET } from "@/lib/model/assumptions";
import { Card, CardContent } from "@/components/ui/dashboard/card";
import { Badge } from "@/components/ui/dashboard/badge";
import { AnimatedNumber, Reveal } from "./primitives";
import { axisMoney, bdtCompact, count, pct } from "@/lib/model/format";
import { useIsMobile } from "./use-breakpoint";

/* ------------------------------------------------------------------ */
/* Small helpers                                                       */
/* ------------------------------------------------------------------ */

/** Renders a crore/lakh figure as a bare "BDT X,XXX Cr" style string. */
function crore(value: number, digits = 0): string {
  return `BDT ${(value / 10_000_000).toLocaleString("en-IN", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })} Cr`;
}

/**
 * The funnel from the whole country down to the revenue this plan actually
 * claims. Every number is a model constant, not a slide figure.
 */
function MarketFunnel() {
  const { model } = useModel();
  const mobile = useIsMobile();
  // Bars paint at zero on the first frame so the width transition has
  // somewhere to travel from; one rAF later they run out to full width.
  const [grown, setGrown] = React.useState(false);
  React.useEffect(() => {
    const id = requestAnimationFrame(() => setGrown(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const rows = [
    {
      key: "tam",
      label: "TAM",
      note: "Total out-of-pocket digital health spend, Bangladesh",
      value: MARKET.tam,
      color: "#00D4AA",
    },
    {
      key: "sam",
      label: "SAM",
      note: `${pct(MARKET.samShare, 0)} — urban, smartphone-reachable households`,
      value: MARKET.sam,
      color: "#0EA5E9",
    },
    {
      key: "som",
      label: "SOM",
      note: `${pct(MARKET.somShare, 0)} of SAM — the slice a Collab Centre network can serve`,
      value: MARKET.som,
      color: "#A855F7",
    },
  ];

  return (
    <div className="space-y-3">
      {rows.map((r, i) => {
        // Each bar is sized against the TAM so the collapse is legible.
        const width = (r.value / MARKET.tam) * 100;
        return (
          <div key={r.key}>
            <div className="mb-1.5 flex items-baseline justify-between gap-3">
              <span className="flex min-w-0 items-baseline gap-2">
                <span className="font-display text-xs font-bold uppercase tracking-[0.14em]">
                  {r.label}
                </span>
                <span className="truncate text-[11px] text-muted-foreground">{r.note}</span>
              </span>
              <span
                className="tnum shrink-0 font-mono text-sm font-bold"
                style={{ color: r.color }}
              >
                {crore(r.value)}
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/[0.04]">
              <div
                className="h-full rounded-full transition-[width] duration-[1200ms] ease-out"
                style={{
                  // Staggered so the three bars cascade rather than snap together.
                  width: grown ? `${width}%` : "0%",
                  transitionDelay: `${i * 160}ms`,
                  background: `linear-gradient(90deg, ${r.color}, ${r.color}55)`,
                  boxShadow: `0 0 18px ${r.color}40`,
                }}
              />
            </div>
          </div>
        );
      })}

      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/5 pt-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Year 1 share of SOM
          </p>
          <p className="tnum font-mono text-sm font-bold text-clinic">
            {pct(model.market.y1ShareOfSom, 3)}
          </p>
        </div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Year 3 share of SOM
          </p>
          <p className="tnum font-mono text-sm font-bold text-aura">
            {pct(model.market.y3ShareOfSom, 2)}
          </p>
        </div>
        <p className="min-w-0 flex-1 text-[11px] leading-snug text-muted-foreground">
          {mobile ? "Under 1% of SOM by Year 3." : "The plan needs under 1% of its own serviceable market by Year 3 — the upside is not priced in."}
        </p>
      </div>
    </div>
  );
}

/** Three-year net revenue, straight off the model's year projections. */
function ThreeYearChart() {
  const { model } = useModel();
  const mobile = useIsMobile();
  const y = model.years;

  const data = [
    { label: "Year 1", value: y.y1.netRevenue, fill: "#00D4AA" },
    { label: "Year 2", value: y.y2.netRevenue, fill: "#0EA5E9" },
    { label: "Year 3", value: y.y3.netRevenue, fill: "#A855F7" },
  ];

  return (
    <div className="h-[190px] w-full sm:h-[210px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 22, right: 4, bottom: 0, left: mobile ? -18 : -8 }}>
          <XAxis
            dataKey="label"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: mobile ? 10 : 11, fill: "var(--muted-foreground)" }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            width={mobile ? 42 : 54}
            tick={{ fontSize: mobile ? 9 : 10, fill: "var(--muted-foreground)" }}
            tickFormatter={(v) => axisMoney(Number(v))}
          />
          <Bar dataKey="value" radius={[6, 6, 0, 0]} animationDuration={1100}>
            <LabelList
              dataKey="value"
              position="top"
              offset={6}
              fontSize={mobile ? 10 : 11}
              fill="var(--foreground)"
              formatter={(v: React.ReactNode) => bdtCompact(Number(v), 1)}
            />
            {data.map((d) => (
              <Cell key={d.label} fill={d.fill} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

/** The Year-1 revenue ramp — the shape that makes the case on its own. */
function RampSpark() {
  const { model } = useModel();
  const data = model.months.map((m) => ({ label: m.label, value: m.netRevenue }));

  return (
    <div className="h-[76px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="gOppRamp" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00D4AA" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#00D4AA" stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="value"
            stroke="#00D4AA"
            strokeWidth={2}
            fill="url(#gOppRamp)"
            animationDuration={1400}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* OpportunityHero                                                     */
/*                                                                     */
/* Opens the Data Room on the size of the prize rather than on the two */
/* open decisions. Those still need making — they live in Deal terms,  */
/* where an investor reads them in context instead of before the case  */
/* has been put.                                                       */
/* ------------------------------------------------------------------ */

export function OpportunityHero() {
  const { model } = useModel();
  const t = model.totals;
  const y = model.years;

  // Reach implied by the Year-3 revenue, held at the Year-1 blended ARPU.
  const y1Users = model.months[11].cumulativeRegistered;
  const y3Users = y.y1.netRevenue > 0 ? (y.y3.netRevenue / y.y1.netRevenue) * y1Users : 0;

  const impact = [
    {
      icon: Users,
      label: "Lives reached by Year 3",
      value: y3Users,
      format: (n: number) => count(Math.round(n)),
      accent: "#00D4AA",
      note: "Registered users on the Year-3 run-rate",
    },
    {
      icon: Wallet,
      label: "Household spend redirected",
      value: y.cumulativeRevenue,
      format: (n: number) => bdtCompact(n, 1),
      accent: "#0EA5E9",
      note: "Three-year cumulative, out of pocket into managed care",
    },
    {
      icon: HeartPulse,
      label: "Gross margin at scale",
      value: y.y3.grossMargin,
      format: (n: number) => pct(n, 1),
      accent: "#A855F7",
      note: "Year 3 — software margins on a physical network",
    },
    {
      icon: Globe2,
      label: "Exportable markets",
      value: 4,
      format: () => "4",
      accent: "#F59E0B",
      note: "Same OOP-heavy structure: PK, NG, ID, VN",
    },
  ];

  return (
    <Reveal>
      <Card className="relative overflow-hidden border-white/8">
        {/* Brand hairline, the same sweep the section rules carry. */}
        <div className="rule-gradient h-[3px] w-full" />

        <CardContent className="p-5 sm:p-7">
          {/* ---------------------------------------------------------- */}
          {/* Headline                                                    */}
          {/* ---------------------------------------------------------- */}
          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0">
              <div className="mb-2.5 flex flex-wrap items-center gap-2">
                <Badge variant="default">The opportunity</Badge>
                <Badge variant="outline">Bangladesh · BDT · base Aug 2026</Badge>
              </div>
              <h2 className="font-display text-2xl font-bold leading-[1.15] tracking-tight sm:text-[32px]">
                A{" "}
                <span className="text-clinic">{crore(MARKET.tam)}</span>{" "}
                health economy still paid for in cash.
              </h2>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {pct(MARKET.outOfPocketShare, 0)} of health spending in Bangladesh comes straight out
                of pocket, across{" "}
                <span className="font-semibold text-foreground">
                  {count(MARKET.uniqueInternetUsers / 10_000_000, 1)} crore
                </span>{" "}
                connected people. Shukh routes that spend through one app and a network of Collab
                Centres — and reaches EBITDA-positive in Month{" "}
                <span className="font-semibold text-thrive">
                  {t.firstEbitdaPositiveMonth ?? "—"}
                </span>{" "}
                on BDT {(model.valuation.ask / 100_000).toFixed(0)} lakh.
              </p>
            </div>

            {/* Ramp, sized to sit beside the headline on wide screens. */}
            <div className="w-full shrink-0 lg:w-[280px]">
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Year 1 revenue ramp
              </p>
              <RampSpark />
              <p className="mt-1 text-[11px] text-muted-foreground">
                First taka in Month {model.months.findIndex((m) => m.netRevenue > 0) + 1} · exit
                run-rate {bdtCompact(model.months[11].netRevenue, 2)}/mo
              </p>
            </div>
          </div>

          {/* ---------------------------------------------------------- */}
          {/* Market funnel + three-year projection                       */}
          {/* ---------------------------------------------------------- */}
          <div className="grid gap-5 border-t border-white/5 pt-6 lg:grid-cols-[1.15fr_1fr] lg:gap-8">
            <div className="min-w-0">
              <h3 className="mb-1 font-display text-sm font-bold uppercase tracking-[0.14em]">
                Market size and the gap
              </h3>
              <p className="mb-4 text-[13px] leading-relaxed text-muted-foreground">
                Care is available and affordable in Bangladesh — it is just not{" "}
                <span className="font-semibold text-foreground">coordinated</span>. A family pays
                four separate vendors for a consult, a test, a medicine and a ride, with no record
                connecting them. That coordination gap is what Shukh closes, and what makes the
                spend addressable.
              </p>
              <MarketFunnel />
            </div>

            <div className="min-w-0">
              <h3 className="mb-1 font-display text-sm font-bold uppercase tracking-[0.14em]">
                Three-year net revenue
              </h3>
              <p className="mb-3 text-[13px] leading-relaxed text-muted-foreground">
                Years 2 and 3 are driven off the Month-12 exit run-rate — not off a growth rate
                typed into a slide.
              </p>
              <ThreeYearChart />
              <div className="mt-3 grid grid-cols-3 gap-2 border-t border-white/5 pt-3">
                {[
                  { k: "Y1", v: y.y1.netRevenue, c: "text-clinic" },
                  { k: "Y2", v: y.y2.netRevenue, c: "text-aura" },
                  { k: "Y3", v: y.y3.netRevenue, c: "text-collab" },
                ].map((d) => (
                  <div key={d.k}>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      {d.k}
                    </p>
                    <p className={`tnum font-mono text-sm font-bold ${d.c}`}>
                      <AnimatedNumber value={d.v} format={(n) => bdtCompact(n, 2)} />
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ---------------------------------------------------------- */}
          {/* Impact — national, then exportable                          */}
          {/* ---------------------------------------------------------- */}
          <div className="mt-6 border-t border-white/5 pt-6">
            <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-[0.14em]">
              What it changes — at home and beyond
            </h3>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {impact.map((m) => (
                <div
                  key={m.label}
                  className="group min-w-0 rounded-xl border border-white/8 bg-white/[0.02] p-4 transition-colors duration-500 hover:border-white/15"
                >
                  <span
                    className="mb-2.5 grid h-8 w-8 place-items-center rounded-lg ring-1"
                    style={{
                      background: `${m.accent}14`,
                      color: m.accent,
                      boxShadow: `inset 0 0 0 1px ${m.accent}28`,
                    }}
                  >
                    <m.icon className="h-4 w-4" />
                  </span>
                  <p className="truncate text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    {m.label}
                  </p>
                  <p
                    className="mt-1 font-display text-[22px] font-bold leading-none tracking-tight"
                    style={{ color: m.accent }}
                  >
                    <AnimatedNumber value={m.value} format={m.format} />
                  </p>
                  <p className="mt-1.5 text-[11px] leading-snug text-muted-foreground">{m.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ---------------------------------------------------------- */}
          {/* CTA                                                         */}
          {/* ---------------------------------------------------------- */}
          <div className="mt-6 flex flex-col gap-4 rounded-xl border border-clinic/20 bg-clinic/[0.05] p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="font-display text-base font-bold leading-tight">
                BDT {(model.valuation.ask / 100_000).toFixed(0)} lakh for{" "}
                {pct(model.valuation.equity, 0)} — {bdtCompact(model.valuation.postMoney, 1)}{" "}
                post-money.
              </p>
              <p className="mt-1 text-[13px] leading-snug text-muted-foreground">
                Every figure below recomputes live from the assumption levers. Change one and watch
                the whole model answer.
              </p>
            </div>
            <a
              href="#deal-terms"
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-clinic px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.14em] text-black transition-all duration-300 hover:shadow-[0_0_26px_rgba(0,212,170,0.4)]"
            >
              See the deal terms
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </CardContent>
      </Card>
    </Reveal>
  );
}
