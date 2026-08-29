"use client";

import * as React from "react";
import {
  AlertTriangle,
  Banknote,
  CalendarClock,
  Coins,
  Gauge,
  PiggyBank,
  TrendingUp,
} from "lucide-react";
import { useModel } from "@/lib/store";
import { Card, CardContent } from "@/components/ui/dashboard/card";
import { Badge } from "@/components/ui/dashboard/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/dashboard/accordion";
import { AnimatedNumber, Reveal, SectionHeading, StatTile } from "./primitives";
import { bdt, bdtCompact, multiple, pct } from "@/lib/model/format";

export function OpenDecisions() {
  return (
    <Reveal>
      <Card className="overflow-hidden border-flag/40">
        <div className="h-1 w-full bg-gradient-to-r from-flag via-burn to-flag" />
        <CardContent className="p-5 sm:p-6">
          <div className="mb-1 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-flag" />
            <h3 className="font-display text-sm font-bold uppercase tracking-wider">
              Two decisions still open
            </h3>
          </div>
          <p className="mb-2 text-sm text-muted-foreground">
            Neither changes a figure in this model, but both are cheaper to settle now than after the round closes.
          </p>
          <Accordion type="single" collapsible defaultValue="brand">
            <AccordionItem value="brand">
              <AccordionTrigger>
                <span className="flex items-center gap-2">
                  <Badge variant="danger">Blocker</Badge>
                  Brand collision: Shukh vs Shukhee
                </span>
              </AccordionTrigger>
              <AccordionContent>
                Grameen Digital Healthcare already runs <strong>Shukhee</strong> in the same country,
                the same category, with overlapping services — teleconsult, lab collection, medicine
                delivery, ambulance. Same root word, one letter apart. That is a trademark objection
                waiting to happen and a permanent app-store search disadvantage against a
                Grameen-backed competitor. Renaming now costs nothing. Renaming after 30,000 installs
                costs the user base.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="tranche">
              <AccordionTrigger>
                <span className="flex items-center gap-2">
                  <Badge variant="warning">Deal term</Badge>
                  Gate Tranche 2 on milestones, not the calendar
                </span>
              </AccordionTrigger>
              <AccordionContent>
                The second BDT 9,65,000 is modelled at Month 5 — not Month 7, because Tranche 1 is fully
                consumed by the end of Month 5. Release it against evidence: app
                v1 live, 5,000 registered users, 15 Collab Centres signed. If the milestones are
                missed the investor simply does not fund Tranche 2 — clean and standard, and it
                replaces the &ldquo;50/50 walk-away&rdquo; clause in the source plan, which is not an
                enforceable instrument.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
    </Reveal>
  );
}

export function KpiGrid() {
  const { model } = useModel();
  const t = model.totals;
  const u = model.unit;

  return (
    <section aria-labelledby="kpis">
      <SectionHeading
        eyebrow="Key investor metrics"
        title="Where the money lands in twelve months"
        note="Every tile recomputes from the assumption levers below. Nothing here is a typed-in number."
        source="Revenue_Build, PL_Year1, Cashflow_Runway, Unit_Economics"
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <Reveal delay={0}>
          <StatTile
            label="Year 1 net revenue"
            value={model.totals.netRevenue}
            format={(n) => bdtCompact(n)}
            accent="clinic"
            icon={Banknote}
            badge="Company income"
            caption={`Month 6 first revenue · exit run-rate ${bdtCompact(t.exitRunRate)}/mo`}
          />
        </Reveal>
        <Reveal delay={0.05}>
          <StatTile
            label="Year 3 net revenue"
            value={model.years.y3.netRevenue}
            format={(n) => bdtCompact(n)}
            accent="aura"
            icon={TrendingUp}
            badge={`${multiple(model.years.y3.netRevenue / Math.max(1, t.netRevenue), 1)} on Y1`}
            caption={`3-year cumulative ${bdtCompact(model.years.cumulativeRevenue)}`}
          />
        </Reveal>
        <Reveal delay={0.1}>
          <StatTile
            label="First EBITDA-positive month"
            value={t.firstEbitdaPositiveMonth ?? 13}
            format={(n) => (t.firstEbitdaPositiveMonth ? `M${Math.round(n)}` : "Not in Y1")}
            accent={t.firstEbitdaPositiveMonth ? "thrive" : "burn"}
            icon={CalendarClock}
            badge={t.firstEbitdaPositiveMonth ? "Covers own fixed cost" : "Never in Year 1"}
            badgeVariant={t.firstEbitdaPositiveMonth ? "success" : "danger"}
            progress={t.firstEbitdaPositiveMonth ? (t.firstEbitdaPositiveMonth / 12) * 100 : 100}
            caption={
              t.firstEbitdaPositiveMonth
                ? "Before Tranche 2 is fully consumed"
                : "Runway ends before the business turns"
            }
          />
        </Reveal>
        <Reveal delay={0.15}>
          <StatTile
            label="LTV : CAC ratio"
            value={u.ltvCacRatio}
            format={(n) => multiple(n)}
            accent={u.ltvCacRatio >= 3 ? "thrive" : u.ltvCacRatio >= 1 ? "flag" : "burn"}
            icon={Gauge}
            badge={u.ltvCacRatio >= 3 ? "Healthy" : u.ltvCacRatio >= 1 ? "Thin" : "Value-destroying"}
            badgeVariant={u.ltvCacRatio >= 3 ? "success" : u.ltvCacRatio >= 1 ? "warning" : "danger"}
            progress={Math.min(100, (u.ltvCacRatio / 8) * 100)}
            caption={`Blended CAC ${bdt(u.blendedCac)} · LTV ${bdt(u.ltv)}`}
          />
        </Reveal>
        <Reveal delay={0.2}>
          <StatTile
            label="CAC payback"
            value={u.paybackMonths}
            format={(n) => `${n.toFixed(1)} mo`}
            accent={u.paybackMonths <= 12 ? "collab" : "burn"}
            icon={Coins}
            badge={u.paybackMonths <= 12 ? "Under 12 months" : "Too slow"}
            badgeVariant={u.paybackMonths <= 12 ? "collab" : "danger"}
            progress={Math.min(100, (u.paybackMonths / 12) * 100)}
            caption={`Contribution ${bdt(u.contributionPerUser)}/registered user/month`}
          />
        </Reveal>
        <Reveal delay={0.25}>
          <StatTile
            label="Cash at Month 12"
            value={t.closingCash}
            format={(n) => bdtCompact(n)}
            accent={t.closingCash > 0 ? "thrive" : "burn"}
            icon={PiggyBank}
            badge={t.runwayVerdict}
            badgeVariant={t.closingCash <= 0 ? "danger" : t.firstEbitdaPositiveMonth ? "success" : "warning"}
            caption={`Net Year-1 burn ${bdtCompact(t.netBurn)} against ${bdtCompact(model.valuation.ask)} raised`}
          />
        </Reveal>
      </div>
    </section>
  );
}

export function AskPanel() {
  const { model } = useModel();
  const v = model.valuation;
  const u = model.unit;

  return (
    <section aria-labelledby="the-ask">
      <SectionHeading
        eyebrow="The ask"
        title="BDT 19.30 lakh for 20%, and what it has to buy"
        note="Terms are locked to the founder's stated offer. The multiples underneath them are computed from the live model."
        source="Cap_Table_Valuation, Assumptions A"
      />
      <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <Card className="h-full overflow-hidden">
            <div className="h-1 w-full rule-gradient" />
            <CardContent className="p-5 sm:p-6">
              <div className="grid gap-6 sm:grid-cols-3">
                <AskFigure
                  label="Investor ask"
                  value={v.ask}
                  format={(n) => bdtCompact(n)}
                  sub="Two tranches of BDT 9.65 L"
                />
                <AskFigure
                  label="Equity offered"
                  value={v.equity}
                  format={(n) => pct(n, 0)}
                  sub="No option pool carved yet"
                />
                <AskFigure
                  label="Post-money"
                  value={v.postMoney}
                  format={(n) => bdtCompact(n)}
                  sub={`Pre-money ${bdtCompact(v.preMoney)}`}
                />
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <MiniStat
                  label="Post-money / Y1 revenue"
                  value={multiple(v.forwardMultipleY1, 1)}
                  hint="Early-stage healthtech prices at 4–10x forward revenue"
                  ok={v.forwardMultipleY1 <= 10}
                />
                <MiniStat
                  label="Post-money / Y2 revenue"
                  value={multiple(v.forwardMultipleY2, 2)}
                  hint="Under 2x on Year 2 means the entry price is cheap"
                  ok={v.forwardMultipleY2 < 2}
                />
                <MiniStat
                  label="Y1 revenue per taka raised"
                  value={v.capitalEfficiency.toFixed(2)}
                  hint="Capital efficiency in the funded year"
                  ok={v.capitalEfficiency > 0.5}
                />
              </div>

              <p className="mt-5 border-t border-border/60 pt-4 text-sm leading-relaxed text-muted-foreground">
                <strong className="text-foreground">The pre-money argument:</strong> the app is ~70%
                complete, the CNN model is trained, the RAG agent is built and the Sentinel prototype
                works. Rebuilding that from zero in Dhaka is roughly 18–24 developer-months at
                BDT 25–40k plus hardware prototyping — BDT 12–20 lakh of replacement cost. That
                substantiates a large part of the BDT 77.20 lakh pre-money without a single projection.
              </p>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={0.08}>
          <Card className="h-full">
            <CardContent className="p-5 sm:p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                The hardware problem, stated plainly
              </p>
              <p className="mt-3 font-display text-[30px] font-bold leading-none text-burn">
                <AnimatedNumber value={u.auraUnitMarginPct} format={(n) => pct(n, 0)} />
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                gross margin per Sentinel unit — {bdt(u.auraUnitMargin)} on a {bdt(2500)} device
              </p>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between border-b border-border/50 pb-2">
                  <span className="text-muted-foreground">Retail price</span>
                  <span className="tnum font-mono font-semibold">{bdt(2500)}</span>
                </div>
                <div className="flex justify-between border-b border-border/50 pb-2">
                  <span className="text-muted-foreground">BOM + assembly</span>
                  <span className="tnum font-mono font-semibold text-burn">({bdt(2300)})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Care-plan months to recover</span>
                  <span className="tnum font-mono font-semibold">
                    {u.carePlanMonthsToRecover.toFixed(1)}
                  </span>
                </div>
              </div>
              <p className="mt-4 rounded-lg bg-flag/10 p-3 text-xs leading-relaxed text-flag">
                Keep the BDT 2,500 price — it is what gets Sentinel onto wrists. But present it as a
                subsidised acquisition cost recovered through the BDT 199/month care plan, not as a
                product margin. Investors punish founders who show a break-even hardware line as
                revenue.
              </p>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}

function AskFigure({
  label,
  value,
  format,
  sub,
}: {
  label: string;
  value: number;
  format: (n: number) => string;
  sub: string;
}) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </p>
      <p className="mt-2 font-display text-[32px] font-bold leading-none tracking-tight sm:text-[38px]">
        <AnimatedNumber value={value} format={format} />
      </p>
      <p className="mt-1.5 text-xs text-muted-foreground">{sub}</p>
    </div>
  );
}

function MiniStat({
  label,
  value,
  hint,
  ok,
}: {
  label: string;
  value: string;
  hint: string;
  ok: boolean;
}) {
  return (
    <div className="rounded-xl border border-border/70 bg-secondary/40 p-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          {label}
        </p>
        <span className={`h-1.5 w-1.5 rounded-full ${ok ? "bg-thrive" : "bg-flag"}`} />
      </div>
      <p className="tnum mt-1.5 font-mono text-lg font-bold">{value}</p>
      <p className="mt-1 text-[11px] leading-snug text-muted-foreground">{hint}</p>
    </div>
  );
}
